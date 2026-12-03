import { type, scope } from 'arktype'

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceConflictExceptionSchema = type('unknown')

export type ResourceConflictExceptionSchema = typeof ResourceConflictExceptionSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceExceptionSchema = typeof InternalServiceExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestExceptionSchema = typeof InvalidRequestExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterExceptionSchema = typeof InvalidParameterExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededExceptionSchema = typeof ServiceQuotaExceededExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingExceptionSchema = typeof ThrottlingExceptionSchema.infer

export const BotNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
)

export type BotNameSchema = typeof BotNameSchema.infer

export const LexRegionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
)

export type LexRegionSchema = typeof LexRegionSchema.infer

export const AliasArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AliasArnSchema = typeof AliasArnSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const AssociateDefaultVocabularyResponseSchema = type({})

export type AssociateDefaultVocabularyResponseSchema =
  typeof AssociateDefaultVocabularyResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const AssociationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AssociationIdSchema = typeof AssociationIdSchema.infer

export const AssociateInstanceStorageConfigResponseSchema = type({
  'AssociationId?': type(AssociationIdSchema).and(
    type('unknown').describe(
      'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
    ),
  ),
})

export type AssociateInstanceStorageConfigResponseSchema =
  typeof AssociateInstanceStorageConfigResponseSchema.infer

export const StorageTypeSchema = type(
  "'S3' | 'KINESIS_VIDEO_STREAM' | 'KINESIS_STREAM' | 'KINESIS_FIREHOSE'",
)

export type StorageTypeSchema = typeof StorageTypeSchema.infer

export const BucketNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type BucketNameSchema = typeof BucketNameSchema.infer

export const PrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PrefixSchema = typeof PrefixSchema.infer

export const EncryptionTypeSchema = type("'KMS'")

export type EncryptionTypeSchema = typeof EncryptionTypeSchema.infer

export const KeyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type KeyIdSchema = typeof KeyIdSchema.infer

export const EncryptionConfigSchema = type({
  EncryptionType: type(EncryptionTypeSchema).and(
    type('unknown').describe('The type of encryption.'),
  ),
  KeyId: type(KeyIdSchema).and(
    type('unknown').describe(
      '<p>The full ARN of the encryption key. </p> <note> <p>Be sure to provide the full ARN of the encryption key, not just the ID.</p> <p>Amazon Connect supports only KMS keys with the default key spec of <a href="https://docs.aws.amazon.com/kms/latest/developerguide/asymmetric-key-specs.html#key-spec-symmetric-default"> <code>SYMMETRIC_DEFAULT</code> </a>. </p> </note>',
    ),
  ),
}).describe('The encryption configuration.')

export type EncryptionConfigSchema = typeof EncryptionConfigSchema.infer

export const S3ConfigSchema = type({
  BucketName: type(BucketNameSchema).and(type('unknown').describe('The S3 bucket name.')),
  BucketPrefix: type(PrefixSchema).and(type('unknown').describe('The S3 bucket prefix.')),
  'EncryptionConfig?': type(EncryptionConfigSchema).and(
    type('unknown').describe('The Amazon S3 encryption configuration.'),
  ),
}).describe('Information about the Amazon Simple Storage Service (Amazon S3) storage type.')

export type S3ConfigSchema = typeof S3ConfigSchema.infer

export const HoursSchema = type('number.integer >= 0 & number.integer <= 87600')

export type HoursSchema = typeof HoursSchema.infer

export const KinesisVideoStreamConfigSchema = type({
  Prefix: type(PrefixSchema).and(type('unknown').describe('The prefix of the video stream.')),
  RetentionPeriodHours: type(HoursSchema).and(
    type('unknown').describe(
      '<p>The number of hours data is retained in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p>',
    ),
  ),
  EncryptionConfig: type(EncryptionConfigSchema).and(
    type('unknown').describe('The encryption configuration.'),
  ),
}).describe('Configuration information of a Kinesis video stream.')

export type KinesisVideoStreamConfigSchema = typeof KinesisVideoStreamConfigSchema.infer

export const ARNSchema = type('string')

export type ARNSchema = typeof ARNSchema.infer

export const KinesisStreamConfigSchema = type({
  StreamArn: type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data stream.'),
  ),
}).describe('Configuration information of a Kinesis data stream.')

export type KinesisStreamConfigSchema = typeof KinesisStreamConfigSchema.infer

export const KinesisFirehoseConfigSchema = type({
  FirehoseArn: type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the delivery stream.'),
  ),
}).describe('Configuration information of a Kinesis Data Firehose delivery stream.')

export type KinesisFirehoseConfigSchema = typeof KinesisFirehoseConfigSchema.infer

export const QuickConnectIdSchema = type('string')

export type QuickConnectIdSchema = typeof QuickConnectIdSchema.infer

export const QueueIdSchema = type('string')

export type QueueIdSchema = typeof QueueIdSchema.infer

export const ChannelSchema = type("'VOICE' | 'CHAT' | 'TASK'")

export type ChannelSchema = typeof ChannelSchema.infer

export const RoutingProfileQueueReferenceSchema = type({
  QueueId: type(QueueIdSchema).and(type('unknown').describe('The identifier for the queue.')),
  Channel: type(ChannelSchema).and(
    type('unknown').describe(
      'The channels agents can handle in the Contact Control Panel (CCP) for this routing profile.',
    ),
  ),
}).describe('Contains the channel and queue identifier for a routing profile.')

export type RoutingProfileQueueReferenceSchema = typeof RoutingProfileQueueReferenceSchema.infer

export const PrioritySchema = type('number.integer >= 1 & number.integer <= 99')

export type PrioritySchema = typeof PrioritySchema.infer

export const DelaySchema = type('number.integer >= 0 & number.integer <= 9999')

export type DelaySchema = typeof DelaySchema.infer

export const RoutingProfileQueueConfigSchema = type({
  QueueReference: type(RoutingProfileQueueReferenceSchema).and(
    type('unknown').describe('Contains information about a queue resource.'),
  ),
  Priority: type(PrioritySchema).and(
    type('unknown').describe(
      'The order in which contacts are to be handled for the queue. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a>.',
    ),
  ),
  Delay: type(DelaySchema).and(
    type('unknown').describe(
      'The delay, in seconds, a contact should be in the queue before they are routed to an available agent. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a> in the <i>Amazon Connect Administrator Guide</i>.',
    ),
  ),
}).describe(
  'Contains information about the queue and channel for which priority and delay can be set.',
)

export type RoutingProfileQueueConfigSchema = typeof RoutingProfileQueueConfigSchema.infer

export const AssociateSecurityKeyResponseSchema = type({
  'AssociationId?': type(AssociationIdSchema).and(
    type('unknown').describe(
      'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
    ),
  ),
})

export type AssociateSecurityKeyResponseSchema = typeof AssociateSecurityKeyResponseSchema.infer

export const PhoneNumberIdSchema = type('string')

export type PhoneNumberIdSchema = typeof PhoneNumberIdSchema.infer

export const ClaimPhoneNumberResponseSchema = type({
  'PhoneNumberId?': type(PhoneNumberIdSchema).and(
    type('unknown').describe('A unique identifier for the phone number.'),
  ),
  'PhoneNumberArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the phone number.'),
  ),
})

export type ClaimPhoneNumberResponseSchema = typeof ClaimPhoneNumberResponseSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValueSchema = typeof TagValueSchema.infer

export const IdempotencyExceptionSchema = type('unknown')

export type IdempotencyExceptionSchema = typeof IdempotencyExceptionSchema.infer

export const AgentStatusIdSchema = type('string')

export type AgentStatusIdSchema = typeof AgentStatusIdSchema.infer

export const CreateAgentStatusResponseSchema = type({
  'AgentStatusARN?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the agent status.'),
  ),
  'AgentStatusId?': type(AgentStatusIdSchema).and(
    type('unknown').describe('The identifier of the agent status.'),
  ),
})

export type CreateAgentStatusResponseSchema = typeof CreateAgentStatusResponseSchema.infer

export const DuplicateResourceExceptionSchema = type('unknown')

export type DuplicateResourceExceptionSchema = typeof DuplicateResourceExceptionSchema.infer

export const ContactFlowIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
)

export type ContactFlowIdSchema = typeof ContactFlowIdSchema.infer

export const CreateContactFlowResponseSchema = type({
  'ContactFlowId?': type(ContactFlowIdSchema).and(
    type('unknown').describe('The identifier of the flow.'),
  ),
  'ContactFlowArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the flow.'),
  ),
})

export type CreateContactFlowResponseSchema = typeof CreateContactFlowResponseSchema.infer

export const InvalidContactFlowExceptionSchema = type('unknown')

export type InvalidContactFlowExceptionSchema = typeof InvalidContactFlowExceptionSchema.infer

export const ContactFlowModuleIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ContactFlowModuleIdSchema = typeof ContactFlowModuleIdSchema.infer

export const CreateContactFlowModuleResponseSchema = type({
  'Id?': type(ContactFlowModuleIdSchema).and(
    type('unknown').describe('The identifier of the flow module.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the flow module.'),
  ),
})

export type CreateContactFlowModuleResponseSchema =
  typeof CreateContactFlowModuleResponseSchema.infer

export const InvalidContactFlowModuleExceptionSchema = type('unknown')

export type InvalidContactFlowModuleExceptionSchema =
  typeof InvalidContactFlowModuleExceptionSchema.infer

export const HoursOfOperationIdSchema = type('string')

export type HoursOfOperationIdSchema = typeof HoursOfOperationIdSchema.infer

export const CreateHoursOfOperationResponseSchema = type({
  'HoursOfOperationId?': type(HoursOfOperationIdSchema).and(
    type('unknown').describe('The identifier for the hours of operation.'),
  ),
  'HoursOfOperationArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the hours of operation.'),
  ),
})

export type CreateHoursOfOperationResponseSchema = typeof CreateHoursOfOperationResponseSchema.infer

export const HoursOfOperationDaysSchema = type(
  "'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY'",
)

export type HoursOfOperationDaysSchema = typeof HoursOfOperationDaysSchema.infer

export const Hours24FormatSchema = type('number.integer >= 0 & number.integer <= 23')

export type Hours24FormatSchema = typeof Hours24FormatSchema.infer

export const MinutesLimit60Schema = type('number.integer >= 0 & number.integer <= 59')

export type MinutesLimit60Schema = typeof MinutesLimit60Schema.infer

export const HoursOfOperationTimeSliceSchema = type({
  Hours: type(Hours24FormatSchema).and(type('unknown').describe('The hours.')),
  Minutes: type(MinutesLimit60Schema).and(type('unknown').describe('The minutes.')),
}).describe('The start time or end time for an hours of operation.')

export type HoursOfOperationTimeSliceSchema = typeof HoursOfOperationTimeSliceSchema.infer

export const HoursOfOperationConfigSchema = type({
  Day: type(HoursOfOperationDaysSchema).and(
    type('unknown').describe('The day that the hours of operation applies to.'),
  ),
  StartTime: type(HoursOfOperationTimeSliceSchema).and(
    type('unknown').describe('The start time that your contact center opens.'),
  ),
  EndTime: type(HoursOfOperationTimeSliceSchema).and(
    type('unknown').describe('The end time that your contact center closes.'),
  ),
}).describe('Contains information about the hours of operation.')

export type HoursOfOperationConfigSchema = typeof HoursOfOperationConfigSchema.infer

export const InstanceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type InstanceIdSchema = typeof InstanceIdSchema.infer

export const CreateInstanceResponseSchema = type({
  'Id?': type(InstanceIdSchema).and(type('unknown').describe('The identifier for the instance.')),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the instance.'),
  ),
})

export type CreateInstanceResponseSchema = typeof CreateInstanceResponseSchema.infer

export const IntegrationAssociationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type IntegrationAssociationIdSchema = typeof IntegrationAssociationIdSchema.infer

export const CreateIntegrationAssociationResponseSchema = type({
  'IntegrationAssociationId?': type(IntegrationAssociationIdSchema).and(
    type('unknown').describe('The identifier for the integration association.'),
  ),
  'IntegrationAssociationArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the association.'),
  ),
})

export type CreateIntegrationAssociationResponseSchema =
  typeof CreateIntegrationAssociationResponseSchema.infer

export const ParticipantTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ParticipantTokenSchema = typeof ParticipantTokenSchema.infer

export const ISO8601DatetimeSchema = type('string')

export type ISO8601DatetimeSchema = typeof ISO8601DatetimeSchema.infer

export const ParticipantTokenCredentialsSchema = type({
  'ParticipantToken?': type(ParticipantTokenSchema).and(
    type('unknown').describe(
      'The token used by the chat participant to call <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a>. The participant token is valid for the lifetime of a chat participant. ',
    ),
  ),
  'Expiry?': type(ISO8601DatetimeSchema).and(
    type('unknown').describe(
      "The expiration of the token. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
    ),
  ),
}).describe('The credentials used by the participant.')

export type ParticipantTokenCredentialsSchema = typeof ParticipantTokenCredentialsSchema.infer

export const ParticipantIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ParticipantIdSchema = typeof ParticipantIdSchema.infer

export const CreateParticipantResponseSchema = type({
  'ParticipantCredentials?': type(ParticipantTokenCredentialsSchema).and(
    type('unknown').describe(
      'The token used by the chat participant to call <code>CreateParticipantConnection</code>. The participant token is valid for the lifetime of a chat participant.',
    ),
  ),
  'ParticipantId?': type(ParticipantIdSchema).and(
    type('unknown').describe(
      'The identifier for a chat participant. The participantId for a chat participant is the same throughout the chat lifecycle.',
    ),
  ),
})

export type CreateParticipantResponseSchema = typeof CreateParticipantResponseSchema.infer

export const ParticipantRoleSchema = type("'AGENT' | 'CUSTOMER' | 'SYSTEM' | 'CUSTOM_BOT'")

export type ParticipantRoleSchema = typeof ParticipantRoleSchema.infer

export const DisplayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DisplayNameSchema = typeof DisplayNameSchema.infer

export const CreateQueueResponseSchema = type({
  'QueueArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the queue.'),
  ),
  'QueueId?': type(QueueIdSchema).and(type('unknown').describe('The identifier for the queue.')),
})

export type CreateQueueResponseSchema = typeof CreateQueueResponseSchema.infer

export const OutboundCallerIdNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type OutboundCallerIdNameSchema = typeof OutboundCallerIdNameSchema.infer

export const CreateQuickConnectResponseSchema = type({
  'QuickConnectARN?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the quick connect. '),
  ),
  'QuickConnectId?': type(QuickConnectIdSchema).and(
    type('unknown').describe('The identifier for the quick connect. '),
  ),
})

export type CreateQuickConnectResponseSchema = typeof CreateQuickConnectResponseSchema.infer

export const QuickConnectTypeSchema = type("'USER' | 'QUEUE' | 'PHONE_NUMBER'")

export type QuickConnectTypeSchema = typeof QuickConnectTypeSchema.infer

export const UserIdSchema = type('string')

export type UserIdSchema = typeof UserIdSchema.infer

export const UserQuickConnectConfigSchema = type({
  UserId: type(UserIdSchema).and(type('unknown').describe('The identifier of the user.')),
  ContactFlowId: type(ContactFlowIdSchema).and(
    type('unknown').describe('The identifier of the flow.'),
  ),
}).describe(
  'Contains information about the quick connect configuration settings for a user. The contact flow must be of type Transfer to Agent.',
)

export type UserQuickConnectConfigSchema = typeof UserQuickConnectConfigSchema.infer

export const QueueQuickConnectConfigSchema = type({
  QueueId: type(QueueIdSchema).and(type('unknown').describe('The identifier for the queue.')),
  ContactFlowId: type(ContactFlowIdSchema).and(
    type('unknown').describe('The identifier of the flow.'),
  ),
}).describe(
  'Contains information about a queue for a quick connect. The flow must be of type Transfer to Queue.',
)

export type QueueQuickConnectConfigSchema = typeof QueueQuickConnectConfigSchema.infer

export const PhoneNumberSchema = type('string').and(/\\+[1-9]\\d{1,14}$/)

export type PhoneNumberSchema = typeof PhoneNumberSchema.infer

export const PhoneNumberQuickConnectConfigSchema = type({
  PhoneNumber: type(PhoneNumberSchema).and(
    type('unknown').describe('The phone number in E.164 format.'),
  ),
}).describe('Contains information about a phone number for a quick connect.')

export type PhoneNumberQuickConnectConfigSchema = typeof PhoneNumberQuickConnectConfigSchema.infer

export const RoutingProfileIdSchema = type('string')

export type RoutingProfileIdSchema = typeof RoutingProfileIdSchema.infer

export const CreateRoutingProfileResponseSchema = type({
  'RoutingProfileArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the routing profile.'),
  ),
  'RoutingProfileId?': type(RoutingProfileIdSchema).and(
    type('unknown').describe('The identifier of the routing profile.'),
  ),
})

export type CreateRoutingProfileResponseSchema = typeof CreateRoutingProfileResponseSchema.infer

export const ConcurrencySchema = type('number.integer >= 1 & number.integer <= 10')

export type ConcurrencySchema = typeof ConcurrencySchema.infer

export const BehaviorTypeSchema = type("'ROUTE_CURRENT_CHANNEL_ONLY' | 'ROUTE_ANY_CHANNEL'")

export type BehaviorTypeSchema = typeof BehaviorTypeSchema.infer

export const CrossChannelBehaviorSchema = type({
  BehaviorType: type(BehaviorTypeSchema).and(
    type('unknown').describe(
      'Specifies the other channels that can be routed to an agent handling their current channel.',
    ),
  ),
}).describe(
  'Defines the cross-channel routing behavior that allows an agent working on a contact in one channel to be offered a contact from a different channel.',
)

export type CrossChannelBehaviorSchema = typeof CrossChannelBehaviorSchema.infer

export const MediaConcurrencySchema = type({
  Channel: type(ChannelSchema).and(
    type('unknown').describe(
      'The channels that agents can handle in the Contact Control Panel (CCP).',
    ),
  ),
  Concurrency: type(ConcurrencySchema).and(
    type('unknown').describe(
      '<p>The number of contacts an agent can have on a channel simultaneously.</p> <p>Valid Range for <code>VOICE</code>: Minimum value of 1. Maximum value of 1.</p> <p>Valid Range for <code>CHAT</code>: Minimum value of 1. Maximum value of 10.</p> <p>Valid Range for <code>TASK</code>: Minimum value of 1. Maximum value of 10.</p>',
    ),
  ),
  'CrossChannelBehavior?': type(CrossChannelBehaviorSchema).and(
    type('unknown').describe(
      'Defines the cross-channel routing behavior for each channel that is enabled for this Routing Profile. For example, this allows you to offer an agent a different contact from another channel when they are currently working with a contact from a Voice channel.',
    ),
  ),
}).describe(
  'Contains information about which channels are supported, and how many contacts an agent can have on a channel simultaneously.',
)

export type MediaConcurrencySchema = typeof MediaConcurrencySchema.infer

export const RuleIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RuleIdSchema = typeof RuleIdSchema.infer

export const CreateRuleResponseSchema = type({
  RuleArn: type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
  RuleId: type(RuleIdSchema).and(type('unknown').describe('A unique identifier for the rule.')),
})

export type CreateRuleResponseSchema = typeof CreateRuleResponseSchema.infer

export const EventSourceNameSchema = type(
  "'OnPostCallAnalysisAvailable' | 'OnRealTimeCallAnalysisAvailable' | 'OnPostChatAnalysisAvailable' | 'OnZendeskTicketCreate' | 'OnZendeskTicketStatusUpdate' | 'OnSalesforceCaseCreate'",
)

export type EventSourceNameSchema = typeof EventSourceNameSchema.infer

export const ActionTypeSchema = type(
  "'CREATE_TASK' | 'ASSIGN_CONTACT_CATEGORY' | 'GENERATE_EVENTBRIDGE_EVENT' | 'SEND_NOTIFICATION'",
)

export type ActionTypeSchema = typeof ActionTypeSchema.infer

export const TaskNameExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type TaskNameExpressionSchema = typeof TaskNameExpressionSchema.infer

export const TaskDescriptionExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type TaskDescriptionExpressionSchema = typeof TaskDescriptionExpressionSchema.infer

export const ReferenceValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type ReferenceValueSchema = typeof ReferenceValueSchema.infer

export const ReferenceTypeSchema = type(
  "'URL' | 'ATTACHMENT' | 'NUMBER' | 'STRING' | 'DATE' | 'EMAIL'",
)

export type ReferenceTypeSchema = typeof ReferenceTypeSchema.infer

export const ReferenceSchema = type({
  Value: type(ReferenceValueSchema).and(
    type('unknown').describe(
      'A valid value for the reference. For example, for a URL reference, a formatted URL that is displayed to an agent in the Contact Control Panel (CCP).',
    ),
  ),
  Type: type(ReferenceTypeSchema).and(
    type('unknown').describe(
      'The type of the reference. <code>DATE</code> must be of type Epoch timestamp. ',
    ),
  ),
}).describe(
  'Well-formed data on a contact, used by agents to complete a contact request. You can have up to 4,096 UTF-8 bytes across all references for a contact.',
)

export type ReferenceSchema = typeof ReferenceSchema.infer

export const ContactReferencesSchema = type({ '[string]': ReferenceSchema })

export type ContactReferencesSchema = typeof ContactReferencesSchema.infer

export const TaskActionDefinitionSchema = type({
  Name: type(TaskNameExpressionSchema).and(
    type('unknown').describe(
      'The name. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
    ),
  ),
  'Description?': type(TaskDescriptionExpressionSchema).and(
    type('unknown').describe(
      'The description. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
    ),
  ),
  ContactFlowId: type(ContactFlowIdSchema).and(
    type('unknown').describe('The identifier of the flow.'),
  ),
  'References?': type(ContactReferencesSchema).and(
    type('unknown').describe(
      'Information about the reference when the <code>referenceType</code> is <code>URL</code>. Otherwise, null. (Supports variable injection in the <code>Value</code> field.)',
    ),
  ),
}).describe('Information about the task action.')

export type TaskActionDefinitionSchema = typeof TaskActionDefinitionSchema.infer

export const EventBridgeActionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type EventBridgeActionNameSchema = typeof EventBridgeActionNameSchema.infer

export const EventBridgeActionDefinitionSchema = type({
  Name: type(EventBridgeActionNameSchema).and(type('unknown').describe('The name.')),
}).describe('The EventBridge action definition.')

export type EventBridgeActionDefinitionSchema = typeof EventBridgeActionDefinitionSchema.infer

export const AssignContactCategoryActionDefinitionSchema = type({}).describe(
  '<p>This action must be set if <code>TriggerEventSource</code> is one of the following values: <code>OnPostCallAnalysisAvailable</code> | <code>OnRealTimeCallAnalysisAvailable</code> | <code>OnPostChatAnalysisAvailable</code>. Contact is categorized using the rule name.</p> <p> <code>RuleName</code> is used as <code>ContactCategory</code>.</p>',
)

export type AssignContactCategoryActionDefinitionSchema =
  typeof AssignContactCategoryActionDefinitionSchema.infer

export const NotificationDeliveryTypeSchema = type("'EMAIL'")

export type NotificationDeliveryTypeSchema = typeof NotificationDeliveryTypeSchema.infer

export const SubjectSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type SubjectSchema = typeof SubjectSchema.infer

export const ContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ContentSchema = typeof ContentSchema.infer

export const NotificationContentTypeSchema = type("'PLAIN_TEXT'")

export type NotificationContentTypeSchema = typeof NotificationContentTypeSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const UserTagMapSchema = type({ '[string]': StringSchema })

export type UserTagMapSchema = typeof UserTagMapSchema.infer

export const UserIdListSchema = type(UserIdSchema).array()

export type UserIdListSchema = typeof UserIdListSchema.infer

export const NotificationRecipientTypeSchema = type({
  'UserTags?': type(UserTagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }. Amazon Connect users with the specified tags will be notified.',
    ),
  ),
  'UserIds?': type(UserIdListSchema).and(type('unknown').describe('A list of user IDs.')),
}).describe('The type of notification recipient.')

export type NotificationRecipientTypeSchema = typeof NotificationRecipientTypeSchema.infer

export const SendNotificationActionDefinitionSchema = type({
  DeliveryMethod: type(NotificationDeliveryTypeSchema).and(
    type('unknown').describe('Notification delivery method.'),
  ),
  'Subject?': type(SubjectSchema).and(
    type('unknown').describe(
      'The subject of the email if the delivery method is <code>EMAIL</code>. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
    ),
  ),
  Content: type(ContentSchema).and(
    type('unknown').describe(
      'Notification content. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
    ),
  ),
  ContentType: type(NotificationContentTypeSchema).and(
    type('unknown').describe('Content type format.'),
  ),
  Recipient: type(NotificationRecipientTypeSchema).and(
    type('unknown').describe('Notification recipient.'),
  ),
}).describe('Information about the send notification action.')

export type SendNotificationActionDefinitionSchema =
  typeof SendNotificationActionDefinitionSchema.infer

export const RuleActionSchema = type({
  ActionType: type(ActionTypeSchema).and(
    type('unknown').describe('The type of action that creates a rule.'),
  ),
  'TaskAction?': type(TaskActionDefinitionSchema).and(
    type('unknown').describe(
      'Information about the task action. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
    ),
  ),
  'EventBridgeAction?': type(EventBridgeActionDefinitionSchema).and(
    type('unknown').describe('Information about the EventBridge action.'),
  ),
  'AssignContactCategoryAction?': type(AssignContactCategoryActionDefinitionSchema).and(
    type('unknown').describe('Information about the contact category action.'),
  ),
  'SendNotificationAction?': type(SendNotificationActionDefinitionSchema).and(
    type('unknown').describe('Information about the send notification action.'),
  ),
}).describe('Information about the action to be performed when a rule is triggered.')

export type RuleActionSchema = typeof RuleActionSchema.infer

export const SecurityProfileIdSchema = type('string')

export type SecurityProfileIdSchema = typeof SecurityProfileIdSchema.infer

export const CreateSecurityProfileResponseSchema = type({
  'SecurityProfileId?': type(SecurityProfileIdSchema).and(
    type('unknown').describe('The identifier for the security profle.'),
  ),
  'SecurityProfileArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the security profile.'),
  ),
})

export type CreateSecurityProfileResponseSchema = typeof CreateSecurityProfileResponseSchema.infer

export const SecurityProfilePermissionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SecurityProfilePermissionSchema = typeof SecurityProfilePermissionSchema.infer

export const SecurityProfilePolicyValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type SecurityProfilePolicyValueSchema = typeof SecurityProfilePolicyValueSchema.infer

export const TagRestrictedResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagRestrictedResourceNameSchema = typeof TagRestrictedResourceNameSchema.infer

export const TaskTemplateIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type TaskTemplateIdSchema = typeof TaskTemplateIdSchema.infer

export const TaskTemplateArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type TaskTemplateArnSchema = typeof TaskTemplateArnSchema.infer

export const CreateTaskTemplateResponseSchema = type({
  Id: type(TaskTemplateIdSchema).and(
    type('unknown').describe('The identifier of the task template resource.'),
  ),
  Arn: type(TaskTemplateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the task template resource.'),
  ),
})

export type CreateTaskTemplateResponseSchema = typeof CreateTaskTemplateResponseSchema.infer

export const TaskTemplateFieldNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type TaskTemplateFieldNameSchema = typeof TaskTemplateFieldNameSchema.infer

export const TaskTemplateFieldIdentifierSchema = type({
  'Name?': type(TaskTemplateFieldNameSchema).and(
    type('unknown').describe('The name of the task template field.'),
  ),
}).describe('The identifier of the task template field.')

export type TaskTemplateFieldIdentifierSchema = typeof TaskTemplateFieldIdentifierSchema.infer

export const RequiredFieldInfoSchema = type({
  'Id?': type(TaskTemplateFieldIdentifierSchema).and(
    type('unknown').describe('The unique identifier for the field.'),
  ),
}).describe('Information about a required field.')

export type RequiredFieldInfoSchema = typeof RequiredFieldInfoSchema.infer

export const RequiredTaskTemplateFieldsSchema = type(RequiredFieldInfoSchema).array()

export type RequiredTaskTemplateFieldsSchema = typeof RequiredTaskTemplateFieldsSchema.infer

export const ReadOnlyFieldInfoSchema = type({
  'Id?': type(TaskTemplateFieldIdentifierSchema).and(
    type('unknown').describe('Identifier of the read-only field.'),
  ),
}).describe('Indicates a field that is read-only to an agent.')

export type ReadOnlyFieldInfoSchema = typeof ReadOnlyFieldInfoSchema.infer

export const ReadOnlyTaskTemplateFieldsSchema = type(ReadOnlyFieldInfoSchema).array()

export type ReadOnlyTaskTemplateFieldsSchema = typeof ReadOnlyTaskTemplateFieldsSchema.infer

export const InvisibleFieldInfoSchema = type({
  'Id?': type(TaskTemplateFieldIdentifierSchema).and(
    type('unknown').describe('Identifier of the invisible field.'),
  ),
}).describe('A field that is invisible to an agent.')

export type InvisibleFieldInfoSchema = typeof InvisibleFieldInfoSchema.infer

export const InvisibleTaskTemplateFieldsSchema = type(InvisibleFieldInfoSchema).array()

export type InvisibleTaskTemplateFieldsSchema = typeof InvisibleTaskTemplateFieldsSchema.infer

export const TaskTemplateFieldValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type TaskTemplateFieldValueSchema = typeof TaskTemplateFieldValueSchema.infer

export const TaskTemplateDefaultFieldValueSchema = type({
  'Id?': type(TaskTemplateFieldIdentifierSchema).and(
    type('unknown').describe('Identifier of a field. '),
  ),
  'DefaultValue?': type(TaskTemplateFieldValueSchema).and(
    type('unknown').describe('Default value for the field.'),
  ),
}).describe('Describes a default field and its corresponding value.')

export type TaskTemplateDefaultFieldValueSchema = typeof TaskTemplateDefaultFieldValueSchema.infer

export const TaskTemplateDefaultFieldValueListSchema = type(
  TaskTemplateDefaultFieldValueSchema,
).array()

export type TaskTemplateDefaultFieldValueListSchema =
  typeof TaskTemplateDefaultFieldValueListSchema.infer

export const TaskTemplateFieldDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TaskTemplateFieldDescriptionSchema = typeof TaskTemplateFieldDescriptionSchema.infer

export const TaskTemplateFieldTypeSchema = type(
  "'NAME' | 'DESCRIPTION' | 'SCHEDULED_TIME' | 'QUICK_CONNECT' | 'URL' | 'NUMBER' | 'TEXT' | 'TEXT_AREA' | 'DATE_TIME' | 'BOOLEAN' | 'SINGLE_SELECT' | 'EMAIL'",
)

export type TaskTemplateFieldTypeSchema = typeof TaskTemplateFieldTypeSchema.infer

export const TaskTemplateSingleSelectOptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type TaskTemplateSingleSelectOptionSchema = typeof TaskTemplateSingleSelectOptionSchema.infer

export const SingleSelectOptionsSchema = type(TaskTemplateSingleSelectOptionSchema).array()

export type SingleSelectOptionsSchema = typeof SingleSelectOptionsSchema.infer

export const TaskTemplateFieldSchema = type({
  Id: type(TaskTemplateFieldIdentifierSchema).and(
    type('unknown').describe('The unique identifier for the field.'),
  ),
  'Description?': type(TaskTemplateFieldDescriptionSchema).and(
    type('unknown').describe('The description of the field.'),
  ),
  'Type?': type(TaskTemplateFieldTypeSchema).and(
    type('unknown').describe('Indicates the type of field.'),
  ),
  'SingleSelectOptions?': type(SingleSelectOptionsSchema).and(
    type('unknown').describe('A list of options for a single select field.'),
  ),
}).describe('Describes a single task template field.')

export type TaskTemplateFieldSchema = typeof TaskTemplateFieldSchema.infer

export const PropertyValidationExceptionSchema = type('unknown')

export type PropertyValidationExceptionSchema = typeof PropertyValidationExceptionSchema.infer

export const TrafficDistributionGroupIdSchema = type('string').and(
  /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
)

export type TrafficDistributionGroupIdSchema = typeof TrafficDistributionGroupIdSchema.infer

export const TrafficDistributionGroupArnSchema = type('string').and(
  /^arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
)

export type TrafficDistributionGroupArnSchema = typeof TrafficDistributionGroupArnSchema.infer

export const CreateTrafficDistributionGroupResponseSchema = type({
  'Id?': type(TrafficDistributionGroupIdSchema).and(
    type('unknown').describe(
      'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
    ),
  ),
  'Arn?': type(TrafficDistributionGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the traffic distribution group.'),
  ),
})

