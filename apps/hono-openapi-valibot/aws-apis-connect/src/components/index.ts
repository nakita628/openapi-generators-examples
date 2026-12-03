import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceConflictException' }),
)

export type ResourceConflictException = v.InferOutput<typeof ResourceConflictExceptionSchema>

export const InternalServiceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceException' }),
)

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const BotNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(50)),
  v.metadata({ ref: 'BotName' }),
)

export type BotName = v.InferOutput<typeof BotNameSchema>

export const LexRegionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(60)),
  v.metadata({ ref: 'LexRegion' }),
)

export type LexRegion = v.InferOutput<typeof LexRegionSchema>

export const AliasArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'AliasArn' }),
)

export type AliasArn = v.InferOutput<typeof AliasArnSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const AssociateDefaultVocabularyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateDefaultVocabularyResponse' }),
)

export type AssociateDefaultVocabularyResponse = v.InferOutput<
  typeof AssociateDefaultVocabularyResponseSchema
>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const AssociationIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'AssociationId' }),
)

export type AssociationId = v.InferOutput<typeof AssociationIdSchema>

export const AssociateInstanceStorageConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateInstanceStorageConfigResponse' }),
)

export type AssociateInstanceStorageConfigResponse = v.InferOutput<
  typeof AssociateInstanceStorageConfigResponseSchema
>

export const StorageTypeSchema = v.pipe(
  v.picklist(['S3', 'KINESIS_VIDEO_STREAM', 'KINESIS_STREAM', 'KINESIS_FIREHOSE']),
  v.metadata({ ref: 'StorageType' }),
)

export type StorageType = v.InferOutput<typeof StorageTypeSchema>

export const BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'BucketName' }),
)

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const PrefixSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'Prefix' }),
)

export type Prefix = v.InferOutput<typeof PrefixSchema>

export const EncryptionTypeSchema = v.pipe(v.literal('KMS'), v.metadata({ ref: 'EncryptionType' }))

export type EncryptionType = v.InferOutput<typeof EncryptionTypeSchema>

export const KeyIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'KeyId' }),
)

export type KeyId = v.InferOutput<typeof KeyIdSchema>

export const EncryptionConfigSchema = v.pipe(
  v.pipe(
    v.object({
      EncryptionType: v.intersect([
        EncryptionTypeSchema,
        v.pipe(v.any(), v.description('The type of encryption.')),
      ]),
      KeyId: v.intersect([
        KeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full ARN of the encryption key. </p> <note> <p>Be sure to provide the full ARN of the encryption key, not just the ID.</p> <p>Amazon Connect supports only KMS keys with the default key spec of <a href="https://docs.aws.amazon.com/kms/latest/developerguide/asymmetric-key-specs.html#key-spec-symmetric-default"> <code>SYMMETRIC_DEFAULT</code> </a>. </p> </note>',
          ),
        ),
      ]),
    }),
    v.description('The encryption configuration.'),
  ),
  v.metadata({ ref: 'EncryptionConfig' }),
)

export type EncryptionConfig = v.InferOutput<typeof EncryptionConfigSchema>

export const S3ConfigSchema = v.pipe(
  v.pipe(
    v.object({
      BucketName: v.intersect([
        BucketNameSchema,
        v.pipe(v.any(), v.description('The S3 bucket name.')),
      ]),
      BucketPrefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('The S3 bucket prefix.')),
      ]),
      EncryptionConfig: v.optional(
        v.intersect([
          EncryptionConfigSchema,
          v.pipe(v.any(), v.description('The Amazon S3 encryption configuration.')),
        ]),
      ),
    }),
    v.description('Information about the Amazon Simple Storage Service (Amazon S3) storage type.'),
  ),
  v.metadata({ ref: 'S3Config' }),
)

export type S3Config = v.InferOutput<typeof S3ConfigSchema>

export const HoursSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(87600)),
  v.metadata({ ref: 'Hours' }),
)

export type Hours = v.InferOutput<typeof HoursSchema>

export const KinesisVideoStreamConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('The prefix of the video stream.')),
      ]),
      RetentionPeriodHours: v.intersect([
        HoursSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of hours data is retained in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p>',
          ),
        ),
      ]),
      EncryptionConfig: v.intersect([
        EncryptionConfigSchema,
        v.pipe(v.any(), v.description('The encryption configuration.')),
      ]),
    }),
    v.description('Configuration information of a Kinesis video stream.'),
  ),
  v.metadata({ ref: 'KinesisVideoStreamConfig' }),
)

export type KinesisVideoStreamConfig = v.InferOutput<typeof KinesisVideoStreamConfigSchema>

export const ARNSchema = v.pipe(v.string(), v.metadata({ ref: 'ARN' }))

export type ARN = v.InferOutput<typeof ARNSchema>

export const KinesisStreamConfigSchema = v.pipe(
  v.pipe(
    v.object({
      StreamArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the data stream.')),
      ]),
    }),
    v.description('Configuration information of a Kinesis data stream.'),
  ),
  v.metadata({ ref: 'KinesisStreamConfig' }),
)

export type KinesisStreamConfig = v.InferOutput<typeof KinesisStreamConfigSchema>

export const KinesisFirehoseConfigSchema = v.pipe(
  v.pipe(
    v.object({
      FirehoseArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the delivery stream.')),
      ]),
    }),
    v.description('Configuration information of a Kinesis Data Firehose delivery stream.'),
  ),
  v.metadata({ ref: 'KinesisFirehoseConfig' }),
)

export type KinesisFirehoseConfig = v.InferOutput<typeof KinesisFirehoseConfigSchema>

export const QuickConnectIdSchema = v.pipe(v.string(), v.metadata({ ref: 'QuickConnectId' }))

export type QuickConnectId = v.InferOutput<typeof QuickConnectIdSchema>

export const QueueIdSchema = v.pipe(v.string(), v.metadata({ ref: 'QueueId' }))

export type QueueId = v.InferOutput<typeof QueueIdSchema>

export const ChannelSchema = v.pipe(
  v.picklist(['VOICE', 'CHAT', 'TASK']),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const RoutingProfileQueueReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      QueueId: v.intersect([
        QueueIdSchema,
        v.pipe(v.any(), v.description('The identifier for the queue.')),
      ]),
      Channel: v.intersect([
        ChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The channels agents can handle in the Contact Control Panel (CCP) for this routing profile.',
          ),
        ),
      ]),
    }),
    v.description('Contains the channel and queue identifier for a routing profile.'),
  ),
  v.metadata({ ref: 'RoutingProfileQueueReference' }),
)

export type RoutingProfileQueueReference = v.InferOutput<typeof RoutingProfileQueueReferenceSchema>

export const PrioritySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
  v.metadata({ ref: 'Priority' }),
)

export type Priority = v.InferOutput<typeof PrioritySchema>

export const DelaySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9999)),
  v.metadata({ ref: 'Delay' }),
)

export type Delay = v.InferOutput<typeof DelaySchema>

export const RoutingProfileQueueConfigSchema = v.pipe(
  v.pipe(
    v.object({
      QueueReference: v.intersect([
        RoutingProfileQueueReferenceSchema,
        v.pipe(v.any(), v.description('Contains information about a queue resource.')),
      ]),
      Priority: v.intersect([
        PrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The order in which contacts are to be handled for the queue. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a>.',
          ),
        ),
      ]),
      Delay: v.intersect([
        DelaySchema,
        v.pipe(
          v.any(),
          v.description(
            'The delay, in seconds, a contact should be in the queue before they are routed to an available agent. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a> in the <i>Amazon Connect Administrator Guide</i>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Contains information about the queue and channel for which priority and delay can be set.',
    ),
  ),
  v.metadata({ ref: 'RoutingProfileQueueConfig' }),
)

export type RoutingProfileQueueConfig = v.InferOutput<typeof RoutingProfileQueueConfigSchema>

export const AssociateSecurityKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateSecurityKeyResponse' }),
)

export type AssociateSecurityKeyResponse = v.InferOutput<typeof AssociateSecurityKeyResponseSchema>

export const PhoneNumberIdSchema = v.pipe(v.string(), v.metadata({ ref: 'PhoneNumberId' }))

export type PhoneNumberId = v.InferOutput<typeof PhoneNumberIdSchema>

export const ClaimPhoneNumberResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberId: v.intersect([
        PhoneNumberIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the phone number.')),
      ]),
      PhoneNumberArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the phone number.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ClaimPhoneNumberResponse' }),
)

export type ClaimPhoneNumberResponse = v.InferOutput<typeof ClaimPhoneNumberResponseSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const IdempotencyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IdempotencyException' }),
)

export type IdempotencyException = v.InferOutput<typeof IdempotencyExceptionSchema>

export const AgentStatusIdSchema = v.pipe(v.string(), v.metadata({ ref: 'AgentStatusId' }))

export type AgentStatusId = v.InferOutput<typeof AgentStatusIdSchema>

export const CreateAgentStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      AgentStatusARN: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the agent status.')),
      ]),
      AgentStatusId: v.intersect([
        AgentStatusIdSchema,
        v.pipe(v.any(), v.description('The identifier of the agent status.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAgentStatusResponse' }),
)

export type CreateAgentStatusResponse = v.InferOutput<typeof CreateAgentStatusResponseSchema>

export const DuplicateResourceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicateResourceException' }),
)

export type DuplicateResourceException = v.InferOutput<typeof DuplicateResourceExceptionSchema>

export const ContactFlowIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(500)),
  v.metadata({ ref: 'ContactFlowId' }),
)

export type ContactFlowId = v.InferOutput<typeof ContactFlowIdSchema>

export const CreateContactFlowResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactFlowId: v.intersect([
        ContactFlowIdSchema,
        v.pipe(v.any(), v.description('The identifier of the flow.')),
      ]),
      ContactFlowArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the flow.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateContactFlowResponse' }),
)

export type CreateContactFlowResponse = v.InferOutput<typeof CreateContactFlowResponseSchema>

export const InvalidContactFlowExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidContactFlowException' }),
)

export type InvalidContactFlowException = v.InferOutput<typeof InvalidContactFlowExceptionSchema>

export const ContactFlowModuleIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ContactFlowModuleId' }),
)

export type ContactFlowModuleId = v.InferOutput<typeof ContactFlowModuleIdSchema>

export const CreateContactFlowModuleResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ContactFlowModuleIdSchema,
        v.pipe(v.any(), v.description('The identifier of the flow module.')),
      ]),
      Arn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the flow module.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateContactFlowModuleResponse' }),
)

export type CreateContactFlowModuleResponse = v.InferOutput<
  typeof CreateContactFlowModuleResponseSchema
>

export const InvalidContactFlowModuleExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidContactFlowModuleException' }),
)

export type InvalidContactFlowModuleException = v.InferOutput<
  typeof InvalidContactFlowModuleExceptionSchema
>

export const HoursOfOperationIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'HoursOfOperationId' }),
)

export type HoursOfOperationId = v.InferOutput<typeof HoursOfOperationIdSchema>

export const CreateHoursOfOperationResponseSchema = v.pipe(
  v.partial(
    v.object({
      HoursOfOperationId: v.intersect([
        HoursOfOperationIdSchema,
        v.pipe(v.any(), v.description('The identifier for the hours of operation.')),
      ]),
      HoursOfOperationArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the hours of operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateHoursOfOperationResponse' }),
)

export type CreateHoursOfOperationResponse = v.InferOutput<
  typeof CreateHoursOfOperationResponseSchema
>

export const HoursOfOperationDaysSchema = v.pipe(
  v.picklist(['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY']),
  v.metadata({ ref: 'HoursOfOperationDays' }),
)

export type HoursOfOperationDays = v.InferOutput<typeof HoursOfOperationDaysSchema>

export const Hours24FormatSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
  v.metadata({ ref: 'Hours24Format' }),
)

export type Hours24Format = v.InferOutput<typeof Hours24FormatSchema>

export const MinutesLimit60Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(59)),
  v.metadata({ ref: 'MinutesLimit60' }),
)

export type MinutesLimit60 = v.InferOutput<typeof MinutesLimit60Schema>

export const HoursOfOperationTimeSliceSchema = v.pipe(
  v.pipe(
    v.object({
      Hours: v.intersect([Hours24FormatSchema, v.pipe(v.any(), v.description('The hours.'))]),
      Minutes: v.intersect([MinutesLimit60Schema, v.pipe(v.any(), v.description('The minutes.'))]),
    }),
    v.description('The start time or end time for an hours of operation.'),
  ),
  v.metadata({ ref: 'HoursOfOperationTimeSlice' }),
)

export type HoursOfOperationTimeSlice = v.InferOutput<typeof HoursOfOperationTimeSliceSchema>

export const HoursOfOperationConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Day: v.intersect([
        HoursOfOperationDaysSchema,
        v.pipe(v.any(), v.description('The day that the hours of operation applies to.')),
      ]),
      StartTime: v.intersect([
        HoursOfOperationTimeSliceSchema,
        v.pipe(v.any(), v.description('The start time that your contact center opens.')),
      ]),
      EndTime: v.intersect([
        HoursOfOperationTimeSliceSchema,
        v.pipe(v.any(), v.description('The end time that your contact center closes.')),
      ]),
    }),
    v.description('Contains information about the hours of operation.'),
  ),
  v.metadata({ ref: 'HoursOfOperationConfig' }),
)

export type HoursOfOperationConfig = v.InferOutput<typeof HoursOfOperationConfigSchema>

export const InstanceIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'InstanceId' }),
)

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const CreateInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The identifier for the instance.')),
      ]),
      Arn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the instance.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateInstanceResponse' }),
)

export type CreateInstanceResponse = v.InferOutput<typeof CreateInstanceResponseSchema>

export const IntegrationAssociationIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'IntegrationAssociationId' }),
)

export type IntegrationAssociationId = v.InferOutput<typeof IntegrationAssociationIdSchema>

export const CreateIntegrationAssociationResponseSchema = v.pipe(
  v.partial(
    v.object({
      IntegrationAssociationId: v.intersect([
        IntegrationAssociationIdSchema,
        v.pipe(v.any(), v.description('The identifier for the integration association.')),
      ]),
      IntegrationAssociationArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateIntegrationAssociationResponse' }),
)

export type CreateIntegrationAssociationResponse = v.InferOutput<
  typeof CreateIntegrationAssociationResponseSchema
>

export const ParticipantTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ParticipantToken' }),
)

export type ParticipantToken = v.InferOutput<typeof ParticipantTokenSchema>

export const ISO8601DatetimeSchema = v.pipe(v.string(), v.metadata({ ref: 'ISO8601Datetime' }))

export type ISO8601Datetime = v.InferOutput<typeof ISO8601DatetimeSchema>

export const ParticipantTokenCredentialsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParticipantToken: v.intersect([
          ParticipantTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The token used by the chat participant to call <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a>. The participant token is valid for the lifetime of a chat participant. ',
            ),
          ),
        ]),
        Expiry: v.intersect([
          ISO8601DatetimeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The expiration of the token. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
            ),
          ),
        ]),
      }),
    ),
    v.description('The credentials used by the participant.'),
  ),
  v.metadata({ ref: 'ParticipantTokenCredentials' }),
)

export type ParticipantTokenCredentials = v.InferOutput<typeof ParticipantTokenCredentialsSchema>

export const ParticipantIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ParticipantId' }),
)

export type ParticipantId = v.InferOutput<typeof ParticipantIdSchema>

export const CreateParticipantResponseSchema = v.pipe(
  v.partial(
    v.object({
      ParticipantCredentials: v.intersect([
        ParticipantTokenCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token used by the chat participant to call <code>CreateParticipantConnection</code>. The participant token is valid for the lifetime of a chat participant.',
          ),
        ),
      ]),
      ParticipantId: v.intersect([
        ParticipantIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for a chat participant. The participantId for a chat participant is the same throughout the chat lifecycle.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateParticipantResponse' }),
)

export type CreateParticipantResponse = v.InferOutput<typeof CreateParticipantResponseSchema>

export const ParticipantRoleSchema = v.pipe(
  v.picklist(['AGENT', 'CUSTOMER', 'SYSTEM', 'CUSTOM_BOT']),
  v.metadata({ ref: 'ParticipantRole' }),
)

export type ParticipantRole = v.InferOutput<typeof ParticipantRoleSchema>

export const DisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DisplayName' }),
)

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const CreateQueueResponseSchema = v.pipe(
  v.partial(
    v.object({
      QueueArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the queue.')),
      ]),
      QueueId: v.intersect([
        QueueIdSchema,
        v.pipe(v.any(), v.description('The identifier for the queue.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateQueueResponse' }),
)

export type CreateQueueResponse = v.InferOutput<typeof CreateQueueResponseSchema>

export const OutboundCallerIdNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'OutboundCallerIdName' }),
)

export type OutboundCallerIdName = v.InferOutput<typeof OutboundCallerIdNameSchema>

export const CreateQuickConnectResponseSchema = v.pipe(
  v.partial(
    v.object({
      QuickConnectARN: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the quick connect. ')),
      ]),
      QuickConnectId: v.intersect([
        QuickConnectIdSchema,
        v.pipe(v.any(), v.description('The identifier for the quick connect. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateQuickConnectResponse' }),
)

export type CreateQuickConnectResponse = v.InferOutput<typeof CreateQuickConnectResponseSchema>

export const QuickConnectTypeSchema = v.pipe(
  v.picklist(['USER', 'QUEUE', 'PHONE_NUMBER']),
  v.metadata({ ref: 'QuickConnectType' }),
)

export type QuickConnectType = v.InferOutput<typeof QuickConnectTypeSchema>

export const UserIdSchema = v.pipe(v.string(), v.metadata({ ref: 'UserId' }))

export type UserId = v.InferOutput<typeof UserIdSchema>

export const UserQuickConnectConfigSchema = v.pipe(
  v.pipe(
    v.object({
      UserId: v.intersect([
        UserIdSchema,
        v.pipe(v.any(), v.description('The identifier of the user.')),
      ]),
      ContactFlowId: v.intersect([
        ContactFlowIdSchema,
        v.pipe(v.any(), v.description('The identifier of the flow.')),
      ]),
    }),
    v.description(
      'Contains information about the quick connect configuration settings for a user. The contact flow must be of type Transfer to Agent.',
    ),
  ),
  v.metadata({ ref: 'UserQuickConnectConfig' }),
)

export type UserQuickConnectConfig = v.InferOutput<typeof UserQuickConnectConfigSchema>

export const QueueQuickConnectConfigSchema = v.pipe(
  v.pipe(
    v.object({
      QueueId: v.intersect([
        QueueIdSchema,
        v.pipe(v.any(), v.description('The identifier for the queue.')),
      ]),
      ContactFlowId: v.intersect([
        ContactFlowIdSchema,
        v.pipe(v.any(), v.description('The identifier of the flow.')),
      ]),
    }),
    v.description(
      'Contains information about a queue for a quick connect. The flow must be of type Transfer to Queue.',
    ),
  ),
  v.metadata({ ref: 'QueueQuickConnectConfig' }),
)

export type QueueQuickConnectConfig = v.InferOutput<typeof QueueQuickConnectConfigSchema>

export const PhoneNumberSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\\+[1-9]\\d{1,14}$/)),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const PhoneNumberQuickConnectConfigSchema = v.pipe(
  v.pipe(
    v.object({
      PhoneNumber: v.intersect([
        PhoneNumberSchema,
        v.pipe(v.any(), v.description('The phone number in E.164 format.')),
      ]),
    }),
    v.description('Contains information about a phone number for a quick connect.'),
  ),
  v.metadata({ ref: 'PhoneNumberQuickConnectConfig' }),
)

export type PhoneNumberQuickConnectConfig = v.InferOutput<
  typeof PhoneNumberQuickConnectConfigSchema
>

export const RoutingProfileIdSchema = v.pipe(v.string(), v.metadata({ ref: 'RoutingProfileId' }))

export type RoutingProfileId = v.InferOutput<typeof RoutingProfileIdSchema>

export const CreateRoutingProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      RoutingProfileArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the routing profile.')),
      ]),
      RoutingProfileId: v.intersect([
        RoutingProfileIdSchema,
        v.pipe(v.any(), v.description('The identifier of the routing profile.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateRoutingProfileResponse' }),
)

export type CreateRoutingProfileResponse = v.InferOutput<typeof CreateRoutingProfileResponseSchema>

export const ConcurrencySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'Concurrency' }),
)

export type Concurrency = v.InferOutput<typeof ConcurrencySchema>

export const BehaviorTypeSchema = v.pipe(
  v.picklist(['ROUTE_CURRENT_CHANNEL_ONLY', 'ROUTE_ANY_CHANNEL']),
  v.metadata({ ref: 'BehaviorType' }),
)

export type BehaviorType = v.InferOutput<typeof BehaviorTypeSchema>

export const CrossChannelBehaviorSchema = v.pipe(
  v.pipe(
    v.object({
      BehaviorType: v.intersect([
        BehaviorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the other channels that can be routed to an agent handling their current channel.',
          ),
        ),
      ]),
    }),
    v.description(
      'Defines the cross-channel routing behavior that allows an agent working on a contact in one channel to be offered a contact from a different channel.',
    ),
  ),
  v.metadata({ ref: 'CrossChannelBehavior' }),
)

export type CrossChannelBehavior = v.InferOutput<typeof CrossChannelBehaviorSchema>

export const MediaConcurrencySchema = v.pipe(
  v.pipe(
    v.object({
      Channel: v.intersect([
        ChannelSchema,
        v.pipe(
          v.any(),
          v.description('The channels that agents can handle in the Contact Control Panel (CCP).'),
        ),
      ]),
      Concurrency: v.intersect([
        ConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of contacts an agent can have on a channel simultaneously.</p> <p>Valid Range for <code>VOICE</code>: Minimum value of 1. Maximum value of 1.</p> <p>Valid Range for <code>CHAT</code>: Minimum value of 1. Maximum value of 10.</p> <p>Valid Range for <code>TASK</code>: Minimum value of 1. Maximum value of 10.</p>',
          ),
        ),
      ]),
      CrossChannelBehavior: v.optional(
        v.intersect([
          CrossChannelBehaviorSchema,
          v.pipe(
            v.any(),
            v.description(
              'Defines the cross-channel routing behavior for each channel that is enabled for this Routing Profile. For example, this allows you to offer an agent a different contact from another channel when they are currently working with a contact from a Voice channel.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Contains information about which channels are supported, and how many contacts an agent can have on a channel simultaneously.',
    ),
  ),
  v.metadata({ ref: 'MediaConcurrency' }),
)

export type MediaConcurrency = v.InferOutput<typeof MediaConcurrencySchema>

export const RuleIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'RuleId' }),
)

export type RuleId = v.InferOutput<typeof RuleIdSchema>

export const CreateRuleResponseSchema = v.pipe(
  v.object({
    RuleArn: v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
    ]),
    RuleId: v.intersect([
      RuleIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the rule.')),
    ]),
  }),
  v.metadata({ ref: 'CreateRuleResponse' }),
)

export type CreateRuleResponse = v.InferOutput<typeof CreateRuleResponseSchema>

export const EventSourceNameSchema = v.pipe(
  v.picklist([
    'OnPostCallAnalysisAvailable',
    'OnRealTimeCallAnalysisAvailable',
    'OnPostChatAnalysisAvailable',
    'OnZendeskTicketCreate',
    'OnZendeskTicketStatusUpdate',
    'OnSalesforceCaseCreate',
  ]),
  v.metadata({ ref: 'EventSourceName' }),
)

export type EventSourceName = v.InferOutput<typeof EventSourceNameSchema>

export const ActionTypeSchema = v.pipe(
  v.picklist([
    'CREATE_TASK',
    'ASSIGN_CONTACT_CATEGORY',
    'GENERATE_EVENTBRIDGE_EVENT',
    'SEND_NOTIFICATION',
  ]),
  v.metadata({ ref: 'ActionType' }),
)

export type ActionType = v.InferOutput<typeof ActionTypeSchema>

export const TaskNameExpressionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'TaskNameExpression' }),
)

export type TaskNameExpression = v.InferOutput<typeof TaskNameExpressionSchema>

export const TaskDescriptionExpressionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'TaskDescriptionExpression' }),
)

export type TaskDescriptionExpression = v.InferOutput<typeof TaskDescriptionExpressionSchema>

export const ReferenceValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'ReferenceValue' }),
)

export type ReferenceValue = v.InferOutput<typeof ReferenceValueSchema>

export const ReferenceTypeSchema = v.pipe(
  v.picklist(['URL', 'ATTACHMENT', 'NUMBER', 'STRING', 'DATE', 'EMAIL']),
  v.metadata({ ref: 'ReferenceType' }),
)

export type ReferenceType = v.InferOutput<typeof ReferenceTypeSchema>

export const ReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      Value: v.intersect([
        ReferenceValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'A valid value for the reference. For example, for a URL reference, a formatted URL that is displayed to an agent in the Contact Control Panel (CCP).',
          ),
        ),
      ]),
      Type: v.intersect([
        ReferenceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the reference. <code>DATE</code> must be of type Epoch timestamp. ',
          ),
        ),
      ]),
    }),
    v.description(
      'Well-formed data on a contact, used by agents to complete a contact request. You can have up to 4,096 UTF-8 bytes across all references for a contact.',
    ),
  ),
  v.metadata({ ref: 'Reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const ContactReferencesSchema = v.pipe(
  v.record(v.string(), ReferenceSchema),
  v.metadata({ ref: 'ContactReferences' }),
)

export type ContactReferences = v.InferOutput<typeof ContactReferencesSchema>

export const TaskActionDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        TaskNameExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
          ),
        ),
      ]),
      Description: v.optional(
        v.intersect([
          TaskDescriptionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The description. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
            ),
          ),
        ]),
      ),
      ContactFlowId: v.intersect([
        ContactFlowIdSchema,
        v.pipe(v.any(), v.description('The identifier of the flow.')),
      ]),
      References: v.optional(
        v.intersect([
          ContactReferencesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the reference when the <code>referenceType</code> is <code>URL</code>. Otherwise, null. (Supports variable injection in the <code>Value</code> field.)',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information about the task action.'),
  ),
  v.metadata({ ref: 'TaskActionDefinition' }),
)

export type TaskActionDefinition = v.InferOutput<typeof TaskActionDefinitionSchema>

export const EventBridgeActionNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'EventBridgeActionName' }),
)

export type EventBridgeActionName = v.InferOutput<typeof EventBridgeActionNameSchema>

export const EventBridgeActionDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([EventBridgeActionNameSchema, v.pipe(v.any(), v.description('The name.'))]),
    }),
    v.description('The EventBridge action definition.'),
  ),
  v.metadata({ ref: 'EventBridgeActionDefinition' }),
)

export type EventBridgeActionDefinition = v.InferOutput<typeof EventBridgeActionDefinitionSchema>

export const AssignContactCategoryActionDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      '<p>This action must be set if <code>TriggerEventSource</code> is one of the following values: <code>OnPostCallAnalysisAvailable</code> | <code>OnRealTimeCallAnalysisAvailable</code> | <code>OnPostChatAnalysisAvailable</code>. Contact is categorized using the rule name.</p> <p> <code>RuleName</code> is used as <code>ContactCategory</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'AssignContactCategoryActionDefinition' }),
)

export type AssignContactCategoryActionDefinition = v.InferOutput<
  typeof AssignContactCategoryActionDefinitionSchema
>

export const NotificationDeliveryTypeSchema = v.pipe(
  v.literal('EMAIL'),
  v.metadata({ ref: 'NotificationDeliveryType' }),
)

export type NotificationDeliveryType = v.InferOutput<typeof NotificationDeliveryTypeSchema>

export const SubjectSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'Subject' }),
)

export type Subject = v.InferOutput<typeof SubjectSchema>

export const ContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Content' }),
)

export type Content = v.InferOutput<typeof ContentSchema>

export const NotificationContentTypeSchema = v.pipe(
  v.literal('PLAIN_TEXT'),
  v.metadata({ ref: 'NotificationContentType' }),
)

export type NotificationContentType = v.InferOutput<typeof NotificationContentTypeSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const UserTagMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'UserTagMap' }),
)

export type UserTagMap = v.InferOutput<typeof UserTagMapSchema>

export const UserIdListSchema = v.pipe(v.array(UserIdSchema), v.metadata({ ref: 'UserIdList' }))

export type UserIdList = v.InferOutput<typeof UserIdListSchema>

export const NotificationRecipientTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserTags: v.intersect([
          UserTagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }. Amazon Connect users with the specified tags will be notified.',
            ),
          ),
        ]),
        UserIds: v.intersect([
          UserIdListSchema,
          v.pipe(v.any(), v.description('A list of user IDs.')),
        ]),
      }),
    ),
    v.description('The type of notification recipient.'),
  ),
  v.metadata({ ref: 'NotificationRecipientType' }),
)

export type NotificationRecipientType = v.InferOutput<typeof NotificationRecipientTypeSchema>

export const SendNotificationActionDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      DeliveryMethod: v.intersect([
        NotificationDeliveryTypeSchema,
        v.pipe(v.any(), v.description('Notification delivery method.')),
      ]),
      Subject: v.optional(
        v.intersect([
          SubjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The subject of the email if the delivery method is <code>EMAIL</code>. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
            ),
          ),
        ]),
      ),
      Content: v.intersect([
        ContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'Notification content. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
          ),
        ),
      ]),
      ContentType: v.intersect([
        NotificationContentTypeSchema,
        v.pipe(v.any(), v.description('Content type format.')),
      ]),
      Recipient: v.intersect([
        NotificationRecipientTypeSchema,
        v.pipe(v.any(), v.description('Notification recipient.')),
      ]),
    }),
    v.description('Information about the send notification action.'),
  ),
  v.metadata({ ref: 'SendNotificationActionDefinition' }),
)

export type SendNotificationActionDefinition = v.InferOutput<
  typeof SendNotificationActionDefinitionSchema
>

export const RuleActionSchema = v.pipe(
  v.pipe(
    v.object({
      ActionType: v.intersect([
        ActionTypeSchema,
        v.pipe(v.any(), v.description('The type of action that creates a rule.')),
      ]),
      TaskAction: v.optional(
        v.intersect([
          TaskActionDefinitionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the task action. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
            ),
          ),
        ]),
      ),
      EventBridgeAction: v.optional(
        v.intersect([
          EventBridgeActionDefinitionSchema,
          v.pipe(v.any(), v.description('Information about the EventBridge action.')),
        ]),
      ),
      AssignContactCategoryAction: v.optional(
        v.intersect([
          AssignContactCategoryActionDefinitionSchema,
          v.pipe(v.any(), v.description('Information about the contact category action.')),
        ]),
      ),
      SendNotificationAction: v.optional(
        v.intersect([
          SendNotificationActionDefinitionSchema,
          v.pipe(v.any(), v.description('Information about the send notification action.')),
        ]),
      ),
    }),
    v.description('Information about the action to be performed when a rule is triggered.'),
  ),
  v.metadata({ ref: 'RuleAction' }),
)

export type RuleAction = v.InferOutput<typeof RuleActionSchema>

export const SecurityProfileIdSchema = v.pipe(v.string(), v.metadata({ ref: 'SecurityProfileId' }))

export type SecurityProfileId = v.InferOutput<typeof SecurityProfileIdSchema>

export const CreateSecurityProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      SecurityProfileId: v.intersect([
        SecurityProfileIdSchema,
        v.pipe(v.any(), v.description('The identifier for the security profle.')),
      ]),
      SecurityProfileArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the security profile.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSecurityProfileResponse' }),
)

export type CreateSecurityProfileResponse = v.InferOutput<
  typeof CreateSecurityProfileResponseSchema
>

export const SecurityProfilePermissionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'SecurityProfilePermission' }),
)

export type SecurityProfilePermission = v.InferOutput<typeof SecurityProfilePermissionSchema>

export const SecurityProfilePolicyValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'SecurityProfilePolicyValue' }),
)

export type SecurityProfilePolicyValue = v.InferOutput<typeof SecurityProfilePolicyValueSchema>

export const TagRestrictedResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagRestrictedResourceName' }),
)

export type TagRestrictedResourceName = v.InferOutput<typeof TagRestrictedResourceNameSchema>

export const TaskTemplateIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'TaskTemplateId' }),
)

export type TaskTemplateId = v.InferOutput<typeof TaskTemplateIdSchema>

export const TaskTemplateArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'TaskTemplateArn' }),
)

export type TaskTemplateArn = v.InferOutput<typeof TaskTemplateArnSchema>

export const CreateTaskTemplateResponseSchema = v.pipe(
  v.object({
    Id: v.intersect([
      TaskTemplateIdSchema,
      v.pipe(v.any(), v.description('The identifier of the task template resource.')),
    ]),
    Arn: v.intersect([
      TaskTemplateArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) for the task template resource.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateTaskTemplateResponse' }),
)

export type CreateTaskTemplateResponse = v.InferOutput<typeof CreateTaskTemplateResponseSchema>

export const TaskTemplateFieldNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'TaskTemplateFieldName' }),
)

export type TaskTemplateFieldName = v.InferOutput<typeof TaskTemplateFieldNameSchema>

export const TaskTemplateFieldIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          TaskTemplateFieldNameSchema,
          v.pipe(v.any(), v.description('The name of the task template field.')),
        ]),
      }),
    ),
    v.description('The identifier of the task template field.'),
  ),
  v.metadata({ ref: 'TaskTemplateFieldIdentifier' }),
)

export type TaskTemplateFieldIdentifier = v.InferOutput<typeof TaskTemplateFieldIdentifierSchema>

export const RequiredFieldInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          TaskTemplateFieldIdentifierSchema,
          v.pipe(v.any(), v.description('The unique identifier for the field.')),
        ]),
      }),
    ),
    v.description('Information about a required field.'),
  ),
  v.metadata({ ref: 'RequiredFieldInfo' }),
)

export type RequiredFieldInfo = v.InferOutput<typeof RequiredFieldInfoSchema>

export const RequiredTaskTemplateFieldsSchema = v.pipe(
  v.array(RequiredFieldInfoSchema),
  v.metadata({ ref: 'RequiredTaskTemplateFields' }),
)

export type RequiredTaskTemplateFields = v.InferOutput<typeof RequiredTaskTemplateFieldsSchema>

export const ReadOnlyFieldInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          TaskTemplateFieldIdentifierSchema,
          v.pipe(v.any(), v.description('Identifier of the read-only field.')),
        ]),
      }),
    ),
    v.description('Indicates a field that is read-only to an agent.'),
  ),
  v.metadata({ ref: 'ReadOnlyFieldInfo' }),
)

export type ReadOnlyFieldInfo = v.InferOutput<typeof ReadOnlyFieldInfoSchema>

export const ReadOnlyTaskTemplateFieldsSchema = v.pipe(
  v.array(ReadOnlyFieldInfoSchema),
  v.metadata({ ref: 'ReadOnlyTaskTemplateFields' }),
)

export type ReadOnlyTaskTemplateFields = v.InferOutput<typeof ReadOnlyTaskTemplateFieldsSchema>

export const InvisibleFieldInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          TaskTemplateFieldIdentifierSchema,
          v.pipe(v.any(), v.description('Identifier of the invisible field.')),
        ]),
      }),
    ),
    v.description('A field that is invisible to an agent.'),
  ),
  v.metadata({ ref: 'InvisibleFieldInfo' }),
)

export type InvisibleFieldInfo = v.InferOutput<typeof InvisibleFieldInfoSchema>

export const InvisibleTaskTemplateFieldsSchema = v.pipe(
  v.array(InvisibleFieldInfoSchema),
  v.metadata({ ref: 'InvisibleTaskTemplateFields' }),
)

export type InvisibleTaskTemplateFields = v.InferOutput<typeof InvisibleTaskTemplateFieldsSchema>

export const TaskTemplateFieldValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'TaskTemplateFieldValue' }),
)

export type TaskTemplateFieldValue = v.InferOutput<typeof TaskTemplateFieldValueSchema>

export const TaskTemplateDefaultFieldValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          TaskTemplateFieldIdentifierSchema,
          v.pipe(v.any(), v.description('Identifier of a field. ')),
        ]),
        DefaultValue: v.intersect([
          TaskTemplateFieldValueSchema,
          v.pipe(v.any(), v.description('Default value for the field.')),
        ]),
      }),
    ),
    v.description('Describes a default field and its corresponding value.'),
  ),
  v.metadata({ ref: 'TaskTemplateDefaultFieldValue' }),
)

export type TaskTemplateDefaultFieldValue = v.InferOutput<
  typeof TaskTemplateDefaultFieldValueSchema
>

export const TaskTemplateDefaultFieldValueListSchema = v.pipe(
  v.array(TaskTemplateDefaultFieldValueSchema),
  v.metadata({ ref: 'TaskTemplateDefaultFieldValueList' }),
)

export type TaskTemplateDefaultFieldValueList = v.InferOutput<
  typeof TaskTemplateDefaultFieldValueListSchema
>

export const TaskTemplateFieldDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'TaskTemplateFieldDescription' }),
)

export type TaskTemplateFieldDescription = v.InferOutput<typeof TaskTemplateFieldDescriptionSchema>

export const TaskTemplateFieldTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TaskTemplateFieldType' }),
)

export type TaskTemplateFieldType = v.InferOutput<typeof TaskTemplateFieldTypeSchema>

export const TaskTemplateSingleSelectOptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'TaskTemplateSingleSelectOption' }),
)

export type TaskTemplateSingleSelectOption = v.InferOutput<
  typeof TaskTemplateSingleSelectOptionSchema
>

export const SingleSelectOptionsSchema = v.pipe(
  v.array(TaskTemplateSingleSelectOptionSchema),
  v.metadata({ ref: 'SingleSelectOptions' }),
)

export type SingleSelectOptions = v.InferOutput<typeof SingleSelectOptionsSchema>