export type CreateTrafficDistributionGroupResponseSchema =
  typeof CreateTrafficDistributionGroupResponseSchema.infer

export const ResourceNotReadyExceptionSchema = type('unknown')

export type ResourceNotReadyExceptionSchema = typeof ResourceNotReadyExceptionSchema.infer

export const UseCaseIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type UseCaseIdSchema = typeof UseCaseIdSchema.infer

export const CreateUseCaseResponseSchema = type({
  'UseCaseId?': type(UseCaseIdSchema).and(
    type('unknown').describe('The identifier of the use case.'),
  ),
  'UseCaseArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the use case.'),
  ),
})

export type CreateUseCaseResponseSchema = typeof CreateUseCaseResponseSchema.infer

export const CreateUserResponseSchema = type({
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe('The identifier of the user account.'),
  ),
  'UserArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user account.'),
  ),
})

export type CreateUserResponseSchema = typeof CreateUserResponseSchema.infer

export const AgentFirstNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AgentFirstNameSchema = typeof AgentFirstNameSchema.infer

export const AgentLastNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AgentLastNameSchema = typeof AgentLastNameSchema.infer

export const EmailSchema = type('string')

export type EmailSchema = typeof EmailSchema.infer

export const PhoneTypeSchema = type("'SOFT_PHONE' | 'DESK_PHONE'")

export type PhoneTypeSchema = typeof PhoneTypeSchema.infer

export const AutoAcceptSchema = type('boolean')

export type AutoAcceptSchema = typeof AutoAcceptSchema.infer

export const AfterContactWorkTimeLimitSchema = type('number.integer >= 0')

export type AfterContactWorkTimeLimitSchema = typeof AfterContactWorkTimeLimitSchema.infer

export const HierarchyGroupIdSchema = type('string')

export type HierarchyGroupIdSchema = typeof HierarchyGroupIdSchema.infer

export const CreateUserHierarchyGroupResponseSchema = type({
  'HierarchyGroupId?': type(HierarchyGroupIdSchema).and(
    type('unknown').describe('The identifier of the hierarchy group.'),
  ),
  'HierarchyGroupArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the hierarchy group. '),
  ),
})

export type CreateUserHierarchyGroupResponseSchema =
  typeof CreateUserHierarchyGroupResponseSchema.infer

export const VocabularyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type VocabularyIdSchema = typeof VocabularyIdSchema.infer

export const VocabularyStateSchema = type(
  "'CREATION_IN_PROGRESS' | 'ACTIVE' | 'CREATION_FAILED' | 'DELETE_IN_PROGRESS'",
)

export type VocabularyStateSchema = typeof VocabularyStateSchema.infer

export const CreateVocabularyResponseSchema = type({
  VocabularyArn: type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom vocabulary.'),
  ),
  VocabularyId: type(VocabularyIdSchema).and(
    type('unknown').describe('The identifier of the custom vocabulary.'),
  ),
  State: type(VocabularyStateSchema).and(
    type('unknown').describe('The current state of the custom vocabulary.'),
  ),
})

export type CreateVocabularyResponseSchema = typeof CreateVocabularyResponseSchema.infer

export const DeleteContactFlowResponseSchema = type({})

export type DeleteContactFlowResponseSchema = typeof DeleteContactFlowResponseSchema.infer

export const DeleteContactFlowModuleResponseSchema = type({})

export type DeleteContactFlowModuleResponseSchema =
  typeof DeleteContactFlowModuleResponseSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseExceptionSchema = typeof ResourceInUseExceptionSchema.infer

export const DeleteTaskTemplateResponseSchema = type({})

export type DeleteTaskTemplateResponseSchema = typeof DeleteTaskTemplateResponseSchema.infer

export const DeleteTrafficDistributionGroupResponseSchema = type({})

export type DeleteTrafficDistributionGroupResponseSchema =
  typeof DeleteTrafficDistributionGroupResponseSchema.infer

export const DeleteVocabularyResponseSchema = type({
  VocabularyArn: type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom vocabulary.'),
  ),
  VocabularyId: type(VocabularyIdSchema).and(
    type('unknown').describe('The identifier of the custom vocabulary.'),
  ),
  State: type(VocabularyStateSchema).and(
    type('unknown').describe('The current state of the custom vocabulary.'),
  ),
})

export type DeleteVocabularyResponseSchema = typeof DeleteVocabularyResponseSchema.infer

export const AgentStatusNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type AgentStatusNameSchema = typeof AgentStatusNameSchema.infer

export const AgentStatusDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type AgentStatusDescriptionSchema = typeof AgentStatusDescriptionSchema.infer

export const AgentStatusTypeSchema = type("'ROUTABLE' | 'CUSTOM' | 'OFFLINE'")

export type AgentStatusTypeSchema = typeof AgentStatusTypeSchema.infer

export const AgentStatusOrderNumberSchema = type('number.integer >= 1 & number.integer <= 50')

export type AgentStatusOrderNumberSchema = typeof AgentStatusOrderNumberSchema.infer

export const AgentStatusStateSchema = type("'ENABLED' | 'DISABLED'")

export type AgentStatusStateSchema = typeof AgentStatusStateSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMapSchema = typeof TagMapSchema.infer

export const AgentStatusSchema = type({
  'AgentStatusARN?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the agent status.'),
  ),
  'AgentStatusId?': type(AgentStatusIdSchema).and(
    type('unknown').describe('The identifier of the agent status.'),
  ),
  'Name?': type(AgentStatusNameSchema).and(
    type('unknown').describe('The name of the agent status.'),
  ),
  'Description?': type(AgentStatusDescriptionSchema).and(
    type('unknown').describe('The description of the agent status.'),
  ),
  'Type?': type(AgentStatusTypeSchema).and(type('unknown').describe('The type of agent status.')),
  'DisplayOrder?': type(AgentStatusOrderNumberSchema).and(
    type('unknown').describe('The display order of the agent status.'),
  ),
  'State?': type(AgentStatusStateSchema).and(
    type('unknown').describe('The state of the agent status.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Contains information about an agent status.')

export type AgentStatusSchema = typeof AgentStatusSchema.infer

export const DescribeAgentStatusResponseSchema = type({
  'AgentStatus?': type(AgentStatusSchema).and(type('unknown').describe('The agent status.')),
})

export type DescribeAgentStatusResponseSchema = typeof DescribeAgentStatusResponseSchema.infer

export const ContactIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ContactIdSchema = typeof ContactIdSchema.infer

export const ContactInitiationMethodSchema = type(
  "'INBOUND' | 'OUTBOUND' | 'TRANSFER' | 'QUEUE_TRANSFER' | 'CALLBACK' | 'API' | 'DISCONNECT' | 'MONITOR'",
)

export type ContactInitiationMethodSchema = typeof ContactInitiationMethodSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type NameSchema = typeof NameSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type DescriptionSchema = typeof DescriptionSchema.infer

export const Timestamp2Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp2Schema = typeof Timestamp2Schema.infer

export const QueueInfoSchema = type({
  'Id?': type(QueueIdSchema).and(type('unknown').describe('The unique identifier for the queue.')),
  'EnqueueTimestamp?': type(Timestamp2Schema).and(
    type('unknown').describe('The timestamp when the contact was added to the queue.'),
  ),
}).describe('If this contact was queued, this contains information about the queue. ')

export type QueueInfoSchema = typeof QueueInfoSchema.infer

export const AgentResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AgentResourceIdSchema = typeof AgentResourceIdSchema.infer

export const AgentInfoSchema = type({
  'Id?': type(AgentResourceIdSchema).and(
    type('unknown').describe('The identifier of the agent who accepted the contact.'),
  ),
  'ConnectedToAgentTimestamp?': type(Timestamp2Schema).and(
    type('unknown').describe('The timestamp when the contact was connected to the agent.'),
  ),
}).describe('Information about the agent who accepted the contact.')

export type AgentInfoSchema = typeof AgentInfoSchema.infer

export const WisdomInfoSchema = type({
  'SessionArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Wisdom session.'),
  ),
}).describe('Information about Amazon Connect Wisdom.')

export type WisdomInfoSchema = typeof WisdomInfoSchema.infer

export const ContactSchema = type({
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the contact.'),
  ),
  'Id?': type(ContactIdSchema).and(type('unknown').describe('The identifier for the contact.')),
  'InitialContactId?': type(ContactIdSchema).and(
    type('unknown').describe(
      'If this contact is related to other contacts, this is the ID of the initial contact.',
    ),
  ),
  'PreviousContactId?': type(ContactIdSchema).and(
    type('unknown').describe(
      'If this contact is not the first contact, this is the ID of the previous contact.',
    ),
  ),
  'InitiationMethod?': type(ContactInitiationMethodSchema).and(
    type('unknown').describe('Indicates how the contact was initiated.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the contact.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the contact.'),
  ),
  'Channel?': type(ChannelSchema).and(
    type('unknown').describe('How the contact reached your contact center.'),
  ),
  'QueueInfo?': type(QueueInfoSchema).and(
    type('unknown').describe(
      'If this contact was queued, this contains information about the queue. ',
    ),
  ),
  'AgentInfo?': type(AgentInfoSchema).and(
    type('unknown').describe('Information about the agent who accepted the contact.'),
  ),
  'InitiationTimestamp?': type(Timestamp2Schema).and(
    type('unknown').describe(
      'The date and time this contact was initiated, in UTC time. For <code>INBOUND</code>, this is when the contact arrived. For <code>OUTBOUND</code>, this is when the agent began dialing. For <code>CALLBACK</code>, this is when the callback contact was created. For <code>TRANSFER</code> and <code>QUEUE_TRANSFER</code>, this is when the transfer was initiated. For <code>API</code>, this is when the request arrived.',
    ),
  ),
  'DisconnectTimestamp?': type(Timestamp2Schema).and(
    type('unknown').describe(
      'The timestamp when the customer endpoint disconnected from Amazon Connect.',
    ),
  ),
  'LastUpdateTimestamp?': type(Timestamp2Schema).and(
    type('unknown').describe('The timestamp when contact was last updated.'),
  ),
  'ScheduledTimestamp?': type(Timestamp2Schema).and(
    type('unknown').describe(
      'The timestamp, in Unix epoch time format, at which to start running the inbound flow. ',
    ),
  ),
  'RelatedContactId?': type(ContactIdSchema).and(
    type('unknown').describe(
      'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html#relatedcontactid">related</a> to this contact.',
    ),
  ),
  'WisdomInfo?': type(WisdomInfoSchema).and(
    type('unknown').describe('Information about Amazon Connect Wisdom.'),
  ),
}).describe('Contains information about a contact.')

export type ContactSchema = typeof ContactSchema.infer

export const DescribeContactResponseSchema = type({
  'Contact?': type(ContactSchema).and(type('unknown').describe('Information about the contact.')),
})

export type DescribeContactResponseSchema = typeof DescribeContactResponseSchema.infer

export const ContactFlowNameSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type ContactFlowNameSchema = typeof ContactFlowNameSchema.infer

export const ContactFlowTypeSchema = type(
  "'CONTACT_FLOW' | 'CUSTOMER_QUEUE' | 'CUSTOMER_HOLD' | 'CUSTOMER_WHISPER' | 'AGENT_HOLD' | 'AGENT_WHISPER' | 'OUTBOUND_WHISPER' | 'AGENT_TRANSFER' | 'QUEUE_TRANSFER'",
)

export type ContactFlowTypeSchema = typeof ContactFlowTypeSchema.infer

export const ContactFlowStateSchema = type("'ACTIVE' | 'ARCHIVED'")

export type ContactFlowStateSchema = typeof ContactFlowStateSchema.infer

export const ContactFlowDescriptionSchema = type('string')

export type ContactFlowDescriptionSchema = typeof ContactFlowDescriptionSchema.infer

export const ContactFlowContentSchema = type('string')

export type ContactFlowContentSchema = typeof ContactFlowContentSchema.infer