export const TaskTemplateFieldSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        TaskTemplateFieldIdentifierSchema,
        v.pipe(v.any(), v.description('The unique identifier for the field.')),
      ]),
      Description: v.optional(
        v.intersect([
          TaskTemplateFieldDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the field.')),
        ]),
      ),
      Type: v.optional(
        v.intersect([
          TaskTemplateFieldTypeSchema,
          v.pipe(v.any(), v.description('Indicates the type of field.')),
        ]),
      ),
      SingleSelectOptions: v.optional(
        v.intersect([
          SingleSelectOptionsSchema,
          v.pipe(v.any(), v.description('A list of options for a single select field.')),
        ]),
      ),
    }),
    v.description('Describes a single task template field.'),
  ),
  v.metadata({ ref: 'TaskTemplateField' }),
)

export type TaskTemplateField = v.InferOutput<typeof TaskTemplateFieldSchema>

export const PropertyValidationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PropertyValidationException' }),
)

export type PropertyValidationException = v.InferOutput<typeof PropertyValidationExceptionSchema>

export const TrafficDistributionGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)),
  v.metadata({ ref: 'TrafficDistributionGroupId' }),
)

export type TrafficDistributionGroupId = v.InferOutput<typeof TrafficDistributionGroupIdSchema>

export const TrafficDistributionGroupArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
    ),
  ),
  v.metadata({ ref: 'TrafficDistributionGroupArn' }),
)

export type TrafficDistributionGroupArn = v.InferOutput<typeof TrafficDistributionGroupArnSchema>

export const CreateTrafficDistributionGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        TrafficDistributionGroupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
          ),
        ),
      ]),
      Arn: v.intersect([
        TrafficDistributionGroupArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the traffic distribution group.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateTrafficDistributionGroupResponse' }),
)

export type CreateTrafficDistributionGroupResponse = v.InferOutput<
  typeof CreateTrafficDistributionGroupResponseSchema
>

export const ResourceNotReadyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotReadyException' }),
)

export type ResourceNotReadyException = v.InferOutput<typeof ResourceNotReadyExceptionSchema>

export const UseCaseIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'UseCaseId' }),
)

export type UseCaseId = v.InferOutput<typeof UseCaseIdSchema>

export const CreateUseCaseResponseSchema = v.pipe(
  v.partial(
    v.object({
      UseCaseId: v.intersect([
        UseCaseIdSchema,
        v.pipe(v.any(), v.description('The identifier of the use case.')),
      ]),
      UseCaseArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the use case.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateUseCaseResponse' }),
)

export type CreateUseCaseResponse = v.InferOutput<typeof CreateUseCaseResponseSchema>

export const CreateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserId: v.intersect([
        UserIdSchema,
        v.pipe(v.any(), v.description('The identifier of the user account.')),
      ]),
      UserArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user account.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateUserResponse' }),
)

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const AgentFirstNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'AgentFirstName' }),
)

export type AgentFirstName = v.InferOutput<typeof AgentFirstNameSchema>

export const AgentLastNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'AgentLastName' }),
)

export type AgentLastName = v.InferOutput<typeof AgentLastNameSchema>

export const EmailSchema = v.pipe(v.string(), v.metadata({ ref: 'Email' }))

export type Email = v.InferOutput<typeof EmailSchema>

export const PhoneTypeSchema = v.pipe(
  v.picklist(['SOFT_PHONE', 'DESK_PHONE']),
  v.metadata({ ref: 'PhoneType' }),
)

export type PhoneType = v.InferOutput<typeof PhoneTypeSchema>

export const AutoAcceptSchema = v.pipe(v.boolean(), v.metadata({ ref: 'AutoAccept' }))

export type AutoAccept = v.InferOutput<typeof AutoAcceptSchema>

export const AfterContactWorkTimeLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'AfterContactWorkTimeLimit' }),
)

export type AfterContactWorkTimeLimit = v.InferOutput<typeof AfterContactWorkTimeLimitSchema>

export const HierarchyGroupIdSchema = v.pipe(v.string(), v.metadata({ ref: 'HierarchyGroupId' }))

export type HierarchyGroupId = v.InferOutput<typeof HierarchyGroupIdSchema>

export const CreateUserHierarchyGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      HierarchyGroupId: v.intersect([
        HierarchyGroupIdSchema,
        v.pipe(v.any(), v.description('The identifier of the hierarchy group.')),
      ]),
      HierarchyGroupArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the hierarchy group. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateUserHierarchyGroupResponse' }),
)

export type CreateUserHierarchyGroupResponse = v.InferOutput<
  typeof CreateUserHierarchyGroupResponseSchema
>

export const VocabularyIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'VocabularyId' }),
)

export type VocabularyId = v.InferOutput<typeof VocabularyIdSchema>

export const VocabularyStateSchema = v.pipe(
  v.picklist(['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED', 'DELETE_IN_PROGRESS']),
  v.metadata({ ref: 'VocabularyState' }),
)

export type VocabularyState = v.InferOutput<typeof VocabularyStateSchema>

export const CreateVocabularyResponseSchema = v.pipe(
  v.object({
    VocabularyArn: v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the custom vocabulary.')),
    ]),
    VocabularyId: v.intersect([
      VocabularyIdSchema,
      v.pipe(v.any(), v.description('The identifier of the custom vocabulary.')),
    ]),
    State: v.intersect([
      VocabularyStateSchema,
      v.pipe(v.any(), v.description('The current state of the custom vocabulary.')),
    ]),
  }),
  v.metadata({ ref: 'CreateVocabularyResponse' }),
)

export type CreateVocabularyResponse = v.InferOutput<typeof CreateVocabularyResponseSchema>

export const DeleteContactFlowResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteContactFlowResponse' }),
)

export type DeleteContactFlowResponse = v.InferOutput<typeof DeleteContactFlowResponseSchema>

export const DeleteContactFlowModuleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteContactFlowModuleResponse' }),
)

export type DeleteContactFlowModuleResponse = v.InferOutput<
  typeof DeleteContactFlowModuleResponseSchema
>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const DeleteTaskTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTaskTemplateResponse' }),
)

export type DeleteTaskTemplateResponse = v.InferOutput<typeof DeleteTaskTemplateResponseSchema>

export const DeleteTrafficDistributionGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTrafficDistributionGroupResponse' }),
)

export type DeleteTrafficDistributionGroupResponse = v.InferOutput<
  typeof DeleteTrafficDistributionGroupResponseSchema
>

export const DeleteVocabularyResponseSchema = v.pipe(
  v.object({
    VocabularyArn: v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the custom vocabulary.')),
    ]),
    VocabularyId: v.intersect([
      VocabularyIdSchema,
      v.pipe(v.any(), v.description('The identifier of the custom vocabulary.')),
    ]),
    State: v.intersect([
      VocabularyStateSchema,
      v.pipe(v.any(), v.description('The current state of the custom vocabulary.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteVocabularyResponse' }),
)

export type DeleteVocabularyResponse = v.InferOutput<typeof DeleteVocabularyResponseSchema>

export const AgentStatusNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
  v.metadata({ ref: 'AgentStatusName' }),
)

export type AgentStatusName = v.InferOutput<typeof AgentStatusNameSchema>

export const AgentStatusDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  v.metadata({ ref: 'AgentStatusDescription' }),
)

export type AgentStatusDescription = v.InferOutput<typeof AgentStatusDescriptionSchema>

export const AgentStatusTypeSchema = v.pipe(
  v.picklist(['ROUTABLE', 'CUSTOM', 'OFFLINE']),
  v.metadata({ ref: 'AgentStatusType' }),
)

export type AgentStatusType = v.InferOutput<typeof AgentStatusTypeSchema>

export const AgentStatusOrderNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'AgentStatusOrderNumber' }),
)

export type AgentStatusOrderNumber = v.InferOutput<typeof AgentStatusOrderNumberSchema>

export const AgentStatusStateSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'AgentStatusState' }),
)

export type AgentStatusState = v.InferOutput<typeof AgentStatusStateSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const AgentStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AgentStatusARN: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the agent status.')),
        ]),
        AgentStatusId: v.intersect([
          AgentStatusIdSchema,
          v.pipe(v.any(), v.description('The identifier of the agent status.')),
        ]),
        Name: v.intersect([
          AgentStatusNameSchema,
          v.pipe(v.any(), v.description('The name of the agent status.')),
        ]),
        Description: v.intersect([
          AgentStatusDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the agent status.')),
        ]),
        Type: v.intersect([
          AgentStatusTypeSchema,
          v.pipe(v.any(), v.description('The type of agent status.')),
        ]),
        DisplayOrder: v.intersect([
          AgentStatusOrderNumberSchema,
          v.pipe(v.any(), v.description('The display order of the agent status.')),
        ]),
        State: v.intersect([
          AgentStatusStateSchema,
          v.pipe(v.any(), v.description('The state of the agent status.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about an agent status.'),
  ),
  v.metadata({ ref: 'AgentStatus' }),
)

export type AgentStatus = v.InferOutput<typeof AgentStatusSchema>

export const DescribeAgentStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      AgentStatus: v.intersect([
        AgentStatusSchema,
        v.pipe(v.any(), v.description('The agent status.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAgentStatusResponse' }),
)

export type DescribeAgentStatusResponse = v.InferOutput<typeof DescribeAgentStatusResponseSchema>

export const ContactIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ContactId' }),
)

export type ContactId = v.InferOutput<typeof ContactIdSchema>

export const ContactInitiationMethodSchema = v.pipe(
  v.picklist([
    'INBOUND',
    'OUTBOUND',
    'TRANSFER',
    'QUEUE_TRANSFER',
    'CALLBACK',
    'API',
    'DISCONNECT',
    'MONITOR',
  ]),
  v.metadata({ ref: 'ContactInitiationMethod' }),
)

export type ContactInitiationMethod = v.InferOutput<typeof ContactInitiationMethodSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const Timestamp2Schema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'timestamp' }),
)

export type Timestamp2 = v.InferOutput<typeof Timestamp2Schema>

export const QueueInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          QueueIdSchema,
          v.pipe(v.any(), v.description('The unique identifier for the queue.')),
        ]),
        EnqueueTimestamp: v.intersect([
          Timestamp2Schema,
          v.pipe(v.any(), v.description('The timestamp when the contact was added to the queue.')),
        ]),
      }),
    ),
    v.description('If this contact was queued, this contains information about the queue. '),
  ),
  v.metadata({ ref: 'QueueInfo' }),
)

export type QueueInfo = v.InferOutput<typeof QueueInfoSchema>

export const AgentResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'AgentResourceId' }),
)

export type AgentResourceId = v.InferOutput<typeof AgentResourceIdSchema>

export const AgentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          AgentResourceIdSchema,
          v.pipe(v.any(), v.description('The identifier of the agent who accepted the contact.')),
        ]),
        ConnectedToAgentTimestamp: v.intersect([
          Timestamp2Schema,
          v.pipe(
            v.any(),
            v.description('The timestamp when the contact was connected to the agent.'),
          ),
        ]),
      }),
    ),
    v.description('Information about the agent who accepted the contact.'),
  ),
  v.metadata({ ref: 'AgentInfo' }),
)

export type AgentInfo = v.InferOutput<typeof AgentInfoSchema>

export const WisdomInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SessionArn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Wisdom session.')),
        ]),
      }),
    ),
    v.description('Information about Amazon Connect Wisdom.'),
  ),
  v.metadata({ ref: 'WisdomInfo' }),
)

export type WisdomInfo = v.InferOutput<typeof WisdomInfoSchema>

export const ContactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the contact.')),
        ]),
        Id: v.intersect([
          ContactIdSchema,
          v.pipe(v.any(), v.description('The identifier for the contact.')),
        ]),
        InitialContactId: v.intersect([
          ContactIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this contact is related to other contacts, this is the ID of the initial contact.',
            ),
          ),
        ]),
        PreviousContactId: v.intersect([
          ContactIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this contact is not the first contact, this is the ID of the previous contact.',
            ),
          ),
        ]),
        InitiationMethod: v.intersect([
          ContactInitiationMethodSchema,
          v.pipe(v.any(), v.description('Indicates how the contact was initiated.')),
        ]),
        Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the contact.'))]),
        Description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the contact.')),
        ]),
        Channel: v.intersect([
          ChannelSchema,
          v.pipe(v.any(), v.description('How the contact reached your contact center.')),
        ]),
        QueueInfo: v.intersect([
          QueueInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this contact was queued, this contains information about the queue. ',
            ),
          ),
        ]),
        AgentInfo: v.intersect([
          AgentInfoSchema,
          v.pipe(v.any(), v.description('Information about the agent who accepted the contact.')),
        ]),
        InitiationTimestamp: v.intersect([
          Timestamp2Schema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time this contact was initiated, in UTC time. For <code>INBOUND</code>, this is when the contact arrived. For <code>OUTBOUND</code>, this is when the agent began dialing. For <code>CALLBACK</code>, this is when the callback contact was created. For <code>TRANSFER</code> and <code>QUEUE_TRANSFER</code>, this is when the transfer was initiated. For <code>API</code>, this is when the request arrived.',
            ),
          ),
        ]),
        DisconnectTimestamp: v.intersect([
          Timestamp2Schema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp when the customer endpoint disconnected from Amazon Connect.',
            ),
          ),
        ]),
        LastUpdateTimestamp: v.intersect([
          Timestamp2Schema,
          v.pipe(v.any(), v.description('The timestamp when contact was last updated.')),
        ]),
        ScheduledTimestamp: v.intersect([
          Timestamp2Schema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp, in Unix epoch time format, at which to start running the inbound flow. ',
            ),
          ),
        ]),
        RelatedContactId: v.intersect([
          ContactIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html#relatedcontactid">related</a> to this contact.',
            ),
          ),
        ]),
        WisdomInfo: v.intersect([
          WisdomInfoSchema,
          v.pipe(v.any(), v.description('Information about Amazon Connect Wisdom.')),
        ]),
      }),
    ),
    v.description('Contains information about a contact.'),
  ),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const DescribeContactResponseSchema = v.pipe(
  v.partial(
    v.object({
      Contact: v.intersect([
        ContactSchema,
        v.pipe(v.any(), v.description('Information about the contact.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeContactResponse' }),
)

export type DescribeContactResponse = v.InferOutput<typeof DescribeContactResponseSchema>

export const ContactFlowNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'ContactFlowName' }),
)

export type ContactFlowName = v.InferOutput<typeof ContactFlowNameSchema>

export const ContactFlowTypeSchema = v.pipe(
  v.picklist([
    'CONTACT_FLOW',
    'CUSTOMER_QUEUE',
    'CUSTOMER_HOLD',
    'CUSTOMER_WHISPER',
    'AGENT_HOLD',
    'AGENT_WHISPER',
    'OUTBOUND_WHISPER',
    'AGENT_TRANSFER',
    'QUEUE_TRANSFER',
  ]),
  v.metadata({ ref: 'ContactFlowType' }),
)

export type ContactFlowType = v.InferOutput<typeof ContactFlowTypeSchema>

export const ContactFlowStateSchema = v.pipe(
  v.picklist(['ACTIVE', 'ARCHIVED']),
  v.metadata({ ref: 'ContactFlowState' }),
)

export type ContactFlowState = v.InferOutput<typeof ContactFlowStateSchema>

export const ContactFlowDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ContactFlowDescription' }),
)

export type ContactFlowDescription = v.InferOutput<typeof ContactFlowDescriptionSchema>

export const ContactFlowContentSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ContactFlowContent' }),
)

export type ContactFlowContent = v.InferOutput<typeof ContactFlowContentSchema>

export const ContactFlowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the flow.')),
        ]),
        Id: v.intersect([
          ContactFlowIdSchema,
          v.pipe(v.any(), v.description('The identifier of the flow.')),
        ]),
        Name: v.intersect([
          ContactFlowNameSchema,
          v.pipe(v.any(), v.description('The name of the flow.')),
        ]),
        Type: v.intersect([
          ContactFlowTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
            ),
          ),
        ]),
        State: v.intersect([
          ContactFlowStateSchema,
          v.pipe(v.any(), v.description('The type of flow.')),
        ]),
        Description: v.intersect([
          ContactFlowDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the flow.')),
        ]),
        Content: v.intersect([
          ContactFlowContentSchema,
          v.pipe(v.any(), v.description('The content of the flow.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about a flow.'),
  ),
  v.metadata({ ref: 'ContactFlow' }),
)

export type ContactFlow = v.InferOutput<typeof ContactFlowSchema>

export const DescribeContactFlowResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactFlow: v.intersect([
        ContactFlowSchema,
        v.pipe(v.any(), v.description('Information about the flow.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeContactFlowResponse' }),
)

export type DescribeContactFlowResponse = v.InferOutput<typeof DescribeContactFlowResponseSchema>

export const ContactFlowNotPublishedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ContactFlowNotPublishedException' }),
)

export type ContactFlowNotPublishedException = v.InferOutput<
  typeof ContactFlowNotPublishedExceptionSchema
>

export const ContactFlowModuleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(127)),
  v.metadata({ ref: 'ContactFlowModuleName' }),
)

export type ContactFlowModuleName = v.InferOutput<typeof ContactFlowModuleNameSchema>

export const ContactFlowModuleContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256000)),
  v.metadata({ ref: 'ContactFlowModuleContent' }),
)

export type ContactFlowModuleContent = v.InferOutput<typeof ContactFlowModuleContentSchema>

export const ContactFlowModuleDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'ContactFlowModuleDescription' }),
)

export type ContactFlowModuleDescription = v.InferOutput<typeof ContactFlowModuleDescriptionSchema>

export const ContactFlowModuleStateSchema = v.pipe(
  v.picklist(['ACTIVE', 'ARCHIVED']),
  v.metadata({ ref: 'ContactFlowModuleState' }),
)

export type ContactFlowModuleState = v.InferOutput<typeof ContactFlowModuleStateSchema>

export const ContactFlowModuleStatusSchema = v.pipe(
  v.picklist(['PUBLISHED', 'SAVED']),
  v.metadata({ ref: 'ContactFlowModuleStatus' }),
)

export type ContactFlowModuleStatus = v.InferOutput<typeof ContactFlowModuleStatusSchema>

export const ContactFlowModuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN).')),
        ]),
        Id: v.intersect([
          ContactFlowModuleIdSchema,
          v.pipe(v.any(), v.description('The identifier of the flow module.')),
        ]),
        Name: v.intersect([
          ContactFlowModuleNameSchema,
          v.pipe(v.any(), v.description('The name of the flow module.')),
        ]),
        Content: v.intersect([
          ContactFlowModuleContentSchema,
          v.pipe(v.any(), v.description('The content of the flow module.')),
        ]),
        Description: v.intersect([
          ContactFlowModuleDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the flow module.')),
        ]),
        State: v.intersect([
          ContactFlowModuleStateSchema,
          v.pipe(v.any(), v.description('The type of flow module.')),
        ]),
        Status: v.intersect([
          ContactFlowModuleStatusSchema,
          v.pipe(v.any(), v.description('The status of the flow module.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about a flow module.'),
  ),
  v.metadata({ ref: 'ContactFlowModule' }),
)

export type ContactFlowModule = v.InferOutput<typeof ContactFlowModuleSchema>

export const DescribeContactFlowModuleResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactFlowModule: v.intersect([
        ContactFlowModuleSchema,
        v.pipe(v.any(), v.description('Information about the flow module.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeContactFlowModuleResponse' }),
)

export type DescribeContactFlowModuleResponse = v.InferOutput<
  typeof DescribeContactFlowModuleResponseSchema
>

export const CommonNameLength127Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
  v.metadata({ ref: 'CommonNameLength127' }),
)

export type CommonNameLength127 = v.InferOutput<typeof CommonNameLength127Schema>

export const HoursOfOperationDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  v.metadata({ ref: 'HoursOfOperationDescription' }),
)

export type HoursOfOperationDescription = v.InferOutput<typeof HoursOfOperationDescriptionSchema>

export const TimeZoneSchema = v.pipe(v.string(), v.metadata({ ref: 'TimeZone' }))

export type TimeZone = v.InferOutput<typeof TimeZoneSchema>

export const HoursOfOperationConfigListSchema = v.pipe(
  v.pipe(v.array(HoursOfOperationConfigSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'HoursOfOperationConfigList' }),
)

export type HoursOfOperationConfigList = v.InferOutput<typeof HoursOfOperationConfigListSchema>

export const HoursOfOperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HoursOfOperationId: v.intersect([
          HoursOfOperationIdSchema,
          v.pipe(v.any(), v.description('The identifier for the hours of operation.')),
        ]),
        HoursOfOperationArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) for the hours of operation.'),
          ),
        ]),
        Name: v.intersect([
          CommonNameLength127Schema,
          v.pipe(v.any(), v.description('The name for the hours of operation.')),
        ]),
        Description: v.intersect([
          HoursOfOperationDescriptionSchema,
          v.pipe(v.any(), v.description('The description for the hours of operation.')),
        ]),
        TimeZone: v.intersect([
          TimeZoneSchema,
          v.pipe(v.any(), v.description('The time zone for the hours of operation.')),
        ]),
        Config: v.intersect([
          HoursOfOperationConfigListSchema,
          v.pipe(v.any(), v.description('Configuration information for the hours of operation.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about of the hours of operation.'),
  ),
  v.metadata({ ref: 'HoursOfOperation' }),
)

export type HoursOfOperation = v.InferOutput<typeof HoursOfOperationSchema>

export const DescribeHoursOfOperationResponseSchema = v.pipe(
  v.partial(
    v.object({
      HoursOfOperation: v.intersect([
        HoursOfOperationSchema,
        v.pipe(v.any(), v.description('The hours of operation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeHoursOfOperationResponse' }),
)

export type DescribeHoursOfOperationResponse = v.InferOutput<
  typeof DescribeHoursOfOperationResponseSchema
>

export const DirectoryTypeSchema = v.pipe(
  v.picklist(['SAML', 'CONNECT_MANAGED', 'EXISTING_DIRECTORY']),
  v.metadata({ ref: 'DirectoryType' }),
)

export type DirectoryType = v.InferOutput<typeof DirectoryTypeSchema>

export const DirectoryAliasSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/),
    v.minCodePoints(1),
    v.maxCodePoints(45),
  ),
  v.metadata({ ref: 'DirectoryAlias' }),
)

export type DirectoryAlias = v.InferOutput<typeof DirectoryAliasSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const InstanceStatusSchema = v.pipe(
  v.picklist(['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED']),
  v.metadata({ ref: 'InstanceStatus' }),
)

export type InstanceStatus = v.InferOutput<typeof InstanceStatusSchema>

export const InstanceStatusReasonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Message: v.intersect([StringSchema, v.pipe(v.any(), v.description('The message.'))]),
      }),
    ),
    v.description('Relevant details why the instance was not successfully created.'),
  ),
  v.metadata({ ref: 'InstanceStatusReason' }),
)

export type InstanceStatusReason = v.InferOutput<typeof InstanceStatusReasonSchema>

export const InboundCallsEnabledSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'InboundCallsEnabled' }),
)

export type InboundCallsEnabled = v.InferOutput<typeof InboundCallsEnabledSchema>

export const OutboundCallsEnabledSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'OutboundCallsEnabled' }),
)

export type OutboundCallsEnabled = v.InferOutput<typeof OutboundCallsEnabledSchema>

export const InstanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          InstanceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
            ),
          ),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the instance.')),
        ]),
        IdentityManagementType: v.intersect([
          DirectoryTypeSchema,
          v.pipe(v.any(), v.description('The identity management type.')),
        ]),
        InstanceAlias: v.intersect([
          DirectoryAliasSchema,
          v.pipe(v.any(), v.description('The alias of instance.')),
        ]),
        CreatedTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the instance was created.')),
        ]),
        ServiceRole: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The service role of the instance.')),
        ]),
        InstanceStatus: v.intersect([
          InstanceStatusSchema,
          v.pipe(v.any(), v.description('The state of the instance.')),
        ]),
        StatusReason: v.intersect([
          InstanceStatusReasonSchema,
          v.pipe(
            v.any(),
            v.description('Relevant details why the instance was not successfully created. '),
          ),
        ]),
        InboundCallsEnabled: v.intersect([
          InboundCallsEnabledSchema,
          v.pipe(v.any(), v.description('Whether inbound calls are enabled.')),
        ]),
        OutboundCallsEnabled: v.intersect([
          OutboundCallsEnabledSchema,
          v.pipe(v.any(), v.description('Whether outbound calls are enabled.')),
        ]),
      }),
    ),
    v.description('The Amazon Connect instance.'),
  ),
  v.metadata({ ref: 'Instance' }),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const DescribeInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Instance: v.intersect([
        InstanceSchema,
        v.pipe(v.any(), v.description('The name of the instance.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeInstanceResponse' }),
)

export type DescribeInstanceResponse = v.InferOutput<typeof DescribeInstanceResponseSchema>

export const InstanceAttributeTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'InstanceAttributeType' }),
)

export type InstanceAttributeType = v.InferOutput<typeof InstanceAttributeTypeSchema>

export const InstanceAttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'InstanceAttributeValue' }),
)

export type InstanceAttributeValue = v.InferOutput<typeof InstanceAttributeValueSchema>

export const AttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AttributeType: v.intersect([
          InstanceAttributeTypeSchema,
          v.pipe(v.any(), v.description('The type of attribute.')),
        ]),
        Value: v.intersect([
          InstanceAttributeValueSchema,
          v.pipe(v.any(), v.description('The value of the attribute.')),
        ]),
      }),
    ),
    v.description('A toggle for an individual feature at the instance level.'),
  ),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const DescribeInstanceAttributeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attribute: v.intersect([
        AttributeSchema,
        v.pipe(v.any(), v.description('The type of attribute.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeInstanceAttributeResponse' }),
)

export type DescribeInstanceAttributeResponse = v.InferOutput<
  typeof DescribeInstanceAttributeResponseSchema
>

export const InstanceStorageConfigSchema = v.pipe(
  v.pipe(
    v.object({
      AssociationId: v.optional(
        v.intersect([
          AssociationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
            ),
          ),
        ]),
      ),
      StorageType: v.intersect([
        StorageTypeSchema,
        v.pipe(v.any(), v.description('A valid storage type.')),
      ]),
      S3Config: v.optional(
        v.intersect([
          S3ConfigSchema,
          v.pipe(v.any(), v.description('The S3 bucket configuration.')),
        ]),
      ),
      KinesisVideoStreamConfig: v.optional(
        v.intersect([
          KinesisVideoStreamConfigSchema,
          v.pipe(v.any(), v.description('The configuration of the Kinesis video stream.')),
        ]),
      ),
      KinesisStreamConfig: v.optional(
        v.intersect([
          KinesisStreamConfigSchema,
          v.pipe(v.any(), v.description('The configuration of the Kinesis data stream.')),
        ]),
      ),
      KinesisFirehoseConfig: v.optional(
        v.intersect([
          KinesisFirehoseConfigSchema,
          v.pipe(
            v.any(),
            v.description('The configuration of the Kinesis Firehose delivery stream.'),
          ),
        ]),
      ),
    }),
    v.description('The storage configuration for the instance.'),
  ),
  v.metadata({ ref: 'InstanceStorageConfig' }),
)

export type InstanceStorageConfig = v.InferOutput<typeof InstanceStorageConfigSchema>

export const DescribeInstanceStorageConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      StorageConfig: v.intersect([
        InstanceStorageConfigSchema,
        v.pipe(v.any(), v.description('A valid storage type.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeInstanceStorageConfigResponse' }),
)

export type DescribeInstanceStorageConfigResponse = v.InferOutput<
  typeof DescribeInstanceStorageConfigResponseSchema
>

export const PhoneNumberCountryCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'PhoneNumberCountryCode' }),
)

export type PhoneNumberCountryCode = v.InferOutput<typeof PhoneNumberCountryCodeSchema>

export const PhoneNumberTypeSchema = v.pipe(
  v.picklist(['TOLL_FREE', 'DID']),
  v.metadata({ ref: 'PhoneNumberType' }),
)

export type PhoneNumberType = v.InferOutput<typeof PhoneNumberTypeSchema>

export const PhoneNumberDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\W\S_]*/), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'PhoneNumberDescription' }),
)

export type PhoneNumberDescription = v.InferOutput<typeof PhoneNumberDescriptionSchema>

export const PhoneNumberWorkflowStatusSchema = v.pipe(
  v.picklist(['CLAIMED', 'IN_PROGRESS', 'FAILED']),
  v.metadata({ ref: 'PhoneNumberWorkflowStatus' }),
)

export type PhoneNumberWorkflowStatus = v.InferOutput<typeof PhoneNumberWorkflowStatusSchema>

export const PhoneNumberWorkflowMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\W\S_]*/), v.minCodePoints(0), v.maxCodePoints(255)),
  v.metadata({ ref: 'PhoneNumberWorkflowMessage' }),
)

export type PhoneNumberWorkflowMessage = v.InferOutput<typeof PhoneNumberWorkflowMessageSchema>

export const PhoneNumberStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          PhoneNumberWorkflowStatusSchema,
          v.pipe(v.any(), v.description('The status.')),
        ]),
        Message: v.intersect([
          PhoneNumberWorkflowMessageSchema,
          v.pipe(v.any(), v.description('The status message.')),
        ]),
      }),
    ),
    v.description(
      '<p>The status of the phone number.</p> <ul> <li> <p> <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation succeeded.</p> </li> <li> <p> <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at a later time to verify if the previous operation has completed.</p> </li> <li> <p> <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you have one day to retry claiming the phone number before the number is released back to the inventory for other customers to claim.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'PhoneNumberStatus' }),
)

export type PhoneNumberStatus = v.InferOutput<typeof PhoneNumberStatusSchema>

export const ClaimedPhoneNumberSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PhoneNumberId: v.intersect([
          PhoneNumberIdSchema,
          v.pipe(v.any(), v.description('A unique identifier for the phone number.')),
        ]),
        PhoneNumberArn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the phone number.')),
        ]),
        PhoneNumber: v.intersect([
          PhoneNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
            ),
          ),
        ]),
        PhoneNumberCountryCode: v.intersect([
          PhoneNumberCountryCodeSchema,
          v.pipe(v.any(), v.description('The ISO country code.')),
        ]),
        PhoneNumberType: v.intersect([
          PhoneNumberTypeSchema,
          v.pipe(v.any(), v.description('The type of phone number.')),
        ]),
        PhoneNumberDescription: v.intersect([
          PhoneNumberDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the phone number.')),
        ]),
        TargetArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
            ),
          ),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
        PhoneNumberStatus: v.intersect([
          PhoneNumberStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the phone number.</p> <ul> <li> <p> <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation succeeded.</p> </li> <li> <p> <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at a later time to verify if the previous operation has completed.</p> </li> <li> <p> <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you have one day to retry claiming the phone number before the number is released back to the inventory for other customers to claim.</p> </li> </ul> <note> <p>You will not be billed for the phone number during the 1-day period if number claiming fails. </p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a phone number that has been claimed to your Amazon Connect instance or traffic distribution group.',
    ),
  ),
  v.metadata({ ref: 'ClaimedPhoneNumberSummary' }),
)

export type ClaimedPhoneNumberSummary = v.InferOutput<typeof ClaimedPhoneNumberSummarySchema>

export const DescribePhoneNumberResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClaimedPhoneNumberSummary: v.intersect([
        ClaimedPhoneNumberSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            "Information about a phone number that's been claimed to your Amazon Connect instance or traffic distribution group.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePhoneNumberResponse' }),
)

export type DescribePhoneNumberResponse = v.InferOutput<typeof DescribePhoneNumberResponseSchema>

export const QueueDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  v.metadata({ ref: 'QueueDescription' }),
)

export type QueueDescription = v.InferOutput<typeof QueueDescriptionSchema>

export const OutboundCallerConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OutboundCallerIdName: v.intersect([
          OutboundCallerIdNameSchema,
          v.pipe(v.any(), v.description('The caller ID name.')),
        ]),
        OutboundCallerIdNumberId: v.intersect([
          PhoneNumberIdSchema,
          v.pipe(v.any(), v.description('The caller ID number.')),
        ]),
        OutboundFlowId: v.intersect([
          ContactFlowIdSchema,
          v.pipe(
            v.any(),
            v.description('The outbound whisper flow to be used during an outbound call.'),
          ),
        ]),
      }),
    ),
    v.description('The outbound caller ID name, number, and outbound whisper flow.'),
  ),
  v.metadata({ ref: 'OutboundCallerConfig' }),
)

export type OutboundCallerConfig = v.InferOutput<typeof OutboundCallerConfigSchema>

export const QueueMaxContactsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'QueueMaxContacts' }),
)

export type QueueMaxContacts = v.InferOutput<typeof QueueMaxContactsSchema>

export const QueueStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'QueueStatus' }),
)

export type QueueStatus = v.InferOutput<typeof QueueStatusSchema>

export const QueueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          CommonNameLength127Schema,
          v.pipe(v.any(), v.description('The name of the queue.')),
        ]),
        QueueArn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the queue.')),
        ]),
        QueueId: v.intersect([
          QueueIdSchema,
          v.pipe(v.any(), v.description('The identifier for the queue.')),
        ]),
        Description: v.intersect([
          QueueDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the queue.')),
        ]),
        OutboundCallerConfig: v.intersect([
          OutboundCallerConfigSchema,
          v.pipe(
            v.any(),
            v.description('The outbound caller ID name, number, and outbound whisper flow.'),
          ),
        ]),
        HoursOfOperationId: v.intersect([
          HoursOfOperationIdSchema,
          v.pipe(v.any(), v.description('The identifier for the hours of operation.')),
        ]),
        MaxContacts: v.intersect([
          QueueMaxContactsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of contacts that can be in the queue before it is considered full.',
            ),
          ),
        ]),
        Status: v.intersect([
          QueueStatusSchema,
          v.pipe(v.any(), v.description('The status of the queue.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about a queue.'),
  ),
  v.metadata({ ref: 'Queue' }),
)

export type Queue = v.InferOutput<typeof QueueSchema>

export const DescribeQueueResponseSchema = v.pipe(
  v.partial(
    v.object({
      Queue: v.intersect([QueueSchema, v.pipe(v.any(), v.description('The name of the queue.'))]),
    }),
  ),
  v.metadata({ ref: 'DescribeQueueResponse' }),
)

export type DescribeQueueResponse = v.InferOutput<typeof DescribeQueueResponseSchema>

export const QuickConnectNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
  v.metadata({ ref: 'QuickConnectName' }),
)

export type QuickConnectName = v.InferOutput<typeof QuickConnectNameSchema>

export const QuickConnectDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  v.metadata({ ref: 'QuickConnectDescription' }),
)

export type QuickConnectDescription = v.InferOutput<typeof QuickConnectDescriptionSchema>

export const QuickConnectConfigSchema = v.pipe(
  v.pipe(
    v.object({
      QuickConnectType: v.intersect([
        QuickConnectTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
          ),
        ),
      ]),
      UserConfig: v.optional(
        v.intersect([
          UserQuickConnectConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user configuration. This is required only if QuickConnectType is USER.',
            ),
          ),
        ]),
      ),
      QueueConfig: v.optional(
        v.intersect([
          QueueQuickConnectConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The queue configuration. This is required only if QuickConnectType is QUEUE.',
            ),
          ),
        ]),
      ),
      PhoneConfig: v.optional(
        v.intersect([
          PhoneNumberQuickConnectConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains configuration settings for a quick connect.'),
  ),
  v.metadata({ ref: 'QuickConnectConfig' }),
)

export type QuickConnectConfig = v.InferOutput<typeof QuickConnectConfigSchema>

export const QuickConnectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        QuickConnectARN: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the quick connect.')),
        ]),
        QuickConnectId: v.intersect([
          QuickConnectIdSchema,
          v.pipe(v.any(), v.description('The identifier for the quick connect.')),
        ]),
        Name: v.intersect([
          QuickConnectNameSchema,
          v.pipe(v.any(), v.description('The name of the quick connect.')),
        ]),
        Description: v.intersect([
          QuickConnectDescriptionSchema,
          v.pipe(v.any(), v.description('The description.')),
        ]),
        QuickConnectConfig: v.intersect([
          QuickConnectConfigSchema,
          v.pipe(v.any(), v.description('Contains information about the quick connect.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about a quick connect.'),
  ),
  v.metadata({ ref: 'QuickConnect' }),
)

export type QuickConnect = v.InferOutput<typeof QuickConnectSchema>

export const DescribeQuickConnectResponseSchema = v.pipe(
  v.partial(
    v.object({
      QuickConnect: v.intersect([
        QuickConnectSchema,
        v.pipe(v.any(), v.description('Information about the quick connect.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeQuickConnectResponse' }),
)

export type DescribeQuickConnectResponse = v.InferOutput<typeof DescribeQuickConnectResponseSchema>

export const RoutingProfileNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
  v.metadata({ ref: 'RoutingProfileName' }),
)

export type RoutingProfileName = v.InferOutput<typeof RoutingProfileNameSchema>

export const RoutingProfileDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  v.metadata({ ref: 'RoutingProfileDescription' }),
)

export type RoutingProfileDescription = v.InferOutput<typeof RoutingProfileDescriptionSchema>

export const MediaConcurrenciesSchema = v.pipe(
  v.array(MediaConcurrencySchema),
  v.metadata({ ref: 'MediaConcurrencies' }),
)

export type MediaConcurrencies = v.InferOutput<typeof MediaConcurrenciesSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const RoutingProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InstanceId: v.intersect([
          InstanceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
            ),
          ),
        ]),
        Name: v.intersect([
          RoutingProfileNameSchema,
          v.pipe(v.any(), v.description('The name of the routing profile.')),
        ]),
        RoutingProfileArn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the routing profile.')),
        ]),
        RoutingProfileId: v.intersect([
          RoutingProfileIdSchema,
          v.pipe(v.any(), v.description('The identifier of the routing profile.')),
        ]),
        Description: v.intersect([
          RoutingProfileDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the routing profile.')),
        ]),
        MediaConcurrencies: v.intersect([
          MediaConcurrenciesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The channels agents can handle in the Contact Control Panel (CCP) for this routing profile.',
            ),
          ),
        ]),
        DefaultOutboundQueueId: v.intersect([
          QueueIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the default outbound queue for this routing profile.'),
          ),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
        NumberOfAssociatedQueues: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The number of associated queues in routing profile.')),
        ]),
        NumberOfAssociatedUsers: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The number of associated users in routing profile.')),
        ]),
      }),
    ),
    v.description('Contains information about a routing profile.'),
  ),
  v.metadata({ ref: 'RoutingProfile' }),
)