export const ContactFlowSchema = type({
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the flow.'),
  ),
  'Id?': type(ContactFlowIdSchema).and(type('unknown').describe('The identifier of the flow.')),
  'Name?': type(ContactFlowNameSchema).and(type('unknown').describe('The name of the flow.')),
  'Type?': type(ContactFlowTypeSchema).and(
    type('unknown').describe(
      'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
    ),
  ),
  'State?': type(ContactFlowStateSchema).and(type('unknown').describe('The type of flow.')),
  'Description?': type(ContactFlowDescriptionSchema).and(
    type('unknown').describe('The description of the flow.'),
  ),
  'Content?': type(ContactFlowContentSchema).and(
    type('unknown').describe('The content of the flow.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Contains information about a flow.')

export type ContactFlowSchema = typeof ContactFlowSchema.infer

export const DescribeContactFlowResponseSchema = type({
  'ContactFlow?': type(ContactFlowSchema).and(
    type('unknown').describe('Information about the flow.'),
  ),
})

export type DescribeContactFlowResponseSchema = typeof DescribeContactFlowResponseSchema.infer

export const ContactFlowNotPublishedExceptionSchema = type('unknown')

export type ContactFlowNotPublishedExceptionSchema =
  typeof ContactFlowNotPublishedExceptionSchema.infer

export const ContactFlowModuleNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type ContactFlowModuleNameSchema = typeof ContactFlowModuleNameSchema.infer

export const ContactFlowModuleContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256000 || ctx.mustBe('at most 256000 characters'))

export type ContactFlowModuleContentSchema = typeof ContactFlowModuleContentSchema.infer

export const ContactFlowModuleDescriptionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type ContactFlowModuleDescriptionSchema = typeof ContactFlowModuleDescriptionSchema.infer

export const ContactFlowModuleStateSchema = type("'ACTIVE' | 'ARCHIVED'")

export type ContactFlowModuleStateSchema = typeof ContactFlowModuleStateSchema.infer

export const ContactFlowModuleStatusSchema = type("'PUBLISHED' | 'SAVED'")

export type ContactFlowModuleStatusSchema = typeof ContactFlowModuleStatusSchema.infer

export const ContactFlowModuleSchema = type({
  'Arn?': type(ARNSchema).and(type('unknown').describe('The Amazon Resource Name (ARN).')),
  'Id?': type(ContactFlowModuleIdSchema).and(
    type('unknown').describe('The identifier of the flow module.'),
  ),
  'Name?': type(ContactFlowModuleNameSchema).and(
    type('unknown').describe('The name of the flow module.'),
  ),
  'Content?': type(ContactFlowModuleContentSchema).and(
    type('unknown').describe('The content of the flow module.'),
  ),
  'Description?': type(ContactFlowModuleDescriptionSchema).and(
    type('unknown').describe('The description of the flow module.'),
  ),
  'State?': type(ContactFlowModuleStateSchema).and(
    type('unknown').describe('The type of flow module.'),
  ),
  'Status?': type(ContactFlowModuleStatusSchema).and(
    type('unknown').describe('The status of the flow module.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Contains information about a flow module.')

export type ContactFlowModuleSchema = typeof ContactFlowModuleSchema.infer

export const DescribeContactFlowModuleResponseSchema = type({
  'ContactFlowModule?': type(ContactFlowModuleSchema).and(
    type('unknown').describe('Information about the flow module.'),
  ),
})

export type DescribeContactFlowModuleResponseSchema =
  typeof DescribeContactFlowModuleResponseSchema.infer

export const CommonNameLength127Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type CommonNameLength127Schema = typeof CommonNameLength127Schema.infer

export const HoursOfOperationDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type HoursOfOperationDescriptionSchema = typeof HoursOfOperationDescriptionSchema.infer

export const TimeZoneSchema = type('string')

export type TimeZoneSchema = typeof TimeZoneSchema.infer

export const HoursOfOperationConfigListSchema = type(
  type(HoursOfOperationConfigSchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type HoursOfOperationConfigListSchema = typeof HoursOfOperationConfigListSchema.infer

export const HoursOfOperationSchema = type({
  'HoursOfOperationId?': type(HoursOfOperationIdSchema).and(
    type('unknown').describe('The identifier for the hours of operation.'),
  ),
  'HoursOfOperationArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the hours of operation.'),
  ),
  'Name?': type(CommonNameLength127Schema).and(
    type('unknown').describe('The name for the hours of operation.'),
  ),
  'Description?': type(HoursOfOperationDescriptionSchema).and(
    type('unknown').describe('The description for the hours of operation.'),
  ),
  'TimeZone?': type(TimeZoneSchema).and(
    type('unknown').describe('The time zone for the hours of operation.'),
  ),
  'Config?': type(HoursOfOperationConfigListSchema).and(
    type('unknown').describe('Configuration information for the hours of operation.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Information about of the hours of operation.')

export type HoursOfOperationSchema = typeof HoursOfOperationSchema.infer

export const DescribeHoursOfOperationResponseSchema = type({
  'HoursOfOperation?': type(HoursOfOperationSchema).and(
    type('unknown').describe('The hours of operation.'),
  ),
})

export type DescribeHoursOfOperationResponseSchema =
  typeof DescribeHoursOfOperationResponseSchema.infer

export const DirectoryTypeSchema = type("'SAML' | 'CONNECT_MANAGED' | 'EXISTING_DIRECTORY'")

export type DirectoryTypeSchema = typeof DirectoryTypeSchema.infer

export const DirectoryAliasSchema = type('string')
  .and(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))

export type DirectoryAliasSchema = typeof DirectoryAliasSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const InstanceStatusSchema = type("'CREATION_IN_PROGRESS' | 'ACTIVE' | 'CREATION_FAILED'")

export type InstanceStatusSchema = typeof InstanceStatusSchema.infer

export const InstanceStatusReasonSchema = type({
  'Message?': type(StringSchema).and(type('unknown').describe('The message.')),
}).describe('Relevant details why the instance was not successfully created.')

export type InstanceStatusReasonSchema = typeof InstanceStatusReasonSchema.infer

export const InboundCallsEnabledSchema = type('boolean')

export type InboundCallsEnabledSchema = typeof InboundCallsEnabledSchema.infer

export const OutboundCallsEnabledSchema = type('boolean')

export type OutboundCallsEnabledSchema = typeof OutboundCallsEnabledSchema.infer

export const InstanceSchema = type({
  'Id?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the instance.'),
  ),
  'IdentityManagementType?': type(DirectoryTypeSchema).and(
    type('unknown').describe('The identity management type.'),
  ),
  'InstanceAlias?': type(DirectoryAliasSchema).and(
    type('unknown').describe('The alias of instance.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('When the instance was created.'),
  ),
  'ServiceRole?': type(ARNSchema).and(
    type('unknown').describe('The service role of the instance.'),
  ),
  'InstanceStatus?': type(InstanceStatusSchema).and(
    type('unknown').describe('The state of the instance.'),
  ),
  'StatusReason?': type(InstanceStatusReasonSchema).and(
    type('unknown').describe('Relevant details why the instance was not successfully created. '),
  ),
  'InboundCallsEnabled?': type(InboundCallsEnabledSchema).and(
    type('unknown').describe('Whether inbound calls are enabled.'),
  ),
  'OutboundCallsEnabled?': type(OutboundCallsEnabledSchema).and(
    type('unknown').describe('Whether outbound calls are enabled.'),
  ),
}).describe('The Amazon Connect instance.')

export type InstanceSchema = typeof InstanceSchema.infer

export const DescribeInstanceResponseSchema = type({
  'Instance?': type(InstanceSchema).and(type('unknown').describe('The name of the instance.')),
})

export type DescribeInstanceResponseSchema = typeof DescribeInstanceResponseSchema.infer

export const InstanceAttributeTypeSchema = type(
  "'INBOUND_CALLS' | 'OUTBOUND_CALLS' | 'CONTACTFLOW_LOGS' | 'CONTACT_LENS' | 'AUTO_RESOLVE_BEST_VOICES' | 'USE_CUSTOM_TTS_VOICES' | 'EARLY_MEDIA' | 'MULTI_PARTY_CONFERENCE' | 'HIGH_VOLUME_OUTBOUND' | 'ENHANCED_CONTACT_MONITORING'",
)

export type InstanceAttributeTypeSchema = typeof InstanceAttributeTypeSchema.infer

export const InstanceAttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type InstanceAttributeValueSchema = typeof InstanceAttributeValueSchema.infer

export const AttributeSchema = type({
  'AttributeType?': type(InstanceAttributeTypeSchema).and(
    type('unknown').describe('The type of attribute.'),
  ),
  'Value?': type(InstanceAttributeValueSchema).and(
    type('unknown').describe('The value of the attribute.'),
  ),
}).describe('A toggle for an individual feature at the instance level.')

export type AttributeSchema = typeof AttributeSchema.infer

export const DescribeInstanceAttributeResponseSchema = type({
  'Attribute?': type(AttributeSchema).and(type('unknown').describe('The type of attribute.')),
})

export type DescribeInstanceAttributeResponseSchema =
  typeof DescribeInstanceAttributeResponseSchema.infer

export const InstanceStorageConfigSchema = type({
  'AssociationId?': type(AssociationIdSchema).and(
    type('unknown').describe(
      'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
    ),
  ),
  StorageType: type(StorageTypeSchema).and(type('unknown').describe('A valid storage type.')),
  'S3Config?': type(S3ConfigSchema).and(type('unknown').describe('The S3 bucket configuration.')),
  'KinesisVideoStreamConfig?': type(KinesisVideoStreamConfigSchema).and(
    type('unknown').describe('The configuration of the Kinesis video stream.'),
  ),
  'KinesisStreamConfig?': type(KinesisStreamConfigSchema).and(
    type('unknown').describe('The configuration of the Kinesis data stream.'),
  ),
  'KinesisFirehoseConfig?': type(KinesisFirehoseConfigSchema).and(
    type('unknown').describe('The configuration of the Kinesis Firehose delivery stream.'),
  ),
}).describe('The storage configuration for the instance.')

export type InstanceStorageConfigSchema = typeof InstanceStorageConfigSchema.infer

export const DescribeInstanceStorageConfigResponseSchema = type({
  'StorageConfig?': type(InstanceStorageConfigSchema).and(
    type('unknown').describe('A valid storage type.'),
  ),
})

export type DescribeInstanceStorageConfigResponseSchema =
  typeof DescribeInstanceStorageConfigResponseSchema.infer

export const PhoneNumberCountryCodeSchema = type.enumerated(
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
)

export type PhoneNumberCountryCodeSchema = typeof PhoneNumberCountryCodeSchema.infer

export const PhoneNumberTypeSchema = type("'TOLL_FREE' | 'DID'")

export type PhoneNumberTypeSchema = typeof PhoneNumberTypeSchema.infer

export const PhoneNumberDescriptionSchema = type('string')
  .and(/^[\W\S_]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type PhoneNumberDescriptionSchema = typeof PhoneNumberDescriptionSchema.infer

export const PhoneNumberWorkflowStatusSchema = type("'CLAIMED' | 'IN_PROGRESS' | 'FAILED'")

export type PhoneNumberWorkflowStatusSchema = typeof PhoneNumberWorkflowStatusSchema.infer

export const PhoneNumberWorkflowMessageSchema = type('string')
  .and(/^[\W\S_]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type PhoneNumberWorkflowMessageSchema = typeof PhoneNumberWorkflowMessageSchema.infer

export const PhoneNumberStatusSchema = type({
  'Status?': type(PhoneNumberWorkflowStatusSchema).and(type('unknown').describe('The status.')),
  'Message?': type(PhoneNumberWorkflowMessageSchema).and(
    type('unknown').describe('The status message.'),
  ),
}).describe(
  '<p>The status of the phone number.</p> <ul> <li> <p> <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation succeeded.</p> </li> <li> <p> <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at a later time to verify if the previous operation has completed.</p> </li> <li> <p> <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you have one day to retry claiming the phone number before the number is released back to the inventory for other customers to claim.</p> </li> </ul>',
)

export type PhoneNumberStatusSchema = typeof PhoneNumberStatusSchema.infer

export const ClaimedPhoneNumberSummarySchema = type({
  'PhoneNumberId?': type(PhoneNumberIdSchema).and(
    type('unknown').describe('A unique identifier for the phone number.'),
  ),
  'PhoneNumberArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the phone number.'),
  ),
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe(
      'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
    ),
  ),
  'PhoneNumberCountryCode?': type(PhoneNumberCountryCodeSchema).and(
    type('unknown').describe('The ISO country code.'),
  ),
  'PhoneNumberType?': type(PhoneNumberTypeSchema).and(
    type('unknown').describe('The type of phone number.'),
  ),
  'PhoneNumberDescription?': type(PhoneNumberDescriptionSchema).and(
    type('unknown').describe('The description of the phone number.'),
  ),
  'TargetArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'PhoneNumberStatus?': type(PhoneNumberStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the phone number.</p> <ul> <li> <p> <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation succeeded.</p> </li> <li> <p> <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at a later time to verify if the previous operation has completed.</p> </li> <li> <p> <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you have one day to retry claiming the phone number before the number is released back to the inventory for other customers to claim.</p> </li> </ul> <note> <p>You will not be billed for the phone number during the 1-day period if number claiming fails. </p> </note>',
    ),
  ),
}).describe(
  'Information about a phone number that has been claimed to your Amazon Connect instance or traffic distribution group.',
)

export type ClaimedPhoneNumberSummarySchema = typeof ClaimedPhoneNumberSummarySchema.infer

export const DescribePhoneNumberResponseSchema = type({
  'ClaimedPhoneNumberSummary?': type(ClaimedPhoneNumberSummarySchema).and(
    type('unknown').describe(
      "Information about a phone number that's been claimed to your Amazon Connect instance or traffic distribution group.",
    ),
  ),
})

export type DescribePhoneNumberResponseSchema = typeof DescribePhoneNumberResponseSchema.infer

export const QueueDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type QueueDescriptionSchema = typeof QueueDescriptionSchema.infer

export const OutboundCallerConfigSchema = type({
  'OutboundCallerIdName?': type(OutboundCallerIdNameSchema).and(
    type('unknown').describe('The caller ID name.'),
  ),
  'OutboundCallerIdNumberId?': type(PhoneNumberIdSchema).and(
    type('unknown').describe('The caller ID number.'),
  ),
  'OutboundFlowId?': type(ContactFlowIdSchema).and(
    type('unknown').describe('The outbound whisper flow to be used during an outbound call.'),
  ),
}).describe('The outbound caller ID name, number, and outbound whisper flow.')

export type OutboundCallerConfigSchema = typeof OutboundCallerConfigSchema.infer

export const QueueMaxContactsSchema = type('number.integer >= 0')

export type QueueMaxContactsSchema = typeof QueueMaxContactsSchema.infer

export const QueueStatusSchema = type("'ENABLED' | 'DISABLED'")

export type QueueStatusSchema = typeof QueueStatusSchema.infer

export const QueueSchema = type({
  'Name?': type(CommonNameLength127Schema).and(type('unknown').describe('The name of the queue.')),
  'QueueArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the queue.'),
  ),
  'QueueId?': type(QueueIdSchema).and(type('unknown').describe('The identifier for the queue.')),
  'Description?': type(QueueDescriptionSchema).and(
    type('unknown').describe('The description of the queue.'),
  ),
  'OutboundCallerConfig?': type(OutboundCallerConfigSchema).and(
    type('unknown').describe('The outbound caller ID name, number, and outbound whisper flow.'),
  ),
  'HoursOfOperationId?': type(HoursOfOperationIdSchema).and(
    type('unknown').describe('The identifier for the hours of operation.'),
  ),
  'MaxContacts?': type(QueueMaxContactsSchema).and(
    type('unknown').describe(
      'The maximum number of contacts that can be in the queue before it is considered full.',
    ),
  ),
  'Status?': type(QueueStatusSchema).and(type('unknown').describe('The status of the queue.')),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Contains information about a queue.')

export type QueueSchema = typeof QueueSchema.infer

export const DescribeQueueResponseSchema = type({
  'Queue?': type(QueueSchema).and(type('unknown').describe('The name of the queue.')),
})

export type DescribeQueueResponseSchema = typeof DescribeQueueResponseSchema.infer

export const QuickConnectNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type QuickConnectNameSchema = typeof QuickConnectNameSchema.infer

export const QuickConnectDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type QuickConnectDescriptionSchema = typeof QuickConnectDescriptionSchema.infer

export const QuickConnectConfigSchema = type({
  QuickConnectType: type(QuickConnectTypeSchema).and(
    type('unknown').describe(
      'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
    ),
  ),
  'UserConfig?': type(UserQuickConnectConfigSchema).and(
    type('unknown').describe(
      'The user configuration. This is required only if QuickConnectType is USER.',
    ),
  ),
  'QueueConfig?': type(QueueQuickConnectConfigSchema).and(
    type('unknown').describe(
      'The queue configuration. This is required only if QuickConnectType is QUEUE.',
    ),
  ),
  'PhoneConfig?': type(PhoneNumberQuickConnectConfigSchema).and(
    type('unknown').describe(
      'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
    ),
  ),
}).describe('Contains configuration settings for a quick connect.')

export type QuickConnectConfigSchema = typeof QuickConnectConfigSchema.infer

export const QuickConnectSchema = type({
  'QuickConnectARN?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the quick connect.'),
  ),
  'QuickConnectId?': type(QuickConnectIdSchema).and(
    type('unknown').describe('The identifier for the quick connect.'),
  ),
  'Name?': type(QuickConnectNameSchema).and(
    type('unknown').describe('The name of the quick connect.'),
  ),
  'Description?': type(QuickConnectDescriptionSchema).and(
    type('unknown').describe('The description.'),
  ),
  'QuickConnectConfig?': type(QuickConnectConfigSchema).and(
    type('unknown').describe('Contains information about the quick connect.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Contains information about a quick connect.')

export type QuickConnectSchema = typeof QuickConnectSchema.infer

export const DescribeQuickConnectResponseSchema = type({
  'QuickConnect?': type(QuickConnectSchema).and(
    type('unknown').describe('Information about the quick connect.'),
  ),
})

export type DescribeQuickConnectResponseSchema = typeof DescribeQuickConnectResponseSchema.infer

export const RoutingProfileNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type RoutingProfileNameSchema = typeof RoutingProfileNameSchema.infer

export const RoutingProfileDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type RoutingProfileDescriptionSchema = typeof RoutingProfileDescriptionSchema.infer

export const MediaConcurrenciesSchema = type(MediaConcurrencySchema).array()

export type MediaConcurrenciesSchema = typeof MediaConcurrenciesSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

export const RoutingProfileSchema = type({
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  'Name?': type(RoutingProfileNameSchema).and(
    type('unknown').describe('The name of the routing profile.'),
  ),
  'RoutingProfileArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the routing profile.'),
  ),
  'RoutingProfileId?': type(RoutingProfileIdSchema).and(
    type('unknown').describe('The identifier of the routing profile.'),
  ),
  'Description?': type(RoutingProfileDescriptionSchema).and(
    type('unknown').describe('The description of the routing profile.'),
  ),
  'MediaConcurrencies?': type(MediaConcurrenciesSchema).and(
    type('unknown').describe(
      'The channels agents can handle in the Contact Control Panel (CCP) for this routing profile.',
    ),
  ),
  'DefaultOutboundQueueId?': type(QueueIdSchema).and(
    type('unknown').describe(
      'The identifier of the default outbound queue for this routing profile.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'NumberOfAssociatedQueues?': type(LongSchema).and(
    type('unknown').describe('The number of associated queues in routing profile.'),
  ),
  'NumberOfAssociatedUsers?': type(LongSchema).and(
    type('unknown').describe('The number of associated users in routing profile.'),
  ),
}).describe('Contains information about a routing profile.')

export type RoutingProfileSchema = typeof RoutingProfileSchema.infer

export const DescribeRoutingProfileResponseSchema = type({
  'RoutingProfile?': type(RoutingProfileSchema).and(
    type('unknown').describe('The routing profile.'),
  ),
})

export type DescribeRoutingProfileResponseSchema = typeof DescribeRoutingProfileResponseSchema.infer

export const RuleNameSchema = type('string')
  .and(/^[0-9a-zA-Z._-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type RuleNameSchema = typeof RuleNameSchema.infer

export const RuleTriggerEventSourceSchema = type({
  EventSourceName: type(EventSourceNameSchema).and(
    type('unknown').describe('The name of the event source.'),
  ),
  'IntegrationAssociationId?': type(IntegrationAssociationIdSchema).and(
    type('unknown').describe('The identifier for the integration association.'),
  ),
}).describe(
  'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
)

export type RuleTriggerEventSourceSchema = typeof RuleTriggerEventSourceSchema.infer

export const RuleFunctionSchema = type('string')

export type RuleFunctionSchema = typeof RuleFunctionSchema.infer

export const RuleActionsSchema = type(RuleActionSchema).array()

export type RuleActionsSchema = typeof RuleActionsSchema.infer

export const RulePublishStatusSchema = type("'DRAFT' | 'PUBLISHED'")

export type RulePublishStatusSchema = typeof RulePublishStatusSchema.infer

export const RuleSchema = type({
  Name: type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  RuleId: type(RuleIdSchema).and(type('unknown').describe('A unique identifier for the rule.')),
  RuleArn: type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
  TriggerEventSource: type(RuleTriggerEventSourceSchema).and(
    type('unknown').describe('The event source to trigger the rule.'),
  ),
  Function: type(RuleFunctionSchema).and(type('unknown').describe('The conditions of the rule.')),
  Actions: type(RuleActionsSchema).and(
    type('unknown').describe('A list of actions to be run when the rule is triggered.'),
  ),
  PublishStatus: type(RulePublishStatusSchema).and(
    type('unknown').describe('The publish status of the rule.'),
  ),
  CreatedTime: type(TimestampSchema).and(
    type('unknown').describe('The timestamp for when the rule was created.'),
  ),
  LastUpdatedTime: type(TimestampSchema).and(
    type('unknown').describe('The timestamp for the when the rule was last updated.'),
  ),
  LastUpdatedBy: type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who last updated the rule.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Information about a rule.')

export type RuleSchema = typeof RuleSchema.infer

export const DescribeRuleResponseSchema = type({
  Rule: type(RuleSchema).and(type('unknown').describe('Information about the rule.')),
})

export type DescribeRuleResponseSchema = typeof DescribeRuleResponseSchema.infer

export const SecurityProfileNameSchema = type('string')

export type SecurityProfileNameSchema = typeof SecurityProfileNameSchema.infer

export const SecurityProfileDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
)

export type SecurityProfileDescriptionSchema = typeof SecurityProfileDescriptionSchema.infer

export const AllowedAccessControlTagsSchema = type({ '[string]': SecurityProfilePolicyValueSchema })

export type AllowedAccessControlTagsSchema = typeof AllowedAccessControlTagsSchema.infer

export const TagRestrictedResourceListSchema = type(
  type(TagRestrictedResourceNameSchema).array(),
).and(type('unknown[] <= 10'))

export type TagRestrictedResourceListSchema = typeof TagRestrictedResourceListSchema.infer

export const SecurityProfileSchema = type({
  'Id?': type(SecurityProfileIdSchema).and(
    type('unknown').describe('The identifier for the security profile.'),
  ),
  'OrganizationResourceId?': type(InstanceIdSchema).and(
    type('unknown').describe('The organization resource identifier for the security profile.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the secruity profile.'),
  ),
  'SecurityProfileName?': type(SecurityProfileNameSchema).and(
    type('unknown').describe('The name for the security profile.'),
  ),
  'Description?': type(SecurityProfileDescriptionSchema).and(
    type('unknown').describe('The description of the security profile.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'AllowedAccessControlTags?': type(AllowedAccessControlTagsSchema).and(
    type('unknown').describe(
      'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
    ),
  ),
  'TagRestrictedResources?': type(TagRestrictedResourceListSchema).and(
    type('unknown').describe(
      'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
    ),
  ),
}).describe('Contains information about a security profile.')

export type SecurityProfileSchema = typeof SecurityProfileSchema.infer

export const DescribeSecurityProfileResponseSchema = type({
  'SecurityProfile?': type(SecurityProfileSchema).and(
    type('unknown').describe('The security profile.'),
  ),
})

export type DescribeSecurityProfileResponseSchema =
  typeof DescribeSecurityProfileResponseSchema.infer

export const Name128Schema = type('string')
  .and(/(^[\S].*[\S]$)|(^[\S]$)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Name128Schema = typeof Name128Schema.infer

export const Description250Schema = type('string')
  .and(/(^[\S].*[\S]$)|(^[\S]$)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type Description250Schema = typeof Description250Schema.infer

export const InstanceArnSchema = type('string').and(
  /arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9-]{1}:[0-9]{1,20}:instance\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
)

export type InstanceArnSchema = typeof InstanceArnSchema.infer

export const TrafficDistributionGroupStatusSchema = type(
  "'CREATION_IN_PROGRESS' | 'ACTIVE' | 'CREATION_FAILED' | 'PENDING_DELETION' | 'DELETION_FAILED' | 'UPDATE_IN_PROGRESS'",
)

export type TrafficDistributionGroupStatusSchema = typeof TrafficDistributionGroupStatusSchema.infer

export const TrafficDistributionGroupSchema = type({
  'Id?': type(TrafficDistributionGroupIdSchema).and(
    type('unknown').describe(
      'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
    ),
  ),
  'Arn?': type(TrafficDistributionGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the traffic distribution group.'),
  ),
  'Name?': type(Name128Schema).and(
    type('unknown').describe('The name of the traffic distribution group.'),
  ),
  'Description?': type(Description250Schema).and(
    type('unknown').describe('The description of the traffic distribution group.'),
  ),
  'InstanceArn?': type(InstanceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN).'),
  ),
  'Status?': type(TrafficDistributionGroupStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the traffic distribution group.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>ACTIVE</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has succeeded.</p> </li> <li> <p> <code>CREATION_FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>PENDING_DELETION</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>DELETION_FAILED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdateTrafficDistributionGroup.html">UpdateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Information about a traffic distribution group.')

export type TrafficDistributionGroupSchema = typeof TrafficDistributionGroupSchema.infer

export const DescribeTrafficDistributionGroupResponseSchema = type({
  'TrafficDistributionGroup?': type(TrafficDistributionGroupSchema).and(
    type('unknown').describe('Information about the traffic distribution group.'),
  ),
})

export type DescribeTrafficDistributionGroupResponseSchema =
  typeof DescribeTrafficDistributionGroupResponseSchema.infer

export const AgentUsernameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AgentUsernameSchema = typeof AgentUsernameSchema.infer

export const UserIdentityInfoSchema = type({
  'FirstName?': type(AgentFirstNameSchema).and(
    type('unknown').describe(
      'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
    ),
  ),
  'LastName?': type(AgentLastNameSchema).and(
    type('unknown').describe(
      'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
    ),
  ),
  'Email?': type(EmailSchema).and(
    type('unknown').describe(
      'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
    ),
  ),
  'SecondaryEmail?': type(EmailSchema).and(
    type('unknown').describe(
      "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
    ),
  ),
  'Mobile?': type(PhoneNumberSchema).and(type('unknown').describe("The user's mobile number.")),
}).describe('Contains information about the identity of a user.')

export type UserIdentityInfoSchema = typeof UserIdentityInfoSchema.infer

export const UserPhoneConfigSchema = type({
  PhoneType: type(PhoneTypeSchema).and(type('unknown').describe('The phone type.')),
  'AutoAccept?': type(AutoAcceptSchema).and(type('unknown').describe('The Auto accept setting.')),
  'AfterContactWorkTimeLimit?': type(AfterContactWorkTimeLimitSchema).and(
    type('unknown').describe(
      '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
    ),
  ),
  'DeskPhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe("The phone number for the user's desk phone."),
  ),
}).describe('Contains information about the phone configuration settings for a user.')

export type UserPhoneConfigSchema = typeof UserPhoneConfigSchema.infer

export const DirectoryUserIdSchema = type('string')

export type DirectoryUserIdSchema = typeof DirectoryUserIdSchema.infer

export const SecurityProfileIdsSchema = type(type(SecurityProfileIdSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type SecurityProfileIdsSchema = typeof SecurityProfileIdsSchema.infer

export const UserSchema = type({
  'Id?': type(UserIdSchema).and(type('unknown').describe('The identifier of the user account.')),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user account.'),
  ),
  'Username?': type(AgentUsernameSchema).and(
    type('unknown').describe('The user name assigned to the user account.'),
  ),
  'IdentityInfo?': type(UserIdentityInfoSchema).and(
    type('unknown').describe('Information about the user identity.'),
  ),
  'PhoneConfig?': type(UserPhoneConfigSchema).and(
    type('unknown').describe('Information about the phone configuration for the user.'),
  ),
  'DirectoryUserId?': type(DirectoryUserIdSchema).and(
    type('unknown').describe(
      'The identifier of the user account in the directory used for identity management.',
    ),
  ),
  'SecurityProfileIds?': type(SecurityProfileIdsSchema).and(
    type('unknown').describe('The identifiers of the security profiles for the user.'),
  ),
  'RoutingProfileId?': type(RoutingProfileIdSchema).and(
    type('unknown').describe('The identifier of the routing profile for the user.'),
  ),
  'HierarchyGroupId?': type(HierarchyGroupIdSchema).and(
    type('unknown').describe('The identifier of the hierarchy group for the user.'),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags.')),
}).describe('Contains information about a user account for an Amazon Connect instance.')

export type UserSchema = typeof UserSchema.infer

export const DescribeUserResponseSchema = type({
  'User?': type(UserSchema).and(
    type('unknown').describe('Information about the user account and configuration settings.'),
  ),
})

export type DescribeUserResponseSchema = typeof DescribeUserResponseSchema.infer

export const HierarchyGroupNameSchema = type('string')

export type HierarchyGroupNameSchema = typeof HierarchyGroupNameSchema.infer

export const HierarchyLevelIdSchema = type('string')

export type HierarchyLevelIdSchema = typeof HierarchyLevelIdSchema.infer

export const HierarchyGroupSummarySchema = type({
  'Id?': type(HierarchyGroupIdSchema).and(
    type('unknown').describe('The identifier of the hierarchy group.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the hierarchy group.'),
  ),
  'Name?': type(HierarchyGroupNameSchema).and(
    type('unknown').describe('The name of the hierarchy group.'),
  ),
}).describe('Contains summary information about a hierarchy group.')

export type HierarchyGroupSummarySchema = typeof HierarchyGroupSummarySchema.infer

export const HierarchyPathSchema = type({
  'LevelOne?': type(HierarchyGroupSummarySchema).and(
    type('unknown').describe('Information about level one.'),
  ),
  'LevelTwo?': type(HierarchyGroupSummarySchema).and(
    type('unknown').describe('Information about level two.'),
  ),
  'LevelThree?': type(HierarchyGroupSummarySchema).and(
    type('unknown').describe('Information about level three.'),
  ),
  'LevelFour?': type(HierarchyGroupSummarySchema).and(
    type('unknown').describe('Information about level four.'),
  ),
  'LevelFive?': type(HierarchyGroupSummarySchema).and(
    type('unknown').describe('Information about level five.'),
  ),
}).describe('Contains information about the levels of a hierarchy group.')

export type HierarchyPathSchema = typeof HierarchyPathSchema.infer

export const HierarchyGroupSchema = type({
  'Id?': type(HierarchyGroupIdSchema).and(
    type('unknown').describe('The identifier of the hierarchy group.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the hierarchy group.'),
  ),
  'Name?': type(HierarchyGroupNameSchema).and(
    type('unknown').describe('The name of the hierarchy group.'),
  ),
  'LevelId?': type(HierarchyLevelIdSchema).and(
    type('unknown').describe('The identifier of the level in the hierarchy group.'),
  ),
  'HierarchyPath?': type(HierarchyPathSchema).and(
    type('unknown').describe('Information about the levels in the hierarchy group.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Contains information about a hierarchy group.')

export type HierarchyGroupSchema = typeof HierarchyGroupSchema.infer

export const DescribeUserHierarchyGroupResponseSchema = type({
  'HierarchyGroup?': type(HierarchyGroupSchema).and(
    type('unknown').describe('Information about the hierarchy group.'),
  ),
})

export type DescribeUserHierarchyGroupResponseSchema =
  typeof DescribeUserHierarchyGroupResponseSchema.infer

export const HierarchyLevelNameSchema = type('string')

export type HierarchyLevelNameSchema = typeof HierarchyLevelNameSchema.infer

export const HierarchyLevelSchema = type({
  'Id?': type(HierarchyLevelIdSchema).and(
    type('unknown').describe('The identifier of the hierarchy level.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the hierarchy level.'),
  ),
  'Name?': type(HierarchyLevelNameSchema).and(
    type('unknown').describe('The name of the hierarchy level.'),
  ),
}).describe('Contains information about a hierarchy level.')

export type HierarchyLevelSchema = typeof HierarchyLevelSchema.infer

export const HierarchyStructureSchema = type({
  'LevelOne?': type(HierarchyLevelSchema).and(
    type('unknown').describe('Information about level one.'),
  ),
  'LevelTwo?': type(HierarchyLevelSchema).and(
    type('unknown').describe('Information about level two.'),
  ),
  'LevelThree?': type(HierarchyLevelSchema).and(
    type('unknown').describe('Information about level three.'),
  ),
  'LevelFour?': type(HierarchyLevelSchema).and(
    type('unknown').describe('Information about level four.'),
  ),
  'LevelFive?': type(HierarchyLevelSchema).and(
    type('unknown').describe('Information about level five.'),
  ),
}).describe('Contains information about a hierarchy structure.')

export type HierarchyStructureSchema = typeof HierarchyStructureSchema.infer

export const DescribeUserHierarchyStructureResponseSchema = type({
  'HierarchyStructure?': type(HierarchyStructureSchema).and(
    type('unknown').describe('Information about the hierarchy structure.'),
  ),
})

export type DescribeUserHierarchyStructureResponseSchema =
  typeof DescribeUserHierarchyStructureResponseSchema.infer

export const VocabularyNameSchema = type('string')
  .and(/^[0-9a-zA-Z._-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type VocabularyNameSchema = typeof VocabularyNameSchema.infer

export const VocabularyLanguageCodeSchema = type.enumerated(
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
)

export type VocabularyLanguageCodeSchema = typeof VocabularyLanguageCodeSchema.infer

export const VocabularyLastModifiedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type VocabularyLastModifiedTimeSchema = typeof VocabularyLastModifiedTimeSchema.infer

export const VocabularyFailureReasonSchema = type('string')

export type VocabularyFailureReasonSchema = typeof VocabularyFailureReasonSchema.infer

export const VocabularyContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 60000 || ctx.mustBe('at most 60000 characters'))

export type VocabularyContentSchema = typeof VocabularyContentSchema.infer

export const VocabularySchema = type({
  Name: type(VocabularyNameSchema).and(
    type('unknown').describe('A unique name of the custom vocabulary.'),
  ),
  Id: type(VocabularyIdSchema).and(
    type('unknown').describe('The identifier of the custom vocabulary.'),
  ),
  Arn: type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom vocabulary.'),
  ),
  LanguageCode: type(VocabularyLanguageCodeSchema).and(
    type('unknown').describe(
      'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
    ),
  ),
  State: type(VocabularyStateSchema).and(
    type('unknown').describe('The current state of the custom vocabulary.'),
  ),
  LastModifiedTime: type(VocabularyLastModifiedTimeSchema).and(
    type('unknown').describe('The timestamp when the custom vocabulary was last modified.'),
  ),
  'FailureReason?': type(VocabularyFailureReasonSchema).and(
    type('unknown').describe('The reason why the custom vocabulary was not created.'),
  ),
  'Content?': type(VocabularyContentSchema).and(
    type('unknown').describe(
      'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Contains information about a custom vocabulary.')

export type VocabularySchema = typeof VocabularySchema.infer

export const DescribeVocabularyResponseSchema = type({
  Vocabulary: type(VocabularySchema).and(
    type('unknown').describe(
      'A list of specific words that you want Contact Lens for Amazon Connect to recognize in your audio input. They are generally domain-specific words and phrases, words that Contact Lens is not recognizing, or proper nouns.',
    ),
  ),
})

export type DescribeVocabularyResponseSchema = typeof DescribeVocabularyResponseSchema.infer

export const DismissUserContactResponseSchema = type({})

export type DismissUserContactResponseSchema = typeof DismissUserContactResponseSchema.infer

export const AttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 32767 || ctx.mustBe('at most 32767 characters'))

export type AttributeValueSchema = typeof AttributeValueSchema.infer

export const AttributesSchema = type({ '[string]': AttributeValueSchema })

export type AttributesSchema = typeof AttributesSchema.infer

export const GetContactAttributesResponseSchema = type({
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe('Information about the attributes.'),
  ),
})

export type GetContactAttributesResponseSchema = typeof GetContactAttributesResponseSchema.infer

export const NextTokenSchema = type('string')

export type NextTokenSchema = typeof NextTokenSchema.infer

export const QueueReferenceSchema = type({
  'Id?': type(QueueIdSchema).and(type('unknown').describe('The identifier of the queue.')),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the queue.'),
  ),
}).describe('Contains information about a queue resource for which metrics are returned.')

export type QueueReferenceSchema = typeof QueueReferenceSchema.infer

export const RoutingProfileReferenceSchema = type({
  'Id?': type(RoutingProfileIdSchema).and(
    type('unknown').describe('The identifier of the routing profile.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the routing profile.'),
  ),
}).describe('Information about the routing profile assigned to the user.')

export type RoutingProfileReferenceSchema = typeof RoutingProfileReferenceSchema.infer

export const DimensionsSchema = type({
  'Queue?': type(QueueReferenceSchema).and(
    type('unknown').describe('Information about the queue for which metrics are returned.'),
  ),
  'Channel?': type(ChannelSchema).and(
    type('unknown').describe('The channel used for grouping and filters.'),
  ),
  'RoutingProfile?': RoutingProfileReferenceSchema,
}).describe('Contains information about the dimensions for a set of metrics.')

export type DimensionsSchema = typeof DimensionsSchema.infer

export const CurrentMetricNameSchema = type(
  "'AGENTS_ONLINE' | 'AGENTS_AVAILABLE' | 'AGENTS_ON_CALL' | 'AGENTS_NON_PRODUCTIVE' | 'AGENTS_AFTER_CONTACT_WORK' | 'AGENTS_ERROR' | 'AGENTS_STAFFED' | 'CONTACTS_IN_QUEUE' | 'OLDEST_CONTACT_AGE' | 'CONTACTS_SCHEDULED' | 'AGENTS_ON_CONTACT' | 'SLOTS_ACTIVE' | 'SLOTS_AVAILABLE'",
).describe('The current metric names.')

export type CurrentMetricNameSchema = typeof CurrentMetricNameSchema.infer

export const UnitSchema = type("'SECONDS' | 'COUNT' | 'PERCENT'")

export type UnitSchema = typeof UnitSchema.infer

export const CurrentMetricSchema = type({
  'Name?': type(CurrentMetricNameSchema).and(type('unknown').describe('The name of the metric.')),
  'Unit?': type(UnitSchema).and(type('unknown').describe('The unit for the metric.')),
}).describe(
  'Contains information about a real-time metric. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.',
)

export type CurrentMetricSchema = typeof CurrentMetricSchema.infer

export const ValueSchema = type('number')

export type ValueSchema = typeof ValueSchema.infer

export const CurrentMetricDataSchema = type({
  'Metric?': type(CurrentMetricSchema).and(
    type('unknown').describe('Information about the metric.'),
  ),
  'Value?': type(ValueSchema).and(type('unknown').describe('The value of the metric.')),
}).describe('Contains the data for a real-time metric.')

export type CurrentMetricDataSchema = typeof CurrentMetricDataSchema.infer

export const CurrentMetricDataCollectionsSchema = type(CurrentMetricDataSchema).array()

export type CurrentMetricDataCollectionsSchema = typeof CurrentMetricDataCollectionsSchema.infer

export const CurrentMetricResultSchema = type({
  'Dimensions?': type(DimensionsSchema).and(
    type('unknown').describe('The dimensions for the metrics.'),
  ),
  'Collections?': type(CurrentMetricDataCollectionsSchema).and(
    type('unknown').describe('The set of metrics.'),
  ),
}).describe('Contains information about a set of real-time metrics.')

export type CurrentMetricResultSchema = typeof CurrentMetricResultSchema.infer

export const CurrentMetricResultsSchema = type(CurrentMetricResultSchema).array()

export type CurrentMetricResultsSchema = typeof CurrentMetricResultsSchema.infer

export const ApproximateTotalCountSchema = type('number.integer')

export type ApproximateTotalCountSchema = typeof ApproximateTotalCountSchema.infer

export const GetCurrentMetricDataResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If there are additional results, this is the token for the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
    ),
  ),
  'MetricResults?': type(CurrentMetricResultsSchema).and(
    type('unknown').describe('Information about the real-time metrics.'),
  ),
  'DataSnapshotTime?': type(Timestamp2Schema).and(
    type('unknown').describe(
      'The time at which the metrics were retrieved and cached for pagination.',
    ),
  ),
  'ApproximateTotalCount?': type(ApproximateTotalCountSchema).and(
    type('unknown').describe(
      'The total count of the result, regardless of the current page size. ',
    ),
  ),
})

export type GetCurrentMetricDataResponseSchema = typeof GetCurrentMetricDataResponseSchema.infer

export const QueuesSchema = type(type(QueueIdSchema).array()).and(type('1 <= unknown[] <= 100'))

export type QueuesSchema = typeof QueuesSchema.infer

export const ChannelsSchema = type(type(ChannelSchema).array()).and(type('unknown[] <= 3'))

export type ChannelsSchema = typeof ChannelsSchema.infer

export const RoutingProfilesSchema = type(type(RoutingProfileIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type RoutingProfilesSchema = typeof RoutingProfilesSchema.infer

export const GroupingSchema = type("'QUEUE' | 'CHANNEL' | 'ROUTING_PROFILE'")

export type GroupingSchema = typeof GroupingSchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrderSchema = typeof SortOrderSchema.infer

export const CurrentMetricSortCriteriaSchema = type({
  'SortByMetric?': CurrentMetricNameSchema,
  'SortOrder?': type(SortOrderSchema).and(type('unknown').describe('The way to sort.')),
}).describe(
  'The way to sort the resulting response based on metrics. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.',
)

export type CurrentMetricSortCriteriaSchema = typeof CurrentMetricSortCriteriaSchema.infer

export const UserReferenceSchema = type({
  'Id?': type(UserIdSchema).and(type('unknown').describe('The unique identifier for the user.')),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the user.'),
  ),
}).describe('Information about the user.')

export type UserReferenceSchema = typeof UserReferenceSchema.infer

export const HierarchyGroupSummaryReferenceSchema = type({
  'Id?': type(HierarchyGroupIdSchema).and(
    type('unknown').describe('The unique identifier for the hierarchy group.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the hierarchy group. '),
  ),
}).describe('Information about the hierarchy group.')

export type HierarchyGroupSummaryReferenceSchema = typeof HierarchyGroupSummaryReferenceSchema.infer

export const HierarchyPathReferenceSchema = type({
  'LevelOne?': type(HierarchyGroupSummaryReferenceSchema).and(
    type('unknown').describe('Information about level one.'),
  ),
  'LevelTwo?': type(HierarchyGroupSummaryReferenceSchema).and(
    type('unknown').describe('Information about level two.'),
  ),
  'LevelThree?': type(HierarchyGroupSummaryReferenceSchema).and(
    type('unknown').describe('Information about level three.'),
  ),
  'LevelFour?': type(HierarchyGroupSummaryReferenceSchema).and(
    type('unknown').describe('Information about level four.'),
  ),
  'LevelFive?': type(HierarchyGroupSummaryReferenceSchema).and(
    type('unknown').describe('Information about level five.'),
  ),
}).describe('Information about the levels in the hierarchy group.')

export type HierarchyPathReferenceSchema = typeof HierarchyPathReferenceSchema.infer

export const AgentStatusReferenceSchema = type({
  'StatusStartTimestamp?': type(TimestampSchema).and(
    type('unknown').describe("The start timestamp of the agent's status."),
  ),
  'StatusArn?': type(ARNSchema).and(
    type('unknown').describe("The Amazon Resource Name (ARN) of the agent's status."),
  ),
  'StatusName?': type(AgentStatusNameSchema).and(
    type('unknown').describe('The name of the agent status.'),
  ),
}).describe("Information about the agent's status.")

export type AgentStatusReferenceSchema = typeof AgentStatusReferenceSchema.infer

export const IntegerCountSchema = type('number.integer >= 0')

export type IntegerCountSchema = typeof IntegerCountSchema.infer

export const ChannelToCountMapSchema = type({ '[string]': IntegerCountSchema })

export type ChannelToCountMapSchema = typeof ChannelToCountMapSchema.infer

export const ContactStateSchema = type(
  "'INCOMING' | 'PENDING' | 'CONNECTING' | 'CONNECTED' | 'CONNECTED_ONHOLD' | 'MISSED' | 'ERROR' | 'ENDED' | 'REJECTED'",
)

export type ContactStateSchema = typeof ContactStateSchema.infer

export const AgentContactReferenceSchema = type({
  'ContactId?': type(ContactIdSchema).and(
    type('unknown').describe('The identifier of the contact in this instance of Amazon Connect. '),
  ),
  'Channel?': type(ChannelSchema).and(type('unknown').describe('The channel of the contact.')),
  'InitiationMethod?': type(ContactInitiationMethodSchema).and(
    type('unknown').describe('How the contact was initiated.'),
  ),
  'AgentContactState?': type(ContactStateSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">state of the contact</a>.',
    ),
  ),
  'StateStartTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The epoch timestamp when the contact state started.'),
  ),
  'ConnectedToAgentTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the contact was connected to an agent.'),
  ),
  'Queue?': QueueReferenceSchema,
}).describe(
  'Information about the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_Contact.html">contact</a> associated to the user.',
)

export type AgentContactReferenceSchema = typeof AgentContactReferenceSchema.infer

export const AgentContactReferenceListSchema = type(AgentContactReferenceSchema).array()

export type AgentContactReferenceListSchema = typeof AgentContactReferenceListSchema.infer

export const UserDataSchema = type({
  'User?': type(UserReferenceSchema).and(
    type('unknown').describe(
      'Information about the user for the data that is returned. It contains the <code>resourceId</code> and ARN of the user. ',
    ),
  ),
  'RoutingProfile?': type(RoutingProfileReferenceSchema).and(
    type('unknown').describe('Information about the routing profile that is assigned to the user.'),
  ),
  'HierarchyPath?': type(HierarchyPathReferenceSchema).and(
    type('unknown').describe(
      'Contains information about the levels of a hierarchy group assigned to a user.',
    ),
  ),
  'Status?': type(AgentStatusReferenceSchema).and(
    type('unknown').describe(
      'The status of the agent that they manually set in their Contact Control Panel (CCP), or that the supervisor manually changes in the real-time metrics report.',
    ),
  ),
  'AvailableSlotsByChannel?': type(ChannelToCountMapSchema).and(
    type('unknown').describe(
      'A map of available slots by channel. The key is a channel name. The value is an integer: the available number of slots. ',
    ),
  ),
  'MaxSlotsByChannel?': type(ChannelToCountMapSchema).and(
    type('unknown').describe(
      'A map of maximum slots by channel. The key is a channel name. The value is an integer: the maximum number of slots. This is calculated from <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_MediaConcurrency.html">MediaConcurrency</a> of the <code>RoutingProfile</code> assigned to the agent. ',
    ),
  ),
  'ActiveSlotsByChannel?': type(ChannelToCountMapSchema).and(
    type('unknown').describe(
      ' A map of active slots by channel. The key is a channel name. The value is an integer: the number of active slots. ',
    ),
  ),
  'Contacts?': type(AgentContactReferenceListSchema).and(
    type('unknown').describe('A list of contact reference information.'),
  ),
  'NextStatus?': type(AgentStatusNameSchema).and(
    type('unknown').describe('The Next status of the agent.'),
  ),
}).describe('Data for a user.')

export type UserDataSchema = typeof UserDataSchema.infer

export const UserDataListSchema = type(UserDataSchema).array()

export type UserDataListSchema = typeof UserDataListSchema.infer

export const GetCurrentUserDataResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'UserDataList?': type(UserDataListSchema).and(
    type('unknown').describe('A list of the user data that is returned.'),
  ),
  'ApproximateTotalCount?': type(ApproximateTotalCountSchema).and(
    type('unknown').describe('The total count of the result, regardless of the current page size.'),
  ),
})

export type GetCurrentUserDataResponseSchema = typeof GetCurrentUserDataResponseSchema.infer

export const ContactStatesSchema = type(type(ContactStateSchema).array()).and(
  type('unknown[] <= 9'),
)

export type ContactStatesSchema = typeof ContactStatesSchema.infer

export const ContactFilterSchema = type({
  'ContactStates?': type(ContactStatesSchema).and(
    type('unknown').describe(
      'A list of up to 9 <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">contact states</a>.',
    ),
  ),
}).describe(
  'Filters user data based on the contact information that is associated to the users. It contains a list of <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">contact states</a>.',
)

export type ContactFilterSchema = typeof ContactFilterSchema.infer

export const AgentsMinOneMaxHundredSchema = type(type(UserIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type AgentsMinOneMaxHundredSchema = typeof AgentsMinOneMaxHundredSchema.infer

export const UserDataHierarchyGroupsSchema = type(type(HierarchyGroupIdSchema).array()).and(
  type('unknown[] == 1'),
)

export type UserDataHierarchyGroupsSchema = typeof UserDataHierarchyGroupsSchema.infer

export const SecurityTokenSchema = type('string')

export type SecurityTokenSchema = typeof SecurityTokenSchema.infer

export const CredentialsSchema = type({
  'AccessToken?': type(SecurityTokenSchema).and(
    type('unknown').describe(
      'An access token generated for a federated user to access Amazon Connect.',
    ),
  ),
  'AccessTokenExpiration?': type(Timestamp2Schema).and(
    type('unknown').describe(
      'A token generated with an expiration time for the session a user is logged in to Amazon Connect.',
    ),
  ),
  'RefreshToken?': type(SecurityTokenSchema).and(
    type('unknown').describe(
      'Renews a token generated for a user to access the Amazon Connect instance.',
    ),
  ),
  'RefreshTokenExpiration?': type(Timestamp2Schema).and(
    type('unknown').describe('Renews the expiration timer for a generated token.'),
  ),
}).describe('Contains credentials to use for federation.')

export type CredentialsSchema = typeof CredentialsSchema.infer

export const UrlSchema = type('string')

export type UrlSchema = typeof UrlSchema.infer

export const GetFederationTokenResponseSchema = type({
  'Credentials?': type(CredentialsSchema).and(
    type('unknown').describe('The credentials to use for federation.'),
  ),
  'SignInUrl?': type(UrlSchema).and(
    type('unknown').describe("The URL to sign into the user's instance. "),
  ),
  'UserArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user.'),
  ),
  'UserId?': type(AgentResourceIdSchema).and(
    type('unknown').describe('The identifier for the user.'),
  ),
})

export type GetFederationTokenResponseSchema = typeof GetFederationTokenResponseSchema.infer

export const UserNotFoundExceptionSchema = type('unknown')

export type UserNotFoundExceptionSchema = typeof UserNotFoundExceptionSchema.infer

export const HistoricalMetricNameSchema = type
  .enumerated(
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
  )
  .describe('The historical metric names.')

export type HistoricalMetricNameSchema = typeof HistoricalMetricNameSchema.infer

export const ComparisonSchema = type("'LT'")

export type ComparisonSchema = typeof ComparisonSchema.infer

export const ThresholdValueSchema = type('number')

export type ThresholdValueSchema = typeof ThresholdValueSchema.infer

export const ThresholdSchema = type({
  'Comparison?': type(ComparisonSchema).and(
    type('unknown').describe(
      'The type of comparison. Only "less than" (LT) comparisons are supported.',
    ),
  ),
  'ThresholdValue?': type(ThresholdValueSchema).and(
    type('unknown').describe('The threshold value to compare.'),
  ),
}).describe('Contains information about the threshold for service level metrics.')

export type ThresholdSchema = typeof ThresholdSchema.infer

export const StatisticSchema = type("'SUM' | 'MAX' | 'AVG'")

export type StatisticSchema = typeof StatisticSchema.infer

export const HistoricalMetricSchema = type({
  'Name?': type(HistoricalMetricNameSchema).and(
    type('unknown').describe('The name of the metric.'),
  ),
  'Threshold?': type(ThresholdSchema).and(
    type('unknown').describe('The threshold for the metric, used with service level metrics.'),
  ),
  'Statistic?': type(StatisticSchema).and(
    type('unknown').describe('The statistic for the metric.'),
  ),
  'Unit?': type(UnitSchema).and(type('unknown').describe('The unit for the metric.')),
}).describe(
  'Contains information about a historical metric. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.',
)

export type HistoricalMetricSchema = typeof HistoricalMetricSchema.infer

export const HistoricalMetricDataSchema = type({
  'Metric?': type(HistoricalMetricSchema).and(
    type('unknown').describe('Information about the metric.'),
  ),
  'Value?': type(ValueSchema).and(type('unknown').describe('The value of the metric.')),
}).describe('Contains the data for a historical metric.')

export type HistoricalMetricDataSchema = typeof HistoricalMetricDataSchema.infer

export const HistoricalMetricDataCollectionsSchema = type(HistoricalMetricDataSchema).array()

export type HistoricalMetricDataCollectionsSchema =
  typeof HistoricalMetricDataCollectionsSchema.infer

export const HistoricalMetricResultSchema = type({
  'Dimensions?': type(DimensionsSchema).and(
    type('unknown').describe('The dimension for the metrics.'),
  ),
  'Collections?': type(HistoricalMetricDataCollectionsSchema).and(
    type('unknown').describe('The set of metrics.'),
  ),
}).describe('Contains information about the historical metrics retrieved.')

export type HistoricalMetricResultSchema = typeof HistoricalMetricResultSchema.infer

export const HistoricalMetricResultsSchema = type(HistoricalMetricResultSchema).array()

export type HistoricalMetricResultsSchema = typeof HistoricalMetricResultsSchema.infer

export const GetMetricDataResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If there are additional results, this is the token for the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
    ),
  ),
  'MetricResults?': type(HistoricalMetricResultsSchema).and(
    type('unknown').describe(
      '<p>Information about the historical metrics.</p> <p>If no grouping is specified, a summary of metric data is returned.</p>',
    ),
  ),
})