export type RoutingProfile = v.InferOutput<typeof RoutingProfileSchema>

export const DescribeRoutingProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      RoutingProfile: v.intersect([
        RoutingProfileSchema,
        v.pipe(v.any(), v.description('The routing profile.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRoutingProfileResponse' }),
)

export type DescribeRoutingProfileResponse = v.InferOutput<
  typeof DescribeRoutingProfileResponseSchema
>

export const RuleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z._-]+/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'RuleName' }),
)

export type RuleName = v.InferOutput<typeof RuleNameSchema>

export const RuleTriggerEventSourceSchema = v.pipe(
  v.pipe(
    v.object({
      EventSourceName: v.intersect([
        EventSourceNameSchema,
        v.pipe(v.any(), v.description('The name of the event source.')),
      ]),
      IntegrationAssociationId: v.optional(
        v.intersect([
          IntegrationAssociationIdSchema,
          v.pipe(v.any(), v.description('The identifier for the integration association.')),
        ]),
      ),
    }),
    v.description(
      'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
    ),
  ),
  v.metadata({ ref: 'RuleTriggerEventSource' }),
)

export type RuleTriggerEventSource = v.InferOutput<typeof RuleTriggerEventSourceSchema>

export const RuleFunctionSchema = v.pipe(v.string(), v.metadata({ ref: 'RuleFunction' }))

export type RuleFunction = v.InferOutput<typeof RuleFunctionSchema>

export const RuleActionsSchema = v.pipe(
  v.array(RuleActionSchema),
  v.metadata({ ref: 'RuleActions' }),
)

export type RuleActions = v.InferOutput<typeof RuleActionsSchema>

export const RulePublishStatusSchema = v.pipe(
  v.picklist(['DRAFT', 'PUBLISHED']),
  v.metadata({ ref: 'RulePublishStatus' }),
)

export type RulePublishStatus = v.InferOutput<typeof RulePublishStatusSchema>

export const RuleSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
      RuleId: v.intersect([
        RuleIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the rule.')),
      ]),
      RuleArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
      ]),
      TriggerEventSource: v.intersect([
        RuleTriggerEventSourceSchema,
        v.pipe(v.any(), v.description('The event source to trigger the rule.')),
      ]),
      Function: v.intersect([
        RuleFunctionSchema,
        v.pipe(v.any(), v.description('The conditions of the rule.')),
      ]),
      Actions: v.intersect([
        RuleActionsSchema,
        v.pipe(v.any(), v.description('A list of actions to be run when the rule is triggered.')),
      ]),
      PublishStatus: v.intersect([
        RulePublishStatusSchema,
        v.pipe(v.any(), v.description('The publish status of the rule.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp for when the rule was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp for the when the rule was last updated.')),
      ]),
      LastUpdatedBy: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who last updated the rule.'),
        ),
      ]),
      Tags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information about a rule.'),
  ),
  v.metadata({ ref: 'Rule' }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const DescribeRuleResponseSchema = v.pipe(
  v.object({
    Rule: v.intersect([RuleSchema, v.pipe(v.any(), v.description('Information about the rule.'))]),
  }),
  v.metadata({ ref: 'DescribeRuleResponse' }),
)

export type DescribeRuleResponse = v.InferOutput<typeof DescribeRuleResponseSchema>

export const SecurityProfileNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SecurityProfileName' }),
)

export type SecurityProfileName = v.InferOutput<typeof SecurityProfileNameSchema>

export const SecurityProfileDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(250)),
  v.metadata({ ref: 'SecurityProfileDescription' }),
)

export type SecurityProfileDescription = v.InferOutput<typeof SecurityProfileDescriptionSchema>

export const AllowedAccessControlTagsSchema = v.pipe(
  v.record(v.string(), SecurityProfilePolicyValueSchema),
  v.metadata({ ref: 'AllowedAccessControlTags' }),
)

export type AllowedAccessControlTags = v.InferOutput<typeof AllowedAccessControlTagsSchema>

export const TagRestrictedResourceListSchema = v.pipe(
  v.pipe(v.array(TagRestrictedResourceNameSchema), v.maxLength(10)),
  v.metadata({ ref: 'TagRestrictedResourceList' }),
)

export type TagRestrictedResourceList = v.InferOutput<typeof TagRestrictedResourceListSchema>

export const SecurityProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          SecurityProfileIdSchema,
          v.pipe(v.any(), v.description('The identifier for the security profile.')),
        ]),
        OrganizationResourceId: v.intersect([
          InstanceIdSchema,
          v.pipe(
            v.any(),
            v.description('The organization resource identifier for the security profile.'),
          ),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) for the secruity profile.'),
          ),
        ]),
        SecurityProfileName: v.intersect([
          SecurityProfileNameSchema,
          v.pipe(v.any(), v.description('The name for the security profile.')),
        ]),
        Description: v.intersect([
          SecurityProfileDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the security profile.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
        AllowedAccessControlTags: v.intersect([
          AllowedAccessControlTagsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
            ),
          ),
        ]),
        TagRestrictedResources: v.intersect([
          TagRestrictedResourceListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about a security profile.'),
  ),
  v.metadata({ ref: 'SecurityProfile' }),
)

export type SecurityProfile = v.InferOutput<typeof SecurityProfileSchema>

export const DescribeSecurityProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      SecurityProfile: v.intersect([
        SecurityProfileSchema,
        v.pipe(v.any(), v.description('The security profile.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSecurityProfileResponse' }),
)

export type DescribeSecurityProfileResponse = v.InferOutput<
  typeof DescribeSecurityProfileResponseSchema
>

export const Name128Schema = v.pipe(
  v.pipe(v.string(), v.regex(/(^[\S].*[\S]$)|(^[\S]$)/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'Name128' }),
)

export type Name128 = v.InferOutput<typeof Name128Schema>

export const Description250Schema = v.pipe(
  v.pipe(v.string(), v.regex(/(^[\S].*[\S]$)|(^[\S]$)/), v.minCodePoints(1), v.maxCodePoints(250)),
  v.metadata({ ref: 'Description250' }),
)

export type Description250 = v.InferOutput<typeof Description250Schema>

export const InstanceArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9-]{1}:[0-9]{1,20}:instance\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
    ),
  ),
  v.metadata({ ref: 'InstanceArn' }),
)

export type InstanceArn = v.InferOutput<typeof InstanceArnSchema>

export const TrafficDistributionGroupStatusSchema = v.pipe(
  v.picklist([
    'CREATION_IN_PROGRESS',
    'ACTIVE',
    'CREATION_FAILED',
    'PENDING_DELETION',
    'DELETION_FAILED',
    'UPDATE_IN_PROGRESS',
  ]),
  v.metadata({ ref: 'TrafficDistributionGroupStatus' }),
)

export type TrafficDistributionGroupStatus = v.InferOutput<
  typeof TrafficDistributionGroupStatusSchema
>

export const TrafficDistributionGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          TrafficDistributionGroupIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
            ),
          ),
        ]),
        Arn: v.intersect([
          TrafficDistributionGroupArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the traffic distribution group.'),
          ),
        ]),
        Name: v.intersect([
          Name128Schema,
          v.pipe(v.any(), v.description('The name of the traffic distribution group.')),
        ]),
        Description: v.intersect([
          Description250Schema,
          v.pipe(v.any(), v.description('The description of the traffic distribution group.')),
        ]),
        InstanceArn: v.intersect([
          InstanceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN).')),
        ]),
        Status: v.intersect([
          TrafficDistributionGroupStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the traffic distribution group.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>ACTIVE</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has succeeded.</p> </li> <li> <p> <code>CREATION_FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>PENDING_DELETION</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>DELETION_FAILED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdateTrafficDistributionGroup.html">UpdateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> </ul>',
            ),
          ),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a traffic distribution group.'),
  ),
  v.metadata({ ref: 'TrafficDistributionGroup' }),
)

export type TrafficDistributionGroup = v.InferOutput<typeof TrafficDistributionGroupSchema>

export const DescribeTrafficDistributionGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      TrafficDistributionGroup: v.intersect([
        TrafficDistributionGroupSchema,
        v.pipe(v.any(), v.description('Information about the traffic distribution group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeTrafficDistributionGroupResponse' }),
)

export type DescribeTrafficDistributionGroupResponse = v.InferOutput<
  typeof DescribeTrafficDistributionGroupResponseSchema
>

export const AgentUsernameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'AgentUsername' }),
)

export type AgentUsername = v.InferOutput<typeof AgentUsernameSchema>

export const UserIdentityInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FirstName: v.intersect([
          AgentFirstNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
            ),
          ),
        ]),
        LastName: v.intersect([
          AgentLastNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
            ),
          ),
        ]),
        Email: v.intersect([
          EmailSchema,
          v.pipe(
            v.any(),
            v.description(
              'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
            ),
          ),
        ]),
        SecondaryEmail: v.intersect([
          EmailSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
            ),
          ),
        ]),
        Mobile: v.intersect([
          PhoneNumberSchema,
          v.pipe(v.any(), v.description("The user's mobile number.")),
        ]),
      }),
    ),
    v.description('Contains information about the identity of a user.'),
  ),
  v.metadata({ ref: 'UserIdentityInfo' }),
)

export type UserIdentityInfo = v.InferOutput<typeof UserIdentityInfoSchema>

export const UserPhoneConfigSchema = v.pipe(
  v.pipe(
    v.object({
      PhoneType: v.intersect([PhoneTypeSchema, v.pipe(v.any(), v.description('The phone type.'))]),
      AutoAccept: v.optional(
        v.intersect([AutoAcceptSchema, v.pipe(v.any(), v.description('The Auto accept setting.'))]),
      ),
      AfterContactWorkTimeLimit: v.optional(
        v.intersect([
          AfterContactWorkTimeLimitSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
            ),
          ),
        ]),
      ),
      DeskPhoneNumber: v.optional(
        v.intersect([
          PhoneNumberSchema,
          v.pipe(v.any(), v.description("The phone number for the user's desk phone.")),
        ]),
      ),
    }),
    v.description('Contains information about the phone configuration settings for a user.'),
  ),
  v.metadata({ ref: 'UserPhoneConfig' }),
)

export type UserPhoneConfig = v.InferOutput<typeof UserPhoneConfigSchema>

export const DirectoryUserIdSchema = v.pipe(v.string(), v.metadata({ ref: 'DirectoryUserId' }))

export type DirectoryUserId = v.InferOutput<typeof DirectoryUserIdSchema>

export const SecurityProfileIdsSchema = v.pipe(
  v.pipe(v.array(SecurityProfileIdSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'SecurityProfileIds' }),
)

export type SecurityProfileIds = v.InferOutput<typeof SecurityProfileIdsSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          UserIdSchema,
          v.pipe(v.any(), v.description('The identifier of the user account.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user account.')),
        ]),
        Username: v.intersect([
          AgentUsernameSchema,
          v.pipe(v.any(), v.description('The user name assigned to the user account.')),
        ]),
        IdentityInfo: v.intersect([
          UserIdentityInfoSchema,
          v.pipe(v.any(), v.description('Information about the user identity.')),
        ]),
        PhoneConfig: v.intersect([
          UserPhoneConfigSchema,
          v.pipe(v.any(), v.description('Information about the phone configuration for the user.')),
        ]),
        DirectoryUserId: v.intersect([
          DirectoryUserIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the user account in the directory used for identity management.',
            ),
          ),
        ]),
        SecurityProfileIds: v.intersect([
          SecurityProfileIdsSchema,
          v.pipe(v.any(), v.description('The identifiers of the security profiles for the user.')),
        ]),
        RoutingProfileId: v.intersect([
          RoutingProfileIdSchema,
          v.pipe(v.any(), v.description('The identifier of the routing profile for the user.')),
        ]),
        HierarchyGroupId: v.intersect([
          HierarchyGroupIdSchema,
          v.pipe(v.any(), v.description('The identifier of the hierarchy group for the user.')),
        ]),
        Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags.'))]),
      }),
    ),
    v.description('Contains information about a user account for an Amazon Connect instance.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const DescribeUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([
        UserSchema,
        v.pipe(
          v.any(),
          v.description('Information about the user account and configuration settings.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUserResponse' }),
)

export type DescribeUserResponse = v.InferOutput<typeof DescribeUserResponseSchema>

export const HierarchyGroupNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'HierarchyGroupName' }),
)

export type HierarchyGroupName = v.InferOutput<typeof HierarchyGroupNameSchema>

export const HierarchyLevelIdSchema = v.pipe(v.string(), v.metadata({ ref: 'HierarchyLevelId' }))

export type HierarchyLevelId = v.InferOutput<typeof HierarchyLevelIdSchema>

export const HierarchyGroupSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          HierarchyGroupIdSchema,
          v.pipe(v.any(), v.description('The identifier of the hierarchy group.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the hierarchy group.')),
        ]),
        Name: v.intersect([
          HierarchyGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the hierarchy group.')),
        ]),
      }),
    ),
    v.description('Contains summary information about a hierarchy group.'),
  ),
  v.metadata({ ref: 'HierarchyGroupSummary' }),
)

export type HierarchyGroupSummary = v.InferOutput<typeof HierarchyGroupSummarySchema>

export const HierarchyPathSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LevelOne: v.intersect([
          HierarchyGroupSummarySchema,
          v.pipe(v.any(), v.description('Information about level one.')),
        ]),
        LevelTwo: v.intersect([
          HierarchyGroupSummarySchema,
          v.pipe(v.any(), v.description('Information about level two.')),
        ]),
        LevelThree: v.intersect([
          HierarchyGroupSummarySchema,
          v.pipe(v.any(), v.description('Information about level three.')),
        ]),
        LevelFour: v.intersect([
          HierarchyGroupSummarySchema,
          v.pipe(v.any(), v.description('Information about level four.')),
        ]),
        LevelFive: v.intersect([
          HierarchyGroupSummarySchema,
          v.pipe(v.any(), v.description('Information about level five.')),
        ]),
      }),
    ),
    v.description('Contains information about the levels of a hierarchy group.'),
  ),
  v.metadata({ ref: 'HierarchyPath' }),
)

export type HierarchyPath = v.InferOutput<typeof HierarchyPathSchema>

export const HierarchyGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          HierarchyGroupIdSchema,
          v.pipe(v.any(), v.description('The identifier of the hierarchy group.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the hierarchy group.')),
        ]),
        Name: v.intersect([
          HierarchyGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the hierarchy group.')),
        ]),
        LevelId: v.intersect([
          HierarchyLevelIdSchema,
          v.pipe(v.any(), v.description('The identifier of the level in the hierarchy group.')),
        ]),
        HierarchyPath: v.intersect([
          HierarchyPathSchema,
          v.pipe(v.any(), v.description('Information about the levels in the hierarchy group.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about a hierarchy group.'),
  ),
  v.metadata({ ref: 'HierarchyGroup' }),
)

export type HierarchyGroup = v.InferOutput<typeof HierarchyGroupSchema>

export const DescribeUserHierarchyGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      HierarchyGroup: v.intersect([
        HierarchyGroupSchema,
        v.pipe(v.any(), v.description('Information about the hierarchy group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUserHierarchyGroupResponse' }),
)

export type DescribeUserHierarchyGroupResponse = v.InferOutput<
  typeof DescribeUserHierarchyGroupResponseSchema
>

export const HierarchyLevelNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'HierarchyLevelName' }),
)

export type HierarchyLevelName = v.InferOutput<typeof HierarchyLevelNameSchema>

export const HierarchyLevelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          HierarchyLevelIdSchema,
          v.pipe(v.any(), v.description('The identifier of the hierarchy level.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the hierarchy level.')),
        ]),
        Name: v.intersect([
          HierarchyLevelNameSchema,
          v.pipe(v.any(), v.description('The name of the hierarchy level.')),
        ]),
      }),
    ),
    v.description('Contains information about a hierarchy level.'),
  ),
  v.metadata({ ref: 'HierarchyLevel' }),
)

export type HierarchyLevel = v.InferOutput<typeof HierarchyLevelSchema>

export const HierarchyStructureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LevelOne: v.intersect([
          HierarchyLevelSchema,
          v.pipe(v.any(), v.description('Information about level one.')),
        ]),
        LevelTwo: v.intersect([
          HierarchyLevelSchema,
          v.pipe(v.any(), v.description('Information about level two.')),
        ]),
        LevelThree: v.intersect([
          HierarchyLevelSchema,
          v.pipe(v.any(), v.description('Information about level three.')),
        ]),
        LevelFour: v.intersect([
          HierarchyLevelSchema,
          v.pipe(v.any(), v.description('Information about level four.')),
        ]),
        LevelFive: v.intersect([
          HierarchyLevelSchema,
          v.pipe(v.any(), v.description('Information about level five.')),
        ]),
      }),
    ),
    v.description('Contains information about a hierarchy structure.'),
  ),
  v.metadata({ ref: 'HierarchyStructure' }),
)

export type HierarchyStructure = v.InferOutput<typeof HierarchyStructureSchema>

export const DescribeUserHierarchyStructureResponseSchema = v.pipe(
  v.partial(
    v.object({
      HierarchyStructure: v.intersect([
        HierarchyStructureSchema,
        v.pipe(v.any(), v.description('Information about the hierarchy structure.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUserHierarchyStructureResponse' }),
)

export type DescribeUserHierarchyStructureResponse = v.InferOutput<
  typeof DescribeUserHierarchyStructureResponseSchema
>

export const VocabularyNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z._-]+/), v.minCodePoints(1), v.maxCodePoints(140)),
  v.metadata({ ref: 'VocabularyName' }),
)

export type VocabularyName = v.InferOutput<typeof VocabularyNameSchema>

export const VocabularyLanguageCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'VocabularyLanguageCode' }),
)

export type VocabularyLanguageCode = v.InferOutput<typeof VocabularyLanguageCodeSchema>

export const VocabularyLastModifiedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'VocabularyLastModifiedTime' }),
)

export type VocabularyLastModifiedTime = v.InferOutput<typeof VocabularyLastModifiedTimeSchema>

export const VocabularyFailureReasonSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'VocabularyFailureReason' }),
)

export type VocabularyFailureReason = v.InferOutput<typeof VocabularyFailureReasonSchema>

export const VocabularyContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60000)),
  v.metadata({ ref: 'VocabularyContent' }),
)

export type VocabularyContent = v.InferOutput<typeof VocabularyContentSchema>

export const VocabularySchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        VocabularyNameSchema,
        v.pipe(v.any(), v.description('A unique name of the custom vocabulary.')),
      ]),
      Id: v.intersect([
        VocabularyIdSchema,
        v.pipe(v.any(), v.description('The identifier of the custom vocabulary.')),
      ]),
      Arn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the custom vocabulary.')),
      ]),
      LanguageCode: v.intersect([
        VocabularyLanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          ),
        ),
      ]),
      State: v.intersect([
        VocabularyStateSchema,
        v.pipe(v.any(), v.description('The current state of the custom vocabulary.')),
      ]),
      LastModifiedTime: v.intersect([
        VocabularyLastModifiedTimeSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the custom vocabulary was last modified.'),
        ),
      ]),
      FailureReason: v.optional(
        v.intersect([
          VocabularyFailureReasonSchema,
          v.pipe(v.any(), v.description('The reason why the custom vocabulary was not created.')),
        ]),
      ),
      Content: v.optional(
        v.intersect([
          VocabularyContentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
            ),
          ),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains information about a custom vocabulary.'),
  ),
  v.metadata({ ref: 'Vocabulary' }),
)

export type Vocabulary = v.InferOutput<typeof VocabularySchema>

export const DescribeVocabularyResponseSchema = v.pipe(
  v.object({
    Vocabulary: v.intersect([
      VocabularySchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of specific words that you want Contact Lens for Amazon Connect to recognize in your audio input. They are generally domain-specific words and phrases, words that Contact Lens is not recognizing, or proper nouns.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeVocabularyResponse' }),
)

export type DescribeVocabularyResponse = v.InferOutput<typeof DescribeVocabularyResponseSchema>

export const DismissUserContactResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DismissUserContactResponse' }),
)

export type DismissUserContactResponse = v.InferOutput<typeof DismissUserContactResponseSchema>

export const AttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32767)),
  v.metadata({ ref: 'AttributeValue' }),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const AttributesSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'Attributes' }),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const GetContactAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        AttributesSchema,
        v.pipe(v.any(), v.description('Information about the attributes.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetContactAttributesResponse' }),
)

export type GetContactAttributesResponse = v.InferOutput<typeof GetContactAttributesResponseSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const QueueReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          QueueIdSchema,
          v.pipe(v.any(), v.description('The identifier of the queue.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the queue.')),
        ]),
      }),
    ),
    v.description('Contains information about a queue resource for which metrics are returned.'),
  ),
  v.metadata({ ref: 'QueueReference' }),
)

export type QueueReference = v.InferOutput<typeof QueueReferenceSchema>

export const RoutingProfileReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          RoutingProfileIdSchema,
          v.pipe(v.any(), v.description('The identifier of the routing profile.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the routing profile.')),
        ]),
      }),
    ),
    v.description('Information about the routing profile assigned to the user.'),
  ),
  v.metadata({ ref: 'RoutingProfileReference' }),
)

export type RoutingProfileReference = v.InferOutput<typeof RoutingProfileReferenceSchema>

export const DimensionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Queue: v.intersect([
          QueueReferenceSchema,
          v.pipe(
            v.any(),
            v.description('Information about the queue for which metrics are returned.'),
          ),
        ]),
        Channel: v.intersect([
          ChannelSchema,
          v.pipe(v.any(), v.description('The channel used for grouping and filters.')),
        ]),
        RoutingProfile: RoutingProfileReferenceSchema,
      }),
    ),
    v.description('Contains information about the dimensions for a set of metrics.'),
  ),
  v.metadata({ ref: 'Dimensions' }),
)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const CurrentMetricNameSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The current metric names.'),
  ),
  v.metadata({ ref: 'CurrentMetricName' }),
)

export type CurrentMetricName = v.InferOutput<typeof CurrentMetricNameSchema>

export const UnitSchema = v.pipe(
  v.picklist(['SECONDS', 'COUNT', 'PERCENT']),
  v.metadata({ ref: 'Unit' }),
)

export type Unit = v.InferOutput<typeof UnitSchema>

export const CurrentMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          CurrentMetricNameSchema,
          v.pipe(v.any(), v.description('The name of the metric.')),
        ]),
        Unit: v.intersect([UnitSchema, v.pipe(v.any(), v.description('The unit for the metric.'))]),
      }),
    ),
    v.description(
      'Contains information about a real-time metric. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'CurrentMetric' }),
)

export type CurrentMetric = v.InferOutput<typeof CurrentMetricSchema>

export const ValueSchema = v.pipe(v.number(), v.metadata({ ref: 'Value' }))

export type Value = v.InferOutput<typeof ValueSchema>

export const CurrentMetricDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Metric: v.intersect([
          CurrentMetricSchema,
          v.pipe(v.any(), v.description('Information about the metric.')),
        ]),
        Value: v.intersect([
          ValueSchema,
          v.pipe(v.any(), v.description('The value of the metric.')),
        ]),
      }),
    ),
    v.description('Contains the data for a real-time metric.'),
  ),
  v.metadata({ ref: 'CurrentMetricData' }),
)

export type CurrentMetricData = v.InferOutput<typeof CurrentMetricDataSchema>

export const CurrentMetricDataCollectionsSchema = v.pipe(
  v.array(CurrentMetricDataSchema),
  v.metadata({ ref: 'CurrentMetricDataCollections' }),
)

export type CurrentMetricDataCollections = v.InferOutput<typeof CurrentMetricDataCollectionsSchema>

export const CurrentMetricResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Dimensions: v.intersect([
          DimensionsSchema,
          v.pipe(v.any(), v.description('The dimensions for the metrics.')),
        ]),
        Collections: v.intersect([
          CurrentMetricDataCollectionsSchema,
          v.pipe(v.any(), v.description('The set of metrics.')),
        ]),
      }),
    ),
    v.description('Contains information about a set of real-time metrics.'),
  ),
  v.metadata({ ref: 'CurrentMetricResult' }),
)

export type CurrentMetricResult = v.InferOutput<typeof CurrentMetricResultSchema>

export const CurrentMetricResultsSchema = v.pipe(
  v.array(CurrentMetricResultSchema),
  v.metadata({ ref: 'CurrentMetricResults' }),
)

export type CurrentMetricResults = v.InferOutput<typeof CurrentMetricResultsSchema>

export const ApproximateTotalCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ApproximateTotalCount' }),
)

export type ApproximateTotalCount = v.InferOutput<typeof ApproximateTotalCountSchema>

export const GetCurrentMetricDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If there are additional results, this is the token for the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
          ),
        ),
      ]),
      MetricResults: v.intersect([
        CurrentMetricResultsSchema,
        v.pipe(v.any(), v.description('Information about the real-time metrics.')),
      ]),
      DataSnapshotTime: v.intersect([
        Timestamp2Schema,
        v.pipe(
          v.any(),
          v.description('The time at which the metrics were retrieved and cached for pagination.'),
        ),
      ]),
      ApproximateTotalCount: v.intersect([
        ApproximateTotalCountSchema,
        v.pipe(
          v.any(),
          v.description('The total count of the result, regardless of the current page size. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCurrentMetricDataResponse' }),
)

export type GetCurrentMetricDataResponse = v.InferOutput<typeof GetCurrentMetricDataResponseSchema>

export const QueuesSchema = v.pipe(
  v.pipe(v.array(QueueIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'Queues' }),
)

export type Queues = v.InferOutput<typeof QueuesSchema>

export const ChannelsSchema = v.pipe(
  v.pipe(v.array(ChannelSchema), v.maxLength(3)),
  v.metadata({ ref: 'Channels' }),
)

export type Channels = v.InferOutput<typeof ChannelsSchema>

export const RoutingProfilesSchema = v.pipe(
  v.pipe(v.array(RoutingProfileIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'RoutingProfiles' }),
)

export type RoutingProfiles = v.InferOutput<typeof RoutingProfilesSchema>

export const GroupingSchema = v.pipe(
  v.picklist(['QUEUE', 'CHANNEL', 'ROUTING_PROFILE']),
  v.metadata({ ref: 'Grouping' }),
)

export type Grouping = v.InferOutput<typeof GroupingSchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['ASCENDING', 'DESCENDING']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const CurrentMetricSortCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SortByMetric: CurrentMetricNameSchema,
        SortOrder: v.intersect([
          SortOrderSchema,
          v.pipe(v.any(), v.description('The way to sort.')),
        ]),
      }),
    ),
    v.description(
      'The way to sort the resulting response based on metrics. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.',
    ),
  ),
  v.metadata({ ref: 'CurrentMetricSortCriteria' }),
)

export type CurrentMetricSortCriteria = v.InferOutput<typeof CurrentMetricSortCriteriaSchema>

export const UserReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          UserIdSchema,
          v.pipe(v.any(), v.description('The unique identifier for the user.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the user.')),
        ]),
      }),
    ),
    v.description('Information about the user.'),
  ),
  v.metadata({ ref: 'UserReference' }),
)

export type UserReference = v.InferOutput<typeof UserReferenceSchema>

export const HierarchyGroupSummaryReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          HierarchyGroupIdSchema,
          v.pipe(v.any(), v.description('The unique identifier for the hierarchy group.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) for the hierarchy group. '),
          ),
        ]),
      }),
    ),
    v.description('Information about the hierarchy group.'),
  ),
  v.metadata({ ref: 'HierarchyGroupSummaryReference' }),
)

export type HierarchyGroupSummaryReference = v.InferOutput<
  typeof HierarchyGroupSummaryReferenceSchema
>

export const HierarchyPathReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LevelOne: v.intersect([
          HierarchyGroupSummaryReferenceSchema,
          v.pipe(v.any(), v.description('Information about level one.')),
        ]),
        LevelTwo: v.intersect([
          HierarchyGroupSummaryReferenceSchema,
          v.pipe(v.any(), v.description('Information about level two.')),
        ]),
        LevelThree: v.intersect([
          HierarchyGroupSummaryReferenceSchema,
          v.pipe(v.any(), v.description('Information about level three.')),
        ]),
        LevelFour: v.intersect([
          HierarchyGroupSummaryReferenceSchema,
          v.pipe(v.any(), v.description('Information about level four.')),
        ]),
        LevelFive: v.intersect([
          HierarchyGroupSummaryReferenceSchema,
          v.pipe(v.any(), v.description('Information about level five.')),
        ]),
      }),
    ),
    v.description('Information about the levels in the hierarchy group.'),
  ),
  v.metadata({ ref: 'HierarchyPathReference' }),
)

export type HierarchyPathReference = v.InferOutput<typeof HierarchyPathReferenceSchema>

export const AgentStatusReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StatusStartTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description("The start timestamp of the agent's status.")),
        ]),
        StatusArn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description("The Amazon Resource Name (ARN) of the agent's status.")),
        ]),
        StatusName: v.intersect([
          AgentStatusNameSchema,
          v.pipe(v.any(), v.description('The name of the agent status.')),
        ]),
      }),
    ),
    v.description("Information about the agent's status."),
  ),
  v.metadata({ ref: 'AgentStatusReference' }),
)

export type AgentStatusReference = v.InferOutput<typeof AgentStatusReferenceSchema>

export const IntegerCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'IntegerCount' }),
)

export type IntegerCount = v.InferOutput<typeof IntegerCountSchema>

export const ChannelToCountMapSchema = v.pipe(
  v.record(v.string(), IntegerCountSchema),
  v.metadata({ ref: 'ChannelToCountMap' }),
)

export type ChannelToCountMap = v.InferOutput<typeof ChannelToCountMapSchema>

export const ContactStateSchema = v.pipe(
  v.picklist([
    'INCOMING',
    'PENDING',
    'CONNECTING',
    'CONNECTED',
    'CONNECTED_ONHOLD',
    'MISSED',
    'ERROR',
    'ENDED',
    'REJECTED',
  ]),
  v.metadata({ ref: 'ContactState' }),
)

export type ContactState = v.InferOutput<typeof ContactStateSchema>

export const AgentContactReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ContactId: v.intersect([
          ContactIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the contact in this instance of Amazon Connect. '),
          ),
        ]),
        Channel: v.intersect([
          ChannelSchema,
          v.pipe(v.any(), v.description('The channel of the contact.')),
        ]),
        InitiationMethod: v.intersect([
          ContactInitiationMethodSchema,
          v.pipe(v.any(), v.description('How the contact was initiated.')),
        ]),
        AgentContactState: v.intersect([
          ContactStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">state of the contact</a>.',
            ),
          ),
        ]),
        StateStartTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The epoch timestamp when the contact state started.')),
        ]),
        ConnectedToAgentTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the contact was connected to an agent.'),
          ),
        ]),
        Queue: QueueReferenceSchema,
      }),
    ),
    v.description(
      'Information about the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_Contact.html">contact</a> associated to the user.',
    ),
  ),
  v.metadata({ ref: 'AgentContactReference' }),
)

export type AgentContactReference = v.InferOutput<typeof AgentContactReferenceSchema>

export const AgentContactReferenceListSchema = v.pipe(
  v.array(AgentContactReferenceSchema),
  v.metadata({ ref: 'AgentContactReferenceList' }),
)

export type AgentContactReferenceList = v.InferOutput<typeof AgentContactReferenceListSchema>

export const UserDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        User: v.intersect([
          UserReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the user for the data that is returned. It contains the <code>resourceId</code> and ARN of the user. ',
            ),
          ),
        ]),
        RoutingProfile: v.intersect([
          RoutingProfileReferenceSchema,
          v.pipe(
            v.any(),
            v.description('Information about the routing profile that is assigned to the user.'),
          ),
        ]),
        HierarchyPath: v.intersect([
          HierarchyPathReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information about the levels of a hierarchy group assigned to a user.',
            ),
          ),
        ]),
        Status: v.intersect([
          AgentStatusReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the agent that they manually set in their Contact Control Panel (CCP), or that the supervisor manually changes in the real-time metrics report.',
            ),
          ),
        ]),
        AvailableSlotsByChannel: v.intersect([
          ChannelToCountMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A map of available slots by channel. The key is a channel name. The value is an integer: the available number of slots. ',
            ),
          ),
        ]),
        MaxSlotsByChannel: v.intersect([
          ChannelToCountMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A map of maximum slots by channel. The key is a channel name. The value is an integer: the maximum number of slots. This is calculated from <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_MediaConcurrency.html">MediaConcurrency</a> of the <code>RoutingProfile</code> assigned to the agent. ',
            ),
          ),
        ]),
        ActiveSlotsByChannel: v.intersect([
          ChannelToCountMapSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A map of active slots by channel. The key is a channel name. The value is an integer: the number of active slots. ',
            ),
          ),
        ]),
        Contacts: v.intersect([
          AgentContactReferenceListSchema,
          v.pipe(v.any(), v.description('A list of contact reference information.')),
        ]),
        NextStatus: v.intersect([
          AgentStatusNameSchema,
          v.pipe(v.any(), v.description('The Next status of the agent.')),
        ]),
      }),
    ),
    v.description('Data for a user.'),
  ),
  v.metadata({ ref: 'UserData' }),
)

export type UserData = v.InferOutput<typeof UserDataSchema>

export const UserDataListSchema = v.pipe(
  v.array(UserDataSchema),
  v.metadata({ ref: 'UserDataList' }),
)

export type UserDataList = v.InferOutput<typeof UserDataListSchema>

export const GetCurrentUserDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      UserDataList: v.intersect([
        UserDataListSchema,
        v.pipe(v.any(), v.description('A list of the user data that is returned.')),
      ]),
      ApproximateTotalCount: v.intersect([
        ApproximateTotalCountSchema,
        v.pipe(
          v.any(),
          v.description('The total count of the result, regardless of the current page size.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCurrentUserDataResponse' }),
)

export type GetCurrentUserDataResponse = v.InferOutput<typeof GetCurrentUserDataResponseSchema>

export const ContactStatesSchema = v.pipe(
  v.pipe(v.array(ContactStateSchema), v.maxLength(9)),
  v.metadata({ ref: 'ContactStates' }),
)

export type ContactStates = v.InferOutput<typeof ContactStatesSchema>

export const ContactFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ContactStates: v.intersect([
          ContactStatesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of up to 9 <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">contact states</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Filters user data based on the contact information that is associated to the users. It contains a list of <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">contact states</a>.',
    ),
  ),
  v.metadata({ ref: 'ContactFilter' }),
)

export type ContactFilter = v.InferOutput<typeof ContactFilterSchema>

export const AgentsMinOneMaxHundredSchema = v.pipe(
  v.pipe(v.array(UserIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'AgentsMinOneMaxHundred' }),
)

export type AgentsMinOneMaxHundred = v.InferOutput<typeof AgentsMinOneMaxHundredSchema>

export const UserDataHierarchyGroupsSchema = v.pipe(
  v.pipe(v.array(HierarchyGroupIdSchema), v.length(1)),
  v.metadata({ ref: 'UserDataHierarchyGroups' }),
)

export type UserDataHierarchyGroups = v.InferOutput<typeof UserDataHierarchyGroupsSchema>

export const SecurityTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'SecurityToken' }))

export type SecurityToken = v.InferOutput<typeof SecurityTokenSchema>

export const CredentialsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccessToken: v.intersect([
          SecurityTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An access token generated for a federated user to access Amazon Connect.',
            ),
          ),
        ]),
        AccessTokenExpiration: v.intersect([
          Timestamp2Schema,
          v.pipe(
            v.any(),
            v.description(
              'A token generated with an expiration time for the session a user is logged in to Amazon Connect.',
            ),
          ),
        ]),
        RefreshToken: v.intersect([
          SecurityTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'Renews a token generated for a user to access the Amazon Connect instance.',
            ),
          ),
        ]),
        RefreshTokenExpiration: v.intersect([
          Timestamp2Schema,
          v.pipe(v.any(), v.description('Renews the expiration timer for a generated token.')),
        ]),
      }),
    ),
    v.description('Contains credentials to use for federation.'),
  ),
  v.metadata({ ref: 'Credentials' }),
)

export type Credentials = v.InferOutput<typeof CredentialsSchema>

export const UrlSchema = v.pipe(v.string(), v.metadata({ ref: 'Url' }))

export type Url = v.InferOutput<typeof UrlSchema>

export const GetFederationTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      Credentials: v.intersect([
        CredentialsSchema,
        v.pipe(v.any(), v.description('The credentials to use for federation.')),
      ]),
      SignInUrl: v.intersect([
        UrlSchema,
        v.pipe(v.any(), v.description("The URL to sign into the user's instance. ")),
      ]),
      UserArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user.')),
      ]),
      UserId: v.intersect([
        AgentResourceIdSchema,
        v.pipe(v.any(), v.description('The identifier for the user.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFederationTokenResponse' }),
)

export type GetFederationTokenResponse = v.InferOutput<typeof GetFederationTokenResponseSchema>

export const UserNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UserNotFoundException' }),
)

export type UserNotFoundException = v.InferOutput<typeof UserNotFoundExceptionSchema>

export const HistoricalMetricNameSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The historical metric names.'),
  ),
  v.metadata({ ref: 'HistoricalMetricName' }),
)

export type HistoricalMetricName = v.InferOutput<typeof HistoricalMetricNameSchema>

export const ComparisonSchema = v.pipe(v.literal('LT'), v.metadata({ ref: 'Comparison' }))

export type Comparison = v.InferOutput<typeof ComparisonSchema>

export const ThresholdValueSchema = v.pipe(v.number(), v.metadata({ ref: 'ThresholdValue' }))

export type ThresholdValue = v.InferOutput<typeof ThresholdValueSchema>

export const ThresholdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Comparison: v.intersect([
          ComparisonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of comparison. Only "less than" (LT) comparisons are supported.',
            ),
          ),
        ]),
        ThresholdValue: v.intersect([
          ThresholdValueSchema,
          v.pipe(v.any(), v.description('The threshold value to compare.')),
        ]),
      }),
    ),
    v.description('Contains information about the threshold for service level metrics.'),
  ),
  v.metadata({ ref: 'Threshold' }),
)

export type Threshold = v.InferOutput<typeof ThresholdSchema>

export const StatisticSchema = v.pipe(
  v.picklist(['SUM', 'MAX', 'AVG']),
  v.metadata({ ref: 'Statistic' }),
)

export type Statistic = v.InferOutput<typeof StatisticSchema>

export const HistoricalMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          HistoricalMetricNameSchema,
          v.pipe(v.any(), v.description('The name of the metric.')),
        ]),
        Threshold: v.intersect([
          ThresholdSchema,
          v.pipe(
            v.any(),
            v.description('The threshold for the metric, used with service level metrics.'),
          ),
        ]),
        Statistic: v.intersect([
          StatisticSchema,
          v.pipe(v.any(), v.description('The statistic for the metric.')),
        ]),
        Unit: v.intersect([UnitSchema, v.pipe(v.any(), v.description('The unit for the metric.'))]),
      }),
    ),
    v.description(
      'Contains information about a historical metric. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'HistoricalMetric' }),
)

export type HistoricalMetric = v.InferOutput<typeof HistoricalMetricSchema>

export const HistoricalMetricDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Metric: v.intersect([
          HistoricalMetricSchema,
          v.pipe(v.any(), v.description('Information about the metric.')),
        ]),
        Value: v.intersect([
          ValueSchema,
          v.pipe(v.any(), v.description('The value of the metric.')),
        ]),
      }),
    ),
    v.description('Contains the data for a historical metric.'),
  ),
  v.metadata({ ref: 'HistoricalMetricData' }),
)

export type HistoricalMetricData = v.InferOutput<typeof HistoricalMetricDataSchema>

export const HistoricalMetricDataCollectionsSchema = v.pipe(
  v.array(HistoricalMetricDataSchema),
  v.metadata({ ref: 'HistoricalMetricDataCollections' }),
)

export type HistoricalMetricDataCollections = v.InferOutput<
  typeof HistoricalMetricDataCollectionsSchema
>

export const HistoricalMetricResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Dimensions: v.intersect([
          DimensionsSchema,
          v.pipe(v.any(), v.description('The dimension for the metrics.')),
        ]),
        Collections: v.intersect([
          HistoricalMetricDataCollectionsSchema,
          v.pipe(v.any(), v.description('The set of metrics.')),
        ]),
      }),
    ),
    v.description('Contains information about the historical metrics retrieved.'),
  ),
  v.metadata({ ref: 'HistoricalMetricResult' }),
)

export type HistoricalMetricResult = v.InferOutput<typeof HistoricalMetricResultSchema>

export const HistoricalMetricResultsSchema = v.pipe(
  v.array(HistoricalMetricResultSchema),
  v.metadata({ ref: 'HistoricalMetricResults' }),
)

export type HistoricalMetricResults = v.InferOutput<typeof HistoricalMetricResultsSchema>

export const GetMetricDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If there are additional results, this is the token for the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
          ),
        ),
      ]),
      MetricResults: v.intersect([
        HistoricalMetricResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the historical metrics.</p> <p>If no grouping is specified, a summary of metric data is returned.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMetricDataResponse' }),
)

export type GetMetricDataResponse = v.InferOutput<typeof GetMetricDataResponseSchema>

export const NextToken2500Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2500)),
  v.metadata({ ref: 'NextToken2500' }),
)

export type NextToken2500 = v.InferOutput<typeof NextToken2500Schema>

export const DimensionsV2ValueSchema = v.pipe(v.string(), v.metadata({ ref: 'DimensionsV2Value' }))

export type DimensionsV2Value = v.InferOutput<typeof DimensionsV2ValueSchema>

export const DimensionsV2MapSchema = v.pipe(
  v.record(v.string(), DimensionsV2ValueSchema),
  v.metadata({ ref: 'DimensionsV2Map' }),
)

export type DimensionsV2Map = v.InferOutput<typeof DimensionsV2MapSchema>

export const MetricNameV2Schema = v.pipe(v.string(), v.metadata({ ref: 'MetricNameV2' }))

export type MetricNameV2 = v.InferOutput<typeof MetricNameV2Schema>

export const ResourceArnOrIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  v.metadata({ ref: 'ResourceArnOrId' }),
)

export type ResourceArnOrId = v.InferOutput<typeof ResourceArnOrIdSchema>

export const ThresholdV2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Comparison: v.intersect([
          ResourceArnOrIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of comparison. Only "less than" (LT) comparisons are supported.',
            ),
          ),
        ]),
        ThresholdValue: v.intersect([
          ThresholdValueSchema,
          v.pipe(v.any(), v.description('The threshold value to compare.')),
        ]),
      }),
    ),
    v.description('Contains information about the threshold for service level metrics.'),
  ),
  v.metadata({ ref: 'ThresholdV2' }),
)

export type ThresholdV2 = v.InferOutput<typeof ThresholdV2Schema>

export const ThresholdCollectionsSchema = v.pipe(
  v.pipe(v.array(ThresholdV2Schema), v.maxLength(1)),
  v.metadata({ ref: 'ThresholdCollections' }),
)

export type ThresholdCollections = v.InferOutput<typeof ThresholdCollectionsSchema>

export const MetricFilterValueListSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'MetricFilterValueList' }),
)

export type MetricFilterValueList = v.InferOutput<typeof MetricFilterValueListSchema>

export const MetricFilterV2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetricFilterKey: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The key to use for filtering data. </p> <p>Valid metric filter keys: <code>INITIATION_METHOD</code>, <code>DISCONNECT_REASON</code>. These are the same values as the <code>InitiationMethod</code> and <code>DisconnectReason</code> in the contact record. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/ctr-data-model.html#ctr-ContactTraceRecord">ContactTraceRecord</a> in the <i>Amazon Connect Administrator\'s Guide</i>. </p>',
            ),
          ),
        ]),
        MetricFilterValues: v.intersect([
          MetricFilterValueListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The values to use for filtering data. </p> <p>Valid metric filter values for <code>INITIATION_METHOD</code>: <code>INBOUND</code> | <code>OUTBOUND</code> | <code>TRANSFER</code> | <code>QUEUE_TRANSFER</code> | <code>CALLBACK</code> | <code>API</code> </p> <p>Valid metric filter values for <code>DISCONNECT_REASON</code>: <code>CUSTOMER_DISCONNECT</code> | <code>AGENT_DISCONNECT</code> | <code>THIRD_PARTY_DISCONNECT</code> | <code>TELECOM_PROBLEM</code> | <code>BARGED</code> | <code>CONTACT_FLOW_DISCONNECT</code> | <code>OTHER</code> | <code>EXPIRED</code> | <code>API</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about the filter used when retrieving metrics. <code>MetricFiltersV2</code> can be used on the following metrics: <code>AVG_AGENT_CONNECTING_TIME</code>, <code>CONTACTS_CREATED</code>, <code>CONTACTS_HANDLED</code>, <code>SUM_CONTACTS_DISCONNECTED</code>.',
    ),
  ),
  v.metadata({ ref: 'MetricFilterV2' }),
)

export type MetricFilterV2 = v.InferOutput<typeof MetricFilterV2Schema>

export const MetricFiltersV2ListSchema = v.pipe(
  v.pipe(v.array(MetricFilterV2Schema), v.maxLength(2)),
  v.metadata({ ref: 'MetricFiltersV2List' }),
)

export type MetricFiltersV2List = v.InferOutput<typeof MetricFiltersV2ListSchema>

export const MetricV2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          MetricNameV2Schema,
          v.pipe(v.any(), v.description('The name of the metric.')),
        ]),
        Threshold: v.intersect([
          ThresholdCollectionsSchema,
          v.pipe(
            v.any(),
            v.description('Contains information about the threshold for service level metrics.'),
          ),
        ]),
        MetricFilters: v.intersect([
          MetricFiltersV2ListSchema,
          v.pipe(v.any(), v.description('Contains the filters to be used when returning data.')),
        ]),
      }),
    ),
    v.description('Contains information about the metric.'),
  ),
  v.metadata({ ref: 'MetricV2' }),
)

export type MetricV2 = v.InferOutput<typeof MetricV2Schema>

export const MetricDataV2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Metric: v.intersect([
          MetricV2Schema,
          v.pipe(
            v.any(),
            v.description(
              'The metric name, thresholds, and metric filters of the returned metric.',
            ),
          ),
        ]),
        Value: v.intersect([
          ValueSchema,
          v.pipe(
            v.any(),
            v.description('The corresponding value of the metric returned in the response.'),
          ),
        ]),
      }),
    ),
    v.description('Contains the name, thresholds, and metric filters.'),
  ),
  v.metadata({ ref: 'MetricDataV2' }),
)

export type MetricDataV2 = v.InferOutput<typeof MetricDataV2Schema>

export const MetricDataCollectionsV2Schema = v.pipe(
  v.array(MetricDataV2Schema),
  v.metadata({ ref: 'MetricDataCollectionsV2' }),
)

export type MetricDataCollectionsV2 = v.InferOutput<typeof MetricDataCollectionsV2Schema>

export const MetricResultV2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Dimensions: v.intersect([
          DimensionsV2MapSchema,
          v.pipe(v.any(), v.description('The dimension for the metrics.')),
        ]),
        Collections: v.intersect([
          MetricDataCollectionsV2Schema,
          v.pipe(v.any(), v.description('The set of metrics.')),
        ]),
      }),
    ),
    v.description('Contains information about the metric results.'),
  ),
  v.metadata({ ref: 'MetricResultV2' }),
)

export type MetricResultV2 = v.InferOutput<typeof MetricResultV2Schema>

export const MetricResultsV2Schema = v.pipe(
  v.array(MetricResultV2Schema),
  v.metadata({ ref: 'MetricResultsV2' }),
)

export type MetricResultsV2 = v.InferOutput<typeof MetricResultsV2Schema>

export const GetMetricDataV2ResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextToken2500Schema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      MetricResults: v.intersect([
        MetricResultsV2Schema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the metrics requested in the API request If no grouping is specified, a summary of metric data is returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMetricDataV2Response' }),
)

export type GetMetricDataV2Response = v.InferOutput<typeof GetMetricDataV2ResponseSchema>

export const FilterValueListSchema = v.pipe(
  v.pipe(v.array(ResourceArnOrIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'FilterValueList' }),
)

export type FilterValueList = v.InferOutput<typeof FilterValueListSchema>

export const FilterV2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FilterKey: v.intersect([
          ResourceArnOrIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The key to use for filtering data. For example, <code>QUEUE</code>, <code>ROUTING_PROFILE, AGENT</code>, <code>CHANNEL</code>, <code>AGENT_HIERARCHY_LEVEL_ONE</code>, <code>AGENT_HIERARCHY_LEVEL_TWO</code>, <code>AGENT_HIERARCHY_LEVEL_THREE</code>, <code>AGENT_HIERARCHY_LEVEL_FOUR</code>, <code>AGENT_HIERARCHY_LEVEL_FIVE</code>. There must be at least 1 key and a maximum 5 keys. ',
            ),
          ),
        ]),
        FilterValues: v.intersect([
          FilterValueListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifiers to use for filtering data. For example, if you have a filter key of <code>QUEUE</code>, you would add queue IDs or ARNs in <code>FilterValues</code>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains the filter to apply when retrieving metrics with the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_GetMetricDataV2.html">GetMetricDataV2</a> API.',
    ),
  ),
  v.metadata({ ref: 'FilterV2' }),
)

export type FilterV2 = v.InferOutput<typeof FilterV2Schema>

export const GroupingV2Schema = v.pipe(v.string(), v.metadata({ ref: 'GroupingV2' }))

export type GroupingV2 = v.InferOutput<typeof GroupingV2Schema>

export const TaskTemplateNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'TaskTemplateName' }),
)

export type TaskTemplateName = v.InferOutput<typeof TaskTemplateNameSchema>

export const TaskTemplateDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'TaskTemplateDescription' }),
)

export type TaskTemplateDescription = v.InferOutput<typeof TaskTemplateDescriptionSchema>

export const TaskTemplateConstraintsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RequiredFields: v.intersect([
          RequiredTaskTemplateFieldsSchema,
          v.pipe(
            v.any(),
            v.description('Lists the fields that are required to be filled by agents.'),
          ),
        ]),
        ReadOnlyFields: v.intersect([
          ReadOnlyTaskTemplateFieldsSchema,
          v.pipe(
            v.any(),
            v.description('Lists the fields that are read-only to agents, and cannot be edited.'),
          ),
        ]),
        InvisibleFields: v.intersect([
          InvisibleTaskTemplateFieldsSchema,
          v.pipe(v.any(), v.description('Lists the fields that are invisible to agents.')),
        ]),
      }),
    ),
    v.description('Describes constraints that apply to the template fields.'),
  ),
  v.metadata({ ref: 'TaskTemplateConstraints' }),
)

export type TaskTemplateConstraints = v.InferOutput<typeof TaskTemplateConstraintsSchema>

export const TaskTemplateDefaultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DefaultFieldValues: v.intersect([
          TaskTemplateDefaultFieldValueListSchema,
          v.pipe(v.any(), v.description('Default value for the field.')),
        ]),
      }),
    ),
    v.description('Describes default values for fields on a template.'),
  ),
  v.metadata({ ref: 'TaskTemplateDefaults' }),
)

export type TaskTemplateDefaults = v.InferOutput<typeof TaskTemplateDefaultsSchema>

export const TaskTemplateFieldsSchema = v.pipe(
  v.array(TaskTemplateFieldSchema),
  v.metadata({ ref: 'TaskTemplateFields' }),
)

export type TaskTemplateFields = v.InferOutput<typeof TaskTemplateFieldsSchema>

export const TaskTemplateStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE']),
  v.metadata({ ref: 'TaskTemplateStatus' }),
)

export type TaskTemplateStatus = v.InferOutput<typeof TaskTemplateStatusSchema>

export const GetTaskTemplateResponseSchema = v.pipe(
  v.object({
    InstanceId: v.optional(
      v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      TaskTemplateIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the task template.')),
    ]),
    Arn: v.intersect([
      TaskTemplateArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN).')),
    ]),
    Name: v.intersect([
      TaskTemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the task template.')),
    ]),
    Description: v.optional(
      v.intersect([
        TaskTemplateDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the task template.')),
      ]),
    ),
    ContactFlowId: v.optional(
      v.intersect([
        ContactFlowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
          ),
        ),
      ]),
    ),
    Constraints: v.optional(
      v.intersect([
        TaskTemplateConstraintsSchema,
        v.pipe(v.any(), v.description('Constraints that are applicable to the fields listed.')),
      ]),
    ),
    Defaults: v.optional(
      v.intersect([
        TaskTemplateDefaultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default values for fields when a task is created by referencing this template.',
          ),
        ),
      ]),
    ),
    Fields: v.optional(
      v.intersect([
        TaskTemplateFieldsSchema,
        v.pipe(v.any(), v.description('Fields that are part of the template.')),
      ]),
    ),
    Status: v.optional(
      v.intersect([
        TaskTemplateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          ),
        ),
      ]),
    ),
    LastModifiedTime: v.optional(
      v.intersect([
        Timestamp2Schema,
        v.pipe(v.any(), v.description('The timestamp when the task template was last modified.')),
      ]),
    ),
    CreatedTime: v.optional(
      v.intersect([
        Timestamp2Schema,
        v.pipe(v.any(), v.description('The timestamp when the task template was created.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetTaskTemplateResponse' }),
)

export type GetTaskTemplateResponse = v.InferOutput<typeof GetTaskTemplateResponseSchema>

export const AwsRegionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-z]{2}(-[a-z]+){1,2}(-[0-9])?/),
    v.minCodePoints(8),
    v.maxCodePoints(31),
  ),
  v.metadata({ ref: 'AwsRegion' }),
)

export type AwsRegion = v.InferOutput<typeof AwsRegionSchema>

export const PercentageSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'Percentage' }),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const DistributionSchema = v.pipe(
  v.pipe(
    v.object({
      Region: v.intersect([
        AwsRegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region where the traffic is distributed.'),
        ),
      ]),
      Percentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description('The percentage of the traffic that is distributed, in increments of 10.'),
        ),
      ]),
    }),
    v.description('Information about a traffic distribution.'),
  ),
  v.metadata({ ref: 'Distribution' }),
)

export type Distribution = v.InferOutput<typeof DistributionSchema>

export const DistributionListSchema = v.pipe(
  v.array(DistributionSchema),
  v.metadata({ ref: 'DistributionList' }),
)

export type DistributionList = v.InferOutput<typeof DistributionListSchema>

export const TelephonyConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Distributions: v.intersect([
        DistributionListSchema,
        v.pipe(v.any(), v.description('Information about traffic distributions.')),
      ]),
    }),
    v.description('The distribution of traffic between the instance and its replicas.'),
  ),
  v.metadata({ ref: 'TelephonyConfig' }),
)

export type TelephonyConfig = v.InferOutput<typeof TelephonyConfigSchema>

export const GetTrafficDistributionResponseSchema = v.pipe(
  v.partial(
    v.object({
      TelephonyConfig: v.intersect([
        TelephonyConfigSchema,
        v.pipe(
          v.any(),
          v.description('The distribution of traffic between the instance and its replicas.'),
        ),
      ]),
      Id: v.intersect([
        TrafficDistributionGroupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
          ),
        ),
      ]),
      Arn: v.intersect([
        TrafficDistributionGroupArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the traffic distribution group.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTrafficDistributionResponse' }),
)

export type GetTrafficDistributionResponse = v.InferOutput<
  typeof GetTrafficDistributionResponseSchema
>

export const AgentStatusSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          AgentStatusIdSchema,
          v.pipe(v.any(), v.description('The identifier for an agent status.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the agent status.')),
        ]),
        Name: v.intersect([
          AgentStatusNameSchema,
          v.pipe(v.any(), v.description('The name of the agent status.')),
        ]),
        Type: v.intersect([
          AgentStatusTypeSchema,
          v.pipe(v.any(), v.description('The type of the agent status.')),
        ]),
      }),
    ),
    v.description('Summary information for an agent status.'),
  ),
  v.metadata({ ref: 'AgentStatusSummary' }),
)

export type AgentStatusSummary = v.InferOutput<typeof AgentStatusSummarySchema>

export const AgentStatusSummaryListSchema = v.pipe(
  v.array(AgentStatusSummarySchema),
  v.metadata({ ref: 'AgentStatusSummaryList' }),
)

export type AgentStatusSummaryList = v.InferOutput<typeof AgentStatusSummaryListSchema>

export const ListAgentStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      AgentStatusSummaryList: v.intersect([
        AgentStatusSummaryListSchema,
        v.pipe(v.any(), v.description('A summary of agent statuses.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAgentStatusResponse' }),
)

export type ListAgentStatusResponse = v.InferOutput<typeof ListAgentStatusResponseSchema>

export const OriginSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(267)),
  v.metadata({ ref: 'Origin' }),
)

export type Origin = v.InferOutput<typeof OriginSchema>

export const OriginsListSchema = v.pipe(v.array(OriginSchema), v.metadata({ ref: 'OriginsList' }))

export type OriginsList = v.InferOutput<typeof OriginsListSchema>

export const ListApprovedOriginsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Origins: v.intersect([
        OriginsListSchema,
        v.pipe(v.any(), v.description('The approved origins.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApprovedOriginsResponse' }),
)

export type ListApprovedOriginsResponse = v.InferOutput<typeof ListApprovedOriginsResponseSchema>

export const LexBotSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        BotNameSchema,
        v.pipe(v.any(), v.description('The name of the Amazon Lex bot.')),
      ]),
      LexRegion: v.intersect([
        LexRegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region where the Amazon Lex bot was created.'),
        ),
      ]),
    }),
    v.description('Configuration information of an Amazon Lex bot.'),
  ),
  v.metadata({ ref: 'LexBot' }),
)

export type LexBot = v.InferOutput<typeof LexBotSchema>

export const LexV2BotSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AliasArn: v.intersect([
          AliasArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.'),
          ),
        ]),
      }),
    ),
    v.description('Configuration information of an Amazon Lex V2 bot.'),
  ),
  v.metadata({ ref: 'LexV2Bot' }),
)

export type LexV2Bot = v.InferOutput<typeof LexV2BotSchema>

export const LexBotConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LexBot: LexBotSchema,
        LexV2Bot: v.intersect([
          LexV2BotSchema,
          v.pipe(v.any(), v.description('Configuration information of an Amazon Lex V2 bot.')),
        ]),
      }),
    ),
    v.description('Configuration information of an Amazon Lex or Amazon Lex V2 bot.'),
  ),
  v.metadata({ ref: 'LexBotConfig' }),
)

export type LexBotConfig = v.InferOutput<typeof LexBotConfigSchema>

export const LexBotConfigListSchema = v.pipe(
  v.array(LexBotConfigSchema),
  v.metadata({ ref: 'LexBotConfigList' }),
)

export type LexBotConfigList = v.InferOutput<typeof LexBotConfigListSchema>

export const ListBotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LexBots: v.intersect([
        LexBotConfigListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names and Amazon Web Services Regions of the Amazon Lex or Amazon Lex V2 bots associated with the specified instance.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotsResponse' }),
)

export type ListBotsResponse = v.InferOutput<typeof ListBotsResponseSchema>

export const ContactFlowModuleSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ContactFlowModuleIdSchema,
          v.pipe(v.any(), v.description('The identifier of the flow module.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the flow module.')),
        ]),
        Name: v.intersect([
          ContactFlowModuleNameSchema,
          v.pipe(v.any(), v.description('The name of the flow module.')),
        ]),
        State: v.intersect([
          ContactFlowModuleStateSchema,
          v.pipe(v.any(), v.description('The type of flow module.')),
        ]),
      }),
    ),
    v.description('Contains summary information about a flow.'),
  ),
  v.metadata({ ref: 'ContactFlowModuleSummary' }),
)

export type ContactFlowModuleSummary = v.InferOutput<typeof ContactFlowModuleSummarySchema>

export const ContactFlowModulesSummaryListSchema = v.pipe(
  v.array(ContactFlowModuleSummarySchema),
  v.metadata({ ref: 'ContactFlowModulesSummaryList' }),
)

export type ContactFlowModulesSummaryList = v.InferOutput<
  typeof ContactFlowModulesSummaryListSchema
>

export const ListContactFlowModulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactFlowModulesSummaryList: v.intersect([
        ContactFlowModulesSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the flow module.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListContactFlowModulesResponse' }),
)

export type ListContactFlowModulesResponse = v.InferOutput<
  typeof ListContactFlowModulesResponseSchema
>

export const ContactFlowSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ContactFlowIdSchema,
          v.pipe(v.any(), v.description('The identifier of the flow.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the flow.')),
        ]),
        Name: v.intersect([
          ContactFlowNameSchema,
          v.pipe(v.any(), v.description('The name of the flow.')),
        ]),
        ContactFlowType: v.intersect([
          ContactFlowTypeSchema,
          v.pipe(v.any(), v.description('The type of flow.')),
        ]),
        ContactFlowState: v.intersect([
          ContactFlowStateSchema,
          v.pipe(v.any(), v.description('The type of flow.')),
        ]),
      }),
    ),
    v.description(
      '<p>Contains summary information about a flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'ContactFlowSummary' }),
)

export type ContactFlowSummary = v.InferOutput<typeof ContactFlowSummarySchema>

export const ContactFlowSummaryListSchema = v.pipe(
  v.array(ContactFlowSummarySchema),
  v.metadata({ ref: 'ContactFlowSummaryList' }),
)

export type ContactFlowSummaryList = v.InferOutput<typeof ContactFlowSummaryListSchema>

export const ListContactFlowsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactFlowSummaryList: v.intersect([
        ContactFlowSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the flows.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListContactFlowsResponse' }),
)

export type ListContactFlowsResponse = v.InferOutput<typeof ListContactFlowsResponseSchema>

export const ReferenceKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'ReferenceKey' }),
)

export type ReferenceKey = v.InferOutput<typeof ReferenceKeySchema>

export const UrlReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ReferenceKeySchema,
          v.pipe(v.any(), v.description('Identifier of the URL reference.')),
        ]),
        Value: v.intersect([ReferenceValueSchema, v.pipe(v.any(), v.description('A valid URL.'))]),
      }),
    ),
    v.description('The URL reference.'),
  ),
  v.metadata({ ref: 'UrlReference' }),
)

export type UrlReference = v.InferOutput<typeof UrlReferenceSchema>

export const ReferenceStatusSchema = v.pipe(
  v.picklist(['APPROVED', 'REJECTED']),
  v.metadata({ ref: 'ReferenceStatus' }),
)

export type ReferenceStatus = v.InferOutput<typeof ReferenceStatusSchema>

export const AttachmentReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ReferenceKeySchema,
          v.pipe(v.any(), v.description('Identifier of the attachment reference.')),
        ]),
        Value: v.intersect([
          ReferenceValueSchema,
          v.pipe(v.any(), v.description('The location path of the attachment reference.')),
        ]),
        Status: v.intersect([
          ReferenceStatusSchema,
          v.pipe(v.any(), v.description('Status of the attachment reference type.')),
        ]),
      }),
    ),
    v.description(
      'Information about a reference when the <code>referenceType</code> is <code>ATTACHMENT</code>. Otherwise, null.',
    ),
  ),
  v.metadata({ ref: 'AttachmentReference' }),
)

export type AttachmentReference = v.InferOutput<typeof AttachmentReferenceSchema>

export const StringReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ReferenceKeySchema,
          v.pipe(v.any(), v.description('Identifier of the string reference.')),
        ]),
        Value: v.intersect([
          ReferenceValueSchema,
          v.pipe(v.any(), v.description('A valid string.')),
        ]),
      }),
    ),
    v.description(
      'Information about a reference when the <code>referenceType</code> is <code>STRING</code>. Otherwise, null.',
    ),
  ),
  v.metadata({ ref: 'StringReference' }),
)

export type StringReference = v.InferOutput<typeof StringReferenceSchema>

export const NumberReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ReferenceKeySchema,
          v.pipe(v.any(), v.description('Identifier of the number reference.')),
        ]),
        Value: v.intersect([
          ReferenceValueSchema,
          v.pipe(v.any(), v.description('A valid number.')),
        ]),
      }),
    ),
    v.description(
      'Information about a reference when the <code>referenceType</code> is <code>NUMBER</code>. Otherwise, null.',
    ),
  ),
  v.metadata({ ref: 'NumberReference' }),
)

export type NumberReference = v.InferOutput<typeof NumberReferenceSchema>

export const DateReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ReferenceKeySchema,
          v.pipe(v.any(), v.description('Identifier of the date reference.')),
        ]),
        Value: v.intersect([ReferenceValueSchema, v.pipe(v.any(), v.description('A valid date.'))]),
      }),
    ),
    v.description(
      'Information about a reference when the <code>referenceType</code> is <code>DATE</code>. Otherwise, null.',
    ),
  ),
  v.metadata({ ref: 'DateReference' }),
)

export type DateReference = v.InferOutput<typeof DateReferenceSchema>

export const EmailReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ReferenceKeySchema,
          v.pipe(v.any(), v.description('Identifier of the email reference.')),
        ]),
        Value: v.intersect([
          ReferenceValueSchema,
          v.pipe(v.any(), v.description('A valid email address.')),
        ]),
      }),
    ),
    v.description(
      'Information about a reference when the <code>referenceType</code> is <code>EMAIL</code>. Otherwise, null.',
    ),
  ),
  v.metadata({ ref: 'EmailReference' }),
)

export type EmailReference = v.InferOutput<typeof EmailReferenceSchema>

export const ReferenceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Url: v.intersect([
          UrlReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the reference when the <code>referenceType</code> is <code>URL</code>. Otherwise, null.',
            ),
          ),
        ]),
        Attachment: v.intersect([
          AttachmentReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the reference when the <code>referenceType</code> is <code>ATTACHMENT</code>. Otherwise, null.',
            ),
          ),
        ]),
        String: v.intersect([
          StringReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about a reference when the <code>referenceType</code> is <code>STRING</code>. Otherwise, null.',
            ),
          ),
        ]),
        Number: v.intersect([
          NumberReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about a reference when the <code>referenceType</code> is <code>NUMBER</code>. Otherwise, null.',
            ),
          ),
        ]),
        Date: v.intersect([
          DateReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about a reference when the <code>referenceType</code> is <code>DATE</code>. Otherwise, null.',
            ),
          ),
        ]),
        Email: v.intersect([
          EmailReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about a reference when the <code>referenceType</code> is <code>EMAIL</code>. Otherwise, null.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains summary information about a reference. <code>ReferenceSummary</code> contains only one non null field between the URL and attachment based on the reference type.',
    ),
  ),
  v.metadata({ ref: 'ReferenceSummary' }),
)

export type ReferenceSummary = v.InferOutput<typeof ReferenceSummarySchema>

export const ReferenceSummaryListSchema = v.pipe(
  v.array(ReferenceSummarySchema),
  v.metadata({ ref: 'ReferenceSummaryList' }),
)

export type ReferenceSummaryList = v.InferOutput<typeof ReferenceSummaryListSchema>

export const ListContactReferencesResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReferenceSummaryList: v.intersect([
        ReferenceSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the flows.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If there are additional results, this is the token for the next set of results.</p> <important> <p>This is always returned as null in the response.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListContactReferencesResponse' }),
)

export type ListContactReferencesResponse = v.InferOutput<
  typeof ListContactReferencesResponseSchema
>

export const DefaultVocabularySchema = v.pipe(
  v.pipe(
    v.object({
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        VocabularyLanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          ),
        ),
      ]),
      VocabularyId: v.intersect([
        VocabularyIdSchema,
        v.pipe(v.any(), v.description('The identifier of the custom vocabulary.')),
      ]),
      VocabularyName: v.intersect([
        VocabularyNameSchema,
        v.pipe(v.any(), v.description('A unique name of the custom vocabulary.')),
      ]),
    }),
    v.description('Contains information about a default vocabulary.'),
  ),
  v.metadata({ ref: 'DefaultVocabulary' }),
)

export type DefaultVocabulary = v.InferOutput<typeof DefaultVocabularySchema>

export const DefaultVocabularyListSchema = v.pipe(
  v.array(DefaultVocabularySchema),
  v.metadata({ ref: 'DefaultVocabularyList' }),
)

export type DefaultVocabularyList = v.InferOutput<typeof DefaultVocabularyListSchema>

export const VocabularyNextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(131070)),
  v.metadata({ ref: 'VocabularyNextToken' }),
)

export type VocabularyNextToken = v.InferOutput<typeof VocabularyNextTokenSchema>

export const ListDefaultVocabulariesResponseSchema = v.pipe(
  v.object({
    DefaultVocabularyList: v.intersect([
      DefaultVocabularyListSchema,
      v.pipe(v.any(), v.description('A list of default vocabularies.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        VocabularyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListDefaultVocabulariesResponse' }),
)

export type ListDefaultVocabulariesResponse = v.InferOutput<
  typeof ListDefaultVocabulariesResponseSchema
>

export const HoursOfOperationNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'HoursOfOperationName' }),
)

export type HoursOfOperationName = v.InferOutput<typeof HoursOfOperationNameSchema>

export const HoursOfOperationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          HoursOfOperationIdSchema,
          v.pipe(v.any(), v.description('The identifier of the hours of operation.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the hours of operation.'),
          ),
        ]),
        Name: v.intersect([
          HoursOfOperationNameSchema,
          v.pipe(v.any(), v.description('The name of the hours of operation.')),
        ]),
      }),
    ),
    v.description('Contains summary information about hours of operation for a contact center.'),
  ),
  v.metadata({ ref: 'HoursOfOperationSummary' }),
)

export type HoursOfOperationSummary = v.InferOutput<typeof HoursOfOperationSummarySchema>

export const HoursOfOperationSummaryListSchema = v.pipe(
  v.array(HoursOfOperationSummarySchema),
  v.metadata({ ref: 'HoursOfOperationSummaryList' }),
)

export type HoursOfOperationSummaryList = v.InferOutput<typeof HoursOfOperationSummaryListSchema>

export const ListHoursOfOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      HoursOfOperationSummaryList: v.intersect([
        HoursOfOperationSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the hours of operation.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListHoursOfOperationsResponse' }),
)

export type ListHoursOfOperationsResponse = v.InferOutput<
  typeof ListHoursOfOperationsResponseSchema
>

export const AttributesListSchema = v.pipe(
  v.array(AttributeSchema),
  v.metadata({ ref: 'AttributesList' }),
)

export type AttributesList = v.InferOutput<typeof AttributesListSchema>

export const ListInstanceAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        AttributesListSchema,
        v.pipe(v.any(), v.description('The attribute types.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInstanceAttributesResponse' }),
)

export type ListInstanceAttributesResponse = v.InferOutput<
  typeof ListInstanceAttributesResponseSchema
>

export const InstanceStorageConfigsSchema = v.pipe(
  v.array(InstanceStorageConfigSchema),
  v.metadata({ ref: 'InstanceStorageConfigs' }),
)

export type InstanceStorageConfigs = v.InferOutput<typeof InstanceStorageConfigsSchema>

export const ListInstanceStorageConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      StorageConfigs: v.intersect([
        InstanceStorageConfigsSchema,
        v.pipe(v.any(), v.description('A valid storage type.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInstanceStorageConfigsResponse' }),
)

export type ListInstanceStorageConfigsResponse = v.InferOutput<
  typeof ListInstanceStorageConfigsResponseSchema
>

export const InstanceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          InstanceIdSchema,
          v.pipe(v.any(), v.description('The identifier of the instance.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the instance.')),
        ]),
        IdentityManagementType: v.intersect([
          DirectoryTypeSchema,
          v.pipe(v.any(), v.description('The identity management type of the instance.')),
        ]),
        InstanceAlias: v.intersect([
          DirectoryAliasSchema,
          v.pipe(v.any(), v.description('The alias of the instance.')),
        ]),
        CreatedTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the instance was created.')),
        ]),
        ServiceRole: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The service role of the instance.')),
        ]),
        InstanceStatus: v.intersect([
          InstanceStatusSchema,
          v.pipe(v.any(), v.description('The state of the instance.')),
        ]),
        InboundCallsEnabled: v.intersect([
          InboundCallsEnabledSchema,
          v.pipe(v.any(), v.description('Whether inbound calls are enabled.')),
        ]),
        OutboundCallsEnabled: v.intersect([
          OutboundCallsEnabledSchema,
          v.pipe(v.any(), v.description('Whether outbound calls are enabled.')),
        ]),
      }),
    ),
    v.description('Information about the instance.'),
  ),
  v.metadata({ ref: 'InstanceSummary' }),
)

export type InstanceSummary = v.InferOutput<typeof InstanceSummarySchema>

export const InstanceSummaryListSchema = v.pipe(
  v.array(InstanceSummarySchema),
  v.metadata({ ref: 'InstanceSummaryList' }),
)

export type InstanceSummaryList = v.InferOutput<typeof InstanceSummaryListSchema>

export const ListInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      InstanceSummaryList: v.intersect([
        InstanceSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the instances.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInstancesResponse' }),
)

export type ListInstancesResponse = v.InferOutput<typeof ListInstancesResponseSchema>

export const IntegrationTypeSchema = v.pipe(
  v.picklist([
    'EVENT',
    'VOICE_ID',
    'PINPOINT_APP',
    'WISDOM_ASSISTANT',
    'WISDOM_KNOWLEDGE_BASE',
    'CASES_DOMAIN',
  ]),
  v.metadata({ ref: 'IntegrationType' }),
)

export type IntegrationType = v.InferOutput<typeof IntegrationTypeSchema>

export const URISchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.metadata({ ref: 'URI' }),
)

export type URI = v.InferOutput<typeof URISchema>

export const SourceApplicationNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_ -]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'SourceApplicationName' }),
)

export type SourceApplicationName = v.InferOutput<typeof SourceApplicationNameSchema>

export const SourceTypeSchema = v.pipe(
  v.picklist(['SALESFORCE', 'ZENDESK']),
  v.metadata({ ref: 'SourceType' }),
)

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const IntegrationAssociationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IntegrationAssociationId: v.intersect([
          IntegrationAssociationIdSchema,
          v.pipe(v.any(), v.description('The identifier for the AppIntegration association.')),
        ]),
        IntegrationAssociationArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) for the AppIntegration association.'),
          ),
        ]),
        InstanceId: v.intersect([
          InstanceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
            ),
          ),
        ]),
        IntegrationType: v.intersect([
          IntegrationTypeSchema,
          v.pipe(v.any(), v.description('The integration type.')),
        ]),
        IntegrationArn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the AppIntegration.')),
        ]),
        SourceApplicationUrl: v.intersect([
          URISchema,
          v.pipe(v.any(), v.description('The URL for the external application.')),
        ]),
        SourceApplicationName: v.intersect([
          SourceApplicationNameSchema,
          v.pipe(
            v.any(),
            v.description('The user-provided, friendly name for the external application.'),
          ),
        ]),
        SourceType: v.intersect([
          SourceTypeSchema,
          v.pipe(v.any(), v.description('The name of the source.')),
        ]),
      }),
    ),
    v.description('Contains summary information about the associated AppIntegrations.'),
  ),
  v.metadata({ ref: 'IntegrationAssociationSummary' }),
)

export type IntegrationAssociationSummary = v.InferOutput<
  typeof IntegrationAssociationSummarySchema
>

export const IntegrationAssociationSummaryListSchema = v.pipe(
  v.array(IntegrationAssociationSummarySchema),
  v.metadata({ ref: 'IntegrationAssociationSummaryList' }),
)