export type GetMetricDataResponseSchema = typeof GetMetricDataResponseSchema.infer

export const NextToken2500Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))

export type NextToken2500Schema = typeof NextToken2500Schema.infer

export const DimensionsV2ValueSchema = type('string')

export type DimensionsV2ValueSchema = typeof DimensionsV2ValueSchema.infer

export const DimensionsV2MapSchema = type({ '[string]': DimensionsV2ValueSchema })

export type DimensionsV2MapSchema = typeof DimensionsV2MapSchema.infer

export const MetricNameV2Schema = type('string')

export type MetricNameV2Schema = typeof MetricNameV2Schema.infer

export const ResourceArnOrIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type ResourceArnOrIdSchema = typeof ResourceArnOrIdSchema.infer

export const ThresholdV2Schema = type({
  'Comparison?': type(ResourceArnOrIdSchema).and(
    type('unknown').describe(
      'The type of comparison. Only "less than" (LT) comparisons are supported.',
    ),
  ),
  'ThresholdValue?': type(ThresholdValueSchema).and(
    type('unknown').describe('The threshold value to compare.'),
  ),
}).describe('Contains information about the threshold for service level metrics.')

export type ThresholdV2Schema = typeof ThresholdV2Schema.infer

export const ThresholdCollectionsSchema = type(type(ThresholdV2Schema).array()).and(
  type('unknown[] <= 1'),
)

export type ThresholdCollectionsSchema = typeof ThresholdCollectionsSchema.infer

export const MetricFilterValueListSchema = type(type(StringSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type MetricFilterValueListSchema = typeof MetricFilterValueListSchema.infer

export const MetricFilterV2Schema = type({
  'MetricFilterKey?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The key to use for filtering data. </p> <p>Valid metric filter keys: <code>INITIATION_METHOD</code>, <code>DISCONNECT_REASON</code>. These are the same values as the <code>InitiationMethod</code> and <code>DisconnectReason</code> in the contact record. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/ctr-data-model.html#ctr-ContactTraceRecord">ContactTraceRecord</a> in the <i>Amazon Connect Administrator\'s Guide</i>. </p>',
    ),
  ),
  'MetricFilterValues?': type(MetricFilterValueListSchema).and(
    type('unknown').describe(
      '<p>The values to use for filtering data. </p> <p>Valid metric filter values for <code>INITIATION_METHOD</code>: <code>INBOUND</code> | <code>OUTBOUND</code> | <code>TRANSFER</code> | <code>QUEUE_TRANSFER</code> | <code>CALLBACK</code> | <code>API</code> </p> <p>Valid metric filter values for <code>DISCONNECT_REASON</code>: <code>CUSTOMER_DISCONNECT</code> | <code>AGENT_DISCONNECT</code> | <code>THIRD_PARTY_DISCONNECT</code> | <code>TELECOM_PROBLEM</code> | <code>BARGED</code> | <code>CONTACT_FLOW_DISCONNECT</code> | <code>OTHER</code> | <code>EXPIRED</code> | <code>API</code> </p>',
    ),
  ),
}).describe(
  'Contains information about the filter used when retrieving metrics. <code>MetricFiltersV2</code> can be used on the following metrics: <code>AVG_AGENT_CONNECTING_TIME</code>, <code>CONTACTS_CREATED</code>, <code>CONTACTS_HANDLED</code>, <code>SUM_CONTACTS_DISCONNECTED</code>.',
)

export type MetricFilterV2Schema = typeof MetricFilterV2Schema.infer

export const MetricFiltersV2ListSchema = type(type(MetricFilterV2Schema).array()).and(
  type('unknown[] <= 2'),
)

export type MetricFiltersV2ListSchema = typeof MetricFiltersV2ListSchema.infer

export const MetricV2Schema = type({
  'Name?': type(MetricNameV2Schema).and(type('unknown').describe('The name of the metric.')),
  'Threshold?': type(ThresholdCollectionsSchema).and(
    type('unknown').describe('Contains information about the threshold for service level metrics.'),
  ),
  'MetricFilters?': type(MetricFiltersV2ListSchema).and(
    type('unknown').describe('Contains the filters to be used when returning data.'),
  ),
}).describe('Contains information about the metric.')

export type MetricV2Schema = typeof MetricV2Schema.infer

export const MetricDataV2Schema = type({
  'Metric?': type(MetricV2Schema).and(
    type('unknown').describe(
      'The metric name, thresholds, and metric filters of the returned metric.',
    ),
  ),
  'Value?': type(ValueSchema).and(
    type('unknown').describe('The corresponding value of the metric returned in the response.'),
  ),
}).describe('Contains the name, thresholds, and metric filters.')

export type MetricDataV2Schema = typeof MetricDataV2Schema.infer

export const MetricDataCollectionsV2Schema = type(MetricDataV2Schema).array()

export type MetricDataCollectionsV2Schema = typeof MetricDataCollectionsV2Schema.infer

export const MetricResultV2Schema = type({
  'Dimensions?': type(DimensionsV2MapSchema).and(
    type('unknown').describe('The dimension for the metrics.'),
  ),
  'Collections?': type(MetricDataCollectionsV2Schema).and(
    type('unknown').describe('The set of metrics.'),
  ),
}).describe('Contains information about the metric results.')

export type MetricResultV2Schema = typeof MetricResultV2Schema.infer

export const MetricResultsV2Schema = type(MetricResultV2Schema).array()

export type MetricResultsV2Schema = typeof MetricResultsV2Schema.infer

export const GetMetricDataV2ResponseSchema = type({
  'NextToken?': type(NextToken2500Schema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'MetricResults?': type(MetricResultsV2Schema).and(
    type('unknown').describe(
      'Information about the metrics requested in the API request If no grouping is specified, a summary of metric data is returned. ',
    ),
  ),
})

export type GetMetricDataV2ResponseSchema = typeof GetMetricDataV2ResponseSchema.infer

export const FilterValueListSchema = type(type(ResourceArnOrIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type FilterValueListSchema = typeof FilterValueListSchema.infer

export const FilterV2Schema = type({
  'FilterKey?': type(ResourceArnOrIdSchema).and(
    type('unknown').describe(
      'The key to use for filtering data. For example, <code>QUEUE</code>, <code>ROUTING_PROFILE, AGENT</code>, <code>CHANNEL</code>, <code>AGENT_HIERARCHY_LEVEL_ONE</code>, <code>AGENT_HIERARCHY_LEVEL_TWO</code>, <code>AGENT_HIERARCHY_LEVEL_THREE</code>, <code>AGENT_HIERARCHY_LEVEL_FOUR</code>, <code>AGENT_HIERARCHY_LEVEL_FIVE</code>. There must be at least 1 key and a maximum 5 keys. ',
    ),
  ),
  'FilterValues?': type(FilterValueListSchema).and(
    type('unknown').describe(
      'The identifiers to use for filtering data. For example, if you have a filter key of <code>QUEUE</code>, you would add queue IDs or ARNs in <code>FilterValues</code>. ',
    ),
  ),
}).describe(
  'Contains the filter to apply when retrieving metrics with the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_GetMetricDataV2.html">GetMetricDataV2</a> API.',
)

export type FilterV2Schema = typeof FilterV2Schema.infer

export const GroupingV2Schema = type('string')

export type GroupingV2Schema = typeof GroupingV2Schema.infer

export const TaskTemplateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type TaskTemplateNameSchema = typeof TaskTemplateNameSchema.infer

export const TaskTemplateDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TaskTemplateDescriptionSchema = typeof TaskTemplateDescriptionSchema.infer

export const TaskTemplateConstraintsSchema = type({
  'RequiredFields?': type(RequiredTaskTemplateFieldsSchema).and(
    type('unknown').describe('Lists the fields that are required to be filled by agents.'),
  ),
  'ReadOnlyFields?': type(ReadOnlyTaskTemplateFieldsSchema).and(
    type('unknown').describe(
      'Lists the fields that are read-only to agents, and cannot be edited.',
    ),
  ),
  'InvisibleFields?': type(InvisibleTaskTemplateFieldsSchema).and(
    type('unknown').describe('Lists the fields that are invisible to agents.'),
  ),
}).describe('Describes constraints that apply to the template fields.')

export type TaskTemplateConstraintsSchema = typeof TaskTemplateConstraintsSchema.infer

export const TaskTemplateDefaultsSchema = type({
  'DefaultFieldValues?': type(TaskTemplateDefaultFieldValueListSchema).and(
    type('unknown').describe('Default value for the field.'),
  ),
}).describe('Describes default values for fields on a template.')

export type TaskTemplateDefaultsSchema = typeof TaskTemplateDefaultsSchema.infer

export const TaskTemplateFieldsSchema = type(TaskTemplateFieldSchema).array()

export type TaskTemplateFieldsSchema = typeof TaskTemplateFieldsSchema.infer

export const TaskTemplateStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type TaskTemplateStatusSchema = typeof TaskTemplateStatusSchema.infer

export const GetTaskTemplateResponseSchema = type({
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  Id: type(TaskTemplateIdSchema).and(
    type('unknown').describe('A unique identifier for the task template.'),
  ),
  Arn: type(TaskTemplateArnSchema).and(type('unknown').describe('The Amazon Resource Name (ARN).')),
  Name: type(TaskTemplateNameSchema).and(
    type('unknown').describe('The name of the task template.'),
  ),
  'Description?': type(TaskTemplateDescriptionSchema).and(
    type('unknown').describe('The description of the task template.'),
  ),
  'ContactFlowId?': type(ContactFlowIdSchema).and(
    type('unknown').describe(
      'The identifier of the flow that runs by default when a task is created by referencing this template.',
    ),
  ),
  'Constraints?': type(TaskTemplateConstraintsSchema).and(
    type('unknown').describe('Constraints that are applicable to the fields listed.'),
  ),
  'Defaults?': type(TaskTemplateDefaultsSchema).and(
    type('unknown').describe(
      'The default values for fields when a task is created by referencing this template.',
    ),
  ),
  'Fields?': type(TaskTemplateFieldsSchema).and(
    type('unknown').describe('Fields that are part of the template.'),
  ),
  'Status?': type(TaskTemplateStatusSchema).and(
    type('unknown').describe(
      'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
    ),
  ),
  'LastModifiedTime?': type(Timestamp2Schema).and(
    type('unknown').describe('The timestamp when the task template was last modified.'),
  ),
  'CreatedTime?': type(Timestamp2Schema).and(
    type('unknown').describe('The timestamp when the task template was created.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type GetTaskTemplateResponseSchema = typeof GetTaskTemplateResponseSchema.infer

export const AwsRegionSchema = type('string')
  .and(/[a-z]{2}(-[a-z]+){1,2}(-[0-9])?/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 31 || ctx.mustBe('at most 31 characters'))

export type AwsRegionSchema = typeof AwsRegionSchema.infer

export const PercentageSchema = type('number.integer >= 0 & number.integer <= 100')

export type PercentageSchema = typeof PercentageSchema.infer

export const DistributionSchema = type({
  Region: type(AwsRegionSchema).and(
    type('unknown').describe('The Amazon Web Services Region where the traffic is distributed.'),
  ),
  Percentage: type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of the traffic that is distributed, in increments of 10.',
    ),
  ),
}).describe('Information about a traffic distribution.')

export type DistributionSchema = typeof DistributionSchema.infer

export const DistributionListSchema = type(DistributionSchema).array()

export type DistributionListSchema = typeof DistributionListSchema.infer

export const TelephonyConfigSchema = type({
  Distributions: type(DistributionListSchema).and(
    type('unknown').describe('Information about traffic distributions.'),
  ),
}).describe('The distribution of traffic between the instance and its replicas.')

export type TelephonyConfigSchema = typeof TelephonyConfigSchema.infer

export const GetTrafficDistributionResponseSchema = type({
  'TelephonyConfig?': type(TelephonyConfigSchema).and(
    type('unknown').describe('The distribution of traffic between the instance and its replicas.'),
  ),
  'Id?': type(TrafficDistributionGroupIdSchema).and(
    type('unknown').describe(
      'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
    ),
  ),
  'Arn?': type(TrafficDistributionGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the traffic distribution group.'),
  ),
})

export type GetTrafficDistributionResponseSchema = typeof GetTrafficDistributionResponseSchema.infer

export const AgentStatusSummarySchema = type({
  'Id?': type(AgentStatusIdSchema).and(
    type('unknown').describe('The identifier for an agent status.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the agent status.'),
  ),
  'Name?': type(AgentStatusNameSchema).and(
    type('unknown').describe('The name of the agent status.'),
  ),
  'Type?': type(AgentStatusTypeSchema).and(
    type('unknown').describe('The type of the agent status.'),
  ),
}).describe('Summary information for an agent status.')

export type AgentStatusSummarySchema = typeof AgentStatusSummarySchema.infer

export const AgentStatusSummaryListSchema = type(AgentStatusSummarySchema).array()

export type AgentStatusSummaryListSchema = typeof AgentStatusSummaryListSchema.infer

export const ListAgentStatusResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'AgentStatusSummaryList?': type(AgentStatusSummaryListSchema).and(
    type('unknown').describe('A summary of agent statuses.'),
  ),
})

export type ListAgentStatusResponseSchema = typeof ListAgentStatusResponseSchema.infer

export const OriginSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 267 || ctx.mustBe('at most 267 characters'),
)

export type OriginSchema = typeof OriginSchema.infer

export const OriginsListSchema = type(OriginSchema).array()

export type OriginsListSchema = typeof OriginsListSchema.infer

export const ListApprovedOriginsResponseSchema = type({
  'Origins?': type(OriginsListSchema).and(type('unknown').describe('The approved origins.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListApprovedOriginsResponseSchema = typeof ListApprovedOriginsResponseSchema.infer

export const LexBotSchema = type({
  Name: type(BotNameSchema).and(type('unknown').describe('The name of the Amazon Lex bot.')),
  LexRegion: type(LexRegionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where the Amazon Lex bot was created.',
    ),
  ),
}).describe('Configuration information of an Amazon Lex bot.')

export type LexBotSchema = typeof LexBotSchema.infer

export const LexV2BotSchema = type({
  'AliasArn?': type(AliasArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.'),
  ),
}).describe('Configuration information of an Amazon Lex V2 bot.')

export type LexV2BotSchema = typeof LexV2BotSchema.infer

export const LexBotConfigSchema = type({
  'LexBot?': LexBotSchema,
  'LexV2Bot?': type(LexV2BotSchema).and(
    type('unknown').describe('Configuration information of an Amazon Lex V2 bot.'),
  ),
}).describe('Configuration information of an Amazon Lex or Amazon Lex V2 bot.')

export type LexBotConfigSchema = typeof LexBotConfigSchema.infer

export const LexBotConfigListSchema = type(LexBotConfigSchema).array()

export type LexBotConfigListSchema = typeof LexBotConfigListSchema.infer

export const ListBotsResponseSchema = type({
  'LexBots?': type(LexBotConfigListSchema).and(
    type('unknown').describe(
      'The names and Amazon Web Services Regions of the Amazon Lex or Amazon Lex V2 bots associated with the specified instance.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListBotsResponseSchema = typeof ListBotsResponseSchema.infer

export const ContactFlowModuleSummarySchema = type({
  'Id?': type(ContactFlowModuleIdSchema).and(
    type('unknown').describe('The identifier of the flow module.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the flow module.'),
  ),
  'Name?': type(ContactFlowModuleNameSchema).and(
    type('unknown').describe('The name of the flow module.'),
  ),
  'State?': type(ContactFlowModuleStateSchema).and(
    type('unknown').describe('The type of flow module.'),
  ),
}).describe('Contains summary information about a flow.')

export type ContactFlowModuleSummarySchema = typeof ContactFlowModuleSummarySchema.infer

export const ContactFlowModulesSummaryListSchema = type(ContactFlowModuleSummarySchema).array()

export type ContactFlowModulesSummaryListSchema = typeof ContactFlowModulesSummaryListSchema.infer

export const ListContactFlowModulesResponseSchema = type({
  'ContactFlowModulesSummaryList?': type(ContactFlowModulesSummaryListSchema).and(
    type('unknown').describe('Information about the flow module.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListContactFlowModulesResponseSchema = typeof ListContactFlowModulesResponseSchema.infer

export const ContactFlowSummarySchema = type({
  'Id?': type(ContactFlowIdSchema).and(type('unknown').describe('The identifier of the flow.')),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the flow.'),
  ),
  'Name?': type(ContactFlowNameSchema).and(type('unknown').describe('The name of the flow.')),
  'ContactFlowType?': type(ContactFlowTypeSchema).and(
    type('unknown').describe('The type of flow.'),
  ),
  'ContactFlowState?': type(ContactFlowStateSchema).and(
    type('unknown').describe('The type of flow.'),
  ),
}).describe(
  '<p>Contains summary information about a flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
)

export type ContactFlowSummarySchema = typeof ContactFlowSummarySchema.infer

export const ContactFlowSummaryListSchema = type(ContactFlowSummarySchema).array()

export type ContactFlowSummaryListSchema = typeof ContactFlowSummaryListSchema.infer

export const ListContactFlowsResponseSchema = type({
  'ContactFlowSummaryList?': type(ContactFlowSummaryListSchema).and(
    type('unknown').describe('Information about the flows.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListContactFlowsResponseSchema = typeof ListContactFlowsResponseSchema.infer

export const ReferenceKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type ReferenceKeySchema = typeof ReferenceKeySchema.infer

export const UrlReferenceSchema = type({
  'Name?': type(ReferenceKeySchema).and(
    type('unknown').describe('Identifier of the URL reference.'),
  ),
  'Value?': type(ReferenceValueSchema).and(type('unknown').describe('A valid URL.')),
}).describe('The URL reference.')

export type UrlReferenceSchema = typeof UrlReferenceSchema.infer

export const ReferenceStatusSchema = type("'APPROVED' | 'REJECTED'")

export type ReferenceStatusSchema = typeof ReferenceStatusSchema.infer

export const AttachmentReferenceSchema = type({
  'Name?': type(ReferenceKeySchema).and(
    type('unknown').describe('Identifier of the attachment reference.'),
  ),
  'Value?': type(ReferenceValueSchema).and(
    type('unknown').describe('The location path of the attachment reference.'),
  ),
  'Status?': type(ReferenceStatusSchema).and(
    type('unknown').describe('Status of the attachment reference type.'),
  ),
}).describe(
  'Information about a reference when the <code>referenceType</code> is <code>ATTACHMENT</code>. Otherwise, null.',
)

export type AttachmentReferenceSchema = typeof AttachmentReferenceSchema.infer

export const StringReferenceSchema = type({
  'Name?': type(ReferenceKeySchema).and(
    type('unknown').describe('Identifier of the string reference.'),
  ),
  'Value?': type(ReferenceValueSchema).and(type('unknown').describe('A valid string.')),
}).describe(
  'Information about a reference when the <code>referenceType</code> is <code>STRING</code>. Otherwise, null.',
)

export type StringReferenceSchema = typeof StringReferenceSchema.infer

export const NumberReferenceSchema = type({
  'Name?': type(ReferenceKeySchema).and(
    type('unknown').describe('Identifier of the number reference.'),
  ),
  'Value?': type(ReferenceValueSchema).and(type('unknown').describe('A valid number.')),
}).describe(
  'Information about a reference when the <code>referenceType</code> is <code>NUMBER</code>. Otherwise, null.',
)

export type NumberReferenceSchema = typeof NumberReferenceSchema.infer

export const DateReferenceSchema = type({
  'Name?': type(ReferenceKeySchema).and(
    type('unknown').describe('Identifier of the date reference.'),
  ),
  'Value?': type(ReferenceValueSchema).and(type('unknown').describe('A valid date.')),
}).describe(
  'Information about a reference when the <code>referenceType</code> is <code>DATE</code>. Otherwise, null.',
)

export type DateReferenceSchema = typeof DateReferenceSchema.infer

export const EmailReferenceSchema = type({
  'Name?': type(ReferenceKeySchema).and(
    type('unknown').describe('Identifier of the email reference.'),
  ),
  'Value?': type(ReferenceValueSchema).and(type('unknown').describe('A valid email address.')),
}).describe(
  'Information about a reference when the <code>referenceType</code> is <code>EMAIL</code>. Otherwise, null.',
)

export type EmailReferenceSchema = typeof EmailReferenceSchema.infer

export const ReferenceSummarySchema = type({
  'Url?': type(UrlReferenceSchema).and(
    type('unknown').describe(
      'Information about the reference when the <code>referenceType</code> is <code>URL</code>. Otherwise, null.',
    ),
  ),
  'Attachment?': type(AttachmentReferenceSchema).and(
    type('unknown').describe(
      'Information about the reference when the <code>referenceType</code> is <code>ATTACHMENT</code>. Otherwise, null.',
    ),
  ),
  'String?': type(StringReferenceSchema).and(
    type('unknown').describe(
      'Information about a reference when the <code>referenceType</code> is <code>STRING</code>. Otherwise, null.',
    ),
  ),
  'Number?': type(NumberReferenceSchema).and(
    type('unknown').describe(
      'Information about a reference when the <code>referenceType</code> is <code>NUMBER</code>. Otherwise, null.',
    ),
  ),
  'Date?': type(DateReferenceSchema).and(
    type('unknown').describe(
      'Information about a reference when the <code>referenceType</code> is <code>DATE</code>. Otherwise, null.',
    ),
  ),
  'Email?': type(EmailReferenceSchema).and(
    type('unknown').describe(
      'Information about a reference when the <code>referenceType</code> is <code>EMAIL</code>. Otherwise, null.',
    ),
  ),
}).describe(
  'Contains summary information about a reference. <code>ReferenceSummary</code> contains only one non null field between the URL and attachment based on the reference type.',
)

export type ReferenceSummarySchema = typeof ReferenceSummarySchema.infer

export const ReferenceSummaryListSchema = type(ReferenceSummarySchema).array()

export type ReferenceSummaryListSchema = typeof ReferenceSummaryListSchema.infer

export const ListContactReferencesResponseSchema = type({
  'ReferenceSummaryList?': type(ReferenceSummaryListSchema).and(
    type('unknown').describe('Information about the flows.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If there are additional results, this is the token for the next set of results.</p> <important> <p>This is always returned as null in the response.</p> </important>',
    ),
  ),
})

export type ListContactReferencesResponseSchema = typeof ListContactReferencesResponseSchema.infer

export const DefaultVocabularySchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  LanguageCode: type(VocabularyLanguageCodeSchema).and(
    type('unknown').describe(
      'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
    ),
  ),
  VocabularyId: type(VocabularyIdSchema).and(
    type('unknown').describe('The identifier of the custom vocabulary.'),
  ),
  VocabularyName: type(VocabularyNameSchema).and(
    type('unknown').describe('A unique name of the custom vocabulary.'),
  ),
}).describe('Contains information about a default vocabulary.')

export type DefaultVocabularySchema = typeof DefaultVocabularySchema.infer

export const DefaultVocabularyListSchema = type(DefaultVocabularySchema).array()

export type DefaultVocabularyListSchema = typeof DefaultVocabularyListSchema.infer

export const VocabularyNextTokenSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 131070 || ctx.mustBe('at most 131070 characters'))

export type VocabularyNextTokenSchema = typeof VocabularyNextTokenSchema.infer

export const ListDefaultVocabulariesResponseSchema = type({
  DefaultVocabularyList: type(DefaultVocabularyListSchema).and(
    type('unknown').describe('A list of default vocabularies.'),
  ),
  'NextToken?': type(VocabularyNextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListDefaultVocabulariesResponseSchema =
  typeof ListDefaultVocabulariesResponseSchema.infer

export const HoursOfOperationNameSchema = type('string')

export type HoursOfOperationNameSchema = typeof HoursOfOperationNameSchema.infer

export const HoursOfOperationSummarySchema = type({
  'Id?': type(HoursOfOperationIdSchema).and(
    type('unknown').describe('The identifier of the hours of operation.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the hours of operation.'),
  ),
  'Name?': type(HoursOfOperationNameSchema).and(
    type('unknown').describe('The name of the hours of operation.'),
  ),
}).describe('Contains summary information about hours of operation for a contact center.')

export type HoursOfOperationSummarySchema = typeof HoursOfOperationSummarySchema.infer

export const HoursOfOperationSummaryListSchema = type(HoursOfOperationSummarySchema).array()

export type HoursOfOperationSummaryListSchema = typeof HoursOfOperationSummaryListSchema.infer

export const ListHoursOfOperationsResponseSchema = type({
  'HoursOfOperationSummaryList?': type(HoursOfOperationSummaryListSchema).and(
    type('unknown').describe('Information about the hours of operation.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListHoursOfOperationsResponseSchema = typeof ListHoursOfOperationsResponseSchema.infer

export const AttributesListSchema = type(AttributeSchema).array()

export type AttributesListSchema = typeof AttributesListSchema.infer

export const ListInstanceAttributesResponseSchema = type({
  'Attributes?': type(AttributesListSchema).and(type('unknown').describe('The attribute types.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListInstanceAttributesResponseSchema = typeof ListInstanceAttributesResponseSchema.infer

export const InstanceStorageConfigsSchema = type(InstanceStorageConfigSchema).array()

export type InstanceStorageConfigsSchema = typeof InstanceStorageConfigsSchema.infer

export const ListInstanceStorageConfigsResponseSchema = type({
  'StorageConfigs?': type(InstanceStorageConfigsSchema).and(
    type('unknown').describe('A valid storage type.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListInstanceStorageConfigsResponseSchema =
  typeof ListInstanceStorageConfigsResponseSchema.infer

export const InstanceSummarySchema = type({
  'Id?': type(InstanceIdSchema).and(type('unknown').describe('The identifier of the instance.')),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the instance.'),
  ),
  'IdentityManagementType?': type(DirectoryTypeSchema).and(
    type('unknown').describe('The identity management type of the instance.'),
  ),
  'InstanceAlias?': type(DirectoryAliasSchema).and(
    type('unknown').describe('The alias of the instance.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('When the instance was created.'),
  ),
  'ServiceRole?': type(ARNSchema).and(
    type('unknown').describe('The service role of the instance.'),
  ),
  'InstanceStatus?': type(InstanceStatusSchema).and(
    type('unknown').describe('The state of the instance.'),
  ),
  'InboundCallsEnabled?': type(InboundCallsEnabledSchema).and(
    type('unknown').describe('Whether inbound calls are enabled.'),
  ),
  'OutboundCallsEnabled?': type(OutboundCallsEnabledSchema).and(
    type('unknown').describe('Whether outbound calls are enabled.'),
  ),
}).describe('Information about the instance.')

export type InstanceSummarySchema = typeof InstanceSummarySchema.infer

export const InstanceSummaryListSchema = type(InstanceSummarySchema).array()

export type InstanceSummaryListSchema = typeof InstanceSummaryListSchema.infer

export const ListInstancesResponseSchema = type({
  'InstanceSummaryList?': type(InstanceSummaryListSchema).and(
    type('unknown').describe('Information about the instances.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListInstancesResponseSchema = typeof ListInstancesResponseSchema.infer

export const IntegrationTypeSchema = type(
  "'EVENT' | 'VOICE_ID' | 'PINPOINT_APP' | 'WISDOM_ASSISTANT' | 'WISDOM_KNOWLEDGE_BASE' | 'CASES_DOMAIN'",
)

export type IntegrationTypeSchema = typeof IntegrationTypeSchema.infer

export const URISchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type URISchema = typeof URISchema.infer

export const SourceApplicationNameSchema = type('string')
  .and(/^[a-zA-Z0-9_ -]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SourceApplicationNameSchema = typeof SourceApplicationNameSchema.infer

export const SourceTypeSchema = type("'SALESFORCE' | 'ZENDESK'")

export type SourceTypeSchema = typeof SourceTypeSchema.infer

export const IntegrationAssociationSummarySchema = type({
  'IntegrationAssociationId?': type(IntegrationAssociationIdSchema).and(
    type('unknown').describe('The identifier for the AppIntegration association.'),
  ),
  'IntegrationAssociationArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the AppIntegration association.'),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  'IntegrationType?': type(IntegrationTypeSchema).and(
    type('unknown').describe('The integration type.'),
  ),
  'IntegrationArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the AppIntegration.'),
  ),
  'SourceApplicationUrl?': type(URISchema).and(
    type('unknown').describe('The URL for the external application.'),
  ),
  'SourceApplicationName?': type(SourceApplicationNameSchema).and(
    type('unknown').describe('The user-provided, friendly name for the external application.'),
  ),
  'SourceType?': type(SourceTypeSchema).and(type('unknown').describe('The name of the source.')),
}).describe('Contains summary information about the associated AppIntegrations.')

export type IntegrationAssociationSummarySchema = typeof IntegrationAssociationSummarySchema.infer

export const IntegrationAssociationSummaryListSchema = type(
  IntegrationAssociationSummarySchema,
).array()

export type IntegrationAssociationSummaryListSchema =
  typeof IntegrationAssociationSummaryListSchema.infer

export const ListIntegrationAssociationsResponseSchema = type({
  'IntegrationAssociationSummaryList?': type(IntegrationAssociationSummaryListSchema).and(
    type('unknown').describe('The associations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListIntegrationAssociationsResponseSchema =
  typeof ListIntegrationAssociationsResponseSchema.infer

export const FunctionArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type FunctionArnSchema = typeof FunctionArnSchema.infer

export const FunctionArnsListSchema = type(FunctionArnSchema).array()

export type FunctionArnsListSchema = typeof FunctionArnsListSchema.infer

export const ListLambdaFunctionsResponseSchema = type({
  'LambdaFunctions?': type(FunctionArnsListSchema).and(
    type('unknown').describe('The Lambdafunction ARNs associated with the specified instance.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListLambdaFunctionsResponseSchema = typeof ListLambdaFunctionsResponseSchema.infer

export const LexBotsListSchema = type(LexBotSchema).array()

export type LexBotsListSchema = typeof LexBotsListSchema.infer

export const ListLexBotsResponseSchema = type({
  'LexBots?': type(LexBotsListSchema).and(
    type('unknown').describe(
      'The names and Amazon Web Services Regions of the Amazon Lex bots associated with the specified instance.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListLexBotsResponseSchema = typeof ListLexBotsResponseSchema.infer

export const PhoneNumberSummarySchema = type({
  'Id?': type(PhoneNumberIdSchema).and(
    type('unknown').describe('The identifier of the phone number.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the phone number.'),
  ),
  'PhoneNumber?': type(PhoneNumberSchema).and(type('unknown').describe('The phone number.')),
  'PhoneNumberType?': type(PhoneNumberTypeSchema).and(
    type('unknown').describe('The type of phone number.'),
  ),
  'PhoneNumberCountryCode?': type(PhoneNumberCountryCodeSchema).and(
    type('unknown').describe('The ISO country code.'),
  ),
}).describe('Contains summary information about a phone number for a contact center.')

export type PhoneNumberSummarySchema = typeof PhoneNumberSummarySchema.infer

export const PhoneNumberSummaryListSchema = type(PhoneNumberSummarySchema).array()

export type PhoneNumberSummaryListSchema = typeof PhoneNumberSummaryListSchema.infer

export const ListPhoneNumbersResponseSchema = type({
  'PhoneNumberSummaryList?': type(PhoneNumberSummaryListSchema).and(
    type('unknown').describe('Information about the phone numbers.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListPhoneNumbersResponseSchema = typeof ListPhoneNumbersResponseSchema.infer

export const LargeNextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type LargeNextTokenSchema = typeof LargeNextTokenSchema.infer

export const ListPhoneNumbersSummarySchema = type({
  'PhoneNumberId?': type(PhoneNumberIdSchema).and(
    type('unknown').describe('A unique identifier for the phone number.'),
  ),
  'PhoneNumberArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the phone number.'),
  ),
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe(
      'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
    ),
  ),
  'PhoneNumberCountryCode?': type(PhoneNumberCountryCodeSchema).and(
    type('unknown').describe('The ISO country code.'),
  ),
  'PhoneNumberType?': type(PhoneNumberTypeSchema).and(
    type('unknown').describe('The type of phone number.'),
  ),
  'TargetArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
    ),
  ),
}).describe(
  'Information about phone numbers that have been claimed to your Amazon Connect instance or traffic distribution group.',
)

export type ListPhoneNumbersSummarySchema = typeof ListPhoneNumbersSummarySchema.infer

export const ListPhoneNumbersSummaryListSchema = type(ListPhoneNumbersSummarySchema).array()

export type ListPhoneNumbersSummaryListSchema = typeof ListPhoneNumbersSummaryListSchema.infer

export const ListPhoneNumbersV2ResponseSchema = type({
  'NextToken?': type(LargeNextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'ListPhoneNumbersSummaryList?': type(ListPhoneNumbersSummaryListSchema).and(
    type('unknown').describe(
      'Information about phone numbers that have been claimed to your Amazon Connect instances or traffic distribution groups.',
    ),
  ),
})

export type ListPhoneNumbersV2ResponseSchema = typeof ListPhoneNumbersV2ResponseSchema.infer

export const PromptIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PromptIdSchema = typeof PromptIdSchema.infer

export const PromptNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PromptNameSchema = typeof PromptNameSchema.infer

export const PromptSummarySchema = type({
  'Id?': type(PromptIdSchema).and(type('unknown').describe('The identifier of the prompt.')),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the prompt.'),
  ),
  'Name?': type(PromptNameSchema).and(type('unknown').describe('The name of the prompt.')),
}).describe('Contains information about the prompt.')

export type PromptSummarySchema = typeof PromptSummarySchema.infer

export const PromptSummaryListSchema = type(PromptSummarySchema).array()

export type PromptSummaryListSchema = typeof PromptSummaryListSchema.infer

export const ListPromptsResponseSchema = type({
  'PromptSummaryList?': type(PromptSummaryListSchema).and(
    type('unknown').describe('Information about the prompts.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListPromptsResponseSchema = typeof ListPromptsResponseSchema.infer

export const QuickConnectSummarySchema = type({
  'Id?': type(QuickConnectIdSchema).and(
    type('unknown').describe('The identifier for the quick connect.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the quick connect.'),
  ),
  'Name?': type(QuickConnectNameSchema).and(
    type('unknown').describe('The name of the quick connect.'),
  ),
  'QuickConnectType?': type(QuickConnectTypeSchema).and(
    type('unknown').describe(
      'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE).',
    ),
  ),
}).describe('Contains summary information about a quick connect.')

export type QuickConnectSummarySchema = typeof QuickConnectSummarySchema.infer

export const QuickConnectSummaryListSchema = type(QuickConnectSummarySchema).array()

export type QuickConnectSummaryListSchema = typeof QuickConnectSummaryListSchema.infer

export const ListQueueQuickConnectsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'QuickConnectSummaryList?': type(QuickConnectSummaryListSchema).and(
    type('unknown').describe('Information about the quick connects.'),
  ),
})

export type ListQueueQuickConnectsResponseSchema = typeof ListQueueQuickConnectsResponseSchema.infer

export const QueueNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type QueueNameSchema = typeof QueueNameSchema.infer

export const QueueTypeSchema = type("'STANDARD' | 'AGENT'")

export type QueueTypeSchema = typeof QueueTypeSchema.infer

export const QueueSummarySchema = type({
  'Id?': type(QueueIdSchema).and(type('unknown').describe('The identifier of the queue.')),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the queue.'),
  ),
  'Name?': type(QueueNameSchema).and(type('unknown').describe('The name of the queue.')),
  'QueueType?': type(QueueTypeSchema).and(type('unknown').describe('The type of queue.')),
}).describe('Contains summary information about a queue.')

export type QueueSummarySchema = typeof QueueSummarySchema.infer

export const QueueSummaryListSchema = type(QueueSummarySchema).array()

export type QueueSummaryListSchema = typeof QueueSummaryListSchema.infer

export const ListQueuesResponseSchema = type({
  'QueueSummaryList?': type(QueueSummaryListSchema).and(
    type('unknown').describe('Information about the queues.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListQueuesResponseSchema = typeof ListQueuesResponseSchema.infer

export const ListQuickConnectsResponseSchema = type({
  'QuickConnectSummaryList?': type(QuickConnectSummaryListSchema).and(
    type('unknown').describe('Information about the quick connects.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListQuickConnectsResponseSchema = typeof ListQuickConnectsResponseSchema.infer

export const RoutingProfileQueueConfigSummarySchema = type({
  QueueId: type(QueueIdSchema).and(type('unknown').describe('The identifier for the queue.')),
  QueueArn: type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the queue.'),
  ),
  QueueName: type(QueueNameSchema).and(type('unknown').describe('The name of the queue.')),
  Priority: type(PrioritySchema).and(
    type('unknown').describe(
      'The order in which contacts are to be handled for the queue. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a>.',
    ),
  ),
  Delay: type(DelaySchema).and(
    type('unknown').describe(
      'The delay, in seconds, that a contact should be in the queue before they are routed to an available agent. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a> in the <i>Amazon Connect Administrator Guide</i>.',
    ),
  ),
  Channel: type(ChannelSchema).and(type('unknown').describe('The channels this queue supports.')),
}).describe('Contains summary information about a routing profile queue.')

export type RoutingProfileQueueConfigSummarySchema =
  typeof RoutingProfileQueueConfigSummarySchema.infer

export const RoutingProfileQueueConfigSummaryListSchema = type(
  RoutingProfileQueueConfigSummarySchema,
).array()

export type RoutingProfileQueueConfigSummaryListSchema =
  typeof RoutingProfileQueueConfigSummaryListSchema.infer

export const ListRoutingProfileQueuesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'RoutingProfileQueueConfigSummaryList?': type(RoutingProfileQueueConfigSummaryListSchema).and(
    type('unknown').describe('Information about the routing profiles.'),
  ),
})

export type ListRoutingProfileQueuesResponseSchema =
  typeof ListRoutingProfileQueuesResponseSchema.infer

export const RoutingProfileSummarySchema = type({
  'Id?': type(RoutingProfileIdSchema).and(
    type('unknown').describe('The identifier of the routing profile.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the routing profile.'),
  ),
  'Name?': type(RoutingProfileNameSchema).and(
    type('unknown').describe('The name of the routing profile.'),
  ),
}).describe('Contains summary information about a routing profile.')

export type RoutingProfileSummarySchema = typeof RoutingProfileSummarySchema.infer

export const RoutingProfileSummaryListSchema = type(RoutingProfileSummarySchema).array()

export type RoutingProfileSummaryListSchema = typeof RoutingProfileSummaryListSchema.infer

export const ListRoutingProfilesResponseSchema = type({
  'RoutingProfileSummaryList?': type(RoutingProfileSummaryListSchema).and(
    type('unknown').describe('Information about the routing profiles.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListRoutingProfilesResponseSchema = typeof ListRoutingProfilesResponseSchema.infer

export const ActionSummarySchema = type({
  ActionType: type(ActionTypeSchema).and(type('unknown').describe('The action type.')),
}).describe('Information about an action.')

export type ActionSummarySchema = typeof ActionSummarySchema.infer

export const ActionSummariesSchema = type(ActionSummarySchema).array()

export type ActionSummariesSchema = typeof ActionSummariesSchema.infer

export const RuleSummarySchema = type({
  Name: type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  RuleId: type(RuleIdSchema).and(type('unknown').describe('A unique identifier for the rule.')),
  RuleArn: type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
  EventSourceName: type(EventSourceNameSchema).and(
    type('unknown').describe('The name of the event source.'),
  ),
  PublishStatus: type(RulePublishStatusSchema).and(
    type('unknown').describe('The publish status of the rule.'),
  ),
  ActionSummaries: type(ActionSummariesSchema).and(
    type('unknown').describe('A list of ActionTypes associated with a rule. '),
  ),
  CreatedTime: type(TimestampSchema).and(
    type('unknown').describe('The timestamp for when the rule was created. '),
  ),
  LastUpdatedTime: type(TimestampSchema).and(
    type('unknown').describe('The timestamp for when the rule was last updated.'),
  ),
}).describe('A list of <code>ActionTypes</code> associated with a rule. ')

export type RuleSummarySchema = typeof RuleSummarySchema.infer

export const RuleSummaryListSchema = type(RuleSummarySchema).array()

export type RuleSummaryListSchema = typeof RuleSummaryListSchema.infer

export const ListRulesResponseSchema = type({
  RuleSummaryList: type(RuleSummaryListSchema).and(
    type('unknown').describe('Summary information about a rule.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListRulesResponseSchema = typeof ListRulesResponseSchema.infer

export const PEMSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PEMSchema = typeof PEMSchema.infer

export const SecurityKeySchema = type({
  'AssociationId?': type(AssociationIdSchema).and(
    type('unknown').describe(
      'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
    ),
  ),
  'Key?': type(PEMSchema).and(type('unknown').describe('The key of the security key.')),
  'CreationTime?': type(Timestamp2Schema).and(
    type('unknown').describe('When the security key was created.'),
  ),
}).describe('Configuration information of the security key.')

export type SecurityKeySchema = typeof SecurityKeySchema.infer

export const SecurityKeysListSchema = type(SecurityKeySchema).array()

export type SecurityKeysListSchema = typeof SecurityKeysListSchema.infer

export const ListSecurityKeysResponseSchema = type({
  'SecurityKeys?': type(SecurityKeysListSchema).and(type('unknown').describe('The security keys.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListSecurityKeysResponseSchema = typeof ListSecurityKeysResponseSchema.infer

export const PermissionsListSchema = type(type(SecurityProfilePermissionSchema).array()).and(
  type('unknown[] <= 500'),
)

export type PermissionsListSchema = typeof PermissionsListSchema.infer

export const ListSecurityProfilePermissionsResponseSchema = type({
  'Permissions?': type(PermissionsListSchema).and(
    type('unknown').describe(
      'The permissions granted to the security profile. For a complete list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListSecurityProfilePermissionsResponseSchema =
  typeof ListSecurityProfilePermissionsResponseSchema.infer

export const SecurityProfileSummarySchema = type({
  'Id?': type(SecurityProfileIdSchema).and(
    type('unknown').describe('The identifier of the security profile.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the security profile.'),
  ),
  'Name?': type(SecurityProfileNameSchema).and(
    type('unknown').describe('The name of the security profile.'),
  ),
}).describe('Contains information about a security profile.')

export type SecurityProfileSummarySchema = typeof SecurityProfileSummarySchema.infer

export const SecurityProfileSummaryListSchema = type(SecurityProfileSummarySchema).array()

export type SecurityProfileSummaryListSchema = typeof SecurityProfileSummaryListSchema.infer

export const ListSecurityProfilesResponseSchema = type({
  'SecurityProfileSummaryList?': type(SecurityProfileSummaryListSchema).and(
    type('unknown').describe('Information about the security profiles.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListSecurityProfilesResponseSchema = typeof ListSecurityProfilesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('Information about the tags.')),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const TaskTemplateMetadataSchema = type({
  'Id?': type(TaskTemplateIdSchema).and(
    type('unknown').describe('A unique identifier for the task template.'),
  ),
  'Arn?': type(TaskTemplateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task template.'),
  ),
  'Name?': type(TaskTemplateNameSchema).and(
    type('unknown').describe('The name of the task template.'),
  ),
  'Description?': type(TaskTemplateDescriptionSchema).and(
    type('unknown').describe('The description of the task template.'),
  ),
  'Status?': type(TaskTemplateStatusSchema).and(
    type('unknown').describe(
      'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
    ),
  ),
  'LastModifiedTime?': type(Timestamp2Schema).and(
    type('unknown').describe('The timestamp when the task template was last modified.'),
  ),
  'CreatedTime?': type(Timestamp2Schema).and(
    type('unknown').describe('The timestamp when the task template was created.'),
  ),
}).describe('Contains summary information about the task template.')

export type TaskTemplateMetadataSchema = typeof TaskTemplateMetadataSchema.infer

export const TaskTemplateListSchema = type(TaskTemplateMetadataSchema).array()

export type TaskTemplateListSchema = typeof TaskTemplateListSchema.infer

export const ListTaskTemplatesResponseSchema = type({
  'TaskTemplates?': type(TaskTemplateListSchema).and(
    type('unknown').describe(
      'Provides details about a list of task templates belonging to an instance.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If there are additional results, this is the token for the next set of results.</p> <important> <p>This is always returned as a null in the response.</p> </important>',
    ),
  ),
})

export type ListTaskTemplatesResponseSchema = typeof ListTaskTemplatesResponseSchema.infer

export const TrafficDistributionGroupSummarySchema = type({
  'Id?': type(TrafficDistributionGroupIdSchema).and(
    type('unknown').describe(
      'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
    ),
  ),
  'Arn?': type(TrafficDistributionGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the traffic distribution group.'),
  ),
  'Name?': type(Name128Schema).and(
    type('unknown').describe('The name of the traffic distribution group.'),
  ),
  'InstanceArn?': type(InstanceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the traffic distribution group.'),
  ),
  'Status?': type(TrafficDistributionGroupStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the traffic distribution group. </p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>ACTIVE</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has succeeded.</p> </li> <li> <p> <code>CREATION_FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>PENDING_DELETION</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>DELETION_FAILED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdateTrafficDistributionGroup.html">UpdateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> </ul>',
    ),
  ),
}).describe('Information about traffic distribution groups.')

export type TrafficDistributionGroupSummarySchema =
  typeof TrafficDistributionGroupSummarySchema.infer

export const TrafficDistributionGroupSummaryListSchema = type(
  type(TrafficDistributionGroupSummarySchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type TrafficDistributionGroupSummaryListSchema =
  typeof TrafficDistributionGroupSummaryListSchema.infer

export const ListTrafficDistributionGroupsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'TrafficDistributionGroupSummaryList?': type(TrafficDistributionGroupSummaryListSchema).and(
    type('unknown').describe('A list of traffic distribution groups.'),
  ),
})

export type ListTrafficDistributionGroupsResponseSchema =
  typeof ListTrafficDistributionGroupsResponseSchema.infer

export const UseCaseTypeSchema = type("'RULES_EVALUATION' | 'CONNECT_CAMPAIGNS'")

export type UseCaseTypeSchema = typeof UseCaseTypeSchema.infer

export const UseCaseSchema = type({
  'UseCaseId?': type(UseCaseIdSchema).and(
    type('unknown').describe('The identifier for the use case.'),
  ),
  'UseCaseArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the use case.'),
  ),
  'UseCaseType?': type(UseCaseTypeSchema).and(
    type('unknown').describe(
      'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
    ),
  ),
}).describe('Contains the use case.')

export type UseCaseSchema = typeof UseCaseSchema.infer

export const UseCaseSummaryListSchema = type(UseCaseSchema).array()

export type UseCaseSummaryListSchema = typeof UseCaseSummaryListSchema.infer

export const ListUseCasesResponseSchema = type({
  'UseCaseSummaryList?': type(UseCaseSummaryListSchema).and(
    type('unknown').describe('The use cases.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListUseCasesResponseSchema = typeof ListUseCasesResponseSchema.infer

export const HierarchyGroupSummaryListSchema = type(HierarchyGroupSummarySchema).array()

export type HierarchyGroupSummaryListSchema = typeof HierarchyGroupSummaryListSchema.infer

export const ListUserHierarchyGroupsResponseSchema = type({
  'UserHierarchyGroupSummaryList?': type(HierarchyGroupSummaryListSchema).and(
    type('unknown').describe('Information about the hierarchy groups.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListUserHierarchyGroupsResponseSchema =
  typeof ListUserHierarchyGroupsResponseSchema.infer

export const UserSummarySchema = type({
  'Id?': type(UserIdSchema).and(type('unknown').describe('The identifier of the user account.')),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user account.'),
  ),
  'Username?': type(AgentUsernameSchema).and(
    type('unknown').describe('The Amazon Connect user name of the user account.'),
  ),
}).describe('Contains summary information about a user.')

export type UserSummarySchema = typeof UserSummarySchema.infer

export const UserSummaryListSchema = type(UserSummarySchema).array()

export type UserSummaryListSchema = typeof UserSummaryListSchema.infer

export const ListUsersResponseSchema = type({
  'UserSummaryList?': type(UserSummaryListSchema).and(
    type('unknown').describe('Information about the users.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListUsersResponseSchema = typeof ListUsersResponseSchema.infer

export const MonitorContactResponseSchema = type({
  'ContactId?': type(ContactIdSchema).and(
    type('unknown').describe('The identifier of the contact.'),
  ),
  'ContactArn?': type(ARNSchema).and(type('unknown').describe('The ARN of the contact.')),
})

export type MonitorContactResponseSchema = typeof MonitorContactResponseSchema.infer

export const MonitorCapabilitySchema = type("'SILENT_MONITOR' | 'BARGE'")

export type MonitorCapabilitySchema = typeof MonitorCapabilitySchema.infer

export const PutUserStatusResponseSchema = type({})

export type PutUserStatusResponseSchema = typeof PutUserStatusResponseSchema.infer

export const ReplicateInstanceResponseSchema = type({
  'Id?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the replicated instance. You can find the <code>instanceId</code> in the ARN of the instance. The replicated instance has the same identifier as the instance it was replicated from.',
    ),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replicated instance.'),
  ),
})

export type ReplicateInstanceResponseSchema = typeof ReplicateInstanceResponseSchema.infer

export const ResumeContactRecordingResponseSchema = type({})

export type ResumeContactRecordingResponseSchema = typeof ResumeContactRecordingResponseSchema.infer

export const AvailableNumberSummarySchema = type({
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe(
      'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
    ),
  ),
  'PhoneNumberCountryCode?': type(PhoneNumberCountryCodeSchema).and(
    type('unknown').describe('The ISO country code.'),
  ),
  'PhoneNumberType?': type(PhoneNumberTypeSchema).and(
    type('unknown').describe('The type of phone number.'),
  ),
}).describe('Information about available phone numbers.')

export type AvailableNumberSummarySchema = typeof AvailableNumberSummarySchema.infer

export const AvailableNumbersListSchema = type(AvailableNumberSummarySchema).array()

export type AvailableNumbersListSchema = typeof AvailableNumbersListSchema.infer

export const SearchAvailablePhoneNumbersResponseSchema = type({
  'NextToken?': type(LargeNextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'AvailableNumbersList?': type(AvailableNumbersListSchema).and(
    type('unknown').describe(
      'A list of available phone numbers that you can claim to your Amazon Connect instance or traffic distribution group.',
    ),
  ),
})

export type SearchAvailablePhoneNumbersResponseSchema =
  typeof SearchAvailablePhoneNumbersResponseSchema.infer

export const QueueSearchSummaryListSchema = type(QueueSchema).array()

export type QueueSearchSummaryListSchema = typeof QueueSearchSummaryListSchema.infer

export const SearchQueuesResponseSchema = type({
  'Queues?': type(QueueSearchSummaryListSchema).and(
    type('unknown').describe('Information about the queues.'),
  ),
  'NextToken?': type(NextToken2500Schema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'ApproximateTotalCount?': type(ApproximateTotalCountSchema).and(
    type('unknown').describe('The total number of queues which matched your search query.'),
  ),
})

export type SearchQueuesResponseSchema = typeof SearchQueuesResponseSchema.infer

export const TagConditionSchema = type({
  'TagKey?': type(StringSchema).and(type('unknown').describe('The tag key in the tag condition.')),
  'TagValue?': type(StringSchema).and(
    type('unknown').describe('The tag value in the tag condition.'),
  ),
}).describe(
  'A leaf node condition which can be used to specify a tag condition, for example, <code>HAVE BPO = 123</code>. ',
)

export type TagConditionSchema = typeof TagConditionSchema.infer

export const TagAndConditionListSchema = type(TagConditionSchema).array()

export type TagAndConditionListSchema = typeof TagAndConditionListSchema.infer

export const TagOrConditionListSchema = type(TagAndConditionListSchema).array()

export type TagOrConditionListSchema = typeof TagOrConditionListSchema.infer

export const ControlPlaneTagFilterSchema = type({
  'OrConditions?': type(TagOrConditionListSchema).and(
    type('unknown').describe(
      'A list of conditions which would be applied together with an <code>OR</code> condition. ',
    ),
  ),
  'AndConditions?': type(TagAndConditionListSchema).and(
    type('unknown').describe(
      'A list of conditions which would be applied together with an <code>AND</code> condition.',
    ),
  ),
  'TagCondition?': type(TagConditionSchema).and(
    type('unknown').describe(
      'A leaf node condition which can be used to specify a tag condition. ',
    ),
  ),
}).describe(
  '<p>An object that can be used to specify Tag conditions inside the <code>SearchFilter</code>. This accepts an <code>OR</code> of <code>AND</code> (List of List) input where: </p> <ul> <li> <p>Top level list specifies conditions that need to be applied with <code>OR</code> operator</p> </li> <li> <p>Inner list specifies conditions that need to be applied with <code>AND</code> operator.</p> </li> </ul>',
)

export type ControlPlaneTagFilterSchema = typeof ControlPlaneTagFilterSchema.infer

export const StringComparisonTypeSchema = type("'STARTS_WITH' | 'CONTAINS' | 'EXACT'")

export type StringComparisonTypeSchema = typeof StringComparisonTypeSchema.infer

export const StringConditionSchema = type({
  'FieldName?': type(StringSchema).and(
    type('unknown').describe('The name of the field in the string condition.'),
  ),
  'Value?': type(StringSchema).and(type('unknown').describe('The value of the string.')),
  'ComparisonType?': type(StringComparisonTypeSchema).and(
    type('unknown').describe(
      'The type of comparison to be made when evaluating the string condition.',
    ),
  ),
}).describe(
  '<p>A leaf node condition which can be used to specify a string condition. </p> <note> <p>The currently supported value for <code>FieldName</code>: <code>name</code> </p> </note>',
)

export type StringConditionSchema = typeof StringConditionSchema.infer

export const SearchableQueueTypeSchema = type("'STANDARD'")

export type SearchableQueueTypeSchema = typeof SearchableQueueTypeSchema.infer

export const QueueSearchConditionListSchema = scope({
  StringConditionSchema: StringConditionSchema,
  SearchableQueueTypeSchema: SearchableQueueTypeSchema,
  QueueSearchCriteriaSchema: [
    {
      'OrConditions?': [
        'QueueSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an OR condition.',
        ],
      ],
      'AndConditions?': [
        'QueueSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an AND condition.',
        ],
      ],
      'StringCondition?': 'StringConditionSchema',
      'QueueTypeCondition?': [
        'SearchableQueueTypeSchema',
        '&',
        ['unknown', '@', 'The type of queue.'],
      ],
    },
    '@',
    '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  ],
  QueueSearchConditionListSchema: 'QueueSearchCriteriaSchema[]',
}).export().QueueSearchConditionListSchema

export type QueueSearchConditionListSchema = typeof QueueSearchConditionListSchema.infer

export const QueueSearchCriteriaSchema = scope({
  StringConditionSchema: StringConditionSchema,
  SearchableQueueTypeSchema: SearchableQueueTypeSchema,
  QueueSearchCriteriaSchema: [
    {
      'OrConditions?': [
        'QueueSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an OR condition.',
        ],
      ],
      'AndConditions?': [
        'QueueSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an AND condition.',
        ],
      ],
      'StringCondition?': 'StringConditionSchema',
      'QueueTypeCondition?': [
        'SearchableQueueTypeSchema',
        '&',
        ['unknown', '@', 'The type of queue.'],
      ],
    },
    '@',
    '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  ],
  QueueSearchConditionListSchema: 'QueueSearchCriteriaSchema[]',
}).export().QueueSearchCriteriaSchema

export type QueueSearchCriteriaSchema = typeof QueueSearchCriteriaSchema.infer

export const RoutingProfileListSchema = type(RoutingProfileSchema).array()

export type RoutingProfileListSchema = typeof RoutingProfileListSchema.infer

export const SearchRoutingProfilesResponseSchema = type({
  'RoutingProfiles?': type(RoutingProfileListSchema).and(
    type('unknown').describe('Information about the routing profiles.'),
  ),
  'NextToken?': type(NextToken2500Schema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'ApproximateTotalCount?': type(ApproximateTotalCountSchema).and(
    type('unknown').describe(
      'The total number of routing profiles which matched your search query.',
    ),
  ),
})

export type SearchRoutingProfilesResponseSchema = typeof SearchRoutingProfilesResponseSchema.infer

export const RoutingProfileSearchConditionListSchema = scope({
  StringConditionSchema: StringConditionSchema,
  RoutingProfileSearchCriteriaSchema: [
    {
      'OrConditions?': [
        'RoutingProfileSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an OR condition.',
        ],
      ],
      'AndConditions?': [
        'RoutingProfileSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an AND condition.',
        ],
      ],
      'StringCondition?': 'StringConditionSchema',
    },
    '@',
    '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  ],
  RoutingProfileSearchConditionListSchema: 'RoutingProfileSearchCriteriaSchema[]',
}).export().RoutingProfileSearchConditionListSchema

export type RoutingProfileSearchConditionListSchema =
  typeof RoutingProfileSearchConditionListSchema.infer

export const RoutingProfileSearchCriteriaSchema = scope({
  StringConditionSchema: StringConditionSchema,
  RoutingProfileSearchCriteriaSchema: [
    {
      'OrConditions?': [
        'RoutingProfileSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an OR condition.',
        ],
      ],
      'AndConditions?': [
        'RoutingProfileSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an AND condition.',
        ],
      ],
      'StringCondition?': 'StringConditionSchema',
    },
    '@',
    '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  ],
  RoutingProfileSearchConditionListSchema: 'RoutingProfileSearchCriteriaSchema[]',
}).export().RoutingProfileSearchCriteriaSchema

export type RoutingProfileSearchCriteriaSchema = typeof RoutingProfileSearchCriteriaSchema.infer

export const SecurityProfileSearchSummarySchema = type({
  'Id?': type(SecurityProfileIdSchema).and(
    type('unknown').describe('The identifier of the security profile.'),
  ),
  'OrganizationResourceId?': type(InstanceIdSchema).and(
    type('unknown').describe('The organization resource identifier.'),
  ),
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the security profile.'),
  ),
  'SecurityProfileName?': type(SecurityProfileNameSchema).and(
    type('unknown').describe('The name of the security profile.'),
  ),
  'Description?': type(SecurityProfileDescriptionSchema).and(
    type('unknown').describe('The description of the security profile.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).describe('Information about the returned security profiles.')

export type SecurityProfileSearchSummarySchema = typeof SecurityProfileSearchSummarySchema.infer

export const SecurityProfilesSearchSummaryListSchema = type(
  SecurityProfileSearchSummarySchema,
).array()

export type SecurityProfilesSearchSummaryListSchema =
  typeof SecurityProfilesSearchSummaryListSchema.infer

export const SearchSecurityProfilesResponseSchema = type({
  'SecurityProfiles?': type(SecurityProfilesSearchSummaryListSchema).and(
    type('unknown').describe('Information about the security profiles.'),
  ),
  'NextToken?': type(NextToken2500Schema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'ApproximateTotalCount?': type(ApproximateTotalCountSchema).and(
    type('unknown').describe(
      'The total number of security profiles which matched your search query.',
    ),
  ),
})

export type SearchSecurityProfilesResponseSchema = typeof SearchSecurityProfilesResponseSchema.infer

export const SecurityProfileSearchConditionListSchema = scope({
  StringConditionSchema: StringConditionSchema,
  SecurityProfileSearchCriteriaSchema: [
    {
      'OrConditions?': [
        'SecurityProfileSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an OR condition.',
        ],
      ],
      'AndConditions?': [
        'SecurityProfileSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an AND condition.',
        ],
      ],
      'StringCondition?': 'StringConditionSchema',
    },
    '@',
    '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
  ],
  SecurityProfileSearchConditionListSchema: 'SecurityProfileSearchCriteriaSchema[]',
}).export().SecurityProfileSearchConditionListSchema

export type SecurityProfileSearchConditionListSchema =
  typeof SecurityProfileSearchConditionListSchema.infer

export const SecurityProfileSearchCriteriaSchema = scope({
  StringConditionSchema: StringConditionSchema,
  SecurityProfileSearchCriteriaSchema: [
    {
      'OrConditions?': [
        'SecurityProfileSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an OR condition.',
        ],
      ],
      'AndConditions?': [
        'SecurityProfileSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an AND condition.',
        ],
      ],
      'StringCondition?': 'StringConditionSchema',
    },
    '@',
    '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
  ],
  SecurityProfileSearchConditionListSchema: 'SecurityProfileSearchCriteriaSchema[]',
}).export().SecurityProfileSearchCriteriaSchema

export type SecurityProfileSearchCriteriaSchema = typeof SecurityProfileSearchCriteriaSchema.infer

export const UserIdentityInfoLiteSchema = type({
  'FirstName?': type(AgentFirstNameSchema).and(type('unknown').describe("The user's first name.")),
  'LastName?': type(AgentLastNameSchema).and(type('unknown').describe("The user's last name.")),
}).describe("The user's first name and last name.")

export type UserIdentityInfoLiteSchema = typeof UserIdentityInfoLiteSchema.infer

export const UserSearchSummarySchema = type({
  'Arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user.'),
  ),
  'DirectoryUserId?': type(DirectoryUserIdSchema).and(
    type('unknown').describe('The directory identifier of the user.'),
  ),
  'HierarchyGroupId?': type(HierarchyGroupIdSchema).and(
    type('unknown').describe("The identifier of the user's hierarchy group."),
  ),
  'Id?': type(UserIdSchema).and(type('unknown').describe("The identifier of the user's summary.")),
  'IdentityInfo?': type(UserIdentityInfoLiteSchema).and(
    type('unknown').describe("The user's first name and last name."),
  ),
  'PhoneConfig?': UserPhoneConfigSchema,
  'RoutingProfileId?': type(RoutingProfileIdSchema).and(
    type('unknown').describe("The identifier of the user's routing profile."),
  ),
  'SecurityProfileIds?': type(SecurityProfileIdsSchema).and(
    type('unknown').describe("The identifiers of the user's security profiles."),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'Username?': type(AgentUsernameSchema).and(type('unknown').describe('The name of the user.')),
}).describe('Information about the returned users.')

export type UserSearchSummarySchema = typeof UserSearchSummarySchema.infer

export const UserSearchSummaryListSchema = type(UserSearchSummarySchema).array()

export type UserSearchSummaryListSchema = typeof UserSearchSummaryListSchema.infer

export const SearchUsersResponseSchema = type({
  'Users?': type(UserSearchSummaryListSchema).and(
    type('unknown').describe('Information about the users.'),
  ),
  'NextToken?': type(NextToken2500Schema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'ApproximateTotalCount?': type(ApproximateTotalCountSchema).and(
    type('unknown').describe('The total number of users who matched your search query.'),
  ),
})

export type SearchUsersResponseSchema = typeof SearchUsersResponseSchema.infer

export const HierarchyGroupMatchTypeSchema = type("'EXACT' | 'WITH_CHILD_GROUPS'")

export type HierarchyGroupMatchTypeSchema = typeof HierarchyGroupMatchTypeSchema.infer

export const HierarchyGroupConditionSchema = type({
  'Value?': type(StringSchema).and(
    type('unknown').describe('The value in the hierarchy group condition.'),
  ),
  'HierarchyGroupMatchType?': type(HierarchyGroupMatchTypeSchema).and(
    type('unknown').describe('The type of hierarchy group match.'),
  ),
}).describe('A leaf node condition which can be used to specify a hierarchy group condition.')

export type HierarchyGroupConditionSchema = typeof HierarchyGroupConditionSchema.infer

export const UserSearchConditionListSchema = scope({
  StringConditionSchema: StringConditionSchema,
  HierarchyGroupConditionSchema: HierarchyGroupConditionSchema,
  UserSearchCriteriaSchema: [
    {
      'OrConditions?': [
        'UserSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an <code>OR</code> condition.',
        ],
      ],
      'AndConditions?': [
        'UserSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an <code>AND</code> condition. ',
        ],
      ],
      'StringCondition?': [
        'StringConditionSchema',
        '&',
        ['unknown', '@', 'A leaf node condition which can be used to specify a string condition.'],
      ],
      'HierarchyGroupCondition?': [
        'HierarchyGroupConditionSchema',
        '&',
        [
          'unknown',
          '@',
          'A leaf node condition which can be used to specify a hierarchy group condition.',
        ],
      ],
    },
    '@',
    '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  ],
  UserSearchConditionListSchema: 'UserSearchCriteriaSchema[]',
}).export().UserSearchConditionListSchema

export type UserSearchConditionListSchema = typeof UserSearchConditionListSchema.infer

export const UserSearchCriteriaSchema = scope({
  StringConditionSchema: StringConditionSchema,
  HierarchyGroupConditionSchema: HierarchyGroupConditionSchema,
  UserSearchCriteriaSchema: [
    {
      'OrConditions?': [
        'UserSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an <code>OR</code> condition.',
        ],
      ],
      'AndConditions?': [
        'UserSearchConditionListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of conditions which would be applied together with an <code>AND</code> condition. ',
        ],
      ],
      'StringCondition?': [
        'StringConditionSchema',
        '&',
        ['unknown', '@', 'A leaf node condition which can be used to specify a string condition.'],
      ],
      'HierarchyGroupCondition?': [
        'HierarchyGroupConditionSchema',
        '&',
        [
          'unknown',
          '@',
          'A leaf node condition which can be used to specify a hierarchy group condition.',
        ],
      ],
    },
    '@',
    '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  ],
  UserSearchConditionListSchema: 'UserSearchCriteriaSchema[]',
}).export().UserSearchCriteriaSchema

export type UserSearchCriteriaSchema = typeof UserSearchCriteriaSchema.infer

export const VocabularySummarySchema = type({
  Name: type(VocabularyNameSchema).and(
    type('unknown').describe('A unique name of the custom vocabulary.'),
  ),
  Id: type(VocabularyIdSchema).and(
    type('unknown').describe('The identifier of the custom vocabulary.'),
  ),
  Arn: type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom vocabulary.'),
  ),
  LanguageCode: type(VocabularyLanguageCodeSchema).and(
    type('unknown').describe(
      'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
    ),
  ),
  State: type(VocabularyStateSchema).and(
    type('unknown').describe('The current state of the custom vocabulary.'),
  ),
  LastModifiedTime: type(VocabularyLastModifiedTimeSchema).and(
    type('unknown').describe('The timestamp when the custom vocabulary was last modified.'),
  ),
  'FailureReason?': type(VocabularyFailureReasonSchema).and(
    type('unknown').describe('The reason why the custom vocabulary was not created.'),
  ),
}).describe('Contains summary information about the custom vocabulary.')

export type VocabularySummarySchema = typeof VocabularySummarySchema.infer

export const VocabularySummaryListSchema = type(VocabularySummarySchema).array()

export type VocabularySummaryListSchema = typeof VocabularySummaryListSchema.infer

export const SearchVocabulariesResponseSchema = type({
  'VocabularySummaryList?': type(VocabularySummaryListSchema).and(
    type('unknown').describe('The list of the available custom vocabularies.'),
  ),
  'NextToken?': type(VocabularyNextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type SearchVocabulariesResponseSchema = typeof SearchVocabulariesResponseSchema.infer

export const StartChatContactResponseSchema = type({
  'ContactId?': type(ContactIdSchema).and(
    type('unknown').describe('The identifier of this contact within the Amazon Connect instance. '),
  ),
  'ParticipantId?': type(ParticipantIdSchema).and(
    type('unknown').describe(
      'The identifier for a chat participant. The participantId for a chat participant is the same throughout the chat lifecycle.',
    ),
  ),
  'ParticipantToken?': type(ParticipantTokenSchema).and(
    type('unknown').describe(
      'The token used by the chat participant to call <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a>. The participant token is valid for the lifetime of a chat participant.',
    ),
  ),
  'ContinuedFromContactId?': type(ContactIdSchema).and(
    type('unknown').describe(
      'The contactId from which a persistent chat session is started. This field is populated only for persistent chats.',
    ),
  ),
})

export type StartChatContactResponseSchema = typeof StartChatContactResponseSchema.infer

export const ChatContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ChatContentTypeSchema = typeof ChatContentTypeSchema.infer

export const ChatContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type ChatContentSchema = typeof ChatContentSchema.infer

export const SupportedMessagingContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SupportedMessagingContentTypeSchema = typeof SupportedMessagingContentTypeSchema.infer

export const RehydrationTypeSchema = type("'ENTIRE_PAST_SESSION' | 'FROM_SEGMENT'")

export type RehydrationTypeSchema = typeof RehydrationTypeSchema.infer

export const StartContactRecordingResponseSchema = type({})

export type StartContactRecordingResponseSchema = typeof StartContactRecordingResponseSchema.infer

export const VoiceRecordingTrackSchema = type("'FROM_AGENT' | 'TO_AGENT' | 'ALL'")

export type VoiceRecordingTrackSchema = typeof VoiceRecordingTrackSchema.infer

export const StreamingIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type StreamingIdSchema = typeof StreamingIdSchema.infer

export const StartContactStreamingResponseSchema = type({
  StreamingId: type(StreamingIdSchema).and(
    type('unknown').describe('The identifier of the streaming configuration enabled. '),
  ),
})

export type StartContactStreamingResponseSchema = typeof StartContactStreamingResponseSchema.infer

export const ChatStreamingEndpointARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))

export type ChatStreamingEndpointARNSchema = typeof ChatStreamingEndpointARNSchema.infer

export const StartOutboundVoiceContactResponseSchema = type({
  'ContactId?': type(ContactIdSchema).and(
    type('unknown').describe('The identifier of this contact within the Amazon Connect instance.'),
  ),
})

export type StartOutboundVoiceContactResponseSchema =
  typeof StartOutboundVoiceContactResponseSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const DestinationNotAllowedExceptionSchema = type('unknown')

export type DestinationNotAllowedExceptionSchema = typeof DestinationNotAllowedExceptionSchema.infer

export const OutboundContactNotPermittedExceptionSchema = type('unknown')

export type OutboundContactNotPermittedExceptionSchema =
  typeof OutboundContactNotPermittedExceptionSchema.infer

export const StartTaskContactResponseSchema = type({
  'ContactId?': type(ContactIdSchema).and(
    type('unknown').describe('The identifier of this contact within the Amazon Connect instance.'),
  ),
})

export type StartTaskContactResponseSchema = typeof StartTaskContactResponseSchema.infer

export const StopContactResponseSchema = type({})

export type StopContactResponseSchema = typeof StopContactResponseSchema.infer

export const ContactNotFoundExceptionSchema = type('unknown')

export type ContactNotFoundExceptionSchema = typeof ContactNotFoundExceptionSchema.infer

export const StopContactRecordingResponseSchema = type({})

export type StopContactRecordingResponseSchema = typeof StopContactRecordingResponseSchema.infer

export const StopContactStreamingResponseSchema = type({})

export type StopContactStreamingResponseSchema = typeof StopContactStreamingResponseSchema.infer

export const SuspendContactRecordingResponseSchema = type({})

export type SuspendContactRecordingResponseSchema =
  typeof SuspendContactRecordingResponseSchema.infer

export const TransferContactResponseSchema = type({
  'ContactId?': type(ContactIdSchema).and(
    type('unknown').describe('The identifier of the contact in this instance of Amazon Connect. '),
  ),
  'ContactArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact.'),
  ),
})

export type TransferContactResponseSchema = typeof TransferContactResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const UpdateContactResponseSchema = type({})

export type UpdateContactResponseSchema = typeof UpdateContactResponseSchema.infer

export const UpdateContactAttributesResponseSchema = type({})

export type UpdateContactAttributesResponseSchema =
  typeof UpdateContactAttributesResponseSchema.infer

export const UpdateContactFlowContentResponseSchema = type({})

export type UpdateContactFlowContentResponseSchema =
  typeof UpdateContactFlowContentResponseSchema.infer

export const UpdateContactFlowMetadataResponseSchema = type({})

export type UpdateContactFlowMetadataResponseSchema =
  typeof UpdateContactFlowMetadataResponseSchema.infer

export const UpdateContactFlowModuleContentResponseSchema = type({})

export type UpdateContactFlowModuleContentResponseSchema =
  typeof UpdateContactFlowModuleContentResponseSchema.infer

export const UpdateContactFlowModuleMetadataResponseSchema = type({})

export type UpdateContactFlowModuleMetadataResponseSchema =
  typeof UpdateContactFlowModuleMetadataResponseSchema.infer

export const UpdateContactFlowNameResponseSchema = type({})

export type UpdateContactFlowNameResponseSchema = typeof UpdateContactFlowNameResponseSchema.infer

export const UpdateContactScheduleResponseSchema = type({})

export type UpdateContactScheduleResponseSchema = typeof UpdateContactScheduleResponseSchema.infer

export const UpdateParticipantRoleConfigResponseSchema = type({})

export type UpdateParticipantRoleConfigResponseSchema =
  typeof UpdateParticipantRoleConfigResponseSchema.infer

export const TimerEligibleParticipantRolesSchema = type("'CUSTOMER' | 'AGENT'")

export type TimerEligibleParticipantRolesSchema = typeof TimerEligibleParticipantRolesSchema.infer

export const ParticipantTimerTypeSchema = type("'IDLE' | 'DISCONNECT_NONCUSTOMER'")

export type ParticipantTimerTypeSchema = typeof ParticipantTimerTypeSchema.infer

export const ParticipantTimerActionSchema = type("'Unset'")

export type ParticipantTimerActionSchema = typeof ParticipantTimerActionSchema.infer

export const ParticipantTimerDurationInMinutesSchema = type(
  'number.integer >= 2 & number.integer <= 480',
)

export type ParticipantTimerDurationInMinutesSchema =
  typeof ParticipantTimerDurationInMinutesSchema.infer

export const ParticipantTimerValueSchema = type({
  'ParticipantTimerAction?': type(ParticipantTimerActionSchema).and(
    type('unknown').describe(
      'The timer action. Currently only one value is allowed: <code>Unset</code>. It deletes a timer.',
    ),
  ),
  'ParticipantTimerDurationInMinutes?': type(ParticipantTimerDurationInMinutesSchema).and(
    type('unknown').describe('The duration of a timer, in minutes. '),
  ),
}).describe(
  '<p>The value of the timer. Either the timer action (<code>Unset</code> to delete the timer), or the duration of the timer in minutes. Only one value can be set.</p> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
)

export type ParticipantTimerValueSchema = typeof ParticipantTimerValueSchema.infer

export const ParticipantTimerConfigurationSchema = type({
  ParticipantRole: type(TimerEligibleParticipantRolesSchema).and(
    type('unknown').describe('The role of the participant in the chat conversation.'),
  ),
  TimerType: type(ParticipantTimerTypeSchema).and(
    type('unknown').describe(
      'The type of timer. <code>IDLE</code> indicates the timer applies for considering a human chat participant as idle. <code>DISCONNECT_NONCUSTOMER</code> indicates the timer applies to automatically disconnecting a chat participant due to idleness.',
    ),
  ),
  TimerValue: type(ParticipantTimerValueSchema).and(
    type('unknown').describe(
      'The value of the timer. Either the timer action (Unset to delete the timer), or the duration of the timer in minutes. Only one value can be set.',
    ),
  ),
}).describe(
  '<p>Configuration information for the timer. After the timer configuration is set, it persists for the duration of the chat. It persists across new contacts in the chain, for example, transfer contacts.</p> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
)

export type ParticipantTimerConfigurationSchema = typeof ParticipantTimerConfigurationSchema.infer

export const ParticipantTimerConfigListSchema = type(
  type(ParticipantTimerConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 6'))

export type ParticipantTimerConfigListSchema = typeof ParticipantTimerConfigListSchema.infer

export const ChatParticipantRoleConfigSchema = type({
  ParticipantTimerConfigList: type(ParticipantTimerConfigListSchema).and(
    type('unknown').describe(
      'A list of participant timers. You can specify any unique combination of role and timer type. Duplicate entries error out the request with a 400.',
    ),
  ),
}).describe('Configuration information for the chat participant role.')

export type ChatParticipantRoleConfigSchema = typeof ChatParticipantRoleConfigSchema.infer

export const UpdatePhoneNumberResponseSchema = type({
  'PhoneNumberId?': type(PhoneNumberIdSchema).and(
    type('unknown').describe('A unique identifier for the phone number.'),
  ),
  'PhoneNumberArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the phone number.'),
  ),
})

export type UpdatePhoneNumberResponseSchema = typeof UpdatePhoneNumberResponseSchema.infer

export const UpdateTaskTemplateResponseSchema = type({
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  'Id?': type(TaskTemplateIdSchema).and(
    type('unknown').describe('The identifier of the task template resource.'),
  ),
  'Arn?': type(TaskTemplateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the task template resource.'),
  ),
  'Name?': type(TaskTemplateNameSchema).and(
    type('unknown').describe('The name of the task template.'),
  ),
  'Description?': type(TaskTemplateDescriptionSchema).and(
    type('unknown').describe('The description of the task template.'),
  ),
  'ContactFlowId?': type(ContactFlowIdSchema).and(
    type('unknown').describe(
      'The identifier of the flow that runs by default when a task is created by referencing this template.',
    ),
  ),
  'Constraints?': type(TaskTemplateConstraintsSchema).and(
    type('unknown').describe('Constraints that are applicable to the fields listed.'),
  ),
  'Defaults?': type(TaskTemplateDefaultsSchema).and(
    type('unknown').describe(
      'The default values for fields when a task is created by referencing this template.',
    ),
  ),
  'Fields?': type(TaskTemplateFieldsSchema).and(
    type('unknown').describe('Fields that are part of the template.'),
  ),
  'Status?': type(TaskTemplateStatusSchema).and(
    type('unknown').describe(
      'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
    ),
  ),
  'LastModifiedTime?': type(Timestamp2Schema).and(
    type('unknown').describe('The timestamp when the task template was last modified.'),
  ),
  'CreatedTime?': type(Timestamp2Schema).and(
    type('unknown').describe('The timestamp when the task template was created.'),
  ),
})

export type UpdateTaskTemplateResponseSchema = typeof UpdateTaskTemplateResponseSchema.infer

export const UpdateTrafficDistributionResponseSchema = type({})

export type UpdateTrafficDistributionResponseSchema =
  typeof UpdateTrafficDistributionResponseSchema.infer

export const HierarchyLevelUpdateSchema = type({
  Name: type(HierarchyLevelNameSchema).and(
    type('unknown').describe(
      'The name of the user hierarchy level. Must not be more than 50 characters.',
    ),
  ),
}).describe('Contains information about the hierarchy level to update.')

export type HierarchyLevelUpdateSchema = typeof HierarchyLevelUpdateSchema.infer

export const AgentStatusTypesSchema = type(type(AgentStatusTypeSchema).array()).and(
  type('unknown[] <= 3'),
)

export type AgentStatusTypesSchema = typeof AgentStatusTypesSchema.infer

export const AllowedMonitorCapabilitiesSchema = type(type(MonitorCapabilitySchema).array()).and(
  type('unknown[] <= 2'),
)

export type AllowedMonitorCapabilitiesSchema = typeof AllowedMonitorCapabilitiesSchema.infer

export const AnswerMachineDetectionConfigSchema = type({
  'EnableAnswerMachineDetection?': type(BooleanSchema).and(
    type('unknown').describe(
      'The flag to indicate if answer machine detection analysis needs to be performed for a voice call. If set to <code>true</code>, <code>TrafficType</code> must be set as <code>CAMPAIGN</code>. ',
    ),
  ),
  'AwaitAnswerMachinePrompt?': type(BooleanSchema).and(
    type('unknown').describe('Wait for the answering machine prompt.'),
  ),
}).describe('Configuration of the answering machine detection.')

export type AnswerMachineDetectionConfigSchema = typeof AnswerMachineDetectionConfigSchema.infer

export const AssociateApprovedOriginRequestSchema = type({
  Origin: type(OriginSchema).and(type('unknown').describe('The domain to add to your allow list.')),
})

export type AssociateApprovedOriginRequestSchema = typeof AssociateApprovedOriginRequestSchema.infer

export const AssociateBotRequestSchema = type({
  'LexBot?': LexBotSchema,
  'LexV2Bot?': type(LexV2BotSchema).and(
    type('unknown').describe('The Amazon Lex V2 bot to associate with the instance.'),
  ),
})

export type AssociateBotRequestSchema = typeof AssociateBotRequestSchema.infer

export const AssociateDefaultVocabularyRequestSchema = type({
  'VocabularyId?': type(VocabularyIdSchema).and(
    type('unknown').describe(
      'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
    ),
  ),
})

export type AssociateDefaultVocabularyRequestSchema =
  typeof AssociateDefaultVocabularyRequestSchema.infer

export const InstanceStorageResourceTypeSchema = type(
  "'CHAT_TRANSCRIPTS' | 'CALL_RECORDINGS' | 'SCHEDULED_REPORTS' | 'MEDIA_STREAMS' | 'CONTACT_TRACE_RECORDS' | 'AGENT_EVENTS' | 'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS' | 'ATTACHMENTS' | 'CONTACT_EVALUATIONS'",
)

export type InstanceStorageResourceTypeSchema = typeof InstanceStorageResourceTypeSchema.infer

export const AssociateInstanceStorageConfigRequestSchema = type({
  ResourceType: type(InstanceStorageResourceTypeSchema).and(
    type('unknown').describe('A valid resource type.'),
  ),
  StorageConfig: type(InstanceStorageConfigSchema).and(
    type('unknown').describe('A valid storage type.'),
  ),
})

export type AssociateInstanceStorageConfigRequestSchema =
  typeof AssociateInstanceStorageConfigRequestSchema.infer

export const AssociateLambdaFunctionRequestSchema = type({
  FunctionArn: type(FunctionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
    ),
  ),
})

export type AssociateLambdaFunctionRequestSchema = typeof AssociateLambdaFunctionRequestSchema.infer

export const AssociateLexBotRequestSchema = type({
  LexBot: type(LexBotSchema).and(
    type('unknown').describe('The Amazon Lex bot to associate with the instance.'),
  ),
})

export type AssociateLexBotRequestSchema = typeof AssociateLexBotRequestSchema.infer

export const AssociatePhoneNumberContactFlowRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  ContactFlowId: type(ContactFlowIdSchema).and(
    type('unknown').describe('The identifier of the flow.'),
  ),
})

export type AssociatePhoneNumberContactFlowRequestSchema =
  typeof AssociatePhoneNumberContactFlowRequestSchema.infer

export const QuickConnectsListSchema = type(type(QuickConnectIdSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type QuickConnectsListSchema = typeof QuickConnectsListSchema.infer

export const AssociateQueueQuickConnectsRequestSchema = type({
  QuickConnectIds: type(QuickConnectsListSchema).and(
    type('unknown').describe('The quick connects to associate with this queue.'),
  ),
})

export type AssociateQueueQuickConnectsRequestSchema =
  typeof AssociateQueueQuickConnectsRequestSchema.infer

export const RoutingProfileQueueConfigListSchema = type(
  type(RoutingProfileQueueConfigSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type RoutingProfileQueueConfigListSchema = typeof RoutingProfileQueueConfigListSchema.infer

export const AssociateRoutingProfileQueuesRequestSchema = type({
  QueueConfigs: type(RoutingProfileQueueConfigListSchema).and(
    type('unknown').describe('The queues to associate with this routing profile.'),
  ),
})

export type AssociateRoutingProfileQueuesRequestSchema =
  typeof AssociateRoutingProfileQueuesRequestSchema.infer

export const AssociateSecurityKeyRequestSchema = type({
  Key: type(PEMSchema).and(type('unknown').describe('A valid security key in PEM format.')),
})

export type AssociateSecurityKeyRequestSchema = typeof AssociateSecurityKeyRequestSchema.infer

export const AttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32767 || ctx.mustBe('at most 32767 characters'))

export type AttributeNameSchema = typeof AttributeNameSchema.infer

export const CampaignIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type CampaignIdSchema = typeof CampaignIdSchema.infer

export const ChatDurationInMinutesSchema = type('number.integer >= 60 & number.integer <= 10080')

export type ChatDurationInMinutesSchema = typeof ChatDurationInMinutesSchema.infer

export const ChatMessageSchema = type({
  ContentType: type(ChatContentTypeSchema).and(
    type('unknown').describe(
      'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
    ),
  ),
  Content: type(ChatContentSchema).and(
    type('unknown').describe(
      '<p>The content of the chat message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
    ),
  ),
}).describe('A chat message.')

export type ChatMessageSchema = typeof ChatMessageSchema.infer

export const ChatStreamingConfigurationSchema = type({
  StreamingEndpointArn: type(ChatStreamingEndpointARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the standard Amazon SNS topic. The Amazon Resource Name (ARN) of the streaming endpoint that is used to publish real-time message streaming for chat conversations.',
    ),
  ),
}).describe('The streaming configuration, such as the Amazon SNS streaming endpoint.')

export type ChatStreamingConfigurationSchema = typeof ChatStreamingConfigurationSchema.infer

export const ClientTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
)

export type ClientTokenSchema = typeof ClientTokenSchema.infer

export const ClaimPhoneNumberRequestSchema = type({
  TargetArn: type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
    ),
  ),
  PhoneNumber: type(PhoneNumberSchema).and(
    type('unknown').describe(
      'The phone number you want to claim. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
    ),
  ),
  'PhoneNumberDescription?': type(PhoneNumberDescriptionSchema).and(
    type('unknown').describe('The description of the phone number.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p> <p>Pattern: <code>^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$</code> </p>',
    ),
  ),
})

export type ClaimPhoneNumberRequestSchema = typeof ClaimPhoneNumberRequestSchema.infer

export const ContactFlowTypesSchema = type(type(ContactFlowTypeSchema).array()).and(
  type('unknown[] <= 10'),
)

export type ContactFlowTypesSchema = typeof ContactFlowTypesSchema.infer

export const CreateAgentStatusRequestSchema = type({
  Name: type(AgentStatusNameSchema).and(type('unknown').describe('The name of the status.')),
  'Description?': type(AgentStatusDescriptionSchema).and(
    type('unknown').describe('The description of the status.'),
  ),
  State: type(AgentStatusStateSchema).and(type('unknown').describe('The state of the status.')),
  'DisplayOrder?': type(AgentStatusOrderNumberSchema).and(
    type('unknown').describe('The display order of the status.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateAgentStatusRequestSchema = typeof CreateAgentStatusRequestSchema.infer

export const CreateContactFlowModuleRequestSchema = type({
  Name: type(ContactFlowModuleNameSchema).and(
    type('unknown').describe('The name of the flow module.'),
  ),
  'Description?': type(ContactFlowModuleDescriptionSchema).and(
    type('unknown').describe('The description of the flow module. '),
  ),
  Content: type(ContactFlowModuleContentSchema).and(
    type('unknown').describe('The content of the flow module.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type CreateContactFlowModuleRequestSchema = typeof CreateContactFlowModuleRequestSchema.infer

export const CreateContactFlowRequestSchema = type({
  Name: type(ContactFlowNameSchema).and(type('unknown').describe('The name of the flow.')),
  Type: type(ContactFlowTypeSchema).and(
    type('unknown').describe(
      'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
    ),
  ),
  'Description?': type(ContactFlowDescriptionSchema).and(
    type('unknown').describe('The description of the flow. '),
  ),
  Content: type(ContactFlowContentSchema).and(
    type('unknown').describe('The content of the flow. '),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateContactFlowRequestSchema = typeof CreateContactFlowRequestSchema.infer

export const CreateHoursOfOperationRequestSchema = type({
  Name: type(CommonNameLength127Schema).and(
    type('unknown').describe('The name of the hours of operation.'),
  ),
  'Description?': type(HoursOfOperationDescriptionSchema).and(
    type('unknown').describe('The description of the hours of operation.'),
  ),
  TimeZone: type(TimeZoneSchema).and(
    type('unknown').describe('The time zone of the hours of operation.'),
  ),
  Config: type(HoursOfOperationConfigListSchema).and(
    type('unknown').describe(
      'Configuration information for the hours of operation: day, start time, and end time.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateHoursOfOperationRequestSchema = typeof CreateHoursOfOperationRequestSchema.infer

export const DirectoryIdSchema = type('string')
  .and(/^d-[0-9a-f]{10}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type DirectoryIdSchema = typeof DirectoryIdSchema.infer

export const CreateInstanceRequestSchema = type({
  'ClientToken?': type(ClientTokenSchema).and(type('unknown').describe('The idempotency token.')),
  IdentityManagementType: type(DirectoryTypeSchema).and(
    type('unknown').describe('The type of identity management for your Amazon Connect users.'),
  ),
  'InstanceAlias?': type(DirectoryAliasSchema).and(
    type('unknown').describe('The name for your instance.'),
  ),
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier for the directory.'),
  ),
  InboundCallsEnabled: type(InboundCallsEnabledSchema).and(
    type('unknown').describe('Your contact center handles incoming contacts.'),
  ),
  OutboundCallsEnabled: type(OutboundCallsEnabledSchema).and(
    type('unknown').describe('Your contact center allows outbound calls.'),
  ),
})

export type CreateInstanceRequestSchema = typeof CreateInstanceRequestSchema.infer

export const CreateIntegrationAssociationRequestSchema = type({
  IntegrationType: type(IntegrationTypeSchema).and(
    type('unknown').describe('The type of information to be ingested.'),
  ),
  IntegrationArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
    ),
  ),
  'SourceApplicationUrl?': type(URISchema).and(
    type('unknown').describe(
      'The URL for the external application. This field is only required for the EVENT integration type.',
    ),
  ),
  'SourceApplicationName?': type(SourceApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the external application. This field is only required for the EVENT integration type.',
    ),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'The type of the data source. This field is only required for the EVENT integration type.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateIntegrationAssociationRequestSchema =
  typeof CreateIntegrationAssociationRequestSchema.infer

export const ParticipantDetailsToAddSchema = type({
  'ParticipantRole?': type(ParticipantRoleSchema).and(
    type('unknown').describe('The role of the participant being added.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The display name of the participant.'),
  ),
}).describe('The details to add for the participant.')

export type ParticipantDetailsToAddSchema = typeof ParticipantDetailsToAddSchema.infer

export const CreateParticipantRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance. ',
    ),
  ),
  ContactId: type(ContactIdSchema).and(
    type('unknown').describe(
      'The identifier of the contact in this instance of Amazon Connect. Only contacts in the CHAT channel are supported.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  ParticipantDetails: type(ParticipantDetailsToAddSchema).and(
    type('unknown').describe(
      '<p>Information identifying the participant.</p> <important> <p>The only Valid value for <code>ParticipantRole</code> is <code>CUSTOM_BOT</code>. </p> <p> <code>DisplayName</code> is <b>Required</b>.</p> </important>',
    ),
  ),
})

export type CreateParticipantRequestSchema = typeof CreateParticipantRequestSchema.infer

export const CreateQueueRequestSchema = type({
  Name: type(CommonNameLength127Schema).and(type('unknown').describe('The name of the queue.')),
  'Description?': type(QueueDescriptionSchema).and(
    type('unknown').describe('The description of the queue.'),
  ),
  'OutboundCallerConfig?': type(OutboundCallerConfigSchema).and(
    type('unknown').describe('The outbound caller ID name, number, and outbound whisper flow.'),
  ),
  HoursOfOperationId: type(HoursOfOperationIdSchema).and(
    type('unknown').describe('The identifier for the hours of operation.'),
  ),
  'MaxContacts?': type(QueueMaxContactsSchema).and(
    type('unknown').describe(
      'The maximum number of contacts that can be in the queue before it is considered full.',
    ),
  ),
  'QuickConnectIds?': type(QuickConnectsListSchema).and(
    type('unknown').describe('The quick connects available to agents who are working the queue.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateQueueRequestSchema = typeof CreateQueueRequestSchema.infer

export const CreateQuickConnectRequestSchema = type({
  Name: type(QuickConnectNameSchema).and(
    type('unknown').describe('The name of the quick connect.'),
  ),
  'Description?': type(QuickConnectDescriptionSchema).and(
    type('unknown').describe('The description of the quick connect.'),
  ),
  QuickConnectConfig: type(QuickConnectConfigSchema).and(
    type('unknown').describe('Configuration settings for the quick connect.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateQuickConnectRequestSchema = typeof CreateQuickConnectRequestSchema.infer

export const CreateRoutingProfileRequestSchema = type({
  Name: type(RoutingProfileNameSchema).and(
    type('unknown').describe(
      'The name of the routing profile. Must not be more than 127 characters.',
    ),
  ),
  Description: type(RoutingProfileDescriptionSchema).and(
    type('unknown').describe(
      'Description of the routing profile. Must not be more than 250 characters.',
    ),
  ),
  DefaultOutboundQueueId: type(QueueIdSchema).and(
    type('unknown').describe('The default outbound queue for the routing profile.'),
  ),
  'QueueConfigs?': type(RoutingProfileQueueConfigListSchema).and(
    type('unknown').describe(
      '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
    ),
  ),
  MediaConcurrencies: type(MediaConcurrenciesSchema).and(
    type('unknown').describe(
      'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateRoutingProfileRequestSchema = typeof CreateRoutingProfileRequestSchema.infer

export const CreateRuleRequestSchema = type({
  Name: type(RuleNameSchema).and(type('unknown').describe('A unique name for the rule.')),
  TriggerEventSource: type(RuleTriggerEventSourceSchema).and(
    type('unknown').describe('The event source to trigger the rule.'),
  ),
  Function: type(RuleFunctionSchema).and(type('unknown').describe('The conditions of the rule.')),
  Actions: type(RuleActionsSchema).and(
    type('unknown').describe('A list of actions to be run when the rule is triggered.'),
  ),
  PublishStatus: type(RulePublishStatusSchema).and(
    type('unknown').describe('The publish status of the rule.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type CreateRuleRequestSchema = typeof CreateRuleRequestSchema.infer

export const CreateSecurityProfileNameSchema = type('string')
  .and(/^[ a-zA-Z0-9_@-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type CreateSecurityProfileNameSchema = typeof CreateSecurityProfileNameSchema.infer

export const CreateSecurityProfileRequestSchema = type({
  SecurityProfileName: type(CreateSecurityProfileNameSchema).and(
    type('unknown').describe('The name of the security profile.'),
  ),
  'Description?': type(SecurityProfileDescriptionSchema).and(
    type('unknown').describe('The description of the security profile.'),
  ),
  'Permissions?': type(PermissionsListSchema).and(
    type('unknown').describe(
      'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'AllowedAccessControlTags?': type(AllowedAccessControlTagsSchema).and(
    type('unknown').describe(
      'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
    ),
  ),
  'TagRestrictedResources?': type(TagRestrictedResourceListSchema).and(
    type('unknown').describe(
      'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
    ),
  ),
})

export type CreateSecurityProfileRequestSchema = typeof CreateSecurityProfileRequestSchema.infer

export const CreateTaskTemplateRequestSchema = type({
  Name: type(TaskTemplateNameSchema).and(
    type('unknown').describe('The name of the task template.'),
  ),
  'Description?': type(TaskTemplateDescriptionSchema).and(
    type('unknown').describe('The description of the task template.'),
  ),
  'ContactFlowId?': type(ContactFlowIdSchema).and(
    type('unknown').describe(
      'The identifier of the flow that runs by default when a task is created by referencing this template.',
    ),
  ),
  'Constraints?': type(TaskTemplateConstraintsSchema).and(
    type('unknown').describe('Constraints that are applicable to the fields listed.'),
  ),
  'Defaults?': type(TaskTemplateDefaultsSchema).and(
    type('unknown').describe(
      'The default values for fields when a task is created by referencing this template.',
    ),
  ),
  'Status?': type(TaskTemplateStatusSchema).and(
    type('unknown').describe(
      'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
    ),
  ),
  Fields: type(TaskTemplateFieldsSchema).and(
    type('unknown').describe('Fields that are part of the template.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type CreateTaskTemplateRequestSchema = typeof CreateTaskTemplateRequestSchema.infer

export const InstanceIdOrArnSchema = type('string')
  .and(
    /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type InstanceIdOrArnSchema = typeof InstanceIdOrArnSchema.infer

export const CreateTrafficDistributionGroupRequestSchema = type({
  Name: type(Name128Schema).and(
    type('unknown').describe('The name for the traffic distribution group. '),
  ),
  'Description?': type(Description250Schema).and(
    type('unknown').describe('A description for the traffic distribution group.'),
  ),
  InstanceId: type(InstanceIdOrArnSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance that has been replicated. You can find the <code>instanceId</code> in the ARN of the instance.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateTrafficDistributionGroupRequestSchema =
  typeof CreateTrafficDistributionGroupRequestSchema.infer

export const CreateUseCaseRequestSchema = type({
  UseCaseType: type(UseCaseTypeSchema).and(
    type('unknown').describe(
      'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateUseCaseRequestSchema = typeof CreateUseCaseRequestSchema.infer

export const CreateUserHierarchyGroupRequestSchema = type({
  Name: type(HierarchyGroupNameSchema).and(
    type('unknown').describe(
      'The name of the user hierarchy group. Must not be more than 100 characters.',
    ),
  ),
  'ParentGroupId?': type(HierarchyGroupIdSchema).and(
    type('unknown').describe(
      'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateUserHierarchyGroupRequestSchema =
  typeof CreateUserHierarchyGroupRequestSchema.infer

export const PasswordSchema = type('string').and(
  /\/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\S]{8,64}$\//,
)

export type PasswordSchema = typeof PasswordSchema.infer

export const CreateUserRequestSchema = type({
  Username: type(AgentUsernameSchema).and(
    type('unknown').describe(
      'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
    ),
  ),
  'Password?': type(PasswordSchema).and(
    type('unknown').describe(
      'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
    ),
  ),
  'IdentityInfo?': type(UserIdentityInfoSchema).and(
    type('unknown').describe('The information about the identity of the user.'),
  ),
  PhoneConfig: type(UserPhoneConfigSchema).and(
    type('unknown').describe('The phone settings for the user.'),
  ),
  'DirectoryUserId?': type(DirectoryUserIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
    ),
  ),
  SecurityProfileIds: type(SecurityProfileIdsSchema).and(
    type('unknown').describe('The identifier of the security profile for the user.'),
  ),
  RoutingProfileId: type(RoutingProfileIdSchema).and(
    type('unknown').describe('The identifier of the routing profile for the user.'),
  ),
  'HierarchyGroupId?': type(HierarchyGroupIdSchema).and(
    type('unknown').describe('The identifier of the hierarchy group for the user.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateUserRequestSchema = typeof CreateUserRequestSchema.infer

export const CreateVocabularyRequestSchema = type({
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. If a create request is received more than once with same client token, subsequent requests return the previous response without creating a vocabulary again.',
    ),
  ),
  VocabularyName: type(VocabularyNameSchema).and(
    type('unknown').describe('A unique name of the custom vocabulary.'),
  ),
  LanguageCode: type(VocabularyLanguageCodeSchema).and(
    type('unknown').describe(
      'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
    ),
  ),
  Content: type(VocabularyContentSchema).and(
    type('unknown').describe(
      'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. The size limit is 50KB. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type CreateVocabularyRequestSchema = typeof CreateVocabularyRequestSchema.infer

export const CurrentMetricSortCriteriaMaxOneSchema = type(
  type(CurrentMetricSortCriteriaSchema).array(),
).and(type('0 <= unknown[] <= 1'))

export type CurrentMetricSortCriteriaMaxOneSchema =
  typeof CurrentMetricSortCriteriaMaxOneSchema.infer

export const CurrentMetricsSchema = type(CurrentMetricSchema).array()

export type CurrentMetricsSchema = typeof CurrentMetricsSchema.infer

export const DeleteContactFlowModuleRequestSchema = type({})

export type DeleteContactFlowModuleRequestSchema = typeof DeleteContactFlowModuleRequestSchema.infer

export const DeleteContactFlowRequestSchema = type({})

export type DeleteContactFlowRequestSchema = typeof DeleteContactFlowRequestSchema.infer

export const DeleteHoursOfOperationRequestSchema = type({})

export type DeleteHoursOfOperationRequestSchema = typeof DeleteHoursOfOperationRequestSchema.infer

export const DeleteInstanceRequestSchema = type({})

export type DeleteInstanceRequestSchema = typeof DeleteInstanceRequestSchema.infer

export const DeleteIntegrationAssociationRequestSchema = type({})

export type DeleteIntegrationAssociationRequestSchema =
  typeof DeleteIntegrationAssociationRequestSchema.infer

export const DeleteQuickConnectRequestSchema = type({})

export type DeleteQuickConnectRequestSchema = typeof DeleteQuickConnectRequestSchema.infer

export const DeleteRuleRequestSchema = type({})

export type DeleteRuleRequestSchema = typeof DeleteRuleRequestSchema.infer

export const DeleteSecurityProfileRequestSchema = type({})

export type DeleteSecurityProfileRequestSchema = typeof DeleteSecurityProfileRequestSchema.infer

export const DeleteTaskTemplateRequestSchema = type({})

export type DeleteTaskTemplateRequestSchema = typeof DeleteTaskTemplateRequestSchema.infer

export const TrafficDistributionGroupIdOrArnSchema = type('string').and(
  /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
)

export type TrafficDistributionGroupIdOrArnSchema =
  typeof TrafficDistributionGroupIdOrArnSchema.infer

export const DeleteTrafficDistributionGroupRequestSchema = type({})

export type DeleteTrafficDistributionGroupRequestSchema =
  typeof DeleteTrafficDistributionGroupRequestSchema.infer

export const DeleteUseCaseRequestSchema = type({})

export type DeleteUseCaseRequestSchema = typeof DeleteUseCaseRequestSchema.infer

export const DeleteUserHierarchyGroupRequestSchema = type({})

export type DeleteUserHierarchyGroupRequestSchema =
  typeof DeleteUserHierarchyGroupRequestSchema.infer

export const DeleteUserRequestSchema = type({})

export type DeleteUserRequestSchema = typeof DeleteUserRequestSchema.infer

export const DeleteVocabularyRequestSchema = type({})

export type DeleteVocabularyRequestSchema = typeof DeleteVocabularyRequestSchema.infer

export const DescribeAgentStatusRequestSchema = type({})

export type DescribeAgentStatusRequestSchema = typeof DescribeAgentStatusRequestSchema.infer

export const DescribeContactFlowModuleRequestSchema = type({})

export type DescribeContactFlowModuleRequestSchema =
  typeof DescribeContactFlowModuleRequestSchema.infer

export const DescribeContactFlowRequestSchema = type({})

export type DescribeContactFlowRequestSchema = typeof DescribeContactFlowRequestSchema.infer

export const DescribeContactRequestSchema = type({})

export type DescribeContactRequestSchema = typeof DescribeContactRequestSchema.infer

export const DescribeHoursOfOperationRequestSchema = type({})

export type DescribeHoursOfOperationRequestSchema =
  typeof DescribeHoursOfOperationRequestSchema.infer

export const DescribeInstanceAttributeRequestSchema = type({})

export type DescribeInstanceAttributeRequestSchema =
  typeof DescribeInstanceAttributeRequestSchema.infer

export const DescribeInstanceRequestSchema = type({})

export type DescribeInstanceRequestSchema = typeof DescribeInstanceRequestSchema.infer

export const DescribeInstanceStorageConfigRequestSchema = type({})

export type DescribeInstanceStorageConfigRequestSchema =
  typeof DescribeInstanceStorageConfigRequestSchema.infer

export const DescribePhoneNumberRequestSchema = type({})

export type DescribePhoneNumberRequestSchema = typeof DescribePhoneNumberRequestSchema.infer

export const DescribeQueueRequestSchema = type({})

export type DescribeQueueRequestSchema = typeof DescribeQueueRequestSchema.infer

export const DescribeQuickConnectRequestSchema = type({})

export type DescribeQuickConnectRequestSchema = typeof DescribeQuickConnectRequestSchema.infer

export const DescribeRoutingProfileRequestSchema = type({})

export type DescribeRoutingProfileRequestSchema = typeof DescribeRoutingProfileRequestSchema.infer

export const DescribeRuleRequestSchema = type({})

export type DescribeRuleRequestSchema = typeof DescribeRuleRequestSchema.infer

export const DescribeSecurityProfileRequestSchema = type({})

export type DescribeSecurityProfileRequestSchema = typeof DescribeSecurityProfileRequestSchema.infer

export const DescribeTrafficDistributionGroupRequestSchema = type({})

export type DescribeTrafficDistributionGroupRequestSchema =
  typeof DescribeTrafficDistributionGroupRequestSchema.infer

export const DescribeUserHierarchyGroupRequestSchema = type({})

export type DescribeUserHierarchyGroupRequestSchema =
  typeof DescribeUserHierarchyGroupRequestSchema.infer

export const DescribeUserHierarchyStructureRequestSchema = type({})

export type DescribeUserHierarchyStructureRequestSchema =
  typeof DescribeUserHierarchyStructureRequestSchema.infer

export const DescribeUserRequestSchema = type({})

export type DescribeUserRequestSchema = typeof DescribeUserRequestSchema.infer

export const DescribeVocabularyRequestSchema = type({})

export type DescribeVocabularyRequestSchema = typeof DescribeVocabularyRequestSchema.infer

export const DimensionsV2KeySchema = type('string')

export type DimensionsV2KeySchema = typeof DimensionsV2KeySchema.infer

export const DisassociateApprovedOriginRequestSchema = type({})

export type DisassociateApprovedOriginRequestSchema =
  typeof DisassociateApprovedOriginRequestSchema.infer

export const DisassociateBotRequestSchema = type({
  'LexBot?': LexBotSchema,
  'LexV2Bot?': type(LexV2BotSchema).and(
    type('unknown').describe('The Amazon Lex V2 bot to disassociate from the instance.'),
  ),
})

export type DisassociateBotRequestSchema = typeof DisassociateBotRequestSchema.infer

export const DisassociateInstanceStorageConfigRequestSchema = type({})

export type DisassociateInstanceStorageConfigRequestSchema =
  typeof DisassociateInstanceStorageConfigRequestSchema.infer

export const DisassociateLambdaFunctionRequestSchema = type({})

export type DisassociateLambdaFunctionRequestSchema =
  typeof DisassociateLambdaFunctionRequestSchema.infer

export const DisassociateLexBotRequestSchema = type({})

export type DisassociateLexBotRequestSchema = typeof DisassociateLexBotRequestSchema.infer

export const DisassociatePhoneNumberContactFlowRequestSchema = type({})

export type DisassociatePhoneNumberContactFlowRequestSchema =
  typeof DisassociatePhoneNumberContactFlowRequestSchema.infer

export const DisassociateQueueQuickConnectsRequestSchema = type({
  QuickConnectIds: type(QuickConnectsListSchema).and(
    type('unknown').describe('The quick connects to disassociate from the queue.'),
  ),
})

export type DisassociateQueueQuickConnectsRequestSchema =
  typeof DisassociateQueueQuickConnectsRequestSchema.infer

export const RoutingProfileQueueReferenceListSchema = type(
  RoutingProfileQueueReferenceSchema,
).array()

export type RoutingProfileQueueReferenceListSchema =
  typeof RoutingProfileQueueReferenceListSchema.infer

export const DisassociateRoutingProfileQueuesRequestSchema = type({
  QueueReferences: type(RoutingProfileQueueReferenceListSchema).and(
    type('unknown').describe('The queues to disassociate from this routing profile.'),
  ),
})

export type DisassociateRoutingProfileQueuesRequestSchema =
  typeof DisassociateRoutingProfileQueuesRequestSchema.infer

export const DisassociateSecurityKeyRequestSchema = type({})

export type DisassociateSecurityKeyRequestSchema = typeof DisassociateSecurityKeyRequestSchema.infer

export const DismissUserContactRequestSchema = type({
  ContactId: type(ContactIdSchema).and(type('unknown').describe('The identifier of the contact.')),
})

export type DismissUserContactRequestSchema = typeof DismissUserContactRequestSchema.infer

export const FiltersSchema = type({
  'Queues?': type(QueuesSchema).and(
    type('unknown').describe(
      'The queues to use to filter the metrics. You should specify at least one queue, and can specify up to 100 queues per request. The <code>GetCurrentMetricsData</code> API in particular requires a queue when you include a <code>Filter</code> in your request. ',
    ),
  ),
  'Channels?': type(ChannelsSchema).and(
    type('unknown').describe('The channel to use to filter the metrics.'),
  ),
  'RoutingProfiles?': type(RoutingProfilesSchema).and(
    type('unknown').describe('A list of up to 100 routing profile IDs or ARNs.'),
  ),
}).describe('Contains the filter to apply when retrieving metrics.')

export type FiltersSchema = typeof FiltersSchema.infer

export const FiltersV2ListSchema = type(type(FilterV2Schema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type FiltersV2ListSchema = typeof FiltersV2ListSchema.infer

export const GetContactAttributesRequestSchema = type({})

export type GetContactAttributesRequestSchema = typeof GetContactAttributesRequestSchema.infer

export const GroupingsSchema = type(type(GroupingSchema).array()).and(type('unknown[] <= 2'))

export type GroupingsSchema = typeof GroupingsSchema.infer

export const MaxResult100Schema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResult100Schema = typeof MaxResult100Schema.infer

export const GetCurrentMetricDataRequestSchema = type({
  Filters: type(FiltersSchema).and(
    type('unknown').describe(
      '<p>The filters to apply to returned metrics. You can filter up to the following limits:</p> <ul> <li> <p>Queues: 100</p> </li> <li> <p>Routing profiles: 100</p> </li> <li> <p>Channels: 3 (VOICE, CHAT, and TASK channels are supported.)</p> </li> </ul> <p>Metric data is retrieved only for the resources associated with the queues or routing profiles, and by any channels included in the filter. (You cannot filter by both queue AND routing profile.) You can include both resource IDs and resource ARNs in the same request. </p> <p>Currently tagging is only supported on the resources that are passed in the filter.</p>',
    ),
  ),
  'Groupings?': type(GroupingsSchema).and(
    type('unknown').describe(
      '<p>The grouping applied to the metrics returned. For example, when grouped by <code>QUEUE</code>, the metrics returned apply to each queue rather than aggregated for all queues. </p> <ul> <li> <p>If you group by <code>CHANNEL</code>, you should include a Channels filter. VOICE, CHAT, and TASK channels are supported.</p> </li> <li> <p>If you group by <code>ROUTING_PROFILE</code>, you must include either a queue or routing profile filter. In addition, a routing profile filter is required for metrics <code>CONTACTS_SCHEDULED</code>, <code>CONTACTS_IN_QUEUE</code>, and <code> OLDEST_CONTACT_AGE</code>.</p> </li> <li> <p>If no <code>Grouping</code> is included in the request, a summary of metrics is returned.</p> </li> </ul>',
    ),
  ),
  CurrentMetrics: type(CurrentMetricsSchema).and(
    type('unknown').describe(
      '<p>The metrics to retrieve. Specify the name and unit for each metric. The following metrics are available. For a description of all the metrics, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <dl> <dt>AGENTS_AFTER_CONTACT_WORK</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#aftercallwork-real-time">ACW</a> </p> </dd> <dt>AGENTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#available-real-time">Available</a> </p> </dd> <dt>AGENTS_ERROR</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#error-real-time">Error</a> </p> </dd> <dt>AGENTS_NON_PRODUCTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#non-productive-time-real-time">NPT (Non-Productive Time)</a> </p> </dd> <dt>AGENTS_ON_CALL</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time">On contact</a> </p> </dd> <dt>AGENTS_ON_CONTACT</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time">On contact</a> </p> </dd> <dt>AGENTS_ONLINE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#online-real-time">Online</a> </p> </dd> <dt>AGENTS_STAFFED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#staffed-real-time">Staffed</a> </p> </dd> <dt>CONTACTS_IN_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#in-queue-real-time">In queue</a> </p> </dd> <dt>CONTACTS_SCHEDULED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#scheduled-real-time">Scheduled</a> </p> </dd> <dt>OLDEST_CONTACT_AGE</dt> <dd> <p>Unit: SECONDS</p> <p>When you use groupings, Unit says SECONDS and the Value is returned in SECONDS. </p> <p>When you do not use groupings, Unit says SECONDS but the Value is returned in MILLISECONDS. For example, if you get a response like this:</p> <p> <code>{ "Metric": { "Name": "OLDEST_CONTACT_AGE", "Unit": "SECONDS" }, "Value": 24113.0 </code>}</p> <p>The actual OLDEST_CONTACT_AGE is 24 seconds.</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#oldest-real-time">Oldest</a> </p> </dd> <dt>SLOTS_ACTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#active-real-time">Active</a> </p> </dd> <dt>SLOTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#availability-real-time">Availability</a> </p> </dd> </dl>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
    ),
  ),
  'MaxResults?': type(MaxResult100Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
  'SortCriteria?': type(CurrentMetricSortCriteriaMaxOneSchema).and(
    type('unknown').describe(
      '<p>The way to sort the resulting response based on metrics. You can enter one sort criteria. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.</p> <p>Note the following:</p> <ul> <li> <p>Sorting on <code>SLOTS_ACTIVE</code> and <code>SLOTS_AVAILABLE</code> is not supported.</p> </li> </ul>',
    ),
  ),
})

export type GetCurrentMetricDataRequestSchema = typeof GetCurrentMetricDataRequestSchema.infer

export const UserDataFiltersSchema = type({
  'Queues?': type(QueuesSchema).and(
    type('unknown').describe('A list of up to 100 queues or ARNs.'),
  ),
  'ContactFilter?': type(ContactFilterSchema).and(
    type('unknown').describe(
      'A filter for the user data based on the contact information that is associated to the user. It contains a list of contact states. ',
    ),
  ),
  'RoutingProfiles?': type(RoutingProfilesSchema).and(
    type('unknown').describe('A list of up to 100 routing profile IDs or ARNs.'),
  ),
  'Agents?': type(AgentsMinOneMaxHundredSchema).and(
    type('unknown').describe('A list of up to 100 agent IDs or ARNs.'),
  ),
  'UserHierarchyGroups?': type(UserDataHierarchyGroupsSchema).and(
    type('unknown').describe('A UserHierarchyGroup ID or ARN.'),
  ),
}).describe('A filter for the user data.')

export type UserDataFiltersSchema = typeof UserDataFiltersSchema.infer

export const GetCurrentUserDataRequestSchema = type({
  Filters: type(UserDataFiltersSchema).and(
    type('unknown').describe(
      '<p>The filters to apply to returned user data. You can filter up to the following limits:</p> <ul> <li> <p>Queues: 100</p> </li> <li> <p>Routing profiles: 100</p> </li> <li> <p>Agents: 100</p> </li> <li> <p>Contact states: 9</p> </li> <li> <p>User hierarchy groups: 1</p> </li> </ul> <p> The user data is retrieved for only the specified values/resources in the filter. A maximum of one filter can be passed from queues, routing profiles, agents, and user hierarchy groups. </p> <p>Currently tagging is only supported on the resources that are passed in the filter.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResult100Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
})

export type GetCurrentUserDataRequestSchema = typeof GetCurrentUserDataRequestSchema.infer

export const GetFederationTokenRequestSchema = type({})

export type GetFederationTokenRequestSchema = typeof GetFederationTokenRequestSchema.infer

export const HistoricalMetricsSchema = type(HistoricalMetricSchema).array()

export type HistoricalMetricsSchema = typeof HistoricalMetricsSchema.infer

export const GetMetricDataRequestSchema = type({
  StartTime: type(Timestamp2Schema).and(
    type('unknown').describe(
      '<p>The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be specified using a multiple of 5 minutes, such as 10:05, 10:10, 10:15.</p> <p>The start time cannot be earlier than 24 hours before the time of the request. Historical metrics are available only for 24 hours.</p>',
    ),
  ),
  EndTime: type(Timestamp2Schema).and(
    type('unknown').describe(
      '<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be specified using an interval of 5 minutes, such as 11:00, 11:05, 11:10, and must be later than the start time timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>',
    ),
  ),
  Filters: type(FiltersSchema).and(
    type('unknown').describe(
      '<p>The queues, up to 100, or channels, to use to filter the metrics returned. Metric data is retrieved only for the resources associated with the queues or channels included in the filter. You can include both queue IDs and queue ARNs in the same request. VOICE, CHAT, and TASK channels are supported.</p> <note> <p>To filter by <code>Queues</code>, enter the queue ID/ARN, not the name of the queue.</p> </note>',
    ),
  ),
  'Groupings?': type(GroupingsSchema).and(
    type('unknown').describe(
      '<p>The grouping applied to the metrics returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values returned apply to the metrics for each queue rather than aggregated for all queues.</p> <p>If no grouping is specified, a summary of metrics for all queues is returned.</p>',
    ),
  ),
  HistoricalMetrics: type(HistoricalMetricsSchema).and(
    type('unknown').describe(
      '<p>The metrics to retrieve. Specify the name, unit, and statistic for each metric. The following historical metrics are available. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <note> <p>This API does not support a contacts incoming metric (there\'s no CONTACTS_INCOMING metric missing from the documented list). </p> </note> <dl> <dt>ABANDON_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>API_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CALLBACK_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_AGENT_HUNG_UP_FIRST</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_CONSULTED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_INCOMING</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_OUTBOUND</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_MISSED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>HANDLE_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>OCCUPANCY</dt> <dd> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> </dd> <dt>QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>QUEUED_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: MAX</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> </dl>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResult100Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
})

export type GetMetricDataRequestSchema = typeof GetMetricDataRequestSchema.infer

export const GroupingsV2Schema = type(type(GroupingV2Schema).array()).and(type('unknown[] <= 2'))

export type GroupingsV2Schema = typeof GroupingsV2Schema.infer

export const MetricsV2Schema = type(MetricV2Schema).array()

export type MetricsV2Schema = typeof MetricsV2Schema.infer

export const GetMetricDataV2RequestSchema = type({
  ResourceArn: type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource. This includes the <code>instanceId</code> an Amazon Connect instance.',
    ),
  ),
  StartTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be before the end time timestamp. The time range between the start and end time must be less than 24 hours. The start time cannot be earlier than 14 days before the time of the request. Historical metrics are available for 14 days.',
    ),
  ),
  EndTime: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be later than the start time timestamp. It cannot be later than the current timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>',
    ),
  ),
  Filters: type(FiltersV2ListSchema).and(
    type('unknown').describe(
      '<p>The filters to apply to returned metrics. You can filter on the following resources:</p> <ul> <li> <p>Queues</p> </li> <li> <p>Routing profiles</p> </li> <li> <p>Agents</p> </li> <li> <p>Channels</p> </li> <li> <p>User hierarchy groups</p> </li> </ul> <p>At least one filter must be passed from queues, routing profiles, agents, or user hierarchy groups.</p> <p>To filter by phone number, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-historical-metrics-report.html">Create a historical metrics report</a> in the <i>Amazon Connect Administrator\'s Guide</i>.</p> <p>Note the following limits:</p> <ul> <li> <p> <b>Filter keys</b>: A maximum of 5 filter keys are supported in a single request. Valid filter keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p> </li> <li> <p> <b>Filter values</b>: A maximum of 100 filter values are supported in a single request. For example, a <code>GetMetricDataV2</code> request can filter by 50 queues, 35 agents, and 15 routing profiles for a total of 100 filter values. <code>VOICE</code>, <code>CHAT</code>, and <code>TASK</code> are valid <code>filterValue</code> for the <code>CHANNEL</code> filter key.</p> </li> </ul>',
    ),
  ),
  'Groupings?': type(GroupingsV2Schema).and(
    type('unknown').describe(
      '<p>The grouping applied to the metrics that are returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values that are returned apply to the metrics for each queue. They are not aggregated for all queues.</p> <p>If no grouping is specified, a summary of all metrics is returned.</p> <p>Valid grouping keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p>',
    ),
  ),
  Metrics: type(MetricsV2Schema).and(
    type('unknown').describe(
      '<p>The metrics to retrieve. Specify the name, groupings, and filters for each metric. The following historical metrics are available. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical metrics definitions</a> in the <i>Amazon Connect Administrator\'s Guide</i>.</p> <dl> <dt>AGENT_ADHERENT_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_NON_RESPONSE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_OCCUPANCY</dt> <dd> <p>Unit: Percentage</p> <p>Valid groupings and filters: Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_SCHEDULE_ADHERENCE</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AGENT_SCHEDULED_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_ABANDON_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AGENT_CONNECTING_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>. For now, this metric only supports the following as <code>INITIATION_METHOD</code>: <code>INBOUND</code> | <code>OUTBOUND</code> | <code>CALLBACK</code> | <code>API</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HANDLE_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>AVG_QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_CREATED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>, <code>DISCONNECT_REASON</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_BY_AGENT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>MAX_QUEUED_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_ANSWERED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_ABANDONED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_DISCONNECTED </dt> <dd> <p>Valid metric filter key: <code>DISCONNECT_REASON</code> </p> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>SUM_RETRY_CALLBACK_ATTEMPTS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> </dl>',
    ),
  ),
  'NextToken?': type(NextToken2500Schema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResult100Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
})

export type GetMetricDataV2RequestSchema = typeof GetMetricDataV2RequestSchema.infer

export const SnapshotVersionSchema = type('string')

export type SnapshotVersionSchema = typeof SnapshotVersionSchema.infer

export const GetTaskTemplateRequestSchema = type({})

export type GetTaskTemplateRequestSchema = typeof GetTaskTemplateRequestSchema.infer

export const GetTrafficDistributionRequestSchema = type({})

export type GetTrafficDistributionRequestSchema = typeof GetTrafficDistributionRequestSchema.infer

export const HierarchyStructureUpdateSchema = type({
  'LevelOne?': type(HierarchyLevelUpdateSchema).and(
    type('unknown').describe('The update for level one.'),
  ),
  'LevelTwo?': type(HierarchyLevelUpdateSchema).and(
    type('unknown').describe('The update for level two.'),
  ),
  'LevelThree?': type(HierarchyLevelUpdateSchema).and(
    type('unknown').describe('The update for level three.'),
  ),
  'LevelFour?': type(HierarchyLevelUpdateSchema).and(
    type('unknown').describe('The update for level four.'),
  ),
  'LevelFive?': type(HierarchyLevelUpdateSchema).and(
    type('unknown').describe('The update for level five.'),
  ),
}).describe('Contains information about the level hierarchy to update.')

export type HierarchyStructureUpdateSchema = typeof HierarchyStructureUpdateSchema.infer

export const LexVersionSchema = type("'V1' | 'V2'")

export type LexVersionSchema = typeof LexVersionSchema.infer

export const MaxResult1000Schema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResult1000Schema = typeof MaxResult1000Schema.infer

export const ListAgentStatusRequestSchema = type({})

export type ListAgentStatusRequestSchema = typeof ListAgentStatusRequestSchema.infer

export const MaxResult25Schema = type('number.integer >= 1 & number.integer <= 25')

export type MaxResult25Schema = typeof MaxResult25Schema.infer

export const ListApprovedOriginsRequestSchema = type({})

export type ListApprovedOriginsRequestSchema = typeof ListApprovedOriginsRequestSchema.infer

export const ListBotsRequestSchema = type({})

export type ListBotsRequestSchema = typeof ListBotsRequestSchema.infer

export const ListContactFlowModulesRequestSchema = type({})

export type ListContactFlowModulesRequestSchema = typeof ListContactFlowModulesRequestSchema.infer

export const ListContactFlowsRequestSchema = type({})

export type ListContactFlowsRequestSchema = typeof ListContactFlowsRequestSchema.infer

export const ReferenceTypesSchema = type(type(ReferenceTypeSchema).array()).and(
  type('unknown[] <= 6'),
)

export type ReferenceTypesSchema = typeof ReferenceTypesSchema.infer

export const ListContactReferencesRequestSchema = type({})

export type ListContactReferencesRequestSchema = typeof ListContactReferencesRequestSchema.infer

export const ListDefaultVocabulariesRequestSchema = type({
  'LanguageCode?': type(VocabularyLanguageCodeSchema).and(
    type('unknown').describe(
      'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
    ),
  ),
  'MaxResults?': type(MaxResult100Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
  'NextToken?': type(VocabularyNextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
})

export type ListDefaultVocabulariesRequestSchema = typeof ListDefaultVocabulariesRequestSchema.infer

export const ListHoursOfOperationsRequestSchema = type({})

export type ListHoursOfOperationsRequestSchema = typeof ListHoursOfOperationsRequestSchema.infer

export const MaxResult7Schema = type('number.integer >= 1 & number.integer <= 7')

export type MaxResult7Schema = typeof MaxResult7Schema.infer

export const ListInstanceAttributesRequestSchema = type({})

export type ListInstanceAttributesRequestSchema = typeof ListInstanceAttributesRequestSchema.infer

export const MaxResult10Schema = type('number.integer >= 1 & number.integer <= 10')

export type MaxResult10Schema = typeof MaxResult10Schema.infer

export const ListInstanceStorageConfigsRequestSchema = type({})

export type ListInstanceStorageConfigsRequestSchema =
  typeof ListInstanceStorageConfigsRequestSchema.infer

export const ListInstancesRequestSchema = type({})

export type ListInstancesRequestSchema = typeof ListInstancesRequestSchema.infer

export const ListIntegrationAssociationsRequestSchema = type({})

export type ListIntegrationAssociationsRequestSchema =
  typeof ListIntegrationAssociationsRequestSchema.infer

export const ListLambdaFunctionsRequestSchema = type({})

export type ListLambdaFunctionsRequestSchema = typeof ListLambdaFunctionsRequestSchema.infer

export const ListLexBotsRequestSchema = type({})

export type ListLexBotsRequestSchema = typeof ListLexBotsRequestSchema.infer

export const PhoneNumberTypesSchema = type(type(PhoneNumberTypeSchema).array()).and(
  type('unknown[] <= 2'),
)

export type PhoneNumberTypesSchema = typeof PhoneNumberTypesSchema.infer

export const PhoneNumberCountryCodesSchema = type(type(PhoneNumberCountryCodeSchema).array()).and(
  type('unknown[] <= 10'),
)

export type PhoneNumberCountryCodesSchema = typeof PhoneNumberCountryCodesSchema.infer

export const ListPhoneNumbersRequestSchema = type({})

export type ListPhoneNumbersRequestSchema = typeof ListPhoneNumbersRequestSchema.infer

export const PhoneNumberPrefixSchema = type('string').and(/\\+?[0-9]{1,11}/)

export type PhoneNumberPrefixSchema = typeof PhoneNumberPrefixSchema.infer

export const ListPhoneNumbersV2RequestSchema = type({
  'TargetArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to. If <code>TargetArn</code> input is not provided, this API lists numbers claimed to all the Amazon Connect instances belonging to your account in the same Amazon Web Services Region as the request.',
    ),
  ),
  'MaxResults?': type(MaxResult1000Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
  'NextToken?': type(LargeNextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
  'PhoneNumberCountryCodes?': type(PhoneNumberCountryCodesSchema).and(
    type('unknown').describe('The ISO country code.'),
  ),
  'PhoneNumberTypes?': type(PhoneNumberTypesSchema).and(
    type('unknown').describe('The type of phone number.'),
  ),
  'PhoneNumberPrefix?': type(PhoneNumberPrefixSchema).and(
    type('unknown').describe(
      'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
    ),
  ),
})

export type ListPhoneNumbersV2RequestSchema = typeof ListPhoneNumbersV2RequestSchema.infer

export const ListPromptsRequestSchema = type({})

export type ListPromptsRequestSchema = typeof ListPromptsRequestSchema.infer

export const ListQueueQuickConnectsRequestSchema = type({})

export type ListQueueQuickConnectsRequestSchema = typeof ListQueueQuickConnectsRequestSchema.infer

export const QueueTypesSchema = type(type(QueueTypeSchema).array()).and(type('unknown[] <= 2'))

export type QueueTypesSchema = typeof QueueTypesSchema.infer

export const ListQueuesRequestSchema = type({})

export type ListQueuesRequestSchema = typeof ListQueuesRequestSchema.infer

export const QuickConnectTypesSchema = type(type(QuickConnectTypeSchema).array()).and(
  type('unknown[] <= 3'),
)

export type QuickConnectTypesSchema = typeof QuickConnectTypesSchema.infer

export const ListQuickConnectsRequestSchema = type({})

export type ListQuickConnectsRequestSchema = typeof ListQuickConnectsRequestSchema.infer

export const ListRoutingProfileQueuesRequestSchema = type({})

export type ListRoutingProfileQueuesRequestSchema =
  typeof ListRoutingProfileQueuesRequestSchema.infer

export const ListRoutingProfilesRequestSchema = type({})

export type ListRoutingProfilesRequestSchema = typeof ListRoutingProfilesRequestSchema.infer

export const MaxResult200Schema = type('number.integer >= 1 & number.integer <= 200')

export type MaxResult200Schema = typeof MaxResult200Schema.infer

export const ListRulesRequestSchema = type({})

export type ListRulesRequestSchema = typeof ListRulesRequestSchema.infer

export const MaxResult2Schema = type('number.integer >= 1 & number.integer <= 2')

export type MaxResult2Schema = typeof MaxResult2Schema.infer

export const ListSecurityKeysRequestSchema = type({})

export type ListSecurityKeysRequestSchema = typeof ListSecurityKeysRequestSchema.infer

export const ListSecurityProfilePermissionsRequestSchema = type({})

export type ListSecurityProfilePermissionsRequestSchema =
  typeof ListSecurityProfilePermissionsRequestSchema.infer

export const ListSecurityProfilesRequestSchema = type({})

export type ListSecurityProfilesRequestSchema = typeof ListSecurityProfilesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const ListTaskTemplatesRequestSchema = type({})

export type ListTaskTemplatesRequestSchema = typeof ListTaskTemplatesRequestSchema.infer

export const ListTrafficDistributionGroupsRequestSchema = type({})

export type ListTrafficDistributionGroupsRequestSchema =
  typeof ListTrafficDistributionGroupsRequestSchema.infer

export const ListUseCasesRequestSchema = type({}).describe(
  'Provides summary information about the use cases for the specified integration association.',
)

export type ListUseCasesRequestSchema = typeof ListUseCasesRequestSchema.infer

export const ListUserHierarchyGroupsRequestSchema = type({})

export type ListUserHierarchyGroupsRequestSchema = typeof ListUserHierarchyGroupsRequestSchema.infer

export const ListUsersRequestSchema = type({})

export type ListUsersRequestSchema = typeof ListUsersRequestSchema.infer

export const MonitorContactRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can find the instanceId in the ARN of the instance.',
    ),
  ),
  ContactId: type(ContactIdSchema).and(type('unknown').describe('The identifier of the contact.')),
  UserId: type(AgentResourceIdSchema).and(
    type('unknown').describe('The identifier of the user account.'),
  ),
  'AllowedMonitorCapabilities?': type(AllowedMonitorCapabilitiesSchema).and(
    type('unknown').describe(
      'Specify which monitoring actions the user is allowed to take. For example, whether the user is allowed to escalate from silent monitoring to barge.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type MonitorContactRequestSchema = typeof MonitorContactRequestSchema.infer

export const ParticipantDetailsSchema = type({
  DisplayName: type(DisplayNameSchema).and(
    type('unknown').describe('Display name of the participant.'),
  ),
}).describe("The customer's details.")

export type ParticipantDetailsSchema = typeof ParticipantDetailsSchema.infer

export const PersistentChatSchema = type({
  'RehydrationType?': type(RehydrationTypeSchema).and(
    type('unknown').describe(
      '<p>The contactId that is used for rehydration depends on the rehydration type. RehydrationType is required for persistent chat. </p> <ul> <li> <p> <code>ENTIRE_PAST_SESSION</code>: Rehydrates a chat from the most recently terminated past chat contact of the specified past ended chat session. To use this type, provide the <code>initialContactId</code> of the past ended chat session in the <code>sourceContactId</code> field. In this type, Amazon Connect determines the most recent chat contact on the specified chat session that has ended, and uses it to start a persistent chat. </p> </li> <li> <p> <code>FROM_SEGMENT</code>: Rehydrates a chat from the past chat contact that is specified in the <code>sourceContactId</code> field. </p> </li> </ul> <p>The actual contactId used for rehydration is provided in the response of this API. </p>',
    ),
  ),
  'SourceContactId?': type(ContactIdSchema).and(
    type('unknown').describe('The contactId from which a persistent chat session must be started.'),
  ),
}).describe(
  'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
)

export type PersistentChatSchema = typeof PersistentChatSchema.infer

export const PutUserStatusRequestSchema = type({
  AgentStatusId: type(AgentStatusIdSchema).and(
    type('unknown').describe('The identifier of the agent status.'),
  ),
})

export type PutUserStatusRequestSchema = typeof PutUserStatusRequestSchema.infer

export const QueueSearchFilterSchema = type({ 'TagFilter?': ControlPlaneTagFilterSchema }).describe(
  'Filters to be applied to search results.',
)

export type QueueSearchFilterSchema = typeof QueueSearchFilterSchema.infer

export const ReleasePhoneNumberRequestSchema = type({})

export type ReleasePhoneNumberRequestSchema = typeof ReleasePhoneNumberRequestSchema.infer

export const ReplicateInstanceRequestSchema = type({
  ReplicaRegion: type(AwsRegionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  ReplicaAlias: type(DirectoryAliasSchema).and(
    type('unknown').describe(
      'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
    ),
  ),
})

export type ReplicateInstanceRequestSchema = typeof ReplicateInstanceRequestSchema.infer

export const ResumeContactRecordingRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  ContactId: type(ContactIdSchema).and(type('unknown').describe('The identifier of the contact.')),
  InitialContactId: type(ContactIdSchema).and(
    type('unknown').describe(
      'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    ),
  ),
})

export type ResumeContactRecordingRequestSchema = typeof ResumeContactRecordingRequestSchema.infer

export const RoutingProfileSearchFilterSchema = type({
  'TagFilter?': ControlPlaneTagFilterSchema,
}).describe('Filters to be applied to search results.')

export type RoutingProfileSearchFilterSchema = typeof RoutingProfileSearchFilterSchema.infer

export const SearchAvailablePhoneNumbersRequestSchema = type({
  TargetArn: type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
    ),
  ),
  PhoneNumberCountryCode: type(PhoneNumberCountryCodeSchema).and(
    type('unknown').describe('The ISO country code.'),
  ),
  PhoneNumberType: type(PhoneNumberTypeSchema).and(
    type('unknown').describe('The type of phone number.'),
  ),
  'PhoneNumberPrefix?': type(PhoneNumberPrefixSchema).and(
    type('unknown').describe(
      'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
    ),
  ),
  'MaxResults?': type(MaxResult10Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
  'NextToken?': type(LargeNextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
})

export type SearchAvailablePhoneNumbersRequestSchema =
  typeof SearchAvailablePhoneNumbersRequestSchema.infer

export const SearchQueuesRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  'NextToken?': type(NextToken2500Schema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResult100Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
  'SearchFilter?': type(QueueSearchFilterSchema).and(
    type('unknown').describe('Filters to be applied to search results.'),
  ),
  'SearchCriteria?': type(QueueSearchCriteriaSchema).and(
    type('unknown').describe(
      '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
    ),
  ),
})

export type SearchQueuesRequestSchema = typeof SearchQueuesRequestSchema.infer

export const SearchRoutingProfilesRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  'NextToken?': type(NextToken2500Schema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResult100Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
  'SearchFilter?': type(RoutingProfileSearchFilterSchema).and(
    type('unknown').describe('Filters to be applied to search results.'),
  ),
  'SearchCriteria?': type(RoutingProfileSearchCriteriaSchema).and(
    type('unknown').describe(
      '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
    ),
  ),
})

export type SearchRoutingProfilesRequestSchema = typeof SearchRoutingProfilesRequestSchema.infer

export const SecurityProfilesSearchFilterSchema = type({
  'TagFilter?': ControlPlaneTagFilterSchema,
}).describe('Filters to be applied to search results.')

export type SecurityProfilesSearchFilterSchema = typeof SecurityProfilesSearchFilterSchema.infer

export const SearchSecurityProfilesRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  'NextToken?': type(NextToken2500Schema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResult100Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
  'SearchCriteria?': type(SecurityProfileSearchCriteriaSchema).and(
    type('unknown').describe(
      '<p>The search criteria to be used to return security profiles. </p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note> <note> <p>The currently supported value for <code>FieldName</code>: <code>name</code> </p> </note>',
    ),
  ),
  'SearchFilter?': type(SecurityProfilesSearchFilterSchema).and(
    type('unknown').describe('Filters to be applied to search results.'),
  ),
})

export type SearchSecurityProfilesRequestSchema = typeof SearchSecurityProfilesRequestSchema.infer

export const UserSearchFilterSchema = type({ 'TagFilter?': ControlPlaneTagFilterSchema }).describe(
  'Filters to be applied to search results.',
)

export type UserSearchFilterSchema = typeof UserSearchFilterSchema.infer

export const SearchUsersRequestSchema = type({
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  'NextToken?': type(NextToken2500Schema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResult100Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
  'SearchFilter?': type(UserSearchFilterSchema).and(
    type('unknown').describe('Filters to be applied to search results.'),
  ),
  'SearchCriteria?': UserSearchCriteriaSchema,
})

export type SearchUsersRequestSchema = typeof SearchUsersRequestSchema.infer

export const SearchVocabulariesRequestSchema = type({
  'MaxResults?': type(MaxResult100Schema).and(
    type('unknown').describe('The maximum number of results to return per page.'),
  ),
  'NextToken?': type(VocabularyNextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
  'State?': type(VocabularyStateSchema).and(
    type('unknown').describe('The current state of the custom vocabulary.'),
  ),
  'NameStartsWith?': type(VocabularyNameSchema).and(
    type('unknown').describe('The starting pattern of the name of the vocabulary.'),
  ),
  'LanguageCode?': type(VocabularyLanguageCodeSchema).and(
    type('unknown').describe(
      'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
    ),
  ),
})

export type SearchVocabulariesRequestSchema = typeof SearchVocabulariesRequestSchema.infer

export const SecurityProfilePolicyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SecurityProfilePolicyKeySchema = typeof SecurityProfilePolicyKeySchema.infer

export const SupportedMessagingContentTypesSchema = type(
  SupportedMessagingContentTypeSchema,
).array()

export type SupportedMessagingContentTypesSchema = typeof SupportedMessagingContentTypesSchema.infer

export const StartChatContactRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  ContactFlowId: type(ContactFlowIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the flow for initiating the chat. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
    ),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes. They can be accessed in flows just like any other contact attributes. </p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
    ),
  ),
  ParticipantDetails: type(ParticipantDetailsSchema).and(
    type('unknown').describe('Information identifying the participant.'),
  ),
  'InitialMessage?': type(ChatMessageSchema).and(
    type('unknown').describe('The initial message to be sent to the newly created chat.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  'ChatDurationInMinutes?': type(ChatDurationInMinutesSchema).and(
    type('unknown').describe(
      'The total duration of the newly started chat session. If not specified, the chat session duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum configurable time is 10,080 minutes (7 days).',
    ),
  ),
  'SupportedMessagingContentTypes?': type(SupportedMessagingContentTypesSchema).and(
    type('unknown').describe(
      '<p>The supported chat message content types. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, <code>application/vnd.amazonaws.connect.message.interactive</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>. </p> <p>Content types must always contain <code>text/plain</code>. You can then put any other supported type in the list. For example, all the following lists are valid because they contain <code>text/plain</code>: <code>[text/plain, text/markdown, application/json]</code>, <code>[text/markdown, text/plain]</code>, <code>[text/plain, application/json, application/vnd.amazonaws.connect.message.interactive.response]</code>. </p> <note> <p>The type <code>application/vnd.amazonaws.connect.message.interactive</code> is required to use the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/show-view-block.html">Show view</a> flow block.</p> </note>',
    ),
  ),
  'PersistentChat?': type(PersistentChatSchema).and(
    type('unknown').describe(
      'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
    ),
  ),
  'RelatedContactId?': type(ContactIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for an Amazon Connect contact. This identifier is related to the chat starting.</p> <note> <p>You cannot provide data for both RelatedContactId and PersistentChat. </p> </note>',
    ),
  ),
})

export type StartChatContactRequestSchema = typeof StartChatContactRequestSchema.infer

export const VoiceRecordingConfigurationSchema = type({
  'VoiceRecordingTrack?': type(VoiceRecordingTrackSchema).and(
    type('unknown').describe('Identifies which track is being recorded.'),
  ),
}).describe('Contains information about the recording configuration settings.')

export type VoiceRecordingConfigurationSchema = typeof VoiceRecordingConfigurationSchema.infer

export const StartContactRecordingRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  ContactId: type(ContactIdSchema).and(type('unknown').describe('The identifier of the contact.')),
  InitialContactId: type(ContactIdSchema).and(
    type('unknown').describe(
      'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    ),
  ),
  VoiceRecordingConfiguration: type(VoiceRecordingConfigurationSchema).and(
    type('unknown').describe('The person being recorded.'),
  ),
})

export type StartContactRecordingRequestSchema = typeof StartContactRecordingRequestSchema.infer

export const StartContactStreamingRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  ContactId: type(ContactIdSchema).and(
    type('unknown').describe(
      'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    ),
  ),
  ChatStreamingConfiguration: type(ChatStreamingConfigurationSchema).and(
    type('unknown').describe(
      'The streaming configuration, such as the Amazon SNS streaming endpoint.',
    ),
  ),
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type StartContactStreamingRequestSchema = typeof StartContactStreamingRequestSchema.infer

export const TrafficTypeSchema = type("'GENERAL' | 'CAMPAIGN'")

export type TrafficTypeSchema = typeof TrafficTypeSchema.infer

export const StartOutboundVoiceContactRequestSchema = type({
  DestinationPhoneNumber: type(PhoneNumberSchema).and(
    type('unknown').describe('The phone number of the customer, in E.164 format.'),
  ),
  ContactFlowId: type(ContactFlowIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the flow for the outbound call. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
    ),
  ),
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. The token is valid for 7 days after creation. If a contact is already started, the contact ID is returned. ',
    ),
  ),
  'SourcePhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe(
      'The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.',
    ),
  ),
  'QueueId?': type(QueueIdSchema).and(
    type('unknown').describe(
      'The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone number specified in the queue. If you do not specify a queue, the queue defined in the flow is used. If you do not specify a queue, you must specify a source phone number.',
    ),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
    ),
  ),
  'AnswerMachineDetectionConfig?': type(AnswerMachineDetectionConfigSchema).and(
    type('unknown').describe(
      'Configuration of the answering machine detection for this outbound call. ',
    ),
  ),
  'CampaignId?': type(CampaignIdSchema).and(
    type('unknown').describe('The campaign identifier of the outbound communication.'),
  ),
  'TrafficType?': type(TrafficTypeSchema).and(
    type('unknown').describe(
      'Denotes the class of traffic. Calls with different traffic types are handled differently by Amazon Connect. The default value is <code>GENERAL</code>. Use <code>CAMPAIGN</code> if <code>EnableAnswerMachineDetection</code> is set to <code>true</code>. For all other cases, use <code>GENERAL</code>. ',
    ),
  ),
})

export type StartOutboundVoiceContactRequestSchema =
  typeof StartOutboundVoiceContactRequestSchema.infer

export const StartTaskContactRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  'PreviousContactId?': type(ContactIdSchema).and(
    type('unknown').describe('The identifier of the previous chat, voice, or task contact. '),
  ),
  'ContactFlowId?': type(ContactFlowIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the flow for initiating the tasks. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
    ),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
    ),
  ),
  Name: type(NameSchema).and(
    type('unknown').describe(
      'The name of a task that is shown to an agent in the Contact Control Panel (CCP).',
    ),
  ),
  'References?': type(ContactReferencesSchema).and(
    type('unknown').describe(
      'A formatted URL that is shown to an agent in the Contact Control Panel (CCP).',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the task that is shown to an agent in the Contact Control Panel (CCP).',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  'ScheduledTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
    ),
  ),
  'TaskTemplateId?': type(TaskTemplateIdSchema).and(
    type('unknown').describe('A unique identifier for the task template.'),
  ),
  'QuickConnectId?': type(QuickConnectIdSchema).and(
    type('unknown').describe('The identifier for the quick connect.'),
  ),
  'RelatedContactId?': type(ContactIdSchema).and(
    type('unknown').describe(
      'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/tasks.html#linked-tasks">related</a> to this contact.',
    ),
  ),
})

export type StartTaskContactRequestSchema = typeof StartTaskContactRequestSchema.infer

export const StopContactRecordingRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  ContactId: type(ContactIdSchema).and(type('unknown').describe('The identifier of the contact.')),
  InitialContactId: type(ContactIdSchema).and(
    type('unknown').describe(
      'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    ),
  ),
})

export type StopContactRecordingRequestSchema = typeof StopContactRecordingRequestSchema.infer

export const StopContactRequestSchema = type({
  ContactId: type(ContactIdSchema).and(type('unknown').describe('The ID of the contact.')),
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
})

export type StopContactRequestSchema = typeof StopContactRequestSchema.infer

export const StopContactStreamingRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  ContactId: type(ContactIdSchema).and(
    type('unknown').describe(
      'The identifier of the contact. This is the identifier of the contact that is associated with the first interaction with the contact center.',
    ),
  ),
  StreamingId: type(StreamingIdSchema).and(
    type('unknown').describe('The identifier of the streaming configuration enabled. '),
  ),
})

export type StopContactStreamingRequestSchema = typeof StopContactStreamingRequestSchema.infer

export const SuspendContactRecordingRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  ContactId: type(ContactIdSchema).and(type('unknown').describe('The identifier of the contact.')),
  InitialContactId: type(ContactIdSchema).and(
    type('unknown').describe(
      'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    ),
  ),
})

export type SuspendContactRecordingRequestSchema = typeof SuspendContactRecordingRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const TransferContactRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  ContactId: type(ContactIdSchema).and(
    type('unknown').describe('The identifier of the contact in this instance of Amazon Connect. '),
  ),
  'QueueId?': type(QueueIdSchema).and(type('unknown').describe('The identifier for the queue.')),
  'UserId?': type(AgentResourceIdSchema).and(
    type('unknown').describe('The identifier for the user.'),
  ),
  ContactFlowId: type(ContactFlowIdSchema).and(
    type('unknown').describe('The identifier of the flow.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type TransferContactRequestSchema = typeof TransferContactRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateAgentStatusDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type UpdateAgentStatusDescriptionSchema = typeof UpdateAgentStatusDescriptionSchema.infer

export const UpdateAgentStatusRequestSchema = type({
  'Name?': type(AgentStatusNameSchema).and(
    type('unknown').describe('The name of the agent status.'),
  ),
  'Description?': type(UpdateAgentStatusDescriptionSchema).and(
    type('unknown').describe('The description of the agent status.'),
  ),
  'State?': type(AgentStatusStateSchema).and(
    type('unknown').describe('The state of the agent status.'),
  ),
  'DisplayOrder?': type(AgentStatusOrderNumberSchema).and(
    type('unknown').describe('The display order of the agent status.'),
  ),
  'ResetOrderNumber?': type(BooleanSchema).and(
    type('unknown').describe('A number indicating the reset order of the agent status.'),
  ),
})

export type UpdateAgentStatusRequestSchema = typeof UpdateAgentStatusRequestSchema.infer

export const UpdateContactAttributesRequestSchema = type({
  InitialContactId: type(ContactIdSchema).and(
    type('unknown').describe(
      'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    ),
  ),
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  Attributes: type(AttributesSchema).and(
    type('unknown').describe(
      '<p>The Amazon Connect attributes. These attributes can be accessed in flows just like any other contact attributes.</p> <p>You can have up to 32,768 UTF-8 bytes across all attributes for a contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
    ),
  ),
})

export type UpdateContactAttributesRequestSchema = typeof UpdateContactAttributesRequestSchema.infer

export const UpdateContactFlowContentRequestSchema = type({
  Content: type(ContactFlowContentSchema).and(
    type('unknown').describe(
      'The JSON string that represents flow\'s content. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example contact flow in Amazon Connect Flow language</a>. ',
    ),
  ),
})

export type UpdateContactFlowContentRequestSchema =
  typeof UpdateContactFlowContentRequestSchema.infer

export const UpdateContactFlowMetadataRequestSchema = type({
  'Name?': type(ContactFlowNameSchema).and(type('unknown').describe('The name of the flow.')),
  'Description?': type(ContactFlowDescriptionSchema).and(
    type('unknown').describe('The description of the flow.'),
  ),
  'ContactFlowState?': type(ContactFlowStateSchema).and(
    type('unknown').describe('The state of flow.'),
  ),
})

export type UpdateContactFlowMetadataRequestSchema =
  typeof UpdateContactFlowMetadataRequestSchema.infer

export const UpdateContactFlowModuleContentRequestSchema = type({
  Content: type(ContactFlowModuleContentSchema).and(
    type('unknown').describe('The content of the flow module.'),
  ),
})

export type UpdateContactFlowModuleContentRequestSchema =
  typeof UpdateContactFlowModuleContentRequestSchema.infer

export const UpdateContactFlowModuleMetadataRequestSchema = type({
  'Name?': type(ContactFlowModuleNameSchema).and(
    type('unknown').describe('The name of the flow module.'),
  ),
  'Description?': type(ContactFlowModuleDescriptionSchema).and(
    type('unknown').describe('The description of the flow module.'),
  ),
  'State?': type(ContactFlowModuleStateSchema).and(
    type('unknown').describe('The state of flow module.'),
  ),
})

export type UpdateContactFlowModuleMetadataRequestSchema =
  typeof UpdateContactFlowModuleMetadataRequestSchema.infer

export const UpdateContactFlowNameRequestSchema = type({
  'Name?': type(ContactFlowNameSchema).and(type('unknown').describe('The name of the flow.')),
  'Description?': type(ContactFlowDescriptionSchema).and(
    type('unknown').describe('The description of the flow.'),
  ),
})

export type UpdateContactFlowNameRequestSchema = typeof UpdateContactFlowNameRequestSchema.infer

export const UpdateContactRequestSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the contact.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the contact.'),
  ),
  'References?': type(ContactReferencesSchema).and(
    type('unknown').describe(
      'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
    ),
  ),
})

export type UpdateContactRequestSchema = typeof UpdateContactRequestSchema.infer

export const UpdateContactScheduleRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    ),
  ),
  ContactId: type(ContactIdSchema).and(type('unknown').describe('The identifier of the contact.')),
  ScheduledTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
    ),
  ),
})

export type UpdateContactScheduleRequestSchema = typeof UpdateContactScheduleRequestSchema.infer

export const UpdateHoursOfOperationDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type UpdateHoursOfOperationDescriptionSchema =
  typeof UpdateHoursOfOperationDescriptionSchema.infer

export const UpdateHoursOfOperationRequestSchema = type({
  'Name?': type(CommonNameLength127Schema).and(
    type('unknown').describe('The name of the hours of operation.'),
  ),
  'Description?': type(UpdateHoursOfOperationDescriptionSchema).and(
    type('unknown').describe('The description of the hours of operation.'),
  ),
  'TimeZone?': type(TimeZoneSchema).and(
    type('unknown').describe('The time zone of the hours of operation.'),
  ),
  'Config?': type(HoursOfOperationConfigListSchema).and(
    type('unknown').describe('Configuration information of the hours of operation.'),
  ),
})

export type UpdateHoursOfOperationRequestSchema = typeof UpdateHoursOfOperationRequestSchema.infer

export const UpdateInstanceAttributeRequestSchema = type({
  Value: type(InstanceAttributeValueSchema).and(
    type('unknown').describe('The value for the attribute. Maximum character limit is 100. '),
  ),
})

export type UpdateInstanceAttributeRequestSchema = typeof UpdateInstanceAttributeRequestSchema.infer

export const UpdateInstanceStorageConfigRequestSchema = type({
  StorageConfig: InstanceStorageConfigSchema,
})

export type UpdateInstanceStorageConfigRequestSchema =
  typeof UpdateInstanceStorageConfigRequestSchema.infer

export const UpdateParticipantRoleConfigChannelInfoSchema = type({
  'Chat?': type(ChatParticipantRoleConfigSchema).and(
    type('unknown').describe('Configuration information for the chat participant role.'),
  ),
}).describe('Configuration information for the chat participant role.')

export type UpdateParticipantRoleConfigChannelInfoSchema =
  typeof UpdateParticipantRoleConfigChannelInfoSchema.infer

export const UpdateParticipantRoleConfigRequestSchema = type({
  ChannelConfiguration: type(UpdateParticipantRoleConfigChannelInfoSchema).and(
    type('unknown').describe('The Amazon Connect channel you want to configure.'),
  ),
})

export type UpdateParticipantRoleConfigRequestSchema =
  typeof UpdateParticipantRoleConfigRequestSchema.infer

export const UpdatePhoneNumberRequestSchema = type({
  TargetArn: type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type UpdatePhoneNumberRequestSchema = typeof UpdatePhoneNumberRequestSchema.infer

export const UpdateQueueHoursOfOperationRequestSchema = type({
  HoursOfOperationId: type(HoursOfOperationIdSchema).and(
    type('unknown').describe('The identifier for the hours of operation.'),
  ),
})

export type UpdateQueueHoursOfOperationRequestSchema =
  typeof UpdateQueueHoursOfOperationRequestSchema.infer

export const UpdateQueueMaxContactsRequestSchema = type({
  'MaxContacts?': type(QueueMaxContactsSchema).and(
    type('unknown').describe(
      'The maximum number of contacts that can be in the queue before it is considered full.',
    ),
  ),
})

export type UpdateQueueMaxContactsRequestSchema = typeof UpdateQueueMaxContactsRequestSchema.infer

export const UpdateQueueNameRequestSchema = type({
  'Name?': type(CommonNameLength127Schema).and(type('unknown').describe('The name of the queue.')),
  'Description?': type(QueueDescriptionSchema).and(
    type('unknown').describe('The description of the queue.'),
  ),
})

export type UpdateQueueNameRequestSchema = typeof UpdateQueueNameRequestSchema.infer

export const UpdateQueueOutboundCallerConfigRequestSchema = type({
  OutboundCallerConfig: type(OutboundCallerConfigSchema).and(
    type('unknown').describe('The outbound caller ID name, number, and outbound whisper flow.'),
  ),
})

export type UpdateQueueOutboundCallerConfigRequestSchema =
  typeof UpdateQueueOutboundCallerConfigRequestSchema.infer

export const UpdateQueueStatusRequestSchema = type({
  Status: type(QueueStatusSchema).and(type('unknown').describe('The status of the queue.')),
})

export type UpdateQueueStatusRequestSchema = typeof UpdateQueueStatusRequestSchema.infer

export const UpdateQuickConnectConfigRequestSchema = type({
  QuickConnectConfig: type(QuickConnectConfigSchema).and(
    type('unknown').describe('Information about the configuration settings for the quick connect.'),
  ),
})

export type UpdateQuickConnectConfigRequestSchema =
  typeof UpdateQuickConnectConfigRequestSchema.infer

export const UpdateQuickConnectDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type UpdateQuickConnectDescriptionSchema = typeof UpdateQuickConnectDescriptionSchema.infer

export const UpdateQuickConnectNameRequestSchema = type({
  'Name?': type(QuickConnectNameSchema).and(
    type('unknown').describe('The name of the quick connect.'),
  ),
  'Description?': type(UpdateQuickConnectDescriptionSchema).and(
    type('unknown').describe('The description of the quick connect.'),
  ),
})

export type UpdateQuickConnectNameRequestSchema = typeof UpdateQuickConnectNameRequestSchema.infer

export const UpdateRoutingProfileConcurrencyRequestSchema = type({
  MediaConcurrencies: type(MediaConcurrenciesSchema).and(
    type('unknown').describe(
      'The channels that agents can handle in the Contact Control Panel (CCP).',
    ),
  ),
})

export type UpdateRoutingProfileConcurrencyRequestSchema =
  typeof UpdateRoutingProfileConcurrencyRequestSchema.infer

export const UpdateRoutingProfileDefaultOutboundQueueRequestSchema = type({
  DefaultOutboundQueueId: type(QueueIdSchema).and(
    type('unknown').describe('The identifier for the default outbound queue.'),
  ),
})

export type UpdateRoutingProfileDefaultOutboundQueueRequestSchema =
  typeof UpdateRoutingProfileDefaultOutboundQueueRequestSchema.infer

export const UpdateRoutingProfileNameRequestSchema = type({
  'Name?': type(RoutingProfileNameSchema).and(
    type('unknown').describe(
      'The name of the routing profile. Must not be more than 127 characters.',
    ),
  ),
  'Description?': type(RoutingProfileDescriptionSchema).and(
    type('unknown').describe(
      'The description of the routing profile. Must not be more than 250 characters.',
    ),
  ),
})

export type UpdateRoutingProfileNameRequestSchema =
  typeof UpdateRoutingProfileNameRequestSchema.infer

export const UpdateRoutingProfileQueuesRequestSchema = type({
  QueueConfigs: type(RoutingProfileQueueConfigListSchema).and(
    type('unknown').describe(
      'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
    ),
  ),
})

export type UpdateRoutingProfileQueuesRequestSchema =
  typeof UpdateRoutingProfileQueuesRequestSchema.infer

export const UpdateRuleRequestSchema = type({
  Name: type(RuleNameSchema).and(
    type('unknown').describe(
      'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
    ),
  ),
  Function: type(RuleFunctionSchema).and(type('unknown').describe('The conditions of the rule.')),
  Actions: type(RuleActionsSchema).and(
    type('unknown').describe('A list of actions to be run when the rule is triggered.'),
  ),
  PublishStatus: type(RulePublishStatusSchema).and(
    type('unknown').describe('The publish status of the rule.'),
  ),
})

export type UpdateRuleRequestSchema = typeof UpdateRuleRequestSchema.infer

export const UpdateSecurityProfileRequestSchema = type({
  'Description?': type(SecurityProfileDescriptionSchema).and(
    type('unknown').describe('The description of the security profile.'),
  ),
  'Permissions?': type(PermissionsListSchema).and(
    type('unknown').describe(
      'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
    ),
  ),
  'AllowedAccessControlTags?': type(AllowedAccessControlTagsSchema).and(
    type('unknown').describe(
      'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
    ),
  ),
  'TagRestrictedResources?': type(TagRestrictedResourceListSchema).and(
    type('unknown').describe(
      'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
    ),
  ),
})

export type UpdateSecurityProfileRequestSchema = typeof UpdateSecurityProfileRequestSchema.infer

export const UpdateTaskTemplateRequestSchema = type({
  'Name?': type(TaskTemplateNameSchema).and(
    type('unknown').describe('The name of the task template.'),
  ),
  'Description?': type(TaskTemplateDescriptionSchema).and(
    type('unknown').describe('The description of the task template.'),
  ),
  'ContactFlowId?': type(ContactFlowIdSchema).and(
    type('unknown').describe(
      'The identifier of the flow that runs by default when a task is created by referencing this template.',
    ),
  ),
  'Constraints?': type(TaskTemplateConstraintsSchema).and(
    type('unknown').describe('Constraints that are applicable to the fields listed.'),
  ),
  'Defaults?': type(TaskTemplateDefaultsSchema).and(
    type('unknown').describe(
      'The default values for fields when a task is created by referencing this template.',
    ),
  ),
  'Status?': type(TaskTemplateStatusSchema).and(
    type('unknown').describe(
      'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
    ),
  ),
  'Fields?': type(TaskTemplateFieldsSchema).and(
    type('unknown').describe('Fields that are part of the template.'),
  ),
})

export type UpdateTaskTemplateRequestSchema = typeof UpdateTaskTemplateRequestSchema.infer

export const UpdateTrafficDistributionRequestSchema = type({
  'TelephonyConfig?': type(TelephonyConfigSchema).and(
    type('unknown').describe(
      'The distribution of traffic between the instance and its replica(s).',
    ),
  ),
})

export type UpdateTrafficDistributionRequestSchema =
  typeof UpdateTrafficDistributionRequestSchema.infer

export const UpdateUserHierarchyGroupNameRequestSchema = type({
  Name: type(HierarchyGroupNameSchema).and(
    type('unknown').describe(
      'The name of the hierarchy group. Must not be more than 100 characters.',
    ),
  ),
})

export type UpdateUserHierarchyGroupNameRequestSchema =
  typeof UpdateUserHierarchyGroupNameRequestSchema.infer

export const UpdateUserHierarchyRequestSchema = type({
  'HierarchyGroupId?': type(HierarchyGroupIdSchema).and(
    type('unknown').describe('The identifier of the hierarchy group.'),
  ),
})

export type UpdateUserHierarchyRequestSchema = typeof UpdateUserHierarchyRequestSchema.infer

export const UpdateUserHierarchyStructureRequestSchema = type({
  HierarchyStructure: type(HierarchyStructureUpdateSchema).and(
    type('unknown').describe('The hierarchy levels to update.'),
  ),
})

export type UpdateUserHierarchyStructureRequestSchema =
  typeof UpdateUserHierarchyStructureRequestSchema.infer

export const UpdateUserIdentityInfoRequestSchema = type({
  IdentityInfo: type(UserIdentityInfoSchema).and(
    type('unknown').describe('The identity information for the user.'),
  ),
})

export type UpdateUserIdentityInfoRequestSchema = typeof UpdateUserIdentityInfoRequestSchema.infer

export const UpdateUserPhoneConfigRequestSchema = type({
  PhoneConfig: type(UserPhoneConfigSchema).and(
    type('unknown').describe('Information about phone configuration settings for the user.'),
  ),
})

export type UpdateUserPhoneConfigRequestSchema = typeof UpdateUserPhoneConfigRequestSchema.infer

export const UpdateUserRoutingProfileRequestSchema = type({
  RoutingProfileId: type(RoutingProfileIdSchema).and(
    type('unknown').describe('The identifier of the routing profile for the user.'),
  ),
})

export type UpdateUserRoutingProfileRequestSchema =
  typeof UpdateUserRoutingProfileRequestSchema.infer

export const UpdateUserSecurityProfilesRequestSchema = type({
  SecurityProfileIds: type(SecurityProfileIdsSchema).and(
    type('unknown').describe('The identifiers of the security profiles for the user.'),
  ),
})

export type UpdateUserSecurityProfilesRequestSchema =
  typeof UpdateUserSecurityProfilesRequestSchema.infer