export type IntegrationAssociationSummaryList = v.InferOutput<
  typeof IntegrationAssociationSummaryListSchema
>

export const ListIntegrationAssociationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      IntegrationAssociationSummaryList: v.intersect([
        IntegrationAssociationSummaryListSchema,
        v.pipe(v.any(), v.description('The associations.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListIntegrationAssociationsResponse' }),
)

export type ListIntegrationAssociationsResponse = v.InferOutput<
  typeof ListIntegrationAssociationsResponseSchema
>

export const FunctionArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.metadata({ ref: 'FunctionArn' }),
)

export type FunctionArn = v.InferOutput<typeof FunctionArnSchema>

export const FunctionArnsListSchema = v.pipe(
  v.array(FunctionArnSchema),
  v.metadata({ ref: 'FunctionArnsList' }),
)

export type FunctionArnsList = v.InferOutput<typeof FunctionArnsListSchema>

export const ListLambdaFunctionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LambdaFunctions: v.intersect([
        FunctionArnsListSchema,
        v.pipe(
          v.any(),
          v.description('The Lambdafunction ARNs associated with the specified instance.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLambdaFunctionsResponse' }),
)

export type ListLambdaFunctionsResponse = v.InferOutput<typeof ListLambdaFunctionsResponseSchema>

export const LexBotsListSchema = v.pipe(v.array(LexBotSchema), v.metadata({ ref: 'LexBotsList' }))

export type LexBotsList = v.InferOutput<typeof LexBotsListSchema>

export const ListLexBotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LexBots: v.intersect([
        LexBotsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names and Amazon Web Services Regions of the Amazon Lex bots associated with the specified instance.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLexBotsResponse' }),
)

export type ListLexBotsResponse = v.InferOutput<typeof ListLexBotsResponseSchema>

export const PhoneNumberSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          PhoneNumberIdSchema,
          v.pipe(v.any(), v.description('The identifier of the phone number.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the phone number.')),
        ]),
        PhoneNumber: v.intersect([
          PhoneNumberSchema,
          v.pipe(v.any(), v.description('The phone number.')),
        ]),
        PhoneNumberType: v.intersect([
          PhoneNumberTypeSchema,
          v.pipe(v.any(), v.description('The type of phone number.')),
        ]),
        PhoneNumberCountryCode: v.intersect([
          PhoneNumberCountryCodeSchema,
          v.pipe(v.any(), v.description('The ISO country code.')),
        ]),
      }),
    ),
    v.description('Contains summary information about a phone number for a contact center.'),
  ),
  v.metadata({ ref: 'PhoneNumberSummary' }),
)

export type PhoneNumberSummary = v.InferOutput<typeof PhoneNumberSummarySchema>

export const PhoneNumberSummaryListSchema = v.pipe(
  v.array(PhoneNumberSummarySchema),
  v.metadata({ ref: 'PhoneNumberSummaryList' }),
)

export type PhoneNumberSummaryList = v.InferOutput<typeof PhoneNumberSummaryListSchema>

export const ListPhoneNumbersResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberSummaryList: v.intersect([
        PhoneNumberSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the phone numbers.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPhoneNumbersResponse' }),
)

export type ListPhoneNumbersResponse = v.InferOutput<typeof ListPhoneNumbersResponseSchema>

export const LargeNextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
  v.metadata({ ref: 'LargeNextToken' }),
)

export type LargeNextToken = v.InferOutput<typeof LargeNextTokenSchema>

export const ListPhoneNumbersSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PhoneNumberId: v.intersect([
          PhoneNumberIdSchema,
          v.pipe(v.any(), v.description('A unique identifier for the phone number.')),
        ]),
        PhoneNumberArn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the phone number.')),
        ]),
        PhoneNumber: v.intersect([
          PhoneNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
            ),
          ),
        ]),
        PhoneNumberCountryCode: v.intersect([
          PhoneNumberCountryCodeSchema,
          v.pipe(v.any(), v.description('The ISO country code.')),
        ]),
        PhoneNumberType: v.intersect([
          PhoneNumberTypeSchema,
          v.pipe(v.any(), v.description('The type of phone number.')),
        ]),
        TargetArn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about phone numbers that have been claimed to your Amazon Connect instance or traffic distribution group.',
    ),
  ),
  v.metadata({ ref: 'ListPhoneNumbersSummary' }),
)

export type ListPhoneNumbersSummary = v.InferOutput<typeof ListPhoneNumbersSummarySchema>

export const ListPhoneNumbersSummaryListSchema = v.pipe(
  v.array(ListPhoneNumbersSummarySchema),
  v.metadata({ ref: 'ListPhoneNumbersSummaryList' }),
)

export type ListPhoneNumbersSummaryList = v.InferOutput<typeof ListPhoneNumbersSummaryListSchema>

export const ListPhoneNumbersV2ResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        LargeNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      ListPhoneNumbersSummaryList: v.intersect([
        ListPhoneNumbersSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about phone numbers that have been claimed to your Amazon Connect instances or traffic distribution groups.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPhoneNumbersV2Response' }),
)

export type ListPhoneNumbersV2Response = v.InferOutput<typeof ListPhoneNumbersV2ResponseSchema>

export const PromptIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'PromptId' }),
)

export type PromptId = v.InferOutput<typeof PromptIdSchema>

export const PromptNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'PromptName' }),
)

export type PromptName = v.InferOutput<typeof PromptNameSchema>

export const PromptSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          PromptIdSchema,
          v.pipe(v.any(), v.description('The identifier of the prompt.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the prompt.')),
        ]),
        Name: v.intersect([
          PromptNameSchema,
          v.pipe(v.any(), v.description('The name of the prompt.')),
        ]),
      }),
    ),
    v.description('Contains information about the prompt.'),
  ),
  v.metadata({ ref: 'PromptSummary' }),
)

export type PromptSummary = v.InferOutput<typeof PromptSummarySchema>

export const PromptSummaryListSchema = v.pipe(
  v.array(PromptSummarySchema),
  v.metadata({ ref: 'PromptSummaryList' }),
)

export type PromptSummaryList = v.InferOutput<typeof PromptSummaryListSchema>

export const ListPromptsResponseSchema = v.pipe(
  v.partial(
    v.object({
      PromptSummaryList: v.intersect([
        PromptSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the prompts.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPromptsResponse' }),
)

export type ListPromptsResponse = v.InferOutput<typeof ListPromptsResponseSchema>

export const QuickConnectSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          QuickConnectIdSchema,
          v.pipe(v.any(), v.description('The identifier for the quick connect.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the quick connect.')),
        ]),
        Name: v.intersect([
          QuickConnectNameSchema,
          v.pipe(v.any(), v.description('The name of the quick connect.')),
        ]),
        QuickConnectType: v.intersect([
          QuickConnectTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE).',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains summary information about a quick connect.'),
  ),
  v.metadata({ ref: 'QuickConnectSummary' }),
)

export type QuickConnectSummary = v.InferOutput<typeof QuickConnectSummarySchema>

export const QuickConnectSummaryListSchema = v.pipe(
  v.array(QuickConnectSummarySchema),
  v.metadata({ ref: 'QuickConnectSummaryList' }),
)

export type QuickConnectSummaryList = v.InferOutput<typeof QuickConnectSummaryListSchema>

export const ListQueueQuickConnectsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      QuickConnectSummaryList: v.intersect([
        QuickConnectSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the quick connects.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListQueueQuickConnectsResponse' }),
)

export type ListQueueQuickConnectsResponse = v.InferOutput<
  typeof ListQueueQuickConnectsResponseSchema
>

export const QueueNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'QueueName' }),
)

export type QueueName = v.InferOutput<typeof QueueNameSchema>

export const QueueTypeSchema = v.pipe(
  v.picklist(['STANDARD', 'AGENT']),
  v.metadata({ ref: 'QueueType' }),
)

export type QueueType = v.InferOutput<typeof QueueTypeSchema>

export const QueueSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          QueueIdSchema,
          v.pipe(v.any(), v.description('The identifier of the queue.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the queue.')),
        ]),
        Name: v.intersect([
          QueueNameSchema,
          v.pipe(v.any(), v.description('The name of the queue.')),
        ]),
        QueueType: v.intersect([
          QueueTypeSchema,
          v.pipe(v.any(), v.description('The type of queue.')),
        ]),
      }),
    ),
    v.description('Contains summary information about a queue.'),
  ),
  v.metadata({ ref: 'QueueSummary' }),
)

export type QueueSummary = v.InferOutput<typeof QueueSummarySchema>

export const QueueSummaryListSchema = v.pipe(
  v.array(QueueSummarySchema),
  v.metadata({ ref: 'QueueSummaryList' }),
)

export type QueueSummaryList = v.InferOutput<typeof QueueSummaryListSchema>

export const ListQueuesResponseSchema = v.pipe(
  v.partial(
    v.object({
      QueueSummaryList: v.intersect([
        QueueSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the queues.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListQueuesResponse' }),
)

export type ListQueuesResponse = v.InferOutput<typeof ListQueuesResponseSchema>

export const ListQuickConnectsResponseSchema = v.pipe(
  v.partial(
    v.object({
      QuickConnectSummaryList: v.intersect([
        QuickConnectSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the quick connects.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListQuickConnectsResponse' }),
)

export type ListQuickConnectsResponse = v.InferOutput<typeof ListQuickConnectsResponseSchema>

export const RoutingProfileQueueConfigSummarySchema = v.pipe(
  v.pipe(
    v.object({
      QueueId: v.intersect([
        QueueIdSchema,
        v.pipe(v.any(), v.description('The identifier for the queue.')),
      ]),
      QueueArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the queue.')),
      ]),
      QueueName: v.intersect([
        QueueNameSchema,
        v.pipe(v.any(), v.description('The name of the queue.')),
      ]),
      Priority: v.intersect([
        PrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The order in which contacts are to be handled for the queue. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a>.',
          ),
        ),
      ]),
      Delay: v.intersect([
        DelaySchema,
        v.pipe(
          v.any(),
          v.description(
            'The delay, in seconds, that a contact should be in the queue before they are routed to an available agent. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a> in the <i>Amazon Connect Administrator Guide</i>.',
          ),
        ),
      ]),
      Channel: v.intersect([
        ChannelSchema,
        v.pipe(v.any(), v.description('The channels this queue supports.')),
      ]),
    }),
    v.description('Contains summary information about a routing profile queue.'),
  ),
  v.metadata({ ref: 'RoutingProfileQueueConfigSummary' }),
)

export type RoutingProfileQueueConfigSummary = v.InferOutput<
  typeof RoutingProfileQueueConfigSummarySchema
>

export const RoutingProfileQueueConfigSummaryListSchema = v.pipe(
  v.array(RoutingProfileQueueConfigSummarySchema),
  v.metadata({ ref: 'RoutingProfileQueueConfigSummaryList' }),
)

export type RoutingProfileQueueConfigSummaryList = v.InferOutput<
  typeof RoutingProfileQueueConfigSummaryListSchema
>

export const ListRoutingProfileQueuesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      RoutingProfileQueueConfigSummaryList: v.intersect([
        RoutingProfileQueueConfigSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the routing profiles.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRoutingProfileQueuesResponse' }),
)

export type ListRoutingProfileQueuesResponse = v.InferOutput<
  typeof ListRoutingProfileQueuesResponseSchema
>

export const RoutingProfileSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          RoutingProfileIdSchema,
          v.pipe(v.any(), v.description('The identifier of the routing profile.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the routing profile.')),
        ]),
        Name: v.intersect([
          RoutingProfileNameSchema,
          v.pipe(v.any(), v.description('The name of the routing profile.')),
        ]),
      }),
    ),
    v.description('Contains summary information about a routing profile.'),
  ),
  v.metadata({ ref: 'RoutingProfileSummary' }),
)

export type RoutingProfileSummary = v.InferOutput<typeof RoutingProfileSummarySchema>

export const RoutingProfileSummaryListSchema = v.pipe(
  v.array(RoutingProfileSummarySchema),
  v.metadata({ ref: 'RoutingProfileSummaryList' }),
)

export type RoutingProfileSummaryList = v.InferOutput<typeof RoutingProfileSummaryListSchema>

export const ListRoutingProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      RoutingProfileSummaryList: v.intersect([
        RoutingProfileSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the routing profiles.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRoutingProfilesResponse' }),
)

export type ListRoutingProfilesResponse = v.InferOutput<typeof ListRoutingProfilesResponseSchema>

export const ActionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      ActionType: v.intersect([
        ActionTypeSchema,
        v.pipe(v.any(), v.description('The action type.')),
      ]),
    }),
    v.description('Information about an action.'),
  ),
  v.metadata({ ref: 'ActionSummary' }),
)

export type ActionSummary = v.InferOutput<typeof ActionSummarySchema>

export const ActionSummariesSchema = v.pipe(
  v.array(ActionSummarySchema),
  v.metadata({ ref: 'ActionSummaries' }),
)

export type ActionSummaries = v.InferOutput<typeof ActionSummariesSchema>

export const RuleSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
      RuleId: v.intersect([
        RuleIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the rule.')),
      ]),
      RuleArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
      ]),
      EventSourceName: v.intersect([
        EventSourceNameSchema,
        v.pipe(v.any(), v.description('The name of the event source.')),
      ]),
      PublishStatus: v.intersect([
        RulePublishStatusSchema,
        v.pipe(v.any(), v.description('The publish status of the rule.')),
      ]),
      ActionSummaries: v.intersect([
        ActionSummariesSchema,
        v.pipe(v.any(), v.description('A list of ActionTypes associated with a rule. ')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp for when the rule was created. ')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp for when the rule was last updated.')),
      ]),
    }),
    v.description('A list of <code>ActionTypes</code> associated with a rule. '),
  ),
  v.metadata({ ref: 'RuleSummary' }),
)

export type RuleSummary = v.InferOutput<typeof RuleSummarySchema>

export const RuleSummaryListSchema = v.pipe(
  v.array(RuleSummarySchema),
  v.metadata({ ref: 'RuleSummaryList' }),
)

export type RuleSummaryList = v.InferOutput<typeof RuleSummaryListSchema>

export const ListRulesResponseSchema = v.pipe(
  v.object({
    RuleSummaryList: v.intersect([
      RuleSummaryListSchema,
      v.pipe(v.any(), v.description('Summary information about a rule.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListRulesResponse' }),
)

export type ListRulesResponse = v.InferOutput<typeof ListRulesResponseSchema>

export const PEMSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'PEM' }),
)

export type PEM = v.InferOutput<typeof PEMSchema>

export const SecurityKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssociationId: v.intersect([
          AssociationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
            ),
          ),
        ]),
        Key: v.intersect([
          PEMSchema,
          v.pipe(v.any(), v.description('The key of the security key.')),
        ]),
        CreationTime: v.intersect([
          Timestamp2Schema,
          v.pipe(v.any(), v.description('When the security key was created.')),
        ]),
      }),
    ),
    v.description('Configuration information of the security key.'),
  ),
  v.metadata({ ref: 'SecurityKey' }),
)

export type SecurityKey = v.InferOutput<typeof SecurityKeySchema>

export const SecurityKeysListSchema = v.pipe(
  v.array(SecurityKeySchema),
  v.metadata({ ref: 'SecurityKeysList' }),
)

export type SecurityKeysList = v.InferOutput<typeof SecurityKeysListSchema>

export const ListSecurityKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      SecurityKeys: v.intersect([
        SecurityKeysListSchema,
        v.pipe(v.any(), v.description('The security keys.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSecurityKeysResponse' }),
)

export type ListSecurityKeysResponse = v.InferOutput<typeof ListSecurityKeysResponseSchema>

export const PermissionsListSchema = v.pipe(
  v.pipe(v.array(SecurityProfilePermissionSchema), v.maxLength(500)),
  v.metadata({ ref: 'PermissionsList' }),
)

export type PermissionsList = v.InferOutput<typeof PermissionsListSchema>

export const ListSecurityProfilePermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Permissions: v.intersect([
        PermissionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The permissions granted to the security profile. For a complete list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSecurityProfilePermissionsResponse' }),
)

export type ListSecurityProfilePermissionsResponse = v.InferOutput<
  typeof ListSecurityProfilePermissionsResponseSchema
>

export const SecurityProfileSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          SecurityProfileIdSchema,
          v.pipe(v.any(), v.description('The identifier of the security profile.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the security profile.')),
        ]),
        Name: v.intersect([
          SecurityProfileNameSchema,
          v.pipe(v.any(), v.description('The name of the security profile.')),
        ]),
      }),
    ),
    v.description('Contains information about a security profile.'),
  ),
  v.metadata({ ref: 'SecurityProfileSummary' }),
)

export type SecurityProfileSummary = v.InferOutput<typeof SecurityProfileSummarySchema>

export const SecurityProfileSummaryListSchema = v.pipe(
  v.array(SecurityProfileSummarySchema),
  v.metadata({ ref: 'SecurityProfileSummaryList' }),
)

export type SecurityProfileSummaryList = v.InferOutput<typeof SecurityProfileSummaryListSchema>

export const ListSecurityProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      SecurityProfileSummaryList: v.intersect([
        SecurityProfileSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the security profiles.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSecurityProfilesResponse' }),
)

export type ListSecurityProfilesResponse = v.InferOutput<typeof ListSecurityProfilesResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Information about the tags.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TaskTemplateMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          TaskTemplateIdSchema,
          v.pipe(v.any(), v.description('A unique identifier for the task template.')),
        ]),
        Arn: v.intersect([
          TaskTemplateArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task template.')),
        ]),
        Name: v.intersect([
          TaskTemplateNameSchema,
          v.pipe(v.any(), v.description('The name of the task template.')),
        ]),
        Description: v.intersect([
          TaskTemplateDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the task template.')),
        ]),
        Status: v.intersect([
          TaskTemplateStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
            ),
          ),
        ]),
        LastModifiedTime: v.intersect([
          Timestamp2Schema,
          v.pipe(v.any(), v.description('The timestamp when the task template was last modified.')),
        ]),
        CreatedTime: v.intersect([
          Timestamp2Schema,
          v.pipe(v.any(), v.description('The timestamp when the task template was created.')),
        ]),
      }),
    ),
    v.description('Contains summary information about the task template.'),
  ),
  v.metadata({ ref: 'TaskTemplateMetadata' }),
)

export type TaskTemplateMetadata = v.InferOutput<typeof TaskTemplateMetadataSchema>

export const TaskTemplateListSchema = v.pipe(
  v.array(TaskTemplateMetadataSchema),
  v.metadata({ ref: 'TaskTemplateList' }),
)

export type TaskTemplateList = v.InferOutput<typeof TaskTemplateListSchema>

export const ListTaskTemplatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskTemplates: v.intersect([
        TaskTemplateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides details about a list of task templates belonging to an instance.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If there are additional results, this is the token for the next set of results.</p> <important> <p>This is always returned as a null in the response.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTaskTemplatesResponse' }),
)

export type ListTaskTemplatesResponse = v.InferOutput<typeof ListTaskTemplatesResponseSchema>

export const TrafficDistributionGroupSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          TrafficDistributionGroupIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
            ),
          ),
        ]),
        Arn: v.intersect([
          TrafficDistributionGroupArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the traffic distribution group.'),
          ),
        ]),
        Name: v.intersect([
          Name128Schema,
          v.pipe(v.any(), v.description('The name of the traffic distribution group.')),
        ]),
        InstanceArn: v.intersect([
          InstanceArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the traffic distribution group.'),
          ),
        ]),
        Status: v.intersect([
          TrafficDistributionGroupStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the traffic distribution group. </p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>ACTIVE</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has succeeded.</p> </li> <li> <p> <code>CREATION_FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>PENDING_DELETION</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>DELETION_FAILED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdateTrafficDistributionGroup.html">UpdateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about traffic distribution groups.'),
  ),
  v.metadata({ ref: 'TrafficDistributionGroupSummary' }),
)

export type TrafficDistributionGroupSummary = v.InferOutput<
  typeof TrafficDistributionGroupSummarySchema
>

export const TrafficDistributionGroupSummaryListSchema = v.pipe(
  v.pipe(v.array(TrafficDistributionGroupSummarySchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'TrafficDistributionGroupSummaryList' }),
)

export type TrafficDistributionGroupSummaryList = v.InferOutput<
  typeof TrafficDistributionGroupSummaryListSchema
>

export const ListTrafficDistributionGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      TrafficDistributionGroupSummaryList: v.intersect([
        TrafficDistributionGroupSummaryListSchema,
        v.pipe(v.any(), v.description('A list of traffic distribution groups.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTrafficDistributionGroupsResponse' }),
)

export type ListTrafficDistributionGroupsResponse = v.InferOutput<
  typeof ListTrafficDistributionGroupsResponseSchema
>

export const UseCaseTypeSchema = v.pipe(
  v.picklist(['RULES_EVALUATION', 'CONNECT_CAMPAIGNS']),
  v.metadata({ ref: 'UseCaseType' }),
)

export type UseCaseType = v.InferOutput<typeof UseCaseTypeSchema>

export const UseCaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UseCaseId: v.intersect([
          UseCaseIdSchema,
          v.pipe(v.any(), v.description('The identifier for the use case.')),
        ]),
        UseCaseArn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the use case.')),
        ]),
        UseCaseType: v.intersect([
          UseCaseTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains the use case.'),
  ),
  v.metadata({ ref: 'UseCase' }),
)

export type UseCase = v.InferOutput<typeof UseCaseSchema>

export const UseCaseSummaryListSchema = v.pipe(
  v.array(UseCaseSchema),
  v.metadata({ ref: 'UseCaseSummaryList' }),
)

export type UseCaseSummaryList = v.InferOutput<typeof UseCaseSummaryListSchema>

export const ListUseCasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      UseCaseSummaryList: v.intersect([
        UseCaseSummaryListSchema,
        v.pipe(v.any(), v.description('The use cases.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListUseCasesResponse' }),
)

export type ListUseCasesResponse = v.InferOutput<typeof ListUseCasesResponseSchema>

export const HierarchyGroupSummaryListSchema = v.pipe(
  v.array(HierarchyGroupSummarySchema),
  v.metadata({ ref: 'HierarchyGroupSummaryList' }),
)

export type HierarchyGroupSummaryList = v.InferOutput<typeof HierarchyGroupSummaryListSchema>

export const ListUserHierarchyGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserHierarchyGroupSummaryList: v.intersect([
        HierarchyGroupSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the hierarchy groups.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListUserHierarchyGroupsResponse' }),
)

export type ListUserHierarchyGroupsResponse = v.InferOutput<
  typeof ListUserHierarchyGroupsResponseSchema
>

export const UserSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          UserIdSchema,
          v.pipe(v.any(), v.description('The identifier of the user account.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user account.')),
        ]),
        Username: v.intersect([
          AgentUsernameSchema,
          v.pipe(v.any(), v.description('The Amazon Connect user name of the user account.')),
        ]),
      }),
    ),
    v.description('Contains summary information about a user.'),
  ),
  v.metadata({ ref: 'UserSummary' }),
)

export type UserSummary = v.InferOutput<typeof UserSummarySchema>

export const UserSummaryListSchema = v.pipe(
  v.array(UserSummarySchema),
  v.metadata({ ref: 'UserSummaryList' }),
)

export type UserSummaryList = v.InferOutput<typeof UserSummaryListSchema>

export const ListUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserSummaryList: v.intersect([
        UserSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the users.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListUsersResponse' }),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const MonitorContactResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactId: v.intersect([
        ContactIdSchema,
        v.pipe(v.any(), v.description('The identifier of the contact.')),
      ]),
      ContactArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The ARN of the contact.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'MonitorContactResponse' }),
)

export type MonitorContactResponse = v.InferOutput<typeof MonitorContactResponseSchema>

export const MonitorCapabilitySchema = v.pipe(
  v.picklist(['SILENT_MONITOR', 'BARGE']),
  v.metadata({ ref: 'MonitorCapability' }),
)

export type MonitorCapability = v.InferOutput<typeof MonitorCapabilitySchema>

export const PutUserStatusResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutUserStatusResponse' }),
)

export type PutUserStatusResponse = v.InferOutput<typeof PutUserStatusResponseSchema>

export const ReplicateInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the replicated instance. You can find the <code>instanceId</code> in the ARN of the instance. The replicated instance has the same identifier as the instance it was replicated from.',
          ),
        ),
      ]),
      Arn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the replicated instance.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ReplicateInstanceResponse' }),
)

export type ReplicateInstanceResponse = v.InferOutput<typeof ReplicateInstanceResponseSchema>

export const ResumeContactRecordingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ResumeContactRecordingResponse' }),
)

export type ResumeContactRecordingResponse = v.InferOutput<
  typeof ResumeContactRecordingResponseSchema
>

export const AvailableNumberSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PhoneNumber: v.intersect([
          PhoneNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
            ),
          ),
        ]),
        PhoneNumberCountryCode: v.intersect([
          PhoneNumberCountryCodeSchema,
          v.pipe(v.any(), v.description('The ISO country code.')),
        ]),
        PhoneNumberType: v.intersect([
          PhoneNumberTypeSchema,
          v.pipe(v.any(), v.description('The type of phone number.')),
        ]),
      }),
    ),
    v.description('Information about available phone numbers.'),
  ),
  v.metadata({ ref: 'AvailableNumberSummary' }),
)

export type AvailableNumberSummary = v.InferOutput<typeof AvailableNumberSummarySchema>

export const AvailableNumbersListSchema = v.pipe(
  v.array(AvailableNumberSummarySchema),
  v.metadata({ ref: 'AvailableNumbersList' }),
)

export type AvailableNumbersList = v.InferOutput<typeof AvailableNumbersListSchema>

export const SearchAvailablePhoneNumbersResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        LargeNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      AvailableNumbersList: v.intersect([
        AvailableNumbersListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of available phone numbers that you can claim to your Amazon Connect instance or traffic distribution group.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchAvailablePhoneNumbersResponse' }),
)

export type SearchAvailablePhoneNumbersResponse = v.InferOutput<
  typeof SearchAvailablePhoneNumbersResponseSchema
>

export const QueueSearchSummaryListSchema = v.pipe(
  v.array(QueueSchema),
  v.metadata({ ref: 'QueueSearchSummaryList' }),
)

export type QueueSearchSummaryList = v.InferOutput<typeof QueueSearchSummaryListSchema>

export const SearchQueuesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Queues: v.intersect([
        QueueSearchSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the queues.')),
      ]),
      NextToken: v.intersect([
        NextToken2500Schema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      ApproximateTotalCount: v.intersect([
        ApproximateTotalCountSchema,
        v.pipe(
          v.any(),
          v.description('The total number of queues which matched your search query.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchQueuesResponse' }),
)

export type SearchQueuesResponse = v.InferOutput<typeof SearchQueuesResponseSchema>

export const TagConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TagKey: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The tag key in the tag condition.')),
        ]),
        TagValue: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The tag value in the tag condition.')),
        ]),
      }),
    ),
    v.description(
      'A leaf node condition which can be used to specify a tag condition, for example, <code>HAVE BPO = 123</code>. ',
    ),
  ),
  v.metadata({ ref: 'TagCondition' }),
)

export type TagCondition = v.InferOutput<typeof TagConditionSchema>

export const TagAndConditionListSchema = v.pipe(
  v.array(TagConditionSchema),
  v.metadata({ ref: 'TagAndConditionList' }),
)

export type TagAndConditionList = v.InferOutput<typeof TagAndConditionListSchema>

export const TagOrConditionListSchema = v.pipe(
  v.array(TagAndConditionListSchema),
  v.metadata({ ref: 'TagOrConditionList' }),
)

export type TagOrConditionList = v.InferOutput<typeof TagOrConditionListSchema>

export const ControlPlaneTagFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrConditions: v.intersect([
          TagOrConditionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of conditions which would be applied together with an <code>OR</code> condition. ',
            ),
          ),
        ]),
        AndConditions: v.intersect([
          TagAndConditionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of conditions which would be applied together with an <code>AND</code> condition.',
            ),
          ),
        ]),
        TagCondition: v.intersect([
          TagConditionSchema,
          v.pipe(
            v.any(),
            v.description('A leaf node condition which can be used to specify a tag condition. '),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>An object that can be used to specify Tag conditions inside the <code>SearchFilter</code>. This accepts an <code>OR</code> of <code>AND</code> (List of List) input where: </p> <ul> <li> <p>Top level list specifies conditions that need to be applied with <code>OR</code> operator</p> </li> <li> <p>Inner list specifies conditions that need to be applied with <code>AND</code> operator.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'ControlPlaneTagFilter' }),
)

export type ControlPlaneTagFilter = v.InferOutput<typeof ControlPlaneTagFilterSchema>

export const StringComparisonTypeSchema = v.pipe(
  v.picklist(['STARTS_WITH', 'CONTAINS', 'EXACT']),
  v.metadata({ ref: 'StringComparisonType' }),
)

export type StringComparisonType = v.InferOutput<typeof StringComparisonTypeSchema>

export const StringConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FieldName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the field in the string condition.')),
        ]),
        Value: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The value of the string.')),
        ]),
        ComparisonType: v.intersect([
          StringComparisonTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of comparison to be made when evaluating the string condition.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A leaf node condition which can be used to specify a string condition. </p> <note> <p>The currently supported value for <code>FieldName</code>: <code>name</code> </p> </note>',
    ),
  ),
  v.metadata({ ref: 'StringCondition' }),
)

export type StringCondition = v.InferOutput<typeof StringConditionSchema>

export const SearchableQueueTypeSchema = v.pipe(
  v.literal('STANDARD'),
  v.metadata({ ref: 'SearchableQueueType' }),
)

export type SearchableQueueType = v.InferOutput<typeof SearchableQueueTypeSchema>

type QueueSearchConditionListType = v.InferOutput<typeof QueueSearchCriteriaSchema>[]

export const QueueSearchConditionListSchema: v.GenericSchema<QueueSearchConditionListType> = v.pipe(
  v.array(v.lazy(() => QueueSearchCriteriaSchema)),
  v.metadata({ ref: 'QueueSearchConditionList' }),
)

export type QueueSearchConditionList = v.InferOutput<typeof QueueSearchConditionListSchema>

type QueueSearchCriteriaType = {
  OrConditions?:
    | (v.InferOutput<typeof QueueSearchConditionListSchema> & { [key: string]: unknown })
    | undefined
  AndConditions?:
    | (v.InferOutput<typeof QueueSearchConditionListSchema> & { [key: string]: unknown })
    | undefined
  StringCondition?: v.InferOutput<typeof StringConditionSchema> | undefined
  QueueTypeCondition?:
    | (v.InferOutput<typeof SearchableQueueTypeSchema> & { [key: string]: unknown })
    | undefined
}

export const QueueSearchCriteriaSchema: v.GenericSchema<QueueSearchCriteriaType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrConditions: v.intersect([
          v.lazy(() => QueueSearchConditionListSchema),
          v.pipe(
            v.any(),
            v.description(
              'A list of conditions which would be applied together with an OR condition.',
            ),
          ),
        ]),
        AndConditions: v.intersect([
          v.lazy(() => QueueSearchConditionListSchema),
          v.pipe(
            v.any(),
            v.description(
              'A list of conditions which would be applied together with an AND condition.',
            ),
          ),
        ]),
        StringCondition: StringConditionSchema,
        QueueTypeCondition: v.intersect([
          SearchableQueueTypeSchema,
          v.pipe(v.any(), v.description('The type of queue.')),
        ]),
      }),
    ),
    v.description(
      '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
    ),
  ),
  v.metadata({ ref: 'QueueSearchCriteria' }),
)

export type QueueSearchCriteria = v.InferOutput<typeof QueueSearchCriteriaSchema>

export const RoutingProfileListSchema = v.pipe(
  v.array(RoutingProfileSchema),
  v.metadata({ ref: 'RoutingProfileList' }),
)

export type RoutingProfileList = v.InferOutput<typeof RoutingProfileListSchema>

export const SearchRoutingProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      RoutingProfiles: v.intersect([
        RoutingProfileListSchema,
        v.pipe(v.any(), v.description('Information about the routing profiles.')),
      ]),
      NextToken: v.intersect([
        NextToken2500Schema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      ApproximateTotalCount: v.intersect([
        ApproximateTotalCountSchema,
        v.pipe(
          v.any(),
          v.description('The total number of routing profiles which matched your search query.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchRoutingProfilesResponse' }),
)

export type SearchRoutingProfilesResponse = v.InferOutput<
  typeof SearchRoutingProfilesResponseSchema
>

type RoutingProfileSearchConditionListType = v.InferOutput<
  typeof RoutingProfileSearchCriteriaSchema
>[]

export const RoutingProfileSearchConditionListSchema: v.GenericSchema<RoutingProfileSearchConditionListType> =
  v.pipe(
    v.array(v.lazy(() => RoutingProfileSearchCriteriaSchema)),
    v.metadata({ ref: 'RoutingProfileSearchConditionList' }),
  )

export type RoutingProfileSearchConditionList = v.InferOutput<
  typeof RoutingProfileSearchConditionListSchema
>

type RoutingProfileSearchCriteriaType = {
  OrConditions?:
    | (v.InferOutput<typeof RoutingProfileSearchConditionListSchema> & { [key: string]: unknown })
    | undefined
  AndConditions?:
    | (v.InferOutput<typeof RoutingProfileSearchConditionListSchema> & { [key: string]: unknown })
    | undefined
  StringCondition?: v.InferOutput<typeof StringConditionSchema> | undefined
}

export const RoutingProfileSearchCriteriaSchema: v.GenericSchema<RoutingProfileSearchCriteriaType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          OrConditions: v.intersect([
            v.lazy(() => RoutingProfileSearchConditionListSchema),
            v.pipe(
              v.any(),
              v.description(
                'A list of conditions which would be applied together with an OR condition.',
              ),
            ),
          ]),
          AndConditions: v.intersect([
            v.lazy(() => RoutingProfileSearchConditionListSchema),
            v.pipe(
              v.any(),
              v.description(
                'A list of conditions which would be applied together with an AND condition.',
              ),
            ),
          ]),
          StringCondition: StringConditionSchema,
        }),
      ),
      v.description(
        '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      ),
    ),
    v.metadata({ ref: 'RoutingProfileSearchCriteria' }),
  )

export type RoutingProfileSearchCriteria = v.InferOutput<typeof RoutingProfileSearchCriteriaSchema>

export const SecurityProfileSearchSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          SecurityProfileIdSchema,
          v.pipe(v.any(), v.description('The identifier of the security profile.')),
        ]),
        OrganizationResourceId: v.intersect([
          InstanceIdSchema,
          v.pipe(v.any(), v.description('The organization resource identifier.')),
        ]),
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the security profile.')),
        ]),
        SecurityProfileName: v.intersect([
          SecurityProfileNameSchema,
          v.pipe(v.any(), v.description('The name of the security profile.')),
        ]),
        Description: v.intersect([
          SecurityProfileDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the security profile.')),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the returned security profiles.'),
  ),
  v.metadata({ ref: 'SecurityProfileSearchSummary' }),
)

export type SecurityProfileSearchSummary = v.InferOutput<typeof SecurityProfileSearchSummarySchema>

export const SecurityProfilesSearchSummaryListSchema = v.pipe(
  v.array(SecurityProfileSearchSummarySchema),
  v.metadata({ ref: 'SecurityProfilesSearchSummaryList' }),
)

export type SecurityProfilesSearchSummaryList = v.InferOutput<
  typeof SecurityProfilesSearchSummaryListSchema
>

export const SearchSecurityProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      SecurityProfiles: v.intersect([
        SecurityProfilesSearchSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the security profiles.')),
      ]),
      NextToken: v.intersect([
        NextToken2500Schema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      ApproximateTotalCount: v.intersect([
        ApproximateTotalCountSchema,
        v.pipe(
          v.any(),
          v.description('The total number of security profiles which matched your search query.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchSecurityProfilesResponse' }),
)

export type SearchSecurityProfilesResponse = v.InferOutput<
  typeof SearchSecurityProfilesResponseSchema
>

type SecurityProfileSearchConditionListType = v.InferOutput<
  typeof SecurityProfileSearchCriteriaSchema
>[]

export const SecurityProfileSearchConditionListSchema: v.GenericSchema<SecurityProfileSearchConditionListType> =
  v.pipe(
    v.array(v.lazy(() => SecurityProfileSearchCriteriaSchema)),
    v.metadata({ ref: 'SecurityProfileSearchConditionList' }),
  )

export type SecurityProfileSearchConditionList = v.InferOutput<
  typeof SecurityProfileSearchConditionListSchema
>

type SecurityProfileSearchCriteriaType = {
  OrConditions?:
    | (v.InferOutput<typeof SecurityProfileSearchConditionListSchema> & { [key: string]: unknown })
    | undefined
  AndConditions?:
    | (v.InferOutput<typeof SecurityProfileSearchConditionListSchema> & { [key: string]: unknown })
    | undefined
  StringCondition?: v.InferOutput<typeof StringConditionSchema> | undefined
}

export const SecurityProfileSearchCriteriaSchema: v.GenericSchema<SecurityProfileSearchCriteriaType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          OrConditions: v.intersect([
            v.lazy(() => SecurityProfileSearchConditionListSchema),
            v.pipe(
              v.any(),
              v.description(
                'A list of conditions which would be applied together with an OR condition.',
              ),
            ),
          ]),
          AndConditions: v.intersect([
            v.lazy(() => SecurityProfileSearchConditionListSchema),
            v.pipe(
              v.any(),
              v.description(
                'A list of conditions which would be applied together with an AND condition.',
              ),
            ),
          ]),
          StringCondition: StringConditionSchema,
        }),
      ),
      v.description(
        '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
      ),
    ),
    v.metadata({ ref: 'SecurityProfileSearchCriteria' }),
  )

export type SecurityProfileSearchCriteria = v.InferOutput<
  typeof SecurityProfileSearchCriteriaSchema
>

export const UserIdentityInfoLiteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FirstName: v.intersect([
          AgentFirstNameSchema,
          v.pipe(v.any(), v.description("The user's first name.")),
        ]),
        LastName: v.intersect([
          AgentLastNameSchema,
          v.pipe(v.any(), v.description("The user's last name.")),
        ]),
      }),
    ),
    v.description("The user's first name and last name."),
  ),
  v.metadata({ ref: 'UserIdentityInfoLite' }),
)

export type UserIdentityInfoLite = v.InferOutput<typeof UserIdentityInfoLiteSchema>

export const UserSearchSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user.')),
        ]),
        DirectoryUserId: v.intersect([
          DirectoryUserIdSchema,
          v.pipe(v.any(), v.description('The directory identifier of the user.')),
        ]),
        HierarchyGroupId: v.intersect([
          HierarchyGroupIdSchema,
          v.pipe(v.any(), v.description("The identifier of the user's hierarchy group.")),
        ]),
        Id: v.intersect([
          UserIdSchema,
          v.pipe(v.any(), v.description("The identifier of the user's summary.")),
        ]),
        IdentityInfo: v.intersect([
          UserIdentityInfoLiteSchema,
          v.pipe(v.any(), v.description("The user's first name and last name.")),
        ]),
        PhoneConfig: UserPhoneConfigSchema,
        RoutingProfileId: v.intersect([
          RoutingProfileIdSchema,
          v.pipe(v.any(), v.description("The identifier of the user's routing profile.")),
        ]),
        SecurityProfileIds: v.intersect([
          SecurityProfileIdsSchema,
          v.pipe(v.any(), v.description("The identifiers of the user's security profiles.")),
        ]),
        Tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ]),
        Username: v.intersect([
          AgentUsernameSchema,
          v.pipe(v.any(), v.description('The name of the user.')),
        ]),
      }),
    ),
    v.description('Information about the returned users.'),
  ),
  v.metadata({ ref: 'UserSearchSummary' }),
)

export type UserSearchSummary = v.InferOutput<typeof UserSearchSummarySchema>

export const UserSearchSummaryListSchema = v.pipe(
  v.array(UserSearchSummarySchema),
  v.metadata({ ref: 'UserSearchSummaryList' }),
)

export type UserSearchSummaryList = v.InferOutput<typeof UserSearchSummaryListSchema>

export const SearchUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Users: v.intersect([
        UserSearchSummaryListSchema,
        v.pipe(v.any(), v.description('Information about the users.')),
      ]),
      NextToken: v.intersect([
        NextToken2500Schema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
      ApproximateTotalCount: v.intersect([
        ApproximateTotalCountSchema,
        v.pipe(v.any(), v.description('The total number of users who matched your search query.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchUsersResponse' }),
)

export type SearchUsersResponse = v.InferOutput<typeof SearchUsersResponseSchema>

export const HierarchyGroupMatchTypeSchema = v.pipe(
  v.picklist(['EXACT', 'WITH_CHILD_GROUPS']),
  v.metadata({ ref: 'HierarchyGroupMatchType' }),
)

export type HierarchyGroupMatchType = v.InferOutput<typeof HierarchyGroupMatchTypeSchema>

export const HierarchyGroupConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The value in the hierarchy group condition.')),
        ]),
        HierarchyGroupMatchType: v.intersect([
          HierarchyGroupMatchTypeSchema,
          v.pipe(v.any(), v.description('The type of hierarchy group match.')),
        ]),
      }),
    ),
    v.description(
      'A leaf node condition which can be used to specify a hierarchy group condition.',
    ),
  ),
  v.metadata({ ref: 'HierarchyGroupCondition' }),
)

export type HierarchyGroupCondition = v.InferOutput<typeof HierarchyGroupConditionSchema>

type UserSearchConditionListType = v.InferOutput<typeof UserSearchCriteriaSchema>[]

export const UserSearchConditionListSchema: v.GenericSchema<UserSearchConditionListType> = v.pipe(
  v.array(v.lazy(() => UserSearchCriteriaSchema)),
  v.metadata({ ref: 'UserSearchConditionList' }),
)

export type UserSearchConditionList = v.InferOutput<typeof UserSearchConditionListSchema>

type UserSearchCriteriaType = {
  OrConditions?:
    | (v.InferOutput<typeof UserSearchConditionListSchema> & { [key: string]: unknown })
    | undefined
  AndConditions?:
    | (v.InferOutput<typeof UserSearchConditionListSchema> & { [key: string]: unknown })
    | undefined
  StringCondition?:
    | (v.InferOutput<typeof StringConditionSchema> & { [key: string]: unknown })
    | undefined
  HierarchyGroupCondition?:
    | (v.InferOutput<typeof HierarchyGroupConditionSchema> & { [key: string]: unknown })
    | undefined
}

export const UserSearchCriteriaSchema: v.GenericSchema<UserSearchCriteriaType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrConditions: v.intersect([
          v.lazy(() => UserSearchConditionListSchema),
          v.pipe(
            v.any(),
            v.description(
              'A list of conditions which would be applied together with an <code>OR</code> condition.',
            ),
          ),
        ]),
        AndConditions: v.intersect([
          v.lazy(() => UserSearchConditionListSchema),
          v.pipe(
            v.any(),
            v.description(
              'A list of conditions which would be applied together with an <code>AND</code> condition. ',
            ),
          ),
        ]),
        StringCondition: v.intersect([
          StringConditionSchema,
          v.pipe(
            v.any(),
            v.description('A leaf node condition which can be used to specify a string condition.'),
          ),
        ]),
        HierarchyGroupCondition: v.intersect([
          HierarchyGroupConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A leaf node condition which can be used to specify a hierarchy group condition.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
    ),
  ),
  v.metadata({ ref: 'UserSearchCriteria' }),
)

export type UserSearchCriteria = v.InferOutput<typeof UserSearchCriteriaSchema>

export const VocabularySummarySchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        VocabularyNameSchema,
        v.pipe(v.any(), v.description('A unique name of the custom vocabulary.')),
      ]),
      Id: v.intersect([
        VocabularyIdSchema,
        v.pipe(v.any(), v.description('The identifier of the custom vocabulary.')),
      ]),
      Arn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the custom vocabulary.')),
      ]),
      LanguageCode: v.intersect([
        VocabularyLanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          ),
        ),
      ]),
      State: v.intersect([
        VocabularyStateSchema,
        v.pipe(v.any(), v.description('The current state of the custom vocabulary.')),
      ]),
      LastModifiedTime: v.intersect([
        VocabularyLastModifiedTimeSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the custom vocabulary was last modified.'),
        ),
      ]),
      FailureReason: v.optional(
        v.intersect([
          VocabularyFailureReasonSchema,
          v.pipe(v.any(), v.description('The reason why the custom vocabulary was not created.')),
        ]),
      ),
    }),
    v.description('Contains summary information about the custom vocabulary.'),
  ),
  v.metadata({ ref: 'VocabularySummary' }),
)

export type VocabularySummary = v.InferOutput<typeof VocabularySummarySchema>

export const VocabularySummaryListSchema = v.pipe(
  v.array(VocabularySummarySchema),
  v.metadata({ ref: 'VocabularySummaryList' }),
)

export type VocabularySummaryList = v.InferOutput<typeof VocabularySummaryListSchema>

export const SearchVocabulariesResponseSchema = v.pipe(
  v.partial(
    v.object({
      VocabularySummaryList: v.intersect([
        VocabularySummaryListSchema,
        v.pipe(v.any(), v.description('The list of the available custom vocabularies.')),
      ]),
      NextToken: v.intersect([
        VocabularyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the token for the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchVocabulariesResponse' }),
)

export type SearchVocabulariesResponse = v.InferOutput<typeof SearchVocabulariesResponseSchema>

export const StartChatContactResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactId: v.intersect([
        ContactIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of this contact within the Amazon Connect instance. '),
        ),
      ]),
      ParticipantId: v.intersect([
        ParticipantIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for a chat participant. The participantId for a chat participant is the same throughout the chat lifecycle.',
          ),
        ),
      ]),
      ParticipantToken: v.intersect([
        ParticipantTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token used by the chat participant to call <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a>. The participant token is valid for the lifetime of a chat participant.',
          ),
        ),
      ]),
      ContinuedFromContactId: v.intersect([
        ContactIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The contactId from which a persistent chat session is started. This field is populated only for persistent chats.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartChatContactResponse' }),
)

export type StartChatContactResponse = v.InferOutput<typeof StartChatContactResponseSchema>

export const ChatContentTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ChatContentType' }),
)

export type ChatContentType = v.InferOutput<typeof ChatContentTypeSchema>

export const ChatContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
  v.metadata({ ref: 'ChatContent' }),
)

export type ChatContent = v.InferOutput<typeof ChatContentSchema>

export const SupportedMessagingContentTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'SupportedMessagingContentType' }),
)

export type SupportedMessagingContentType = v.InferOutput<
  typeof SupportedMessagingContentTypeSchema
>

export const RehydrationTypeSchema = v.pipe(
  v.picklist(['ENTIRE_PAST_SESSION', 'FROM_SEGMENT']),
  v.metadata({ ref: 'RehydrationType' }),
)

export type RehydrationType = v.InferOutput<typeof RehydrationTypeSchema>

export const StartContactRecordingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartContactRecordingResponse' }),
)

export type StartContactRecordingResponse = v.InferOutput<
  typeof StartContactRecordingResponseSchema
>

export const VoiceRecordingTrackSchema = v.pipe(
  v.picklist(['FROM_AGENT', 'TO_AGENT', 'ALL']),
  v.metadata({ ref: 'VoiceRecordingTrack' }),
)

export type VoiceRecordingTrack = v.InferOutput<typeof VoiceRecordingTrackSchema>

export const StreamingIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'StreamingId' }),
)

export type StreamingId = v.InferOutput<typeof StreamingIdSchema>

export const StartContactStreamingResponseSchema = v.pipe(
  v.object({
    StreamingId: v.intersect([
      StreamingIdSchema,
      v.pipe(v.any(), v.description('The identifier of the streaming configuration enabled. ')),
    ]),
  }),
  v.metadata({ ref: 'StartContactStreamingResponse' }),
)

export type StartContactStreamingResponse = v.InferOutput<
  typeof StartContactStreamingResponseSchema
>

export const ChatStreamingEndpointARNSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
  v.metadata({ ref: 'ChatStreamingEndpointARN' }),
)

export type ChatStreamingEndpointARN = v.InferOutput<typeof ChatStreamingEndpointARNSchema>

export const StartOutboundVoiceContactResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactId: v.intersect([
        ContactIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of this contact within the Amazon Connect instance.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartOutboundVoiceContactResponse' }),
)

export type StartOutboundVoiceContactResponse = v.InferOutput<
  typeof StartOutboundVoiceContactResponseSchema
>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DestinationNotAllowedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DestinationNotAllowedException' }),
)

export type DestinationNotAllowedException = v.InferOutput<
  typeof DestinationNotAllowedExceptionSchema
>

export const OutboundContactNotPermittedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OutboundContactNotPermittedException' }),
)

export type OutboundContactNotPermittedException = v.InferOutput<
  typeof OutboundContactNotPermittedExceptionSchema
>

export const StartTaskContactResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactId: v.intersect([
        ContactIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of this contact within the Amazon Connect instance.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartTaskContactResponse' }),
)

export type StartTaskContactResponse = v.InferOutput<typeof StartTaskContactResponseSchema>

export const StopContactResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopContactResponse' }),
)

export type StopContactResponse = v.InferOutput<typeof StopContactResponseSchema>

export const ContactNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ContactNotFoundException' }),
)

export type ContactNotFoundException = v.InferOutput<typeof ContactNotFoundExceptionSchema>

export const StopContactRecordingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopContactRecordingResponse' }),
)

export type StopContactRecordingResponse = v.InferOutput<typeof StopContactRecordingResponseSchema>

export const StopContactStreamingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopContactStreamingResponse' }),
)

export type StopContactStreamingResponse = v.InferOutput<typeof StopContactStreamingResponseSchema>

export const SuspendContactRecordingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'SuspendContactRecordingResponse' }),
)

export type SuspendContactRecordingResponse = v.InferOutput<
  typeof SuspendContactRecordingResponseSchema
>

export const TransferContactResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactId: v.intersect([
        ContactIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the contact in this instance of Amazon Connect. '),
        ),
      ]),
      ContactArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'TransferContactResponse' }),
)

export type TransferContactResponse = v.InferOutput<typeof TransferContactResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateContactResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateContactResponse' }),
)

export type UpdateContactResponse = v.InferOutput<typeof UpdateContactResponseSchema>

export const UpdateContactAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateContactAttributesResponse' }),
)

export type UpdateContactAttributesResponse = v.InferOutput<
  typeof UpdateContactAttributesResponseSchema
>

export const UpdateContactFlowContentResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateContactFlowContentResponse' }),
)

export type UpdateContactFlowContentResponse = v.InferOutput<
  typeof UpdateContactFlowContentResponseSchema
>

export const UpdateContactFlowMetadataResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateContactFlowMetadataResponse' }),
)

export type UpdateContactFlowMetadataResponse = v.InferOutput<
  typeof UpdateContactFlowMetadataResponseSchema
>

export const UpdateContactFlowModuleContentResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateContactFlowModuleContentResponse' }),
)

export type UpdateContactFlowModuleContentResponse = v.InferOutput<
  typeof UpdateContactFlowModuleContentResponseSchema
>

export const UpdateContactFlowModuleMetadataResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateContactFlowModuleMetadataResponse' }),
)

export type UpdateContactFlowModuleMetadataResponse = v.InferOutput<
  typeof UpdateContactFlowModuleMetadataResponseSchema
>

export const UpdateContactFlowNameResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateContactFlowNameResponse' }),
)

export type UpdateContactFlowNameResponse = v.InferOutput<
  typeof UpdateContactFlowNameResponseSchema
>

export const UpdateContactScheduleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateContactScheduleResponse' }),
)

export type UpdateContactScheduleResponse = v.InferOutput<
  typeof UpdateContactScheduleResponseSchema
>

export const UpdateParticipantRoleConfigResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateParticipantRoleConfigResponse' }),
)

export type UpdateParticipantRoleConfigResponse = v.InferOutput<
  typeof UpdateParticipantRoleConfigResponseSchema
>

export const TimerEligibleParticipantRolesSchema = v.pipe(
  v.picklist(['CUSTOMER', 'AGENT']),
  v.metadata({ ref: 'TimerEligibleParticipantRoles' }),
)

export type TimerEligibleParticipantRoles = v.InferOutput<
  typeof TimerEligibleParticipantRolesSchema
>

export const ParticipantTimerTypeSchema = v.pipe(
  v.picklist(['IDLE', 'DISCONNECT_NONCUSTOMER']),
  v.metadata({ ref: 'ParticipantTimerType' }),
)

export type ParticipantTimerType = v.InferOutput<typeof ParticipantTimerTypeSchema>

export const ParticipantTimerActionSchema = v.pipe(
  v.literal('Unset'),
  v.metadata({ ref: 'ParticipantTimerAction' }),
)

export type ParticipantTimerAction = v.InferOutput<typeof ParticipantTimerActionSchema>

export const ParticipantTimerDurationInMinutesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(480)),
  v.metadata({ ref: 'ParticipantTimerDurationInMinutes' }),
)

export type ParticipantTimerDurationInMinutes = v.InferOutput<
  typeof ParticipantTimerDurationInMinutesSchema
>

export const ParticipantTimerValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParticipantTimerAction: v.intersect([
          ParticipantTimerActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timer action. Currently only one value is allowed: <code>Unset</code>. It deletes a timer.',
            ),
          ),
        ]),
        ParticipantTimerDurationInMinutes: v.intersect([
          ParticipantTimerDurationInMinutesSchema,
          v.pipe(v.any(), v.description('The duration of a timer, in minutes. ')),
        ]),
      }),
    ),
    v.description(
      '<p>The value of the timer. Either the timer action (<code>Unset</code> to delete the timer), or the duration of the timer in minutes. Only one value can be set.</p> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'ParticipantTimerValue' }),
)

export type ParticipantTimerValue = v.InferOutput<typeof ParticipantTimerValueSchema>

export const ParticipantTimerConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ParticipantRole: v.intersect([
        TimerEligibleParticipantRolesSchema,
        v.pipe(v.any(), v.description('The role of the participant in the chat conversation.')),
      ]),
      TimerType: v.intersect([
        ParticipantTimerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of timer. <code>IDLE</code> indicates the timer applies for considering a human chat participant as idle. <code>DISCONNECT_NONCUSTOMER</code> indicates the timer applies to automatically disconnecting a chat participant due to idleness.',
          ),
        ),
      ]),
      TimerValue: v.intersect([
        ParticipantTimerValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the timer. Either the timer action (Unset to delete the timer), or the duration of the timer in minutes. Only one value can be set.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Configuration information for the timer. After the timer configuration is set, it persists for the duration of the chat. It persists across new contacts in the chain, for example, transfer contacts.</p> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'ParticipantTimerConfiguration' }),
)

export type ParticipantTimerConfiguration = v.InferOutput<
  typeof ParticipantTimerConfigurationSchema
>

export const ParticipantTimerConfigListSchema = v.pipe(
  v.pipe(v.array(ParticipantTimerConfigurationSchema), v.minLength(1), v.maxLength(6)),
  v.metadata({ ref: 'ParticipantTimerConfigList' }),
)

export type ParticipantTimerConfigList = v.InferOutput<typeof ParticipantTimerConfigListSchema>

export const ChatParticipantRoleConfigSchema = v.pipe(
  v.pipe(
    v.object({
      ParticipantTimerConfigList: v.intersect([
        ParticipantTimerConfigListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of participant timers. You can specify any unique combination of role and timer type. Duplicate entries error out the request with a 400.',
          ),
        ),
      ]),
    }),
    v.description('Configuration information for the chat participant role.'),
  ),
  v.metadata({ ref: 'ChatParticipantRoleConfig' }),
)

export type ChatParticipantRoleConfig = v.InferOutput<typeof ChatParticipantRoleConfigSchema>

export const UpdatePhoneNumberResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberId: v.intersect([
        PhoneNumberIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the phone number.')),
      ]),
      PhoneNumberArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the phone number.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdatePhoneNumberResponse' }),
)

export type UpdatePhoneNumberResponse = v.InferOutput<typeof UpdatePhoneNumberResponseSchema>

export const UpdateTaskTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          ),
        ),
      ]),
      Id: v.intersect([
        TaskTemplateIdSchema,
        v.pipe(v.any(), v.description('The identifier of the task template resource.')),
      ]),
      Arn: v.intersect([
        TaskTemplateArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the task template resource.'),
        ),
      ]),
      Name: v.intersect([
        TaskTemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the task template.')),
      ]),
      Description: v.intersect([
        TaskTemplateDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the task template.')),
      ]),
      ContactFlowId: v.intersect([
        ContactFlowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
          ),
        ),
      ]),
      Constraints: v.intersect([
        TaskTemplateConstraintsSchema,
        v.pipe(v.any(), v.description('Constraints that are applicable to the fields listed.')),
      ]),
      Defaults: v.intersect([
        TaskTemplateDefaultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default values for fields when a task is created by referencing this template.',
          ),
        ),
      ]),
      Fields: v.intersect([
        TaskTemplateFieldsSchema,
        v.pipe(v.any(), v.description('Fields that are part of the template.')),
      ]),
      Status: v.intersect([
        TaskTemplateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          ),
        ),
      ]),
      LastModifiedTime: v.intersect([
        Timestamp2Schema,
        v.pipe(v.any(), v.description('The timestamp when the task template was last modified.')),
      ]),
      CreatedTime: v.intersect([
        Timestamp2Schema,
        v.pipe(v.any(), v.description('The timestamp when the task template was created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTaskTemplateResponse' }),
)

export type UpdateTaskTemplateResponse = v.InferOutput<typeof UpdateTaskTemplateResponseSchema>

export const UpdateTrafficDistributionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateTrafficDistributionResponse' }),
)

export type UpdateTrafficDistributionResponse = v.InferOutput<
  typeof UpdateTrafficDistributionResponseSchema
>

export const HierarchyLevelUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        HierarchyLevelNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the user hierarchy level. Must not be more than 50 characters.',
          ),
        ),
      ]),
    }),
    v.description('Contains information about the hierarchy level to update.'),
  ),
  v.metadata({ ref: 'HierarchyLevelUpdate' }),
)

export type HierarchyLevelUpdate = v.InferOutput<typeof HierarchyLevelUpdateSchema>

export const AgentStatusTypesSchema = v.pipe(
  v.pipe(v.array(AgentStatusTypeSchema), v.maxLength(3)),
  v.metadata({ ref: 'AgentStatusTypes' }),
)

export type AgentStatusTypes = v.InferOutput<typeof AgentStatusTypesSchema>

export const AllowedMonitorCapabilitiesSchema = v.pipe(
  v.pipe(v.array(MonitorCapabilitySchema), v.maxLength(2)),
  v.metadata({ ref: 'AllowedMonitorCapabilities' }),
)

export type AllowedMonitorCapabilities = v.InferOutput<typeof AllowedMonitorCapabilitiesSchema>

export const AnswerMachineDetectionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EnableAnswerMachineDetection: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'The flag to indicate if answer machine detection analysis needs to be performed for a voice call. If set to <code>true</code>, <code>TrafficType</code> must be set as <code>CAMPAIGN</code>. ',
            ),
          ),
        ]),
        AwaitAnswerMachinePrompt: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Wait for the answering machine prompt.')),
        ]),
      }),
    ),
    v.description('Configuration of the answering machine detection.'),
  ),
  v.metadata({ ref: 'AnswerMachineDetectionConfig' }),
)

export type AnswerMachineDetectionConfig = v.InferOutput<typeof AnswerMachineDetectionConfigSchema>

export const AssociateApprovedOriginRequestSchema = v.pipe(
  v.object({
    Origin: v.intersect([
      OriginSchema,
      v.pipe(v.any(), v.description('The domain to add to your allow list.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateApprovedOriginRequest' }),
)

export type AssociateApprovedOriginRequest = v.InferOutput<
  typeof AssociateApprovedOriginRequestSchema
>

export const AssociateBotRequestSchema = v.pipe(
  v.partial(
    v.object({
      LexBot: LexBotSchema,
      LexV2Bot: v.intersect([
        LexV2BotSchema,
        v.pipe(v.any(), v.description('The Amazon Lex V2 bot to associate with the instance.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateBotRequest' }),
)

export type AssociateBotRequest = v.InferOutput<typeof AssociateBotRequestSchema>

export const AssociateDefaultVocabularyRequestSchema = v.pipe(
  v.partial(
    v.object({
      VocabularyId: v.intersect([
        VocabularyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateDefaultVocabularyRequest' }),
)

export type AssociateDefaultVocabularyRequest = v.InferOutput<
  typeof AssociateDefaultVocabularyRequestSchema
>

export const InstanceStorageResourceTypeSchema = v.pipe(
  v.picklist([
    'CHAT_TRANSCRIPTS',
    'CALL_RECORDINGS',
    'SCHEDULED_REPORTS',
    'MEDIA_STREAMS',
    'CONTACT_TRACE_RECORDS',
    'AGENT_EVENTS',
    'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
    'ATTACHMENTS',
    'CONTACT_EVALUATIONS',
  ]),
  v.metadata({ ref: 'InstanceStorageResourceType' }),
)

export type InstanceStorageResourceType = v.InferOutput<typeof InstanceStorageResourceTypeSchema>

export const AssociateInstanceStorageConfigRequestSchema = v.pipe(
  v.object({
    ResourceType: v.intersect([
      InstanceStorageResourceTypeSchema,
      v.pipe(v.any(), v.description('A valid resource type.')),
    ]),
    StorageConfig: v.intersect([
      InstanceStorageConfigSchema,
      v.pipe(v.any(), v.description('A valid storage type.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateInstanceStorageConfigRequest' }),
)

export type AssociateInstanceStorageConfigRequest = v.InferOutput<
  typeof AssociateInstanceStorageConfigRequestSchema
>

export const AssociateLambdaFunctionRequestSchema = v.pipe(
  v.object({
    FunctionArn: v.intersect([
      FunctionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateLambdaFunctionRequest' }),
)

export type AssociateLambdaFunctionRequest = v.InferOutput<
  typeof AssociateLambdaFunctionRequestSchema
>

export const AssociateLexBotRequestSchema = v.pipe(
  v.object({
    LexBot: v.intersect([
      LexBotSchema,
      v.pipe(v.any(), v.description('The Amazon Lex bot to associate with the instance.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateLexBotRequest' }),
)

export type AssociateLexBotRequest = v.InferOutput<typeof AssociateLexBotRequestSchema>

export const AssociatePhoneNumberContactFlowRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ContactFlowId: v.intersect([
      ContactFlowIdSchema,
      v.pipe(v.any(), v.description('The identifier of the flow.')),
    ]),
  }),
  v.metadata({ ref: 'AssociatePhoneNumberContactFlowRequest' }),
)

export type AssociatePhoneNumberContactFlowRequest = v.InferOutput<
  typeof AssociatePhoneNumberContactFlowRequestSchema
>

export const QuickConnectsListSchema = v.pipe(
  v.pipe(v.array(QuickConnectIdSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'QuickConnectsList' }),
)

export type QuickConnectsList = v.InferOutput<typeof QuickConnectsListSchema>

export const AssociateQueueQuickConnectsRequestSchema = v.pipe(
  v.object({
    QuickConnectIds: v.intersect([
      QuickConnectsListSchema,
      v.pipe(v.any(), v.description('The quick connects to associate with this queue.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateQueueQuickConnectsRequest' }),
)

export type AssociateQueueQuickConnectsRequest = v.InferOutput<
  typeof AssociateQueueQuickConnectsRequestSchema
>

export const RoutingProfileQueueConfigListSchema = v.pipe(
  v.pipe(v.array(RoutingProfileQueueConfigSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'RoutingProfileQueueConfigList' }),
)

export type RoutingProfileQueueConfigList = v.InferOutput<
  typeof RoutingProfileQueueConfigListSchema
>

export const AssociateRoutingProfileQueuesRequestSchema = v.pipe(
  v.object({
    QueueConfigs: v.intersect([
      RoutingProfileQueueConfigListSchema,
      v.pipe(v.any(), v.description('The queues to associate with this routing profile.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateRoutingProfileQueuesRequest' }),
)

export type AssociateRoutingProfileQueuesRequest = v.InferOutput<
  typeof AssociateRoutingProfileQueuesRequestSchema
>

export const AssociateSecurityKeyRequestSchema = v.pipe(
  v.object({
    Key: v.intersect([
      PEMSchema,
      v.pipe(v.any(), v.description('A valid security key in PEM format.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateSecurityKeyRequest' }),
)

export type AssociateSecurityKeyRequest = v.InferOutput<typeof AssociateSecurityKeyRequestSchema>

export const AttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32767)),
  v.metadata({ ref: 'AttributeName' }),
)

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const CampaignIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'CampaignId' }),
)

export type CampaignId = v.InferOutput<typeof CampaignIdSchema>

export const ChatDurationInMinutesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(10080)),
  v.metadata({ ref: 'ChatDurationInMinutes' }),
)

export type ChatDurationInMinutes = v.InferOutput<typeof ChatDurationInMinutesSchema>

export const ChatMessageSchema = v.pipe(
  v.pipe(
    v.object({
      ContentType: v.intersect([
        ChatContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
          ),
        ),
      ]),
      Content: v.intersect([
        ChatContentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The content of the chat message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description('A chat message.'),
  ),
  v.metadata({ ref: 'ChatMessage' }),
)

export type ChatMessage = v.InferOutput<typeof ChatMessageSchema>

export const ChatStreamingConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      StreamingEndpointArn: v.intersect([
        ChatStreamingEndpointARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the standard Amazon SNS topic. The Amazon Resource Name (ARN) of the streaming endpoint that is used to publish real-time message streaming for chat conversations.',
          ),
        ),
      ]),
    }),
    v.description('The streaming configuration, such as the Amazon SNS streaming endpoint.'),
  ),
  v.metadata({ ref: 'ChatStreamingConfiguration' }),
)

export type ChatStreamingConfiguration = v.InferOutput<typeof ChatStreamingConfigurationSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(500)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const ClaimPhoneNumberRequestSchema = v.pipe(
  v.object({
    TargetArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
        ),
      ),
    ]),
    PhoneNumber: v.intersect([
      PhoneNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The phone number you want to claim. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
        ),
      ),
    ]),
    PhoneNumberDescription: v.optional(
      v.intersect([
        PhoneNumberDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the phone number.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p> <p>Pattern: <code>^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ClaimPhoneNumberRequest' }),
)

export type ClaimPhoneNumberRequest = v.InferOutput<typeof ClaimPhoneNumberRequestSchema>

export const ContactFlowTypesSchema = v.pipe(
  v.pipe(v.array(ContactFlowTypeSchema), v.maxLength(10)),
  v.metadata({ ref: 'ContactFlowTypes' }),
)

export type ContactFlowTypes = v.InferOutput<typeof ContactFlowTypesSchema>

export const CreateAgentStatusRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      AgentStatusNameSchema,
      v.pipe(v.any(), v.description('The name of the status.')),
    ]),
    Description: v.optional(
      v.intersect([
        AgentStatusDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the status.')),
      ]),
    ),
    State: v.intersect([
      AgentStatusStateSchema,
      v.pipe(v.any(), v.description('The state of the status.')),
    ]),
    DisplayOrder: v.optional(
      v.intersect([
        AgentStatusOrderNumberSchema,
        v.pipe(v.any(), v.description('The display order of the status.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAgentStatusRequest' }),
)

export type CreateAgentStatusRequest = v.InferOutput<typeof CreateAgentStatusRequestSchema>

export const CreateContactFlowModuleRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ContactFlowModuleNameSchema,
      v.pipe(v.any(), v.description('The name of the flow module.')),
    ]),
    Description: v.optional(
      v.intersect([
        ContactFlowModuleDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the flow module. ')),
      ]),
    ),
    Content: v.intersect([
      ContactFlowModuleContentSchema,
      v.pipe(v.any(), v.description('The content of the flow module.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateContactFlowModuleRequest' }),
)

export type CreateContactFlowModuleRequest = v.InferOutput<
  typeof CreateContactFlowModuleRequestSchema
>

export const CreateContactFlowRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ContactFlowNameSchema,
      v.pipe(v.any(), v.description('The name of the flow.')),
    ]),
    Type: v.intersect([
      ContactFlowTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        ContactFlowDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the flow. ')),
      ]),
    ),
    Content: v.intersect([
      ContactFlowContentSchema,
      v.pipe(v.any(), v.description('The content of the flow. ')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateContactFlowRequest' }),
)

export type CreateContactFlowRequest = v.InferOutput<typeof CreateContactFlowRequestSchema>

export const CreateHoursOfOperationRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      CommonNameLength127Schema,
      v.pipe(v.any(), v.description('The name of the hours of operation.')),
    ]),
    Description: v.optional(
      v.intersect([
        HoursOfOperationDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the hours of operation.')),
      ]),
    ),
    TimeZone: v.intersect([
      TimeZoneSchema,
      v.pipe(v.any(), v.description('The time zone of the hours of operation.')),
    ]),
    Config: v.intersect([
      HoursOfOperationConfigListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration information for the hours of operation: day, start time, and end time.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateHoursOfOperationRequest' }),
)

export type CreateHoursOfOperationRequest = v.InferOutput<
  typeof CreateHoursOfOperationRequestSchema
>

export const DirectoryIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^d-[0-9a-f]{10}$/), v.codePoints(12)),
  v.metadata({ ref: 'DirectoryId' }),
)

export type DirectoryId = v.InferOutput<typeof DirectoryIdSchema>

export const CreateInstanceRequestSchema = v.pipe(
  v.object({
    ClientToken: v.optional(
      v.intersect([ClientTokenSchema, v.pipe(v.any(), v.description('The idempotency token.'))]),
    ),
    IdentityManagementType: v.intersect([
      DirectoryTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of identity management for your Amazon Connect users.'),
      ),
    ]),
    InstanceAlias: v.optional(
      v.intersect([
        DirectoryAliasSchema,
        v.pipe(v.any(), v.description('The name for your instance.')),
      ]),
    ),
    DirectoryId: v.optional(
      v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The identifier for the directory.')),
      ]),
    ),
    InboundCallsEnabled: v.intersect([
      InboundCallsEnabledSchema,
      v.pipe(v.any(), v.description('Your contact center handles incoming contacts.')),
    ]),
    OutboundCallsEnabled: v.intersect([
      OutboundCallsEnabledSchema,
      v.pipe(v.any(), v.description('Your contact center allows outbound calls.')),
    ]),
  }),
  v.metadata({ ref: 'CreateInstanceRequest' }),
)

export type CreateInstanceRequest = v.InferOutput<typeof CreateInstanceRequestSchema>

export const CreateIntegrationAssociationRequestSchema = v.pipe(
  v.object({
    IntegrationType: v.intersect([
      IntegrationTypeSchema,
      v.pipe(v.any(), v.description('The type of information to be ingested.')),
    ]),
    IntegrationArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
        ),
      ),
    ]),
    SourceApplicationUrl: v.optional(
      v.intersect([
        URISchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL for the external application. This field is only required for the EVENT integration type.',
          ),
        ),
      ]),
    ),
    SourceApplicationName: v.optional(
      v.intersect([
        SourceApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the external application. This field is only required for the EVENT integration type.',
          ),
        ),
      ]),
    ),
    SourceType: v.optional(
      v.intersect([
        SourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the data source. This field is only required for the EVENT integration type.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateIntegrationAssociationRequest' }),
)

export type CreateIntegrationAssociationRequest = v.InferOutput<
  typeof CreateIntegrationAssociationRequestSchema
>

export const ParticipantDetailsToAddSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParticipantRole: v.intersect([
          ParticipantRoleSchema,
          v.pipe(v.any(), v.description('The role of the participant being added.')),
        ]),
        DisplayName: v.intersect([
          DisplayNameSchema,
          v.pipe(v.any(), v.description('The display name of the participant.')),
        ]),
      }),
    ),
    v.description('The details to add for the participant.'),
  ),
  v.metadata({ ref: 'ParticipantDetailsToAdd' }),
)

export type ParticipantDetailsToAdd = v.InferOutput<typeof ParticipantDetailsToAddSchema>

export const CreateParticipantRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance. ',
        ),
      ),
    ]),
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the contact in this instance of Amazon Connect. Only contacts in the CHAT channel are supported.',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
    ParticipantDetails: v.intersect([
      ParticipantDetailsToAddSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Information identifying the participant.</p> <important> <p>The only Valid value for <code>ParticipantRole</code> is <code>CUSTOM_BOT</code>. </p> <p> <code>DisplayName</code> is <b>Required</b>.</p> </important>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateParticipantRequest' }),
)

export type CreateParticipantRequest = v.InferOutput<typeof CreateParticipantRequestSchema>

export const CreateQueueRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      CommonNameLength127Schema,
      v.pipe(v.any(), v.description('The name of the queue.')),
    ]),
    Description: v.optional(
      v.intersect([
        QueueDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the queue.')),
      ]),
    ),
    OutboundCallerConfig: v.optional(
      v.intersect([
        OutboundCallerConfigSchema,
        v.pipe(
          v.any(),
          v.description('The outbound caller ID name, number, and outbound whisper flow.'),
        ),
      ]),
    ),
    HoursOfOperationId: v.intersect([
      HoursOfOperationIdSchema,
      v.pipe(v.any(), v.description('The identifier for the hours of operation.')),
    ]),
    MaxContacts: v.optional(
      v.intersect([
        QueueMaxContactsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of contacts that can be in the queue before it is considered full.',
          ),
        ),
      ]),
    ),
    QuickConnectIds: v.optional(
      v.intersect([
        QuickConnectsListSchema,
        v.pipe(
          v.any(),
          v.description('The quick connects available to agents who are working the queue.'),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateQueueRequest' }),
)

export type CreateQueueRequest = v.InferOutput<typeof CreateQueueRequestSchema>

export const CreateQuickConnectRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      QuickConnectNameSchema,
      v.pipe(v.any(), v.description('The name of the quick connect.')),
    ]),
    Description: v.optional(
      v.intersect([
        QuickConnectDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the quick connect.')),
      ]),
    ),
    QuickConnectConfig: v.intersect([
      QuickConnectConfigSchema,
      v.pipe(v.any(), v.description('Configuration settings for the quick connect.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateQuickConnectRequest' }),
)

export type CreateQuickConnectRequest = v.InferOutput<typeof CreateQuickConnectRequestSchema>

export const CreateRoutingProfileRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      RoutingProfileNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the routing profile. Must not be more than 127 characters.'),
      ),
    ]),
    Description: v.intersect([
      RoutingProfileDescriptionSchema,
      v.pipe(
        v.any(),
        v.description('Description of the routing profile. Must not be more than 250 characters.'),
      ),
    ]),
    DefaultOutboundQueueId: v.intersect([
      QueueIdSchema,
      v.pipe(v.any(), v.description('The default outbound queue for the routing profile.')),
    ]),
    QueueConfigs: v.optional(
      v.intersect([
        RoutingProfileQueueConfigListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
          ),
        ),
      ]),
    ),
    MediaConcurrencies: v.intersect([
      MediaConcurrenciesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateRoutingProfileRequest' }),
)

export type CreateRoutingProfileRequest = v.InferOutput<typeof CreateRoutingProfileRequestSchema>

export const CreateRuleRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      RuleNameSchema,
      v.pipe(v.any(), v.description('A unique name for the rule.')),
    ]),
    TriggerEventSource: v.intersect([
      RuleTriggerEventSourceSchema,
      v.pipe(v.any(), v.description('The event source to trigger the rule.')),
    ]),
    Function: v.intersect([
      RuleFunctionSchema,
      v.pipe(v.any(), v.description('The conditions of the rule.')),
    ]),
    Actions: v.intersect([
      RuleActionsSchema,
      v.pipe(v.any(), v.description('A list of actions to be run when the rule is triggered.')),
    ]),
    PublishStatus: v.intersect([
      RulePublishStatusSchema,
      v.pipe(v.any(), v.description('The publish status of the rule.')),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateRuleRequest' }),
)

export type CreateRuleRequest = v.InferOutput<typeof CreateRuleRequestSchema>

export const CreateSecurityProfileNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[ a-zA-Z0-9_@-]+$/), v.minCodePoints(1), v.maxCodePoints(127)),
  v.metadata({ ref: 'CreateSecurityProfileName' }),
)

export type CreateSecurityProfileName = v.InferOutput<typeof CreateSecurityProfileNameSchema>

export const CreateSecurityProfileRequestSchema = v.pipe(
  v.object({
    SecurityProfileName: v.intersect([
      CreateSecurityProfileNameSchema,
      v.pipe(v.any(), v.description('The name of the security profile.')),
    ]),
    Description: v.optional(
      v.intersect([
        SecurityProfileDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the security profile.')),
      ]),
    ),
    Permissions: v.optional(
      v.intersect([
        PermissionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
    AllowedAccessControlTags: v.optional(
      v.intersect([
        AllowedAccessControlTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          ),
        ),
      ]),
    ),
    TagRestrictedResources: v.optional(
      v.intersect([
        TagRestrictedResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSecurityProfileRequest' }),
)

export type CreateSecurityProfileRequest = v.InferOutput<typeof CreateSecurityProfileRequestSchema>

export const CreateTaskTemplateRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      TaskTemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the task template.')),
    ]),
    Description: v.optional(
      v.intersect([
        TaskTemplateDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the task template.')),
      ]),
    ),
    ContactFlowId: v.optional(
      v.intersect([
        ContactFlowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
          ),
        ),
      ]),
    ),
    Constraints: v.optional(
      v.intersect([
        TaskTemplateConstraintsSchema,
        v.pipe(v.any(), v.description('Constraints that are applicable to the fields listed.')),
      ]),
    ),
    Defaults: v.optional(
      v.intersect([
        TaskTemplateDefaultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default values for fields when a task is created by referencing this template.',
          ),
        ),
      ]),
    ),
    Status: v.optional(
      v.intersect([
        TaskTemplateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
          ),
        ),
      ]),
    ),
    Fields: v.intersect([
      TaskTemplateFieldsSchema,
      v.pipe(v.any(), v.description('Fields that are part of the template.')),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateTaskTemplateRequest' }),
)

export type CreateTaskTemplateRequest = v.InferOutput<typeof CreateTaskTemplateRequestSchema>

export const InstanceIdOrArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(250),
  ),
  v.metadata({ ref: 'InstanceIdOrArn' }),
)

export type InstanceIdOrArn = v.InferOutput<typeof InstanceIdOrArnSchema>

export const CreateTrafficDistributionGroupRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      Name128Schema,
      v.pipe(v.any(), v.description('The name for the traffic distribution group. ')),
    ]),
    Description: v.optional(
      v.intersect([
        Description250Schema,
        v.pipe(v.any(), v.description('A description for the traffic distribution group.')),
      ]),
    ),
    InstanceId: v.intersect([
      InstanceIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance that has been replicated. You can find the <code>instanceId</code> in the ARN of the instance.',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateTrafficDistributionGroupRequest' }),
)

export type CreateTrafficDistributionGroupRequest = v.InferOutput<
  typeof CreateTrafficDistributionGroupRequestSchema
>

export const CreateUseCaseRequestSchema = v.pipe(
  v.object({
    UseCaseType: v.intersect([
      UseCaseTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateUseCaseRequest' }),
)

export type CreateUseCaseRequest = v.InferOutput<typeof CreateUseCaseRequestSchema>

export const CreateUserHierarchyGroupRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      HierarchyGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the user hierarchy group. Must not be more than 100 characters.',
        ),
      ),
    ]),
    ParentGroupId: v.optional(
      v.intersect([
        HierarchyGroupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateUserHierarchyGroupRequest' }),
)

export type CreateUserHierarchyGroupRequest = v.InferOutput<
  typeof CreateUserHierarchyGroupRequestSchema
>

export const PasswordSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\S]{8,64}$\//)),
  v.metadata({ ref: 'Password' }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const CreateUserRequestSchema = v.pipe(
  v.object({
    Username: v.intersect([
      AgentUsernameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
        ),
      ),
    ]),
    Password: v.optional(
      v.intersect([
        PasswordSchema,
        v.pipe(
          v.any(),
          v.description(
            'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
          ),
        ),
      ]),
    ),
    IdentityInfo: v.optional(
      v.intersect([
        UserIdentityInfoSchema,
        v.pipe(v.any(), v.description('The information about the identity of the user.')),
      ]),
    ),
    PhoneConfig: v.intersect([
      UserPhoneConfigSchema,
      v.pipe(v.any(), v.description('The phone settings for the user.')),
    ]),
    DirectoryUserId: v.optional(
      v.intersect([
        DirectoryUserIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
          ),
        ),
      ]),
    ),
    SecurityProfileIds: v.intersect([
      SecurityProfileIdsSchema,
      v.pipe(v.any(), v.description('The identifier of the security profile for the user.')),
    ]),
    RoutingProfileId: v.intersect([
      RoutingProfileIdSchema,
      v.pipe(v.any(), v.description('The identifier of the routing profile for the user.')),
    ]),
    HierarchyGroupId: v.optional(
      v.intersect([
        HierarchyGroupIdSchema,
        v.pipe(v.any(), v.description('The identifier of the hierarchy group for the user.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateUserRequest' }),
)

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const CreateVocabularyRequestSchema = v.pipe(
  v.object({
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. If a create request is received more than once with same client token, subsequent requests return the previous response without creating a vocabulary again.',
          ),
        ),
      ]),
    ),
    VocabularyName: v.intersect([
      VocabularyNameSchema,
      v.pipe(v.any(), v.description('A unique name of the custom vocabulary.')),
    ]),
    LanguageCode: v.intersect([
      VocabularyLanguageCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
        ),
      ),
    ]),
    Content: v.intersect([
      VocabularyContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. The size limit is 50KB. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateVocabularyRequest' }),
)

export type CreateVocabularyRequest = v.InferOutput<typeof CreateVocabularyRequestSchema>

export const CurrentMetricSortCriteriaMaxOneSchema = v.pipe(
  v.pipe(v.array(CurrentMetricSortCriteriaSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'CurrentMetricSortCriteriaMaxOne' }),
)

export type CurrentMetricSortCriteriaMaxOne = v.InferOutput<
  typeof CurrentMetricSortCriteriaMaxOneSchema
>

export const CurrentMetricsSchema = v.pipe(
  v.array(CurrentMetricSchema),
  v.metadata({ ref: 'CurrentMetrics' }),
)

export type CurrentMetrics = v.InferOutput<typeof CurrentMetricsSchema>

export const DeleteContactFlowModuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteContactFlowModuleRequest' }),
)

export type DeleteContactFlowModuleRequest = v.InferOutput<
  typeof DeleteContactFlowModuleRequestSchema
>

export const DeleteContactFlowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteContactFlowRequest' }),
)

export type DeleteContactFlowRequest = v.InferOutput<typeof DeleteContactFlowRequestSchema>

export const DeleteHoursOfOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteHoursOfOperationRequest' }),
)

export type DeleteHoursOfOperationRequest = v.InferOutput<
  typeof DeleteHoursOfOperationRequestSchema
>

export const DeleteInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteInstanceRequest' }),
)

export type DeleteInstanceRequest = v.InferOutput<typeof DeleteInstanceRequestSchema>

export const DeleteIntegrationAssociationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteIntegrationAssociationRequest' }),
)

export type DeleteIntegrationAssociationRequest = v.InferOutput<
  typeof DeleteIntegrationAssociationRequestSchema
>

export const DeleteQuickConnectRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteQuickConnectRequest' }),
)

export type DeleteQuickConnectRequest = v.InferOutput<typeof DeleteQuickConnectRequestSchema>

export const DeleteRuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRuleRequest' }),
)

export type DeleteRuleRequest = v.InferOutput<typeof DeleteRuleRequestSchema>

export const DeleteSecurityProfileRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSecurityProfileRequest' }),
)

export type DeleteSecurityProfileRequest = v.InferOutput<typeof DeleteSecurityProfileRequestSchema>

export const DeleteTaskTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTaskTemplateRequest' }),
)

export type DeleteTaskTemplateRequest = v.InferOutput<typeof DeleteTaskTemplateRequestSchema>

export const TrafficDistributionGroupIdOrArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
    ),
  ),
  v.metadata({ ref: 'TrafficDistributionGroupIdOrArn' }),
)

export type TrafficDistributionGroupIdOrArn = v.InferOutput<
  typeof TrafficDistributionGroupIdOrArnSchema
>

export const DeleteTrafficDistributionGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTrafficDistributionGroupRequest' }),
)

export type DeleteTrafficDistributionGroupRequest = v.InferOutput<
  typeof DeleteTrafficDistributionGroupRequestSchema
>

export const DeleteUseCaseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUseCaseRequest' }),
)

export type DeleteUseCaseRequest = v.InferOutput<typeof DeleteUseCaseRequestSchema>

export const DeleteUserHierarchyGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUserHierarchyGroupRequest' }),
)

export type DeleteUserHierarchyGroupRequest = v.InferOutput<
  typeof DeleteUserHierarchyGroupRequestSchema
>

export const DeleteUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUserRequest' }),
)

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const DeleteVocabularyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteVocabularyRequest' }),
)

export type DeleteVocabularyRequest = v.InferOutput<typeof DeleteVocabularyRequestSchema>

export const DescribeAgentStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeAgentStatusRequest' }),
)

export type DescribeAgentStatusRequest = v.InferOutput<typeof DescribeAgentStatusRequestSchema>

export const DescribeContactFlowModuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeContactFlowModuleRequest' }),
)

export type DescribeContactFlowModuleRequest = v.InferOutput<
  typeof DescribeContactFlowModuleRequestSchema
>

export const DescribeContactFlowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeContactFlowRequest' }),
)

export type DescribeContactFlowRequest = v.InferOutput<typeof DescribeContactFlowRequestSchema>

export const DescribeContactRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeContactRequest' }),
)

export type DescribeContactRequest = v.InferOutput<typeof DescribeContactRequestSchema>

export const DescribeHoursOfOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeHoursOfOperationRequest' }),
)

export type DescribeHoursOfOperationRequest = v.InferOutput<
  typeof DescribeHoursOfOperationRequestSchema
>

export const DescribeInstanceAttributeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeInstanceAttributeRequest' }),
)

export type DescribeInstanceAttributeRequest = v.InferOutput<
  typeof DescribeInstanceAttributeRequestSchema
>

export const DescribeInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeInstanceRequest' }),
)

export type DescribeInstanceRequest = v.InferOutput<typeof DescribeInstanceRequestSchema>

export const DescribeInstanceStorageConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeInstanceStorageConfigRequest' }),
)

export type DescribeInstanceStorageConfigRequest = v.InferOutput<
  typeof DescribeInstanceStorageConfigRequestSchema
>

export const DescribePhoneNumberRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribePhoneNumberRequest' }),
)

export type DescribePhoneNumberRequest = v.InferOutput<typeof DescribePhoneNumberRequestSchema>

export const DescribeQueueRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeQueueRequest' }),
)

export type DescribeQueueRequest = v.InferOutput<typeof DescribeQueueRequestSchema>

export const DescribeQuickConnectRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeQuickConnectRequest' }),
)

export type DescribeQuickConnectRequest = v.InferOutput<typeof DescribeQuickConnectRequestSchema>

export const DescribeRoutingProfileRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeRoutingProfileRequest' }),
)

export type DescribeRoutingProfileRequest = v.InferOutput<
  typeof DescribeRoutingProfileRequestSchema
>

export const DescribeRuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeRuleRequest' }),
)

export type DescribeRuleRequest = v.InferOutput<typeof DescribeRuleRequestSchema>

export const DescribeSecurityProfileRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeSecurityProfileRequest' }),
)

export type DescribeSecurityProfileRequest = v.InferOutput<
  typeof DescribeSecurityProfileRequestSchema
>

export const DescribeTrafficDistributionGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeTrafficDistributionGroupRequest' }),
)

export type DescribeTrafficDistributionGroupRequest = v.InferOutput<
  typeof DescribeTrafficDistributionGroupRequestSchema
>

export const DescribeUserHierarchyGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeUserHierarchyGroupRequest' }),
)

export type DescribeUserHierarchyGroupRequest = v.InferOutput<
  typeof DescribeUserHierarchyGroupRequestSchema
>

export const DescribeUserHierarchyStructureRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeUserHierarchyStructureRequest' }),
)

export type DescribeUserHierarchyStructureRequest = v.InferOutput<
  typeof DescribeUserHierarchyStructureRequestSchema
>

export const DescribeUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeUserRequest' }),
)

export type DescribeUserRequest = v.InferOutput<typeof DescribeUserRequestSchema>

export const DescribeVocabularyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeVocabularyRequest' }),
)

export type DescribeVocabularyRequest = v.InferOutput<typeof DescribeVocabularyRequestSchema>

export const DimensionsV2KeySchema = v.pipe(v.string(), v.metadata({ ref: 'DimensionsV2Key' }))

export type DimensionsV2Key = v.InferOutput<typeof DimensionsV2KeySchema>

export const DisassociateApprovedOriginRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateApprovedOriginRequest' }),
)

export type DisassociateApprovedOriginRequest = v.InferOutput<
  typeof DisassociateApprovedOriginRequestSchema
>

export const DisassociateBotRequestSchema = v.pipe(
  v.partial(
    v.object({
      LexBot: LexBotSchema,
      LexV2Bot: v.intersect([
        LexV2BotSchema,
        v.pipe(v.any(), v.description('The Amazon Lex V2 bot to disassociate from the instance.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateBotRequest' }),
)

export type DisassociateBotRequest = v.InferOutput<typeof DisassociateBotRequestSchema>

export const DisassociateInstanceStorageConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateInstanceStorageConfigRequest' }),
)

export type DisassociateInstanceStorageConfigRequest = v.InferOutput<
  typeof DisassociateInstanceStorageConfigRequestSchema
>

export const DisassociateLambdaFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateLambdaFunctionRequest' }),
)

export type DisassociateLambdaFunctionRequest = v.InferOutput<
  typeof DisassociateLambdaFunctionRequestSchema
>

export const DisassociateLexBotRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateLexBotRequest' }),
)

export type DisassociateLexBotRequest = v.InferOutput<typeof DisassociateLexBotRequestSchema>

export const DisassociatePhoneNumberContactFlowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociatePhoneNumberContactFlowRequest' }),
)

export type DisassociatePhoneNumberContactFlowRequest = v.InferOutput<
  typeof DisassociatePhoneNumberContactFlowRequestSchema
>

export const DisassociateQueueQuickConnectsRequestSchema = v.pipe(
  v.object({
    QuickConnectIds: v.intersect([
      QuickConnectsListSchema,
      v.pipe(v.any(), v.description('The quick connects to disassociate from the queue.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateQueueQuickConnectsRequest' }),
)

export type DisassociateQueueQuickConnectsRequest = v.InferOutput<
  typeof DisassociateQueueQuickConnectsRequestSchema
>

export const RoutingProfileQueueReferenceListSchema = v.pipe(
  v.array(RoutingProfileQueueReferenceSchema),
  v.metadata({ ref: 'RoutingProfileQueueReferenceList' }),
)

export type RoutingProfileQueueReferenceList = v.InferOutput<
  typeof RoutingProfileQueueReferenceListSchema
>

export const DisassociateRoutingProfileQueuesRequestSchema = v.pipe(
  v.object({
    QueueReferences: v.intersect([
      RoutingProfileQueueReferenceListSchema,
      v.pipe(v.any(), v.description('The queues to disassociate from this routing profile.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateRoutingProfileQueuesRequest' }),
)

export type DisassociateRoutingProfileQueuesRequest = v.InferOutput<
  typeof DisassociateRoutingProfileQueuesRequestSchema
>

export const DisassociateSecurityKeyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateSecurityKeyRequest' }),
)

export type DisassociateSecurityKeyRequest = v.InferOutput<
  typeof DisassociateSecurityKeyRequestSchema
>

export const DismissUserContactRequestSchema = v.pipe(
  v.object({
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(v.any(), v.description('The identifier of the contact.')),
    ]),
  }),
  v.metadata({ ref: 'DismissUserContactRequest' }),
)

export type DismissUserContactRequest = v.InferOutput<typeof DismissUserContactRequestSchema>

export const FiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Queues: v.intersect([
          QueuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The queues to use to filter the metrics. You should specify at least one queue, and can specify up to 100 queues per request. The <code>GetCurrentMetricsData</code> API in particular requires a queue when you include a <code>Filter</code> in your request. ',
            ),
          ),
        ]),
        Channels: v.intersect([
          ChannelsSchema,
          v.pipe(v.any(), v.description('The channel to use to filter the metrics.')),
        ]),
        RoutingProfiles: v.intersect([
          RoutingProfilesSchema,
          v.pipe(v.any(), v.description('A list of up to 100 routing profile IDs or ARNs.')),
        ]),
      }),
    ),
    v.description('Contains the filter to apply when retrieving metrics.'),
  ),
  v.metadata({ ref: 'Filters' }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const FiltersV2ListSchema = v.pipe(
  v.pipe(v.array(FilterV2Schema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'FiltersV2List' }),
)

export type FiltersV2List = v.InferOutput<typeof FiltersV2ListSchema>

export const GetContactAttributesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetContactAttributesRequest' }),
)

export type GetContactAttributesRequest = v.InferOutput<typeof GetContactAttributesRequestSchema>

export const GroupingsSchema = v.pipe(
  v.pipe(v.array(GroupingSchema), v.maxLength(2)),
  v.metadata({ ref: 'Groupings' }),
)

export type Groupings = v.InferOutput<typeof GroupingsSchema>

export const MaxResult100Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResult100' }),
)

export type MaxResult100 = v.InferOutput<typeof MaxResult100Schema>

export const GetCurrentMetricDataRequestSchema = v.pipe(
  v.object({
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filters to apply to returned metrics. You can filter up to the following limits:</p> <ul> <li> <p>Queues: 100</p> </li> <li> <p>Routing profiles: 100</p> </li> <li> <p>Channels: 3 (VOICE, CHAT, and TASK channels are supported.)</p> </li> </ul> <p>Metric data is retrieved only for the resources associated with the queues or routing profiles, and by any channels included in the filter. (You cannot filter by both queue AND routing profile.) You can include both resource IDs and resource ARNs in the same request. </p> <p>Currently tagging is only supported on the resources that are passed in the filter.</p>',
        ),
      ),
    ]),
    Groupings: v.optional(
      v.intersect([
        GroupingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The grouping applied to the metrics returned. For example, when grouped by <code>QUEUE</code>, the metrics returned apply to each queue rather than aggregated for all queues. </p> <ul> <li> <p>If you group by <code>CHANNEL</code>, you should include a Channels filter. VOICE, CHAT, and TASK channels are supported.</p> </li> <li> <p>If you group by <code>ROUTING_PROFILE</code>, you must include either a queue or routing profile filter. In addition, a routing profile filter is required for metrics <code>CONTACTS_SCHEDULED</code>, <code>CONTACTS_IN_QUEUE</code>, and <code> OLDEST_CONTACT_AGE</code>.</p> </li> <li> <p>If no <code>Grouping</code> is included in the request, a summary of metrics is returned.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    CurrentMetrics: v.intersect([
      CurrentMetricsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The metrics to retrieve. Specify the name and unit for each metric. The following metrics are available. For a description of all the metrics, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <dl> <dt>AGENTS_AFTER_CONTACT_WORK</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#aftercallwork-real-time">ACW</a> </p> </dd> <dt>AGENTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#available-real-time">Available</a> </p> </dd> <dt>AGENTS_ERROR</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#error-real-time">Error</a> </p> </dd> <dt>AGENTS_NON_PRODUCTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#non-productive-time-real-time">NPT (Non-Productive Time)</a> </p> </dd> <dt>AGENTS_ON_CALL</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time">On contact</a> </p> </dd> <dt>AGENTS_ON_CONTACT</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time">On contact</a> </p> </dd> <dt>AGENTS_ONLINE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#online-real-time">Online</a> </p> </dd> <dt>AGENTS_STAFFED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#staffed-real-time">Staffed</a> </p> </dd> <dt>CONTACTS_IN_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#in-queue-real-time">In queue</a> </p> </dd> <dt>CONTACTS_SCHEDULED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#scheduled-real-time">Scheduled</a> </p> </dd> <dt>OLDEST_CONTACT_AGE</dt> <dd> <p>Unit: SECONDS</p> <p>When you use groupings, Unit says SECONDS and the Value is returned in SECONDS. </p> <p>When you do not use groupings, Unit says SECONDS but the Value is returned in MILLISECONDS. For example, if you get a response like this:</p> <p> <code>{ "Metric": { "Name": "OLDEST_CONTACT_AGE", "Unit": "SECONDS" }, "Value": 24113.0 </code>}</p> <p>The actual OLDEST_CONTACT_AGE is 24 seconds.</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#oldest-real-time">Oldest</a> </p> </dd> <dt>SLOTS_ACTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#active-real-time">Active</a> </p> </dd> <dt>SLOTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#availability-real-time">Availability</a> </p> </dd> </dl>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResult100Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
    ),
    SortCriteria: v.optional(
      v.intersect([
        CurrentMetricSortCriteriaMaxOneSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The way to sort the resulting response based on metrics. You can enter one sort criteria. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.</p> <p>Note the following:</p> <ul> <li> <p>Sorting on <code>SLOTS_ACTIVE</code> and <code>SLOTS_AVAILABLE</code> is not supported.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCurrentMetricDataRequest' }),
)

export type GetCurrentMetricDataRequest = v.InferOutput<typeof GetCurrentMetricDataRequestSchema>

export const UserDataFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Queues: v.intersect([
          QueuesSchema,
          v.pipe(v.any(), v.description('A list of up to 100 queues or ARNs.')),
        ]),
        ContactFilter: v.intersect([
          ContactFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter for the user data based on the contact information that is associated to the user. It contains a list of contact states. ',
            ),
          ),
        ]),
        RoutingProfiles: v.intersect([
          RoutingProfilesSchema,
          v.pipe(v.any(), v.description('A list of up to 100 routing profile IDs or ARNs.')),
        ]),
        Agents: v.intersect([
          AgentsMinOneMaxHundredSchema,
          v.pipe(v.any(), v.description('A list of up to 100 agent IDs or ARNs.')),
        ]),
        UserHierarchyGroups: v.intersect([
          UserDataHierarchyGroupsSchema,
          v.pipe(v.any(), v.description('A UserHierarchyGroup ID or ARN.')),
        ]),
      }),
    ),
    v.description('A filter for the user data.'),
  ),
  v.metadata({ ref: 'UserDataFilters' }),
)

export type UserDataFilters = v.InferOutput<typeof UserDataFiltersSchema>

export const GetCurrentUserDataRequestSchema = v.pipe(
  v.object({
    Filters: v.intersect([
      UserDataFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filters to apply to returned user data. You can filter up to the following limits:</p> <ul> <li> <p>Queues: 100</p> </li> <li> <p>Routing profiles: 100</p> </li> <li> <p>Agents: 100</p> </li> <li> <p>Contact states: 9</p> </li> <li> <p>User hierarchy groups: 1</p> </li> </ul> <p> The user data is retrieved for only the specified values/resources in the filter. A maximum of one filter can be passed from queues, routing profiles, agents, and user hierarchy groups. </p> <p>Currently tagging is only supported on the resources that are passed in the filter.</p>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResult100Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCurrentUserDataRequest' }),
)

export type GetCurrentUserDataRequest = v.InferOutput<typeof GetCurrentUserDataRequestSchema>

export const GetFederationTokenRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFederationTokenRequest' }),
)

export type GetFederationTokenRequest = v.InferOutput<typeof GetFederationTokenRequestSchema>

export const HistoricalMetricsSchema = v.pipe(
  v.array(HistoricalMetricSchema),
  v.metadata({ ref: 'HistoricalMetrics' }),
)

export type HistoricalMetrics = v.InferOutput<typeof HistoricalMetricsSchema>

export const GetMetricDataRequestSchema = v.pipe(
  v.object({
    StartTime: v.intersect([
      Timestamp2Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be specified using a multiple of 5 minutes, such as 10:05, 10:10, 10:15.</p> <p>The start time cannot be earlier than 24 hours before the time of the request. Historical metrics are available only for 24 hours.</p>',
        ),
      ),
    ]),
    EndTime: v.intersect([
      Timestamp2Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be specified using an interval of 5 minutes, such as 11:00, 11:05, 11:10, and must be later than the start time timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The queues, up to 100, or channels, to use to filter the metrics returned. Metric data is retrieved only for the resources associated with the queues or channels included in the filter. You can include both queue IDs and queue ARNs in the same request. VOICE, CHAT, and TASK channels are supported.</p> <note> <p>To filter by <code>Queues</code>, enter the queue ID/ARN, not the name of the queue.</p> </note>',
        ),
      ),
    ]),
    Groupings: v.optional(
      v.intersect([
        GroupingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The grouping applied to the metrics returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values returned apply to the metrics for each queue rather than aggregated for all queues.</p> <p>If no grouping is specified, a summary of metrics for all queues is returned.</p>',
          ),
        ),
      ]),
    ),
    HistoricalMetrics: v.intersect([
      HistoricalMetricsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The metrics to retrieve. Specify the name, unit, and statistic for each metric. The following historical metrics are available. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <note> <p>This API does not support a contacts incoming metric (there\'s no CONTACTS_INCOMING metric missing from the documented list). </p> </note> <dl> <dt>ABANDON_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>API_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CALLBACK_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_AGENT_HUNG_UP_FIRST</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_CONSULTED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_INCOMING</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_OUTBOUND</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_MISSED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>HANDLE_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>OCCUPANCY</dt> <dd> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> </dd> <dt>QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>QUEUED_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: MAX</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> </dl>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResult100Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetMetricDataRequest' }),
)

export type GetMetricDataRequest = v.InferOutput<typeof GetMetricDataRequestSchema>

export const GroupingsV2Schema = v.pipe(
  v.pipe(v.array(GroupingV2Schema), v.maxLength(2)),
  v.metadata({ ref: 'GroupingsV2' }),
)

export type GroupingsV2 = v.InferOutput<typeof GroupingsV2Schema>

export const MetricsV2Schema = v.pipe(v.array(MetricV2Schema), v.metadata({ ref: 'MetricsV2' }))

export type MetricsV2 = v.InferOutput<typeof MetricsV2Schema>

export const GetMetricDataV2RequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource. This includes the <code>instanceId</code> an Amazon Connect instance.',
        ),
      ),
    ]),
    StartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be before the end time timestamp. The time range between the start and end time must be less than 24 hours. The start time cannot be earlier than 14 days before the time of the request. Historical metrics are available for 14 days.',
        ),
      ),
    ]),
    EndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be later than the start time timestamp. It cannot be later than the current timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersV2ListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filters to apply to returned metrics. You can filter on the following resources:</p> <ul> <li> <p>Queues</p> </li> <li> <p>Routing profiles</p> </li> <li> <p>Agents</p> </li> <li> <p>Channels</p> </li> <li> <p>User hierarchy groups</p> </li> </ul> <p>At least one filter must be passed from queues, routing profiles, agents, or user hierarchy groups.</p> <p>To filter by phone number, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-historical-metrics-report.html">Create a historical metrics report</a> in the <i>Amazon Connect Administrator\'s Guide</i>.</p> <p>Note the following limits:</p> <ul> <li> <p> <b>Filter keys</b>: A maximum of 5 filter keys are supported in a single request. Valid filter keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p> </li> <li> <p> <b>Filter values</b>: A maximum of 100 filter values are supported in a single request. For example, a <code>GetMetricDataV2</code> request can filter by 50 queues, 35 agents, and 15 routing profiles for a total of 100 filter values. <code>VOICE</code>, <code>CHAT</code>, and <code>TASK</code> are valid <code>filterValue</code> for the <code>CHANNEL</code> filter key.</p> </li> </ul>',
        ),
      ),
    ]),
    Groupings: v.optional(
      v.intersect([
        GroupingsV2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The grouping applied to the metrics that are returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values that are returned apply to the metrics for each queue. They are not aggregated for all queues.</p> <p>If no grouping is specified, a summary of all metrics is returned.</p> <p>Valid grouping keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p>',
          ),
        ),
      ]),
    ),
    Metrics: v.intersect([
      MetricsV2Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The metrics to retrieve. Specify the name, groupings, and filters for each metric. The following historical metrics are available. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical metrics definitions</a> in the <i>Amazon Connect Administrator\'s Guide</i>.</p> <dl> <dt>AGENT_ADHERENT_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_NON_RESPONSE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_OCCUPANCY</dt> <dd> <p>Unit: Percentage</p> <p>Valid groupings and filters: Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_SCHEDULE_ADHERENCE</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AGENT_SCHEDULED_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_ABANDON_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AGENT_CONNECTING_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>. For now, this metric only supports the following as <code>INITIATION_METHOD</code>: <code>INBOUND</code> | <code>OUTBOUND</code> | <code>CALLBACK</code> | <code>API</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HANDLE_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>AVG_QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_CREATED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>, <code>DISCONNECT_REASON</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_BY_AGENT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>MAX_QUEUED_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_ANSWERED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_ABANDONED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_DISCONNECTED </dt> <dd> <p>Valid metric filter key: <code>DISCONNECT_REASON</code> </p> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>SUM_RETRY_CALLBACK_ATTEMPTS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> </dl>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextToken2500Schema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResult100Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetMetricDataV2Request' }),
)

export type GetMetricDataV2Request = v.InferOutput<typeof GetMetricDataV2RequestSchema>

export const SnapshotVersionSchema = v.pipe(v.string(), v.metadata({ ref: 'SnapshotVersion' }))

export type SnapshotVersion = v.InferOutput<typeof SnapshotVersionSchema>

export const GetTaskTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetTaskTemplateRequest' }),
)

export type GetTaskTemplateRequest = v.InferOutput<typeof GetTaskTemplateRequestSchema>

export const GetTrafficDistributionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetTrafficDistributionRequest' }),
)

export type GetTrafficDistributionRequest = v.InferOutput<
  typeof GetTrafficDistributionRequestSchema
>

export const HierarchyStructureUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LevelOne: v.intersect([
          HierarchyLevelUpdateSchema,
          v.pipe(v.any(), v.description('The update for level one.')),
        ]),
        LevelTwo: v.intersect([
          HierarchyLevelUpdateSchema,
          v.pipe(v.any(), v.description('The update for level two.')),
        ]),
        LevelThree: v.intersect([
          HierarchyLevelUpdateSchema,
          v.pipe(v.any(), v.description('The update for level three.')),
        ]),
        LevelFour: v.intersect([
          HierarchyLevelUpdateSchema,
          v.pipe(v.any(), v.description('The update for level four.')),
        ]),
        LevelFive: v.intersect([
          HierarchyLevelUpdateSchema,
          v.pipe(v.any(), v.description('The update for level five.')),
        ]),
      }),
    ),
    v.description('Contains information about the level hierarchy to update.'),
  ),
  v.metadata({ ref: 'HierarchyStructureUpdate' }),
)

export type HierarchyStructureUpdate = v.InferOutput<typeof HierarchyStructureUpdateSchema>

export const LexVersionSchema = v.pipe(v.picklist(['V1', 'V2']), v.metadata({ ref: 'LexVersion' }))

export type LexVersion = v.InferOutput<typeof LexVersionSchema>

export const MaxResult1000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResult1000' }),
)

export type MaxResult1000 = v.InferOutput<typeof MaxResult1000Schema>

export const ListAgentStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAgentStatusRequest' }),
)

export type ListAgentStatusRequest = v.InferOutput<typeof ListAgentStatusRequestSchema>

export const MaxResult25Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
  v.metadata({ ref: 'MaxResult25' }),
)

export type MaxResult25 = v.InferOutput<typeof MaxResult25Schema>

export const ListApprovedOriginsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListApprovedOriginsRequest' }),
)

export type ListApprovedOriginsRequest = v.InferOutput<typeof ListApprovedOriginsRequestSchema>

export const ListBotsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBotsRequest' }),
)

export type ListBotsRequest = v.InferOutput<typeof ListBotsRequestSchema>

export const ListContactFlowModulesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListContactFlowModulesRequest' }),
)

export type ListContactFlowModulesRequest = v.InferOutput<
  typeof ListContactFlowModulesRequestSchema
>

export const ListContactFlowsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListContactFlowsRequest' }),
)

export type ListContactFlowsRequest = v.InferOutput<typeof ListContactFlowsRequestSchema>

export const ReferenceTypesSchema = v.pipe(
  v.pipe(v.array(ReferenceTypeSchema), v.maxLength(6)),
  v.metadata({ ref: 'ReferenceTypes' }),
)

export type ReferenceTypes = v.InferOutput<typeof ReferenceTypesSchema>

export const ListContactReferencesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListContactReferencesRequest' }),
)

export type ListContactReferencesRequest = v.InferOutput<typeof ListContactReferencesRequestSchema>

export const ListDefaultVocabulariesRequestSchema = v.pipe(
  v.partial(
    v.object({
      LanguageCode: v.intersect([
        VocabularyLanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResult100Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
      NextToken: v.intersect([
        VocabularyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDefaultVocabulariesRequest' }),
)

export type ListDefaultVocabulariesRequest = v.InferOutput<
  typeof ListDefaultVocabulariesRequestSchema
>

export const ListHoursOfOperationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListHoursOfOperationsRequest' }),
)

export type ListHoursOfOperationsRequest = v.InferOutput<typeof ListHoursOfOperationsRequestSchema>

export const MaxResult7Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7)),
  v.metadata({ ref: 'MaxResult7' }),
)

export type MaxResult7 = v.InferOutput<typeof MaxResult7Schema>

export const ListInstanceAttributesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListInstanceAttributesRequest' }),
)

export type ListInstanceAttributesRequest = v.InferOutput<
  typeof ListInstanceAttributesRequestSchema
>

export const MaxResult10Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'MaxResult10' }),
)

export type MaxResult10 = v.InferOutput<typeof MaxResult10Schema>

export const ListInstanceStorageConfigsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListInstanceStorageConfigsRequest' }),
)

export type ListInstanceStorageConfigsRequest = v.InferOutput<
  typeof ListInstanceStorageConfigsRequestSchema
>

export const ListInstancesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListInstancesRequest' }),
)

export type ListInstancesRequest = v.InferOutput<typeof ListInstancesRequestSchema>

export const ListIntegrationAssociationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListIntegrationAssociationsRequest' }),
)

export type ListIntegrationAssociationsRequest = v.InferOutput<
  typeof ListIntegrationAssociationsRequestSchema
>

export const ListLambdaFunctionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListLambdaFunctionsRequest' }),
)

export type ListLambdaFunctionsRequest = v.InferOutput<typeof ListLambdaFunctionsRequestSchema>

export const ListLexBotsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListLexBotsRequest' }),
)

export type ListLexBotsRequest = v.InferOutput<typeof ListLexBotsRequestSchema>

export const PhoneNumberTypesSchema = v.pipe(
  v.pipe(v.array(PhoneNumberTypeSchema), v.maxLength(2)),
  v.metadata({ ref: 'PhoneNumberTypes' }),
)

export type PhoneNumberTypes = v.InferOutput<typeof PhoneNumberTypesSchema>

export const PhoneNumberCountryCodesSchema = v.pipe(
  v.pipe(v.array(PhoneNumberCountryCodeSchema), v.maxLength(10)),
  v.metadata({ ref: 'PhoneNumberCountryCodes' }),
)

export type PhoneNumberCountryCodes = v.InferOutput<typeof PhoneNumberCountryCodesSchema>

export const ListPhoneNumbersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPhoneNumbersRequest' }),
)

export type ListPhoneNumbersRequest = v.InferOutput<typeof ListPhoneNumbersRequestSchema>

export const PhoneNumberPrefixSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\\+?[0-9]{1,11}/)),
  v.metadata({ ref: 'PhoneNumberPrefix' }),
)

export type PhoneNumberPrefix = v.InferOutput<typeof PhoneNumberPrefixSchema>

export const ListPhoneNumbersV2RequestSchema = v.pipe(
  v.partial(
    v.object({
      TargetArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to. If <code>TargetArn</code> input is not provided, this API lists numbers claimed to all the Amazon Connect instances belonging to your account in the same Amazon Web Services Region as the request.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResult1000Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
      NextToken: v.intersect([
        LargeNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
      PhoneNumberCountryCodes: v.intersect([
        PhoneNumberCountryCodesSchema,
        v.pipe(v.any(), v.description('The ISO country code.')),
      ]),
      PhoneNumberTypes: v.intersect([
        PhoneNumberTypesSchema,
        v.pipe(v.any(), v.description('The type of phone number.')),
      ]),
      PhoneNumberPrefix: v.intersect([
        PhoneNumberPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPhoneNumbersV2Request' }),
)

export type ListPhoneNumbersV2Request = v.InferOutput<typeof ListPhoneNumbersV2RequestSchema>

export const ListPromptsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPromptsRequest' }),
)

export type ListPromptsRequest = v.InferOutput<typeof ListPromptsRequestSchema>

export const ListQueueQuickConnectsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListQueueQuickConnectsRequest' }),
)

export type ListQueueQuickConnectsRequest = v.InferOutput<
  typeof ListQueueQuickConnectsRequestSchema
>

export const QueueTypesSchema = v.pipe(
  v.pipe(v.array(QueueTypeSchema), v.maxLength(2)),
  v.metadata({ ref: 'QueueTypes' }),
)

export type QueueTypes = v.InferOutput<typeof QueueTypesSchema>

export const ListQueuesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListQueuesRequest' }),
)

export type ListQueuesRequest = v.InferOutput<typeof ListQueuesRequestSchema>

export const QuickConnectTypesSchema = v.pipe(
  v.pipe(v.array(QuickConnectTypeSchema), v.maxLength(3)),
  v.metadata({ ref: 'QuickConnectTypes' }),
)

export type QuickConnectTypes = v.InferOutput<typeof QuickConnectTypesSchema>

export const ListQuickConnectsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListQuickConnectsRequest' }),
)

export type ListQuickConnectsRequest = v.InferOutput<typeof ListQuickConnectsRequestSchema>

export const ListRoutingProfileQueuesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRoutingProfileQueuesRequest' }),
)

export type ListRoutingProfileQueuesRequest = v.InferOutput<
  typeof ListRoutingProfileQueuesRequestSchema
>

export const ListRoutingProfilesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRoutingProfilesRequest' }),
)

export type ListRoutingProfilesRequest = v.InferOutput<typeof ListRoutingProfilesRequestSchema>

export const MaxResult200Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
  v.metadata({ ref: 'MaxResult200' }),
)

export type MaxResult200 = v.InferOutput<typeof MaxResult200Schema>

export const ListRulesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRulesRequest' }),
)

export type ListRulesRequest = v.InferOutput<typeof ListRulesRequestSchema>

export const MaxResult2Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2)),
  v.metadata({ ref: 'MaxResult2' }),
)

export type MaxResult2 = v.InferOutput<typeof MaxResult2Schema>

export const ListSecurityKeysRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSecurityKeysRequest' }),
)

export type ListSecurityKeysRequest = v.InferOutput<typeof ListSecurityKeysRequestSchema>

export const ListSecurityProfilePermissionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSecurityProfilePermissionsRequest' }),
)

export type ListSecurityProfilePermissionsRequest = v.InferOutput<
  typeof ListSecurityProfilePermissionsRequestSchema
>

export const ListSecurityProfilesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSecurityProfilesRequest' }),
)

export type ListSecurityProfilesRequest = v.InferOutput<typeof ListSecurityProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTaskTemplatesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTaskTemplatesRequest' }),
)

export type ListTaskTemplatesRequest = v.InferOutput<typeof ListTaskTemplatesRequestSchema>

export const ListTrafficDistributionGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTrafficDistributionGroupsRequest' }),
)

export type ListTrafficDistributionGroupsRequest = v.InferOutput<
  typeof ListTrafficDistributionGroupsRequestSchema
>

export const ListUseCasesRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Provides summary information about the use cases for the specified integration association.',
    ),
  ),
  v.metadata({ ref: 'ListUseCasesRequest' }),
)

export type ListUseCasesRequest = v.InferOutput<typeof ListUseCasesRequestSchema>

export const ListUserHierarchyGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListUserHierarchyGroupsRequest' }),
)

export type ListUserHierarchyGroupsRequest = v.InferOutput<
  typeof ListUserHierarchyGroupsRequestSchema
>

export const ListUsersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListUsersRequest' }),
)

export type ListUsersRequest = v.InferOutput<typeof ListUsersRequestSchema>

export const MonitorContactRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can find the instanceId in the ARN of the instance.',
        ),
      ),
    ]),
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(v.any(), v.description('The identifier of the contact.')),
    ]),
    UserId: v.intersect([
      AgentResourceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the user account.')),
    ]),
    AllowedMonitorCapabilities: v.optional(
      v.intersect([
        AllowedMonitorCapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify which monitoring actions the user is allowed to take. For example, whether the user is allowed to escalate from silent monitoring to barge.',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'MonitorContactRequest' }),
)

export type MonitorContactRequest = v.InferOutput<typeof MonitorContactRequestSchema>

export const ParticipantDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      DisplayName: v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('Display name of the participant.')),
      ]),
    }),
    v.description("The customer's details."),
  ),
  v.metadata({ ref: 'ParticipantDetails' }),
)

export type ParticipantDetails = v.InferOutput<typeof ParticipantDetailsSchema>

export const PersistentChatSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RehydrationType: v.intersect([
          RehydrationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The contactId that is used for rehydration depends on the rehydration type. RehydrationType is required for persistent chat. </p> <ul> <li> <p> <code>ENTIRE_PAST_SESSION</code>: Rehydrates a chat from the most recently terminated past chat contact of the specified past ended chat session. To use this type, provide the <code>initialContactId</code> of the past ended chat session in the <code>sourceContactId</code> field. In this type, Amazon Connect determines the most recent chat contact on the specified chat session that has ended, and uses it to start a persistent chat. </p> </li> <li> <p> <code>FROM_SEGMENT</code>: Rehydrates a chat from the past chat contact that is specified in the <code>sourceContactId</code> field. </p> </li> </ul> <p>The actual contactId used for rehydration is provided in the response of this API. </p>',
            ),
          ),
        ]),
        SourceContactId: v.intersect([
          ContactIdSchema,
          v.pipe(
            v.any(),
            v.description('The contactId from which a persistent chat session must be started.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
    ),
  ),
  v.metadata({ ref: 'PersistentChat' }),
)

export type PersistentChat = v.InferOutput<typeof PersistentChatSchema>

export const PutUserStatusRequestSchema = v.pipe(
  v.object({
    AgentStatusId: v.intersect([
      AgentStatusIdSchema,
      v.pipe(v.any(), v.description('The identifier of the agent status.')),
    ]),
  }),
  v.metadata({ ref: 'PutUserStatusRequest' }),
)

export type PutUserStatusRequest = v.InferOutput<typeof PutUserStatusRequestSchema>

export const QueueSearchFilterSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ TagFilter: ControlPlaneTagFilterSchema })),
    v.description('Filters to be applied to search results.'),
  ),
  v.metadata({ ref: 'QueueSearchFilter' }),
)

export type QueueSearchFilter = v.InferOutput<typeof QueueSearchFilterSchema>

export const ReleasePhoneNumberRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ReleasePhoneNumberRequest' }),
)

export type ReleasePhoneNumberRequest = v.InferOutput<typeof ReleasePhoneNumberRequestSchema>

export const ReplicateInstanceRequestSchema = v.pipe(
  v.object({
    ReplicaRegion: v.intersect([
      AwsRegionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
    ReplicaAlias: v.intersect([
      DirectoryAliasSchema,
      v.pipe(
        v.any(),
        v.description(
          'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ReplicateInstanceRequest' }),
)

export type ReplicateInstanceRequest = v.InferOutput<typeof ReplicateInstanceRequestSchema>

export const ResumeContactRecordingRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(v.any(), v.description('The identifier of the contact.')),
    ]),
    InitialContactId: v.intersect([
      ContactIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ResumeContactRecordingRequest' }),
)

export type ResumeContactRecordingRequest = v.InferOutput<
  typeof ResumeContactRecordingRequestSchema
>

export const RoutingProfileSearchFilterSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ TagFilter: ControlPlaneTagFilterSchema })),
    v.description('Filters to be applied to search results.'),
  ),
  v.metadata({ ref: 'RoutingProfileSearchFilter' }),
)

export type RoutingProfileSearchFilter = v.InferOutput<typeof RoutingProfileSearchFilterSchema>

export const SearchAvailablePhoneNumbersRequestSchema = v.pipe(
  v.object({
    TargetArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
        ),
      ),
    ]),
    PhoneNumberCountryCode: v.intersect([
      PhoneNumberCountryCodeSchema,
      v.pipe(v.any(), v.description('The ISO country code.')),
    ]),
    PhoneNumberType: v.intersect([
      PhoneNumberTypeSchema,
      v.pipe(v.any(), v.description('The type of phone number.')),
    ]),
    PhoneNumberPrefix: v.optional(
      v.intersect([
        PhoneNumberPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResult10Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        LargeNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchAvailablePhoneNumbersRequest' }),
)

export type SearchAvailablePhoneNumbersRequest = v.InferOutput<
  typeof SearchAvailablePhoneNumbersRequestSchema
>

export const SearchQueuesRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextToken2500Schema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResult100Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
    ),
    SearchFilter: v.optional(
      v.intersect([
        QueueSearchFilterSchema,
        v.pipe(v.any(), v.description('Filters to be applied to search results.')),
      ]),
    ),
    SearchCriteria: v.optional(
      v.intersect([
        QueueSearchCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchQueuesRequest' }),
)

export type SearchQueuesRequest = v.InferOutput<typeof SearchQueuesRequestSchema>

export const SearchRoutingProfilesRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextToken2500Schema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResult100Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
    ),
    SearchFilter: v.optional(
      v.intersect([
        RoutingProfileSearchFilterSchema,
        v.pipe(v.any(), v.description('Filters to be applied to search results.')),
      ]),
    ),
    SearchCriteria: v.optional(
      v.intersect([
        RoutingProfileSearchCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchRoutingProfilesRequest' }),
)

export type SearchRoutingProfilesRequest = v.InferOutput<typeof SearchRoutingProfilesRequestSchema>

export const SecurityProfilesSearchFilterSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ TagFilter: ControlPlaneTagFilterSchema })),
    v.description('Filters to be applied to search results.'),
  ),
  v.metadata({ ref: 'SecurityProfilesSearchFilter' }),
)

export type SecurityProfilesSearchFilter = v.InferOutput<typeof SecurityProfilesSearchFilterSchema>

export const SearchSecurityProfilesRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextToken2500Schema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResult100Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
    ),
    SearchCriteria: v.optional(
      v.intersect([
        SecurityProfileSearchCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The search criteria to be used to return security profiles. </p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note> <note> <p>The currently supported value for <code>FieldName</code>: <code>name</code> </p> </note>',
          ),
        ),
      ]),
    ),
    SearchFilter: v.optional(
      v.intersect([
        SecurityProfilesSearchFilterSchema,
        v.pipe(v.any(), v.description('Filters to be applied to search results.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchSecurityProfilesRequest' }),
)

export type SearchSecurityProfilesRequest = v.InferOutput<
  typeof SearchSecurityProfilesRequestSchema
>

export const UserSearchFilterSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ TagFilter: ControlPlaneTagFilterSchema })),
    v.description('Filters to be applied to search results.'),
  ),
  v.metadata({ ref: 'UserSearchFilter' }),
)

export type UserSearchFilter = v.InferOutput<typeof UserSearchFilterSchema>

export const SearchUsersRequestSchema = v.pipe(
  v.partial(
    v.object({
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextToken2500Schema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResult100Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
      SearchFilter: v.intersect([
        UserSearchFilterSchema,
        v.pipe(v.any(), v.description('Filters to be applied to search results.')),
      ]),
      SearchCriteria: UserSearchCriteriaSchema,
    }),
  ),
  v.metadata({ ref: 'SearchUsersRequest' }),
)

export type SearchUsersRequest = v.InferOutput<typeof SearchUsersRequestSchema>

export const SearchVocabulariesRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResult100Schema,
        v.pipe(v.any(), v.description('The maximum number of results to return per page.')),
      ]),
      NextToken: v.intersect([
        VocabularyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ]),
      State: v.intersect([
        VocabularyStateSchema,
        v.pipe(v.any(), v.description('The current state of the custom vocabulary.')),
      ]),
      NameStartsWith: v.intersect([
        VocabularyNameSchema,
        v.pipe(v.any(), v.description('The starting pattern of the name of the vocabulary.')),
      ]),
      LanguageCode: v.intersect([
        VocabularyLanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchVocabulariesRequest' }),
)

export type SearchVocabulariesRequest = v.InferOutput<typeof SearchVocabulariesRequestSchema>

export const SecurityProfilePolicyKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'SecurityProfilePolicyKey' }),
)

export type SecurityProfilePolicyKey = v.InferOutput<typeof SecurityProfilePolicyKeySchema>

export const SupportedMessagingContentTypesSchema = v.pipe(
  v.array(SupportedMessagingContentTypeSchema),
  v.metadata({ ref: 'SupportedMessagingContentTypes' }),
)

export type SupportedMessagingContentTypes = v.InferOutput<
  typeof SupportedMessagingContentTypesSchema
>

export const StartChatContactRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ContactFlowId: v.intersect([
      ContactFlowIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the flow for initiating the chat. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
        ),
      ),
    ]),
    Attributes: v.optional(
      v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes. They can be accessed in flows just like any other contact attributes. </p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          ),
        ),
      ]),
    ),
    ParticipantDetails: v.intersect([
      ParticipantDetailsSchema,
      v.pipe(v.any(), v.description('Information identifying the participant.')),
    ]),
    InitialMessage: v.optional(
      v.intersect([
        ChatMessageSchema,
        v.pipe(v.any(), v.description('The initial message to be sent to the newly created chat.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
    ChatDurationInMinutes: v.optional(
      v.intersect([
        ChatDurationInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total duration of the newly started chat session. If not specified, the chat session duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum configurable time is 10,080 minutes (7 days).',
          ),
        ),
      ]),
    ),
    SupportedMessagingContentTypes: v.optional(
      v.intersect([
        SupportedMessagingContentTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The supported chat message content types. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, <code>application/vnd.amazonaws.connect.message.interactive</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>. </p> <p>Content types must always contain <code>text/plain</code>. You can then put any other supported type in the list. For example, all the following lists are valid because they contain <code>text/plain</code>: <code>[text/plain, text/markdown, application/json]</code>, <code>[text/markdown, text/plain]</code>, <code>[text/plain, application/json, application/vnd.amazonaws.connect.message.interactive.response]</code>. </p> <note> <p>The type <code>application/vnd.amazonaws.connect.message.interactive</code> is required to use the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/show-view-block.html">Show view</a> flow block.</p> </note>',
          ),
        ),
      ]),
    ),
    PersistentChat: v.optional(
      v.intersect([
        PersistentChatSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
          ),
        ),
      ]),
    ),
    RelatedContactId: v.optional(
      v.intersect([
        ContactIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier for an Amazon Connect contact. This identifier is related to the chat starting.</p> <note> <p>You cannot provide data for both RelatedContactId and PersistentChat. </p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartChatContactRequest' }),
)

export type StartChatContactRequest = v.InferOutput<typeof StartChatContactRequestSchema>

export const VoiceRecordingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VoiceRecordingTrack: v.intersect([
          VoiceRecordingTrackSchema,
          v.pipe(v.any(), v.description('Identifies which track is being recorded.')),
        ]),
      }),
    ),
    v.description('Contains information about the recording configuration settings.'),
  ),
  v.metadata({ ref: 'VoiceRecordingConfiguration' }),
)

export type VoiceRecordingConfiguration = v.InferOutput<typeof VoiceRecordingConfigurationSchema>

export const StartContactRecordingRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(v.any(), v.description('The identifier of the contact.')),
    ]),
    InitialContactId: v.intersect([
      ContactIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        ),
      ),
    ]),
    VoiceRecordingConfiguration: v.intersect([
      VoiceRecordingConfigurationSchema,
      v.pipe(v.any(), v.description('The person being recorded.')),
    ]),
  }),
  v.metadata({ ref: 'StartContactRecordingRequest' }),
)

export type StartContactRecordingRequest = v.InferOutput<typeof StartContactRecordingRequestSchema>

export const StartContactStreamingRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        ),
      ),
    ]),
    ChatStreamingConfiguration: v.intersect([
      ChatStreamingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The streaming configuration, such as the Amazon SNS streaming endpoint.'),
      ),
    ]),
    ClientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartContactStreamingRequest' }),
)

export type StartContactStreamingRequest = v.InferOutput<typeof StartContactStreamingRequestSchema>

export const TrafficTypeSchema = v.pipe(
  v.picklist(['GENERAL', 'CAMPAIGN']),
  v.metadata({ ref: 'TrafficType' }),
)

export type TrafficType = v.InferOutput<typeof TrafficTypeSchema>

export const StartOutboundVoiceContactRequestSchema = v.pipe(
  v.object({
    DestinationPhoneNumber: v.intersect([
      PhoneNumberSchema,
      v.pipe(v.any(), v.description('The phone number of the customer, in E.164 format.')),
    ]),
    ContactFlowId: v.intersect([
      ContactFlowIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the flow for the outbound call. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
        ),
      ),
    ]),
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. The token is valid for 7 days after creation. If a contact is already started, the contact ID is returned. ',
          ),
        ),
      ]),
    ),
    SourcePhoneNumber: v.optional(
      v.intersect([
        PhoneNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.',
          ),
        ),
      ]),
    ),
    QueueId: v.optional(
      v.intersect([
        QueueIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone number specified in the queue. If you do not specify a queue, the queue defined in the flow is used. If you do not specify a queue, you must specify a source phone number.',
          ),
        ),
      ]),
    ),
    Attributes: v.optional(
      v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          ),
        ),
      ]),
    ),
    AnswerMachineDetectionConfig: v.optional(
      v.intersect([
        AnswerMachineDetectionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration of the answering machine detection for this outbound call. ',
          ),
        ),
      ]),
    ),
    CampaignId: v.optional(
      v.intersect([
        CampaignIdSchema,
        v.pipe(v.any(), v.description('The campaign identifier of the outbound communication.')),
      ]),
    ),
    TrafficType: v.optional(
      v.intersect([
        TrafficTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Denotes the class of traffic. Calls with different traffic types are handled differently by Amazon Connect. The default value is <code>GENERAL</code>. Use <code>CAMPAIGN</code> if <code>EnableAnswerMachineDetection</code> is set to <code>true</code>. For all other cases, use <code>GENERAL</code>. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartOutboundVoiceContactRequest' }),
)

export type StartOutboundVoiceContactRequest = v.InferOutput<
  typeof StartOutboundVoiceContactRequestSchema
>

export const StartTaskContactRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    PreviousContactId: v.optional(
      v.intersect([
        ContactIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the previous chat, voice, or task contact. '),
        ),
      ]),
    ),
    ContactFlowId: v.optional(
      v.intersect([
        ContactFlowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the flow for initiating the tasks. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
          ),
        ),
      ]),
    ),
    Attributes: v.optional(
      v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a task that is shown to an agent in the Contact Control Panel (CCP).',
        ),
      ),
    ]),
    References: v.optional(
      v.intersect([
        ContactReferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A formatted URL that is shown to an agent in the Contact Control Panel (CCP).',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the task that is shown to an agent in the Contact Control Panel (CCP).',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
    ScheduledTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
          ),
        ),
      ]),
    ),
    TaskTemplateId: v.optional(
      v.intersect([
        TaskTemplateIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the task template.')),
      ]),
    ),
    QuickConnectId: v.optional(
      v.intersect([
        QuickConnectIdSchema,
        v.pipe(v.any(), v.description('The identifier for the quick connect.')),
      ]),
    ),
    RelatedContactId: v.optional(
      v.intersect([
        ContactIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/tasks.html#linked-tasks">related</a> to this contact.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartTaskContactRequest' }),
)

export type StartTaskContactRequest = v.InferOutput<typeof StartTaskContactRequestSchema>

export const StopContactRecordingRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(v.any(), v.description('The identifier of the contact.')),
    ]),
    InitialContactId: v.intersect([
      ContactIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopContactRecordingRequest' }),
)

export type StopContactRecordingRequest = v.InferOutput<typeof StopContactRecordingRequestSchema>

export const StopContactRequestSchema = v.pipe(
  v.object({
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(v.any(), v.description('The ID of the contact.')),
    ]),
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopContactRequest' }),
)

export type StopContactRequest = v.InferOutput<typeof StopContactRequestSchema>

export const StopContactStreamingRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the contact. This is the identifier of the contact that is associated with the first interaction with the contact center.',
        ),
      ),
    ]),
    StreamingId: v.intersect([
      StreamingIdSchema,
      v.pipe(v.any(), v.description('The identifier of the streaming configuration enabled. ')),
    ]),
  }),
  v.metadata({ ref: 'StopContactStreamingRequest' }),
)

export type StopContactStreamingRequest = v.InferOutput<typeof StopContactStreamingRequestSchema>

export const SuspendContactRecordingRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(v.any(), v.description('The identifier of the contact.')),
    ]),
    InitialContactId: v.intersect([
      ContactIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'SuspendContactRecordingRequest' }),
)

export type SuspendContactRecordingRequest = v.InferOutput<
  typeof SuspendContactRecordingRequestSchema
>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TransferContactRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the contact in this instance of Amazon Connect. '),
      ),
    ]),
    QueueId: v.optional(
      v.intersect([QueueIdSchema, v.pipe(v.any(), v.description('The identifier for the queue.'))]),
    ),
    UserId: v.optional(
      v.intersect([
        AgentResourceIdSchema,
        v.pipe(v.any(), v.description('The identifier for the user.')),
      ]),
    ),
    ContactFlowId: v.intersect([
      ContactFlowIdSchema,
      v.pipe(v.any(), v.description('The identifier of the flow.')),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'TransferContactRequest' }),
)

export type TransferContactRequest = v.InferOutput<typeof TransferContactRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAgentStatusDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
  v.metadata({ ref: 'UpdateAgentStatusDescription' }),
)

export type UpdateAgentStatusDescription = v.InferOutput<typeof UpdateAgentStatusDescriptionSchema>

export const UpdateAgentStatusRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        AgentStatusNameSchema,
        v.pipe(v.any(), v.description('The name of the agent status.')),
      ]),
      Description: v.intersect([
        UpdateAgentStatusDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the agent status.')),
      ]),
      State: v.intersect([
        AgentStatusStateSchema,
        v.pipe(v.any(), v.description('The state of the agent status.')),
      ]),
      DisplayOrder: v.intersect([
        AgentStatusOrderNumberSchema,
        v.pipe(v.any(), v.description('The display order of the agent status.')),
      ]),
      ResetOrderNumber: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('A number indicating the reset order of the agent status.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAgentStatusRequest' }),
)

export type UpdateAgentStatusRequest = v.InferOutput<typeof UpdateAgentStatusRequestSchema>

export const UpdateContactAttributesRequestSchema = v.pipe(
  v.object({
    InitialContactId: v.intersect([
      ContactIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        ),
      ),
    ]),
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    Attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Connect attributes. These attributes can be accessed in flows just like any other contact attributes.</p> <p>You can have up to 32,768 UTF-8 bytes across all attributes for a contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateContactAttributesRequest' }),
)

export type UpdateContactAttributesRequest = v.InferOutput<
  typeof UpdateContactAttributesRequestSchema
>

export const UpdateContactFlowContentRequestSchema = v.pipe(
  v.object({
    Content: v.intersect([
      ContactFlowContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The JSON string that represents flow\'s content. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example contact flow in Amazon Connect Flow language</a>. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateContactFlowContentRequest' }),
)

export type UpdateContactFlowContentRequest = v.InferOutput<
  typeof UpdateContactFlowContentRequestSchema
>

export const UpdateContactFlowMetadataRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ContactFlowNameSchema,
        v.pipe(v.any(), v.description('The name of the flow.')),
      ]),
      Description: v.intersect([
        ContactFlowDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the flow.')),
      ]),
      ContactFlowState: v.intersect([
        ContactFlowStateSchema,
        v.pipe(v.any(), v.description('The state of flow.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateContactFlowMetadataRequest' }),
)

export type UpdateContactFlowMetadataRequest = v.InferOutput<
  typeof UpdateContactFlowMetadataRequestSchema
>

export const UpdateContactFlowModuleContentRequestSchema = v.pipe(
  v.object({
    Content: v.intersect([
      ContactFlowModuleContentSchema,
      v.pipe(v.any(), v.description('The content of the flow module.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateContactFlowModuleContentRequest' }),
)

export type UpdateContactFlowModuleContentRequest = v.InferOutput<
  typeof UpdateContactFlowModuleContentRequestSchema
>

export const UpdateContactFlowModuleMetadataRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ContactFlowModuleNameSchema,
        v.pipe(v.any(), v.description('The name of the flow module.')),
      ]),
      Description: v.intersect([
        ContactFlowModuleDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the flow module.')),
      ]),
      State: v.intersect([
        ContactFlowModuleStateSchema,
        v.pipe(v.any(), v.description('The state of flow module.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateContactFlowModuleMetadataRequest' }),
)

export type UpdateContactFlowModuleMetadataRequest = v.InferOutput<
  typeof UpdateContactFlowModuleMetadataRequestSchema
>

export const UpdateContactFlowNameRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ContactFlowNameSchema,
        v.pipe(v.any(), v.description('The name of the flow.')),
      ]),
      Description: v.intersect([
        ContactFlowDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the flow.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateContactFlowNameRequest' }),
)

export type UpdateContactFlowNameRequest = v.InferOutput<typeof UpdateContactFlowNameRequestSchema>

export const UpdateContactRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the contact.'))]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the contact.')),
      ]),
      References: v.intersect([
        ContactReferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateContactRequest' }),
)

export type UpdateContactRequest = v.InferOutput<typeof UpdateContactRequestSchema>

export const UpdateContactScheduleRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
    ]),
    ContactId: v.intersect([
      ContactIdSchema,
      v.pipe(v.any(), v.description('The identifier of the contact.')),
    ]),
    ScheduledTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateContactScheduleRequest' }),
)

export type UpdateContactScheduleRequest = v.InferOutput<typeof UpdateContactScheduleRequestSchema>

export const UpdateHoursOfOperationDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
  v.metadata({ ref: 'UpdateHoursOfOperationDescription' }),
)

export type UpdateHoursOfOperationDescription = v.InferOutput<
  typeof UpdateHoursOfOperationDescriptionSchema
>

export const UpdateHoursOfOperationRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        CommonNameLength127Schema,
        v.pipe(v.any(), v.description('The name of the hours of operation.')),
      ]),
      Description: v.intersect([
        UpdateHoursOfOperationDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the hours of operation.')),
      ]),
      TimeZone: v.intersect([
        TimeZoneSchema,
        v.pipe(v.any(), v.description('The time zone of the hours of operation.')),
      ]),
      Config: v.intersect([
        HoursOfOperationConfigListSchema,
        v.pipe(v.any(), v.description('Configuration information of the hours of operation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateHoursOfOperationRequest' }),
)

export type UpdateHoursOfOperationRequest = v.InferOutput<
  typeof UpdateHoursOfOperationRequestSchema
>

export const UpdateInstanceAttributeRequestSchema = v.pipe(
  v.object({
    Value: v.intersect([
      InstanceAttributeValueSchema,
      v.pipe(
        v.any(),
        v.description('The value for the attribute. Maximum character limit is 100. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateInstanceAttributeRequest' }),
)

export type UpdateInstanceAttributeRequest = v.InferOutput<
  typeof UpdateInstanceAttributeRequestSchema
>

export const UpdateInstanceStorageConfigRequestSchema = v.pipe(
  v.object({ StorageConfig: InstanceStorageConfigSchema }),
  v.metadata({ ref: 'UpdateInstanceStorageConfigRequest' }),
)

export type UpdateInstanceStorageConfigRequest = v.InferOutput<
  typeof UpdateInstanceStorageConfigRequestSchema
>

export const UpdateParticipantRoleConfigChannelInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Chat: v.intersect([
          ChatParticipantRoleConfigSchema,
          v.pipe(
            v.any(),
            v.description('Configuration information for the chat participant role.'),
          ),
        ]),
      }),
    ),
    v.description('Configuration information for the chat participant role.'),
  ),
  v.metadata({ ref: 'UpdateParticipantRoleConfigChannelInfo' }),
)

export type UpdateParticipantRoleConfigChannelInfo = v.InferOutput<
  typeof UpdateParticipantRoleConfigChannelInfoSchema
>

export const UpdateParticipantRoleConfigRequestSchema = v.pipe(
  v.object({
    ChannelConfiguration: v.intersect([
      UpdateParticipantRoleConfigChannelInfoSchema,
      v.pipe(v.any(), v.description('The Amazon Connect channel you want to configure.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateParticipantRoleConfigRequest' }),
)

export type UpdateParticipantRoleConfigRequest = v.InferOutput<
  typeof UpdateParticipantRoleConfigRequestSchema
>

export const UpdatePhoneNumberRequestSchema = v.pipe(
  v.object({
    TargetArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdatePhoneNumberRequest' }),
)

export type UpdatePhoneNumberRequest = v.InferOutput<typeof UpdatePhoneNumberRequestSchema>

export const UpdateQueueHoursOfOperationRequestSchema = v.pipe(
  v.object({
    HoursOfOperationId: v.intersect([
      HoursOfOperationIdSchema,
      v.pipe(v.any(), v.description('The identifier for the hours of operation.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateQueueHoursOfOperationRequest' }),
)

export type UpdateQueueHoursOfOperationRequest = v.InferOutput<
  typeof UpdateQueueHoursOfOperationRequestSchema
>

export const UpdateQueueMaxContactsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxContacts: v.intersect([
        QueueMaxContactsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of contacts that can be in the queue before it is considered full.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateQueueMaxContactsRequest' }),
)

export type UpdateQueueMaxContactsRequest = v.InferOutput<
  typeof UpdateQueueMaxContactsRequestSchema
>

export const UpdateQueueNameRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        CommonNameLength127Schema,
        v.pipe(v.any(), v.description('The name of the queue.')),
      ]),
      Description: v.intersect([
        QueueDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the queue.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateQueueNameRequest' }),
)

export type UpdateQueueNameRequest = v.InferOutput<typeof UpdateQueueNameRequestSchema>

export const UpdateQueueOutboundCallerConfigRequestSchema = v.pipe(
  v.object({
    OutboundCallerConfig: v.intersect([
      OutboundCallerConfigSchema,
      v.pipe(
        v.any(),
        v.description('The outbound caller ID name, number, and outbound whisper flow.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateQueueOutboundCallerConfigRequest' }),
)

export type UpdateQueueOutboundCallerConfigRequest = v.InferOutput<
  typeof UpdateQueueOutboundCallerConfigRequestSchema
>

export const UpdateQueueStatusRequestSchema = v.pipe(
  v.object({
    Status: v.intersect([
      QueueStatusSchema,
      v.pipe(v.any(), v.description('The status of the queue.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateQueueStatusRequest' }),
)

export type UpdateQueueStatusRequest = v.InferOutput<typeof UpdateQueueStatusRequestSchema>

export const UpdateQuickConnectConfigRequestSchema = v.pipe(
  v.object({
    QuickConnectConfig: v.intersect([
      QuickConnectConfigSchema,
      v.pipe(
        v.any(),
        v.description('Information about the configuration settings for the quick connect.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateQuickConnectConfigRequest' }),
)

export type UpdateQuickConnectConfigRequest = v.InferOutput<
  typeof UpdateQuickConnectConfigRequestSchema
>

export const UpdateQuickConnectDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
  v.metadata({ ref: 'UpdateQuickConnectDescription' }),
)

export type UpdateQuickConnectDescription = v.InferOutput<
  typeof UpdateQuickConnectDescriptionSchema
>

export const UpdateQuickConnectNameRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        QuickConnectNameSchema,
        v.pipe(v.any(), v.description('The name of the quick connect.')),
      ]),
      Description: v.intersect([
        UpdateQuickConnectDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the quick connect.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateQuickConnectNameRequest' }),
)

export type UpdateQuickConnectNameRequest = v.InferOutput<
  typeof UpdateQuickConnectNameRequestSchema
>

export const UpdateRoutingProfileConcurrencyRequestSchema = v.pipe(
  v.object({
    MediaConcurrencies: v.intersect([
      MediaConcurrenciesSchema,
      v.pipe(
        v.any(),
        v.description('The channels that agents can handle in the Contact Control Panel (CCP).'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateRoutingProfileConcurrencyRequest' }),
)

export type UpdateRoutingProfileConcurrencyRequest = v.InferOutput<
  typeof UpdateRoutingProfileConcurrencyRequestSchema
>

export const UpdateRoutingProfileDefaultOutboundQueueRequestSchema = v.pipe(
  v.object({
    DefaultOutboundQueueId: v.intersect([
      QueueIdSchema,
      v.pipe(v.any(), v.description('The identifier for the default outbound queue.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateRoutingProfileDefaultOutboundQueueRequest' }),
)

export type UpdateRoutingProfileDefaultOutboundQueueRequest = v.InferOutput<
  typeof UpdateRoutingProfileDefaultOutboundQueueRequestSchema
>

export const UpdateRoutingProfileNameRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        RoutingProfileNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the routing profile. Must not be more than 127 characters.'),
        ),
      ]),
      Description: v.intersect([
        RoutingProfileDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the routing profile. Must not be more than 250 characters.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRoutingProfileNameRequest' }),
)

export type UpdateRoutingProfileNameRequest = v.InferOutput<
  typeof UpdateRoutingProfileNameRequestSchema
>

export const UpdateRoutingProfileQueuesRequestSchema = v.pipe(
  v.object({
    QueueConfigs: v.intersect([
      RoutingProfileQueueConfigListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateRoutingProfileQueuesRequest' }),
)

export type UpdateRoutingProfileQueuesRequest = v.InferOutput<
  typeof UpdateRoutingProfileQueuesRequestSchema
>

export const UpdateRuleRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      RuleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
        ),
      ),
    ]),
    Function: v.intersect([
      RuleFunctionSchema,
      v.pipe(v.any(), v.description('The conditions of the rule.')),
    ]),
    Actions: v.intersect([
      RuleActionsSchema,
      v.pipe(v.any(), v.description('A list of actions to be run when the rule is triggered.')),
    ]),
    PublishStatus: v.intersect([
      RulePublishStatusSchema,
      v.pipe(v.any(), v.description('The publish status of the rule.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateRuleRequest' }),
)

export type UpdateRuleRequest = v.InferOutput<typeof UpdateRuleRequestSchema>

export const UpdateSecurityProfileRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        SecurityProfileDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the security profile.')),
      ]),
      Permissions: v.intersect([
        PermissionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
          ),
        ),
      ]),
      AllowedAccessControlTags: v.intersect([
        AllowedAccessControlTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          ),
        ),
      ]),
      TagRestrictedResources: v.intersect([
        TagRestrictedResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSecurityProfileRequest' }),
)

export type UpdateSecurityProfileRequest = v.InferOutput<typeof UpdateSecurityProfileRequestSchema>

export const UpdateTaskTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        TaskTemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the task template.')),
      ]),
      Description: v.intersect([
        TaskTemplateDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the task template.')),
      ]),
      ContactFlowId: v.intersect([
        ContactFlowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
          ),
        ),
      ]),
      Constraints: v.intersect([
        TaskTemplateConstraintsSchema,
        v.pipe(v.any(), v.description('Constraints that are applicable to the fields listed.')),
      ]),
      Defaults: v.intersect([
        TaskTemplateDefaultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default values for fields when a task is created by referencing this template.',
          ),
        ),
      ]),
      Status: v.intersect([
        TaskTemplateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          ),
        ),
      ]),
      Fields: v.intersect([
        TaskTemplateFieldsSchema,
        v.pipe(v.any(), v.description('Fields that are part of the template.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTaskTemplateRequest' }),
)

export type UpdateTaskTemplateRequest = v.InferOutput<typeof UpdateTaskTemplateRequestSchema>

export const UpdateTrafficDistributionRequestSchema = v.pipe(
  v.partial(
    v.object({
      TelephonyConfig: v.intersect([
        TelephonyConfigSchema,
        v.pipe(
          v.any(),
          v.description('The distribution of traffic between the instance and its replica(s).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTrafficDistributionRequest' }),
)

export type UpdateTrafficDistributionRequest = v.InferOutput<
  typeof UpdateTrafficDistributionRequestSchema
>

export const UpdateUserHierarchyGroupNameRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      HierarchyGroupNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the hierarchy group. Must not be more than 100 characters.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateUserHierarchyGroupNameRequest' }),
)

export type UpdateUserHierarchyGroupNameRequest = v.InferOutput<
  typeof UpdateUserHierarchyGroupNameRequestSchema
>

export const UpdateUserHierarchyRequestSchema = v.pipe(
  v.partial(
    v.object({
      HierarchyGroupId: v.intersect([
        HierarchyGroupIdSchema,
        v.pipe(v.any(), v.description('The identifier of the hierarchy group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateUserHierarchyRequest' }),
)

export type UpdateUserHierarchyRequest = v.InferOutput<typeof UpdateUserHierarchyRequestSchema>

export const UpdateUserHierarchyStructureRequestSchema = v.pipe(
  v.object({
    HierarchyStructure: v.intersect([
      HierarchyStructureUpdateSchema,
      v.pipe(v.any(), v.description('The hierarchy levels to update.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateUserHierarchyStructureRequest' }),
)

export type UpdateUserHierarchyStructureRequest = v.InferOutput<
  typeof UpdateUserHierarchyStructureRequestSchema
>

export const UpdateUserIdentityInfoRequestSchema = v.pipe(
  v.object({
    IdentityInfo: v.intersect([
      UserIdentityInfoSchema,
      v.pipe(v.any(), v.description('The identity information for the user.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateUserIdentityInfoRequest' }),
)

export type UpdateUserIdentityInfoRequest = v.InferOutput<
  typeof UpdateUserIdentityInfoRequestSchema
>

export const UpdateUserPhoneConfigRequestSchema = v.pipe(
  v.object({
    PhoneConfig: v.intersect([
      UserPhoneConfigSchema,
      v.pipe(
        v.any(),
        v.description('Information about phone configuration settings for the user.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateUserPhoneConfigRequest' }),
)

export type UpdateUserPhoneConfigRequest = v.InferOutput<typeof UpdateUserPhoneConfigRequestSchema>

export const UpdateUserRoutingProfileRequestSchema = v.pipe(
  v.object({
    RoutingProfileId: v.intersect([
      RoutingProfileIdSchema,
      v.pipe(v.any(), v.description('The identifier of the routing profile for the user.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateUserRoutingProfileRequest' }),
)

export type UpdateUserRoutingProfileRequest = v.InferOutput<
  typeof UpdateUserRoutingProfileRequestSchema
>

export const UpdateUserSecurityProfilesRequestSchema = v.pipe(
  v.object({
    SecurityProfileIds: v.intersect([
      SecurityProfileIdsSchema,
      v.pipe(v.any(), v.description('The identifiers of the security profiles for the user.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateUserSecurityProfilesRequest' }),
)

export type UpdateUserSecurityProfilesRequest = v.InferOutput<
  typeof UpdateUserSecurityProfilesRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
