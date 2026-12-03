import { resolver } from 'hono-openapi'
import * as v from 'valibot'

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

export const AlarmModelArnSchema = v.pipe(v.string(), v.metadata({ ref: 'AlarmModelArn' }))

export type AlarmModelArn = v.InferOutput<typeof AlarmModelArnSchema>

export const AlarmModelVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'AlarmModelVersion' }),
)

export type AlarmModelVersion = v.InferOutput<typeof AlarmModelVersionSchema>

export const AlarmModelVersionStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'ACTIVATING', 'INACTIVE', 'FAILED']),
  v.metadata({ ref: 'AlarmModelVersionStatus' }),
)

export type AlarmModelVersionStatus = v.InferOutput<typeof AlarmModelVersionStatusSchema>

export const CreateAlarmModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm model was created, in the Unix epoch format.'),
        ),
      ]),
      alarmModelArn: v.intersect([
        AlarmModelArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      alarmModelVersion: v.intersect([
        AlarmModelVersionSchema,
        v.pipe(v.any(), v.description('The version of the alarm model.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm model was last updated, in the Unix epoch format.'),
        ),
      ]),
      status: v.intersect([
        AlarmModelVersionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAlarmModelResponse' }),
)

export type CreateAlarmModelResponse = v.InferOutput<typeof CreateAlarmModelResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description("The tag's key."))]),
      value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description("The tag's value."))]),
    }),
    v.description('Metadata that can be used to manage the resource.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const InputPropertySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'InputProperty' }),
)

export type InputProperty = v.InferOutput<typeof InputPropertySchema>

export const ComparisonOperatorSchema = v.pipe(
  v.picklist(['GREATER', 'GREATER_OR_EQUAL', 'LESS', 'LESS_OR_EQUAL', 'EQUAL', 'NOT_EQUAL']),
  v.metadata({ ref: 'ComparisonOperator' }),
)

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const ThresholdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'Threshold' }),
)

export type Threshold = v.InferOutput<typeof ThresholdSchema>

export const SimpleRuleSchema = v.pipe(
  v.pipe(
    v.object({
      inputProperty: v.intersect([
        InputPropertySchema,
        v.pipe(
          v.any(),
          v.description(
            'The value on the left side of the comparison operator. You can specify an AWS IoT Events input attribute as an input property.',
          ),
        ),
      ]),
      comparisonOperator: v.intersect([
        ComparisonOperatorSchema,
        v.pipe(v.any(), v.description('The comparison operator.')),
      ]),
      threshold: v.intersect([
        ThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value on the right side of the comparison operator. You can enter a number or specify an AWS IoT Events input attribute.',
          ),
        ),
      ]),
    }),
    v.description(
      'A rule that compares an input property value to a threshold value with a comparison operator.',
    ),
  ),
  v.metadata({ ref: 'SimpleRule' }),
)

export type SimpleRule = v.InferOutput<typeof SimpleRuleSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ContentExpressionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'ContentExpression' }),
)

export type ContentExpression = v.InferOutput<typeof ContentExpressionSchema>

export const PayloadTypeSchema = v.pipe(
  v.picklist(['STRING', 'JSON']),
  v.metadata({ ref: 'PayloadType' }),
)

export type PayloadType = v.InferOutput<typeof PayloadTypeSchema>

export const PayloadSchema = v.pipe(
  v.pipe(
    v.object({
      contentExpression: v.intersect([
        ContentExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The content of the payload. You can use a string expression that includes quoted strings (<code>'&lt;string&gt;'</code>), variables (<code>$variable.&lt;variable-name&gt;</code>), input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>), string concatenations, and quoted strings that contain <code>${}</code> as the content. The recommended maximum size of a content expression is 1 KB.",
          ),
        ),
      ]),
      type: v.intersect([
        PayloadTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the payload type can be either <code>STRING</code> or <code>JSON</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Information needed to configure the payload.</p> <p>By default, AWS IoT Events generates a standard payload in JSON for any action. This action payload contains all attribute-value pairs that have the information about the detector model instance and the event triggered the action. To configure the action payload, you can use <code>contentExpression</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'Payload' }),
)

export type Payload = v.InferOutput<typeof PayloadSchema>

export const LambdaActionSchema = v.pipe(
  v.pipe(
    v.object({
      functionArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the Lambda function that is executed.')),
      ]),
      payload: v.optional(
        v.intersect([
          PayloadSchema,
          v.pipe(
            v.any(),
            v.description(
              'You can configure the action payload when you send a message to a Lambda function.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
    ),
  ),
  v.metadata({ ref: 'LambdaAction' }),
)

export type LambdaAction = v.InferOutput<typeof LambdaActionSchema>

export const NotificationTargetActionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ lambdaAction: LambdaActionSchema })),
    v.description(
      'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
    ),
  ),
  v.metadata({ ref: 'NotificationTargetActions' }),
)

export type NotificationTargetActions = v.InferOutput<typeof NotificationTargetActionsSchema>

export const SMSSenderIdSchema = v.pipe(v.string(), v.metadata({ ref: 'SMSSenderId' }))

export type SMSSenderId = v.InferOutput<typeof SMSSenderIdSchema>

export const NotificationAdditionalMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'NotificationAdditionalMessage' }),
)

export type NotificationAdditionalMessage = v.InferOutput<
  typeof NotificationAdditionalMessageSchema
>

export const IdentityStoreIdSchema = v.pipe(v.string(), v.metadata({ ref: 'IdentityStoreId' }))

export type IdentityStoreId = v.InferOutput<typeof IdentityStoreIdSchema>

export const SSOReferenceIdSchema = v.pipe(v.string(), v.metadata({ ref: 'SSOReferenceId' }))

export type SSOReferenceId = v.InferOutput<typeof SSOReferenceIdSchema>

export const SSOIdentitySchema = v.pipe(
  v.pipe(
    v.object({
      identityStoreId: v.intersect([
        IdentityStoreIdSchema,
        v.pipe(v.any(), v.description('The ID of the AWS SSO identity store.')),
      ]),
      userId: v.optional(
        v.intersect([SSOReferenceIdSchema, v.pipe(v.any(), v.description('The user ID.'))]),
      ),
    }),
    v.description(
      'Contains information about your identity source in AWS Single Sign-On. For more information, see the <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html">AWS Single Sign-On User Guide</a>.',
    ),
  ),
  v.metadata({ ref: 'SSOIdentity' }),
)

export type SSOIdentity = v.InferOutput<typeof SSOIdentitySchema>

export const RecipientDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ssoIdentity: v.intersect([
          SSOIdentitySchema,
          v.pipe(
            v.any(),
            v.description('The AWS Single Sign-On (AWS SSO) authentication information.'),
          ),
        ]),
      }),
    ),
    v.description('The information that identifies the recipient.'),
  ),
  v.metadata({ ref: 'RecipientDetail' }),
)

export type RecipientDetail = v.InferOutput<typeof RecipientDetailSchema>

export const RecipientDetailsSchema = v.pipe(
  v.pipe(v.array(RecipientDetailSchema), v.minLength(1)),
  v.metadata({ ref: 'RecipientDetails' }),
)

export type RecipientDetails = v.InferOutput<typeof RecipientDetailsSchema>

export const SMSConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      senderId: v.optional(
        v.intersect([SMSSenderIdSchema, v.pipe(v.any(), v.description('The sender ID.'))]),
      ),
      additionalMessage: v.optional(
        v.intersect([
          NotificationAdditionalMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The message that you want to send. The message can be up to 200 characters.',
            ),
          ),
        ]),
      ),
      recipients: v.intersect([
        RecipientDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies one or more recipients who receive the message.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive SMS messages to your AWS SSO store</a>.</p> </important>',
          ),
        ),
      ]),
    }),
    v.description('Contains the configuration information of SMS notifications.'),
  ),
  v.metadata({ ref: 'SMSConfiguration' }),
)

export type SMSConfiguration = v.InferOutput<typeof SMSConfigurationSchema>

export const SMSConfigurationsSchema = v.pipe(
  v.pipe(v.array(SMSConfigurationSchema), v.minLength(1)),
  v.metadata({ ref: 'SMSConfigurations' }),
)

export type SMSConfigurations = v.InferOutput<typeof SMSConfigurationsSchema>

export const FromEmailSchema = v.pipe(v.string(), v.metadata({ ref: 'FromEmail' }))

export type FromEmail = v.InferOutput<typeof FromEmailSchema>

export const EmailSubjectSchema = v.pipe(v.string(), v.metadata({ ref: 'EmailSubject' }))

export type EmailSubject = v.InferOutput<typeof EmailSubjectSchema>

export const EmailContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        subject: v.intersect([
          EmailSubjectSchema,
          v.pipe(v.any(), v.description('The subject of the email.')),
        ]),
        additionalMessage: v.intersect([
          NotificationAdditionalMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The message that you want to send. The message can be up to 200 characters.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains the subject and message of an email.'),
  ),
  v.metadata({ ref: 'EmailContent' }),
)

export type EmailContent = v.InferOutput<typeof EmailContentSchema>

export const EmailRecipientsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        to: v.intersect([
          RecipientDetailsSchema,
          v.pipe(v.any(), v.description('Specifies one or more recipients who receive the email.')),
        ]),
      }),
    ),
    v.description(
      '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'EmailRecipients' }),
)

export type EmailRecipients = v.InferOutput<typeof EmailRecipientsSchema>

export const EmailConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      from: v.intersect([
        FromEmailSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The email address that sends emails.</p> <important> <p>If you use the AWS IoT Events managed AWS Lambda function to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the email address that sends emails in Amazon SES</a>.</p> </important>',
          ),
        ),
      ]),
      content: v.optional(
        v.intersect([
          EmailContentSchema,
          v.pipe(v.any(), v.description('Contains the subject and message of an email.')),
        ]),
      ),
      recipients: v.intersect([
        EmailRecipientsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
          ),
        ),
      ]),
    }),
    v.description('Contains the configuration information of email notifications.'),
  ),
  v.metadata({ ref: 'EmailConfiguration' }),
)

export type EmailConfiguration = v.InferOutput<typeof EmailConfigurationSchema>

export const EmailConfigurationsSchema = v.pipe(
  v.pipe(v.array(EmailConfigurationSchema), v.minLength(1)),
  v.metadata({ ref: 'EmailConfigurations' }),
)

export type EmailConfigurations = v.InferOutput<typeof EmailConfigurationsSchema>

export const NotificationActionSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.intersect([
        NotificationTargetActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
          ),
        ),
      ]),
      smsConfigurations: v.optional(
        v.intersect([
          SMSConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description('Contains the configuration information of SMS notifications.'),
          ),
        ]),
      ),
      emailConfigurations: v.optional(
        v.intersect([
          EmailConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description('Contains the configuration information of email notifications.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
    ),
  ),
  v.metadata({ ref: 'NotificationAction' }),
)

export type NotificationAction = v.InferOutput<typeof NotificationActionSchema>

export const NotificationActionsSchema = v.pipe(
  v.pipe(v.array(NotificationActionSchema), v.minLength(1)),
  v.metadata({ ref: 'NotificationActions' }),
)

export type NotificationActions = v.InferOutput<typeof NotificationActionsSchema>

export const SNSTopicPublishActionSchema = v.pipe(
  v.pipe(
    v.object({
      targetArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the Amazon SNS target where the message is sent.'),
        ),
      ]),
      payload: v.optional(
        v.intersect([
          PayloadSchema,
          v.pipe(
            v.any(),
            v.description(
              'You can configure the action payload when you send a message as an Amazon SNS push notification.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information required to publish the Amazon SNS message.'),
  ),
  v.metadata({ ref: 'SNSTopicPublishAction' }),
)

export type SNSTopicPublishAction = v.InferOutput<typeof SNSTopicPublishActionSchema>

export const MQTTTopicSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'MQTTTopic' }),
)

export type MQTTTopic = v.InferOutput<typeof MQTTTopicSchema>

export const IotTopicPublishActionSchema = v.pipe(
  v.pipe(
    v.object({
      mqttTopic: v.intersect([
        MQTTTopicSchema,
        v.pipe(
          v.any(),
          v.description(
            'The MQTT topic of the message. You can use a string expression that includes variables (<code>$variable.&lt;variable-name&gt;</code>) and input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>) as the topic string.',
          ),
        ),
      ]),
      payload: v.optional(
        v.intersect([
          PayloadSchema,
          v.pipe(
            v.any(),
            v.description(
              'You can configure the action payload when you publish a message to an AWS IoT Core topic.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Information required to publish the MQTT message through the AWS IoT message broker.',
    ),
  ),
  v.metadata({ ref: 'IotTopicPublishAction' }),
)

export type IotTopicPublishAction = v.InferOutput<typeof IotTopicPublishActionSchema>

export const InputNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'InputName' }),
)

export type InputName = v.InferOutput<typeof InputNameSchema>

export const IotEventsActionSchema = v.pipe(
  v.pipe(
    v.object({
      inputName: v.intersect([
        InputNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the AWS IoT Events input where the data is sent.'),
        ),
      ]),
      payload: v.optional(
        v.intersect([
          PayloadSchema,
          v.pipe(
            v.any(),
            v.description(
              'You can configure the action payload when you send a message to an AWS IoT Events input.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Sends an AWS IoT Events input, passing in information about the detector model instance and the event that triggered the action.',
    ),
  ),
  v.metadata({ ref: 'IotEventsAction' }),
)

export type IotEventsAction = v.InferOutput<typeof IotEventsActionSchema>

export const QueueUrlSchema = v.pipe(v.string(), v.metadata({ ref: 'QueueUrl' }))

export type QueueUrl = v.InferOutput<typeof QueueUrlSchema>

export const UseBase64Schema = v.pipe(v.boolean(), v.metadata({ ref: 'UseBase64' }))

export type UseBase64 = v.InferOutput<typeof UseBase64Schema>

export const SqsActionSchema = v.pipe(
  v.pipe(
    v.object({
      queueUrl: v.intersect([
        QueueUrlSchema,
        v.pipe(v.any(), v.description('The URL of the SQS queue where the data is written.')),
      ]),
      useBase64: v.optional(
        v.intersect([
          UseBase64Schema,
          v.pipe(
            v.any(),
            v.description(
              'Set this to TRUE if you want the data to be base-64 encoded before it is written to the queue. Otherwise, set this to FALSE.',
            ),
          ),
        ]),
      ),
      payload: v.optional(
        v.intersect([
          PayloadSchema,
          v.pipe(
            v.any(),
            v.description(
              'You can configure the action payload when you send a message to an Amazon SQS queue.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
    ),
  ),
  v.metadata({ ref: 'SqsAction' }),
)

export type SqsAction = v.InferOutput<typeof SqsActionSchema>

export const DeliveryStreamNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DeliveryStreamName' }),
)

export type DeliveryStreamName = v.InferOutput<typeof DeliveryStreamNameSchema>

export const FirehoseSeparatorSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([\n\t])|(\r\n)|(,)/)),
  v.metadata({ ref: 'FirehoseSeparator' }),
)

export type FirehoseSeparator = v.InferOutput<typeof FirehoseSeparatorSchema>

export const FirehoseActionSchema = v.pipe(
  v.pipe(
    v.object({
      deliveryStreamName: v.intersect([
        DeliveryStreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Kinesis Data Firehose delivery stream where the data is written.',
          ),
        ),
      ]),
      separator: v.optional(
        v.intersect([
          FirehoseSeparatorSchema,
          v.pipe(
            v.any(),
            v.description(
              "A character separator that is used to separate records written to the Kinesis Data Firehose delivery stream. Valid values are: '\\n' (newline), '\\t' (tab), '\\r\\n' (Windows newline), ',' (comma).",
            ),
          ),
        ]),
      ),
      payload: v.optional(
        v.intersect([
          PayloadSchema,
          v.pipe(
            v.any(),
            v.description(
              'You can configure the action payload when you send a message to an Amazon Kinesis Data Firehose delivery stream.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
    ),
  ),
  v.metadata({ ref: 'FirehoseAction' }),
)

export type FirehoseAction = v.InferOutput<typeof FirehoseActionSchema>

export const DynamoKeyTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'DynamoKeyType' }))

export type DynamoKeyType = v.InferOutput<typeof DynamoKeyTypeSchema>

export const DynamoKeyFieldSchema = v.pipe(v.string(), v.metadata({ ref: 'DynamoKeyField' }))

export type DynamoKeyField = v.InferOutput<typeof DynamoKeyFieldSchema>

export const DynamoKeyValueSchema = v.pipe(v.string(), v.metadata({ ref: 'DynamoKeyValue' }))

export type DynamoKeyValue = v.InferOutput<typeof DynamoKeyValueSchema>

export const DynamoOperationSchema = v.pipe(v.string(), v.metadata({ ref: 'DynamoOperation' }))

export type DynamoOperation = v.InferOutput<typeof DynamoOperationSchema>

export const DynamoTableNameSchema = v.pipe(v.string(), v.metadata({ ref: 'DynamoTableName' }))

export type DynamoTableName = v.InferOutput<typeof DynamoTableNameSchema>

export const DynamoDBActionSchema = v.pipe(
  v.pipe(
    v.object({
      hashKeyType: v.optional(
        v.intersect([
          DynamoKeyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The data type for the hash key (also called the partition key). You can specify the following values:</p> <ul> <li> <p> <code>'STRING'</code> - The hash key is a string.</p> </li> <li> <p> <code>'NUMBER'</code> - The hash key is a number.</p> </li> </ul> <p>If you don't specify <code>hashKeyType</code>, the default value is <code>'STRING'</code>.</p>",
            ),
          ),
        ]),
      ),
      hashKeyField: v.intersect([
        DynamoKeyFieldSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the hash key (also called the partition key). The <code>hashKeyField</code> value must match the partition key of the target DynamoDB table.',
          ),
        ),
      ]),
      hashKeyValue: v.intersect([
        DynamoKeyValueSchema,
        v.pipe(
          v.any(),
          v.description('The value of the hash key (also called the partition key).'),
        ),
      ]),
      rangeKeyType: v.optional(
        v.intersect([
          DynamoKeyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The data type for the range key (also called the sort key), You can specify the following values:</p> <ul> <li> <p> <code>'STRING'</code> - The range key is a string.</p> </li> <li> <p> <code>'NUMBER'</code> - The range key is number.</p> </li> </ul> <p>If you don't specify <code>rangeKeyField</code>, the default value is <code>'STRING'</code>.</p>",
            ),
          ),
        ]),
      ),
      rangeKeyField: v.optional(
        v.intersect([
          DynamoKeyFieldSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the range key (also called the sort key). The <code>rangeKeyField</code> value must match the sort key of the target DynamoDB table. ',
            ),
          ),
        ]),
      ),
      rangeKeyValue: v.optional(
        v.intersect([
          DynamoKeyValueSchema,
          v.pipe(v.any(), v.description('The value of the range key (also called the sort key).')),
        ]),
      ),
      operation: v.optional(
        v.intersect([
          DynamoOperationSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The type of operation to perform. You can specify the following values: </p> <ul> <li> <p> <code>'INSERT'</code> - Insert data as a new item into the DynamoDB table. This item uses the specified hash key as a partition key. If you specified a range key, the item uses the range key as a sort key.</p> </li> <li> <p> <code>'UPDATE'</code> - Update an existing item of the DynamoDB table with new data. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.</p> </li> <li> <p> <code>'DELETE'</code> - Delete an existing item of the DynamoDB table. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.</p> </li> </ul> <p>If you don't specify this parameter, AWS IoT Events triggers the <code>'INSERT'</code> operation.</p>",
            ),
          ),
        ]),
      ),
      payloadField: v.optional(
        v.intersect([
          DynamoKeyFieldSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The name of the DynamoDB column that receives the action payload.</p> <p>If you don't specify this parameter, the name of the DynamoDB column is <code>payload</code>.</p>",
            ),
          ),
        ]),
      ),
      tableName: v.intersect([
        DynamoTableNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the DynamoDB table. The <code>tableName</code> value must match the table name of the target DynamoDB table. ',
          ),
        ),
      ]),
      payload: v.optional(PayloadSchema),
    }),
    v.description(
      '<p>Defines an action to write to the Amazon DynamoDB table that you created. The standard action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBAction</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>hashKeyType</code> parameter can be <code>\'STRING\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>hashKeyField</code> parameter can be <code>$input.GreenhouseInput.name</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>hashKeyValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.GreenhouseInput.temperature * 6 / 5 + 32} in Fahrenheit\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>If the defined payload type is a string, <code>DynamoDBAction</code> writes non-JSON data to the DynamoDB table as binary data. The DynamoDB console displays the data as Base64-encoded text. The value for the <code>payloadField</code> parameter is <code>&lt;payload-field&gt;_raw</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'DynamoDBAction' }),
)

export type DynamoDBAction = v.InferOutput<typeof DynamoDBActionSchema>

export const DynamoDBv2ActionSchema = v.pipe(
  v.pipe(
    v.object({
      tableName: v.intersect([
        DynamoTableNameSchema,
        v.pipe(v.any(), v.description('The name of the DynamoDB table.')),
      ]),
      payload: v.optional(PayloadSchema),
    }),
    v.description(
      '<p>Defines an action to write to the Amazon DynamoDB table that you created. The default action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBv2Action</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>tableName</code> parameter can be <code>\'GreenhouseTemperatureTable\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>tableName</code> parameter can be <code>$variable.ddbtableName</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>contentExpression</code> parameter in <code>Payload</code> uses a substitution template. </p> <p> <code>\'{\\"sensorID\\": \\"${$input.GreenhouseInput.sensor_id}\\", \\"temperature\\": \\"${$input.GreenhouseInput.temperature * 9 / 5 + 32}\\"}\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>The value for the <code>type</code> parameter in <code>Payload</code> must be <code>JSON</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'DynamoDBv2Action' }),
)

export type DynamoDBv2Action = v.InferOutput<typeof DynamoDBv2ActionSchema>

export const AssetPropertyEntryIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AssetPropertyEntryId' }),
)

export type AssetPropertyEntryId = v.InferOutput<typeof AssetPropertyEntryIdSchema>

export const AssetIdSchema = v.pipe(v.string(), v.metadata({ ref: 'AssetId' }))

export type AssetId = v.InferOutput<typeof AssetIdSchema>

export const AssetPropertyIdSchema = v.pipe(v.string(), v.metadata({ ref: 'AssetPropertyId' }))

export type AssetPropertyId = v.InferOutput<typeof AssetPropertyIdSchema>

export const AssetPropertyAliasSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AssetPropertyAlias' }),
)

export type AssetPropertyAlias = v.InferOutput<typeof AssetPropertyAliasSchema>

export const AssetPropertyStringValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AssetPropertyStringValue' }),
)

export type AssetPropertyStringValue = v.InferOutput<typeof AssetPropertyStringValueSchema>

export const AssetPropertyIntegerValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AssetPropertyIntegerValue' }),
)

export type AssetPropertyIntegerValue = v.InferOutput<typeof AssetPropertyIntegerValueSchema>

export const AssetPropertyDoubleValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AssetPropertyDoubleValue' }),
)

export type AssetPropertyDoubleValue = v.InferOutput<typeof AssetPropertyDoubleValueSchema>

export const AssetPropertyBooleanValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AssetPropertyBooleanValue' }),
)

export type AssetPropertyBooleanValue = v.InferOutput<typeof AssetPropertyBooleanValueSchema>

export const AssetPropertyVariantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        stringValue: v.intersect([
          AssetPropertyStringValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The asset property value is a string. You must use an expression, and the evaluated result should be a string.',
            ),
          ),
        ]),
        integerValue: v.intersect([
          AssetPropertyIntegerValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The asset property value is an integer. You must use an expression, and the evaluated result should be an integer.',
            ),
          ),
        ]),
        doubleValue: v.intersect([
          AssetPropertyDoubleValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The asset property value is a double. You must use an expression, and the evaluated result should be a double.',
            ),
          ),
        ]),
        booleanValue: v.intersect([
          AssetPropertyBooleanValueSchema,
          v.pipe(
            v.any(),
            v.description(
              "The asset property value is a Boolean value that must be <code>'TRUE'</code> or <code>'FALSE'</code>. You must use an expression, and the evaluated result should be a Boolean value.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A structure that contains an asset property value. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_Variant.html">Variant</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyVariant</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>integerValue</code> parameter can be <code>\'100\'</code>.</p> </li> <li> <p>For references, you must specify either variables or parameters. For example, the value for the <code>booleanValue</code> parameter can be <code>$variable.offline</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates. </p> <p>In the following example, the value for the <code>doubleValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.TemperatureInput.sensorData.temperature * 6 / 5 + 32}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You must specify one of the following value types, depending on the <code>dataType</code> of the specified asset property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetProperty.html">AssetProperty</a> in the <i>AWS IoT SiteWise API Reference</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'AssetPropertyVariant' }),
)

export type AssetPropertyVariant = v.InferOutput<typeof AssetPropertyVariantSchema>

export const AssetPropertyTimeInSecondsSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AssetPropertyTimeInSeconds' }),
)

export type AssetPropertyTimeInSeconds = v.InferOutput<typeof AssetPropertyTimeInSecondsSchema>

export const AssetPropertyOffsetInNanosSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AssetPropertyOffsetInNanos' }),
)

export type AssetPropertyOffsetInNanos = v.InferOutput<typeof AssetPropertyOffsetInNanosSchema>

export const AssetPropertyTimestampSchema = v.pipe(
  v.pipe(
    v.object({
      timeInSeconds: v.intersect([
        AssetPropertyTimeInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp, in seconds, in the Unix epoch format. The valid range is between 1-31556889864403199.',
          ),
        ),
      ]),
      offsetInNanos: v.optional(
        v.intersect([
          AssetPropertyOffsetInNanosSchema,
          v.pipe(
            v.any(),
            v.description(
              'The nanosecond offset converted from <code>timeInSeconds</code>. The valid range is between 0-999999999.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A structure that contains timestamp information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_TimeInNanos.html">TimeInNanos</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyTimestamp</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>timeInSeconds</code> parameter can be <code>\'1586400675\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>offsetInNanos</code> parameter can be <code>$variable.time</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>timeInSeconds</code> parameter uses a substitution template.</p> <p> <code>\'${$input.TemperatureInput.sensorData.timestamp / 1000}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'AssetPropertyTimestamp' }),
)

export type AssetPropertyTimestamp = v.InferOutput<typeof AssetPropertyTimestampSchema>

export const AssetPropertyQualitySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AssetPropertyQuality' }),
)

export type AssetPropertyQuality = v.InferOutput<typeof AssetPropertyQualitySchema>

export const AssetPropertyValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        value: v.intersect([
          AssetPropertyVariantSchema,
          v.pipe(v.any(), v.description('The value to send to an asset property.')),
        ]),
        timestamp: v.intersect([
          AssetPropertyTimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp associated with the asset property value. The default is the current event time.',
            ),
          ),
        ]),
        quality: v.intersect([
          AssetPropertyQualitySchema,
          v.pipe(
            v.any(),
            v.description(
              "The quality of the asset property value. The value must be <code>'GOOD'</code>, <code>'BAD'</code>, or <code>'UNCERTAIN'</code>.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A structure that contains value information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetPropertyValue.html">AssetPropertyValue</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyValue</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>quality</code> parameter can be <code>\'GOOD\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>quality</code> parameter can be <code>$input.TemperatureInput.sensorData.quality</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'AssetPropertyValue' }),
)

export type AssetPropertyValue = v.InferOutput<typeof AssetPropertyValueSchema>

export const IotSiteWiseActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entryId: v.intersect([
          AssetPropertyEntryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for this entry. You can use the entry ID to track which data entry causes an error in case of failure. The default is a new unique identifier.',
            ),
          ),
        ]),
        assetId: v.intersect([
          AssetIdSchema,
          v.pipe(v.any(), v.description('The ID of the asset that has the specified property.')),
        ]),
        propertyId: v.intersect([
          AssetPropertyIdSchema,
          v.pipe(v.any(), v.description('The ID of the asset property.')),
        ]),
        propertyAlias: v.intersect([
          AssetPropertyAliasSchema,
          v.pipe(v.any(), v.description('The alias of the asset property.')),
        ]),
        propertyValue: v.intersect([
          AssetPropertyValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value to send to the asset property. This value contains timestamp, quality, and value (TQV) information. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Sends information about the detector model instance and the event that triggered the action to a specified asset property in AWS IoT SiteWise.</p> <p>You must use expressions for all parameters in <code>IotSiteWiseAction</code>. The expressions accept literals, operators, functions, references, and substitutions templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>propertyAlias</code> parameter can be <code>\'/company/windfarm/3/turbine/7/temperature\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>assetId</code> parameter can be <code>$input.TurbineInput.assetId1</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>propertyAlias</code> parameter uses a substitution template. </p> <p> <code>\'company/windfarm/${$input.TemperatureInput.sensorData.windfarmID}/turbine/ ${$input.TemperatureInput.sensorData.turbineID}/temperature\'</code> </p> </li> </ul> <p>You must specify either <code>propertyAlias</code> or both <code>assetId</code> and <code>propertyId</code> to identify the target asset property in AWS IoT SiteWise.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'IotSiteWiseAction' }),
)

export type IotSiteWiseAction = v.InferOutput<typeof IotSiteWiseActionSchema>

export const AlarmActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sns: SNSTopicPublishActionSchema,
        iotTopicPublish: IotTopicPublishActionSchema,
        lambda: LambdaActionSchema,
        iotEvents: IotEventsActionSchema,
        sqs: SqsActionSchema,
        firehose: FirehoseActionSchema,
        dynamoDB: DynamoDBActionSchema,
        dynamoDBv2: DynamoDBv2ActionSchema,
        iotSiteWise: IotSiteWiseActionSchema,
      }),
    ),
    v.description(
      'Specifies one of the following actions to receive notifications when the alarm state changes.',
    ),
  ),
  v.metadata({ ref: 'AlarmAction' }),
)

export type AlarmAction = v.InferOutput<typeof AlarmActionSchema>

export const AlarmActionsSchema = v.pipe(
  v.array(AlarmActionSchema),
  v.metadata({ ref: 'AlarmActions' }),
)

export type AlarmActions = v.InferOutput<typeof AlarmActionsSchema>

export const DisabledOnInitializationSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'DisabledOnInitialization' }),
)

export type DisabledOnInitialization = v.InferOutput<typeof DisabledOnInitializationSchema>

export const InitializationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      disabledOnInitialization: v.intersect([
        DisabledOnInitializationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value must be <code>TRUE</code> or <code>FALSE</code>. If <code>FALSE</code>, all alarm instances created based on the alarm model are activated. The default value is <code>TRUE</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
    ),
  ),
  v.metadata({ ref: 'InitializationConfiguration' }),
)

export type InitializationConfiguration = v.InferOutput<typeof InitializationConfigurationSchema>

export const AcknowledgeFlowEnabledSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'AcknowledgeFlowEnabled' }),
)

export type AcknowledgeFlowEnabled = v.InferOutput<typeof AcknowledgeFlowEnabledSchema>

export const AcknowledgeFlowSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.intersect([
        AcknowledgeFlowEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "The value must be <code>TRUE</code> or <code>FALSE</code>. If <code>TRUE</code>, you receive a notification when the alarm state changes. You must choose to acknowledge the notification before the alarm state can return to <code>NORMAL</code>. If <code>FALSE</code>, you won't receive notifications. The alarm automatically changes to the <code>NORMAL</code> state when the input property value returns to the specified range.",
          ),
        ),
      ]),
    }),
    v.description('Specifies whether to get notified for alarm state changes.'),
  ),
  v.metadata({ ref: 'AcknowledgeFlow' }),
)

export type AcknowledgeFlow = v.InferOutput<typeof AcknowledgeFlowSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalFailureException' }),
)

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const DetectorModelNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'DetectorModelName' }),
)

export type DetectorModelName = v.InferOutput<typeof DetectorModelNameSchema>

export const DetectorModelVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'DetectorModelVersion' }),
)

export type DetectorModelVersion = v.InferOutput<typeof DetectorModelVersionSchema>

export const DetectorModelDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'DetectorModelDescription' }),
)

export type DetectorModelDescription = v.InferOutput<typeof DetectorModelDescriptionSchema>

export const DetectorModelArnSchema = v.pipe(v.string(), v.metadata({ ref: 'DetectorModelArn' }))

export type DetectorModelArn = v.InferOutput<typeof DetectorModelArnSchema>

export const DetectorModelVersionStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'ACTIVATING', 'INACTIVE', 'DEPRECATED', 'DRAFT', 'PAUSED', 'FAILED']),
  v.metadata({ ref: 'DetectorModelVersionStatus' }),
)

export type DetectorModelVersionStatus = v.InferOutput<typeof DetectorModelVersionStatusSchema>

export const AttributeJsonPathSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'AttributeJsonPath' }),
)

export type AttributeJsonPath = v.InferOutput<typeof AttributeJsonPathSchema>

export const EvaluationMethodSchema = v.pipe(
  v.picklist(['BATCH', 'SERIAL']),
  v.metadata({ ref: 'EvaluationMethod' }),
)

export type EvaluationMethod = v.InferOutput<typeof EvaluationMethodSchema>

export const DetectorModelConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectorModelName: v.intersect([
          DetectorModelNameSchema,
          v.pipe(v.any(), v.description('The name of the detector model.')),
        ]),
        detectorModelVersion: v.intersect([
          DetectorModelVersionSchema,
          v.pipe(v.any(), v.description('The version of the detector model.')),
        ]),
        detectorModelDescription: v.intersect([
          DetectorModelDescriptionSchema,
          v.pipe(v.any(), v.description('A brief description of the detector model.')),
        ]),
        detectorModelArn: v.intersect([
          DetectorModelArnSchema,
          v.pipe(v.any(), v.description('The ARN of the detector model.')),
        ]),
        roleArn: v.intersect([
          AmazonResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
            ),
          ),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the detector model was created.')),
        ]),
        lastUpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the detector model was last updated.')),
        ]),
        status: v.intersect([
          DetectorModelVersionStatusSchema,
          v.pipe(v.any(), v.description('The status of the detector model.')),
        ]),
        key: v.intersect([
          AttributeJsonPathSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value used to identify a detector instance. When a device or system sends input, a new detector instance with a unique key value is created. AWS IoT Events can continue to route input to its corresponding detector instance based on this identifying information. </p> <p>This parameter uses a JSON-path expression to select the attribute-value pair in the message payload that is used for identification. To route the message to the correct detector instance, the device must send a message payload that contains the same attribute-value.</p>',
            ),
          ),
        ]),
        evaluationMethod: v.intersect([
          EvaluationMethodSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the order in which events are evaluated and how actions are executed. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about how the detector model is configured.'),
  ),
  v.metadata({ ref: 'DetectorModelConfiguration' }),
)

export type DetectorModelConfiguration = v.InferOutput<typeof DetectorModelConfigurationSchema>

export const CreateDetectorModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      detectorModelConfiguration: v.intersect([
        DetectorModelConfigurationSchema,
        v.pipe(v.any(), v.description('Information about how the detector model is configured.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDetectorModelResponse' }),
)

export type CreateDetectorModelResponse = v.InferOutput<typeof CreateDetectorModelResponseSchema>

export const StateNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'StateName' }),
)

export type StateName = v.InferOutput<typeof StateNameSchema>

export const EventNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'EventName' }),
)

export type EventName = v.InferOutput<typeof EventNameSchema>

export const ConditionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(512)),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const VariableNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'VariableName' }),
)

export type VariableName = v.InferOutput<typeof VariableNameSchema>

export const VariableValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'VariableValue' }),
)

export type VariableValue = v.InferOutput<typeof VariableValueSchema>

export const SetVariableActionSchema = v.pipe(
  v.pipe(
    v.object({
      variableName: v.intersect([
        VariableNameSchema,
        v.pipe(v.any(), v.description('The name of the variable.')),
      ]),
      value: v.intersect([
        VariableValueSchema,
        v.pipe(v.any(), v.description('The new value of the variable.')),
      ]),
    }),
    v.description('Information about the variable and its new value.'),
  ),
  v.metadata({ ref: 'SetVariableAction' }),
)

export type SetVariableAction = v.InferOutput<typeof SetVariableActionSchema>

export const TimerNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TimerName' }),
)

export type TimerName = v.InferOutput<typeof TimerNameSchema>

export const SecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(31622400)),
  v.metadata({ ref: 'Seconds' }),
)

export type Seconds = v.InferOutput<typeof SecondsSchema>

export const SetTimerActionSchema = v.pipe(
  v.pipe(
    v.object({
      timerName: v.intersect([
        TimerNameSchema,
        v.pipe(v.any(), v.description('The name of the timer.')),
      ]),
      seconds: v.optional(
        v.intersect([
          SecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of seconds until the timer expires. The minimum value is 60 seconds to ensure accuracy. The maximum value is 31622400 seconds. seconds is deprecated. You can use durationExpression for SetTimerAction. The value of seconds can be used as a string expression for durationExpression.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      durationExpression: v.optional(
        v.intersect([
          VariableValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The duration of the timer, in seconds. You can use a string expression that includes numbers, variables (<code>$variable.&lt;variable-name&gt;</code>), and input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>) as the duration. The range of the duration is 1-31622400 seconds. To ensure accuracy, the minimum duration is 60 seconds. The evaluated result of the duration is rounded down to the nearest whole number. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information needed to set the timer.'),
  ),
  v.metadata({ ref: 'SetTimerAction' }),
)

export type SetTimerAction = v.InferOutput<typeof SetTimerActionSchema>

export const ClearTimerActionSchema = v.pipe(
  v.pipe(
    v.object({
      timerName: v.intersect([
        TimerNameSchema,
        v.pipe(v.any(), v.description('The name of the timer to clear.')),
      ]),
    }),
    v.description('Information needed to clear the timer.'),
  ),
  v.metadata({ ref: 'ClearTimerAction' }),
)

export type ClearTimerAction = v.InferOutput<typeof ClearTimerActionSchema>

export const ResetTimerActionSchema = v.pipe(
  v.pipe(
    v.object({
      timerName: v.intersect([
        TimerNameSchema,
        v.pipe(v.any(), v.description('The name of the timer to reset.')),
      ]),
    }),
    v.description(
      "Information required to reset the timer. The timer is reset to the previously evaluated result of the duration. The duration expression isn't reevaluated when you reset the timer.",
    ),
  ),
  v.metadata({ ref: 'ResetTimerAction' }),
)

export type ResetTimerAction = v.InferOutput<typeof ResetTimerActionSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        setVariable: v.intersect([
          SetVariableActionSchema,
          v.pipe(v.any(), v.description('Sets a variable to a specified value.')),
        ]),
        sns: v.intersect([
          SNSTopicPublishActionSchema,
          v.pipe(v.any(), v.description('Sends an Amazon SNS message.')),
        ]),
        iotTopicPublish: v.intersect([
          IotTopicPublishActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Publishes an MQTT message with the given topic to the AWS IoT message broker.',
            ),
          ),
        ]),
        setTimer: v.intersect([
          SetTimerActionSchema,
          v.pipe(v.any(), v.description('Information needed to set the timer.')),
        ]),
        clearTimer: v.intersect([
          ClearTimerActionSchema,
          v.pipe(v.any(), v.description('Information needed to clear the timer.')),
        ]),
        resetTimer: v.intersect([
          ResetTimerActionSchema,
          v.pipe(v.any(), v.description('Information needed to reset the timer.')),
        ]),
        lambda: v.intersect([
          LambdaActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
            ),
          ),
        ]),
        iotEvents: v.intersect([
          IotEventsActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sends AWS IoT Events input, which passes information about the detector model instance and the event that triggered the action.',
            ),
          ),
        ]),
        sqs: v.intersect([
          SqsActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
            ),
          ),
        ]),
        firehose: v.intersect([
          FirehoseActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
            ),
          ),
        ]),
        dynamoDB: v.intersect([
          DynamoDBActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Writes to the DynamoDB table that you created. The default action payload contains all attribute-value pairs that have the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-event-actions.html">Actions</a> in <i>AWS IoT Events Developer Guide</i>.',
            ),
          ),
        ]),
        dynamoDBv2: v.intersect([
          DynamoDBv2ActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Writes to the DynamoDB table that you created. The default action payload contains all attribute-value pairs that have the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-event-actions.html">Actions</a> in <i>AWS IoT Events Developer Guide</i>.',
            ),
          ),
        ]),
        iotSiteWise: v.intersect([
          IotSiteWiseActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sends information about the detector model instance and the event that triggered the action to an asset property in AWS IoT SiteWise .',
            ),
          ),
        ]),
      }),
    ),
    v.description('An action to be performed when the <code>condition</code> is TRUE.'),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const ActionsSchema = v.pipe(v.array(ActionSchema), v.metadata({ ref: 'Actions' }))

export type Actions = v.InferOutput<typeof ActionsSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.object({
      eventName: v.intersect([
        EventNameSchema,
        v.pipe(v.any(), v.description('The name of the event.')),
      ]),
      condition: v.optional(
        v.intersect([
          ConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional. The Boolean expression that, when TRUE, causes the <code>actions</code> to be performed. If not present, the actions are performed (=TRUE). If the expression result is not a Boolean value, the actions are not performed (=FALSE).',
            ),
          ),
        ]),
      ),
      actions: v.optional(
        v.intersect([
          ActionsSchema,
          v.pipe(v.any(), v.description('The actions to be performed.')),
        ]),
      ),
    }),
    v.description(
      'Specifies the <code>actions</code> to be performed when the <code>condition</code> evaluates to TRUE.',
    ),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventsSchema = v.pipe(v.array(EventSchema), v.metadata({ ref: 'Events' }))

export type Events = v.InferOutput<typeof EventsSchema>

export const TransitionEventSchema = v.pipe(
  v.pipe(
    v.object({
      eventName: v.intersect([
        EventNameSchema,
        v.pipe(v.any(), v.description('The name of the transition event.')),
      ]),
      condition: v.intersect([
        ConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Required. A Boolean expression that when TRUE causes the actions to be performed and the <code>nextState</code> to be entered.',
          ),
        ),
      ]),
      actions: v.optional(
        v.intersect([
          ActionsSchema,
          v.pipe(v.any(), v.description('The actions to be performed.')),
        ]),
      ),
      nextState: v.intersect([
        StateNameSchema,
        v.pipe(v.any(), v.description('The next state to enter.')),
      ]),
    }),
    v.description(
      'Specifies the actions performed and the next state entered when a <code>condition</code> evaluates to TRUE.',
    ),
  ),
  v.metadata({ ref: 'TransitionEvent' }),
)

export type TransitionEvent = v.InferOutput<typeof TransitionEventSchema>

export const TransitionEventsSchema = v.pipe(
  v.array(TransitionEventSchema),
  v.metadata({ ref: 'TransitionEvents' }),
)

export type TransitionEvents = v.InferOutput<typeof TransitionEventsSchema>

export const OnInputLifecycleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        events: v.intersect([
          EventsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the actions performed when the <code>condition</code> evaluates to TRUE.',
            ),
          ),
        ]),
        transitionEvents: v.intersect([
          TransitionEventsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the actions performed, and the next state entered, when a <code>condition</code> evaluates to TRUE.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies the actions performed when the <code>condition</code> evaluates to TRUE.',
    ),
  ),
  v.metadata({ ref: 'OnInputLifecycle' }),
)

export type OnInputLifecycle = v.InferOutput<typeof OnInputLifecycleSchema>

export const OnEnterLifecycleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        events: v.intersect([
          EventsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the actions that are performed when the state is entered and the <code>condition</code> is <code>TRUE</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
    ),
  ),
  v.metadata({ ref: 'OnEnterLifecycle' }),
)

export type OnEnterLifecycle = v.InferOutput<typeof OnEnterLifecycleSchema>

export const OnExitLifecycleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        events: v.intersect([
          EventsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the <code>actions</code> that are performed when the state is exited and the <code>condition</code> is <code>TRUE</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
    ),
  ),
  v.metadata({ ref: 'OnExitLifecycle' }),
)

export type OnExitLifecycle = v.InferOutput<typeof OnExitLifecycleSchema>

export const StateSchema = v.pipe(
  v.pipe(
    v.object({
      stateName: v.intersect([
        StateNameSchema,
        v.pipe(v.any(), v.description('The name of the state.')),
      ]),
      onInput: v.optional(
        v.intersect([
          OnInputLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              'When an input is received and the <code>condition</code> is TRUE, perform the specified <code>actions</code>.',
            ),
          ),
        ]),
      ),
      onEnter: v.optional(
        v.intersect([
          OnEnterLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
            ),
          ),
        ]),
      ),
      onExit: v.optional(
        v.intersect([
          OnExitLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information that defines a state of a detector.'),
  ),
  v.metadata({ ref: 'State' }),
)

export type State = v.InferOutput<typeof StateSchema>

export const StatesSchema = v.pipe(
  v.pipe(v.array(StateSchema), v.minLength(1)),
  v.metadata({ ref: 'States' }),
)

export type States = v.InferOutput<typeof StatesSchema>

export const InputDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'InputDescription' }),
)

export type InputDescription = v.InferOutput<typeof InputDescriptionSchema>

export const InputArnSchema = v.pipe(v.string(), v.metadata({ ref: 'InputArn' }))

export type InputArn = v.InferOutput<typeof InputArnSchema>

export const InputStatusSchema = v.pipe(
  v.picklist(['CREATING', 'UPDATING', 'ACTIVE', 'DELETING']),
  v.metadata({ ref: 'InputStatus' }),
)

export type InputStatus = v.InferOutput<typeof InputStatusSchema>

export const InputConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      inputName: v.intersect([
        InputNameSchema,
        v.pipe(v.any(), v.description('The name of the input.')),
      ]),
      inputDescription: v.optional(
        v.intersect([
          InputDescriptionSchema,
          v.pipe(v.any(), v.description('A brief description of the input.')),
        ]),
      ),
      inputArn: v.intersect([
        InputArnSchema,
        v.pipe(v.any(), v.description('The ARN of the input.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the input was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the input was updated.')),
      ]),
      status: v.intersect([
        InputStatusSchema,
        v.pipe(v.any(), v.description('The status of the input.')),
      ]),
    }),
    v.description('Information about the configuration of an input.'),
  ),
  v.metadata({ ref: 'InputConfiguration' }),
)

export type InputConfiguration = v.InferOutput<typeof InputConfigurationSchema>

export const CreateInputResponseSchema = v.pipe(
  v.partial(
    v.object({
      inputConfiguration: v.intersect([
        InputConfigurationSchema,
        v.pipe(v.any(), v.description('Information about the configuration of the input.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateInputResponse' }),
)

export type CreateInputResponse = v.InferOutput<typeof CreateInputResponseSchema>

export const AttributeSchema = v.pipe(
  v.pipe(
    v.object({
      jsonPath: v.intersect([
        AttributeJsonPathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An expression that specifies an attribute-value pair in a JSON structure. Use this to specify an attribute from the JSON payload that is made available by the input. Inputs are derived from messages sent to AWS IoT Events (<code>BatchPutMessage</code>). Each such message contains a JSON payload. The attribute (and its paired value) specified here are available for use in the <code>condition</code> expressions used by detectors. </p> <p>Syntax: <code>&lt;field-name&gt;.&lt;field-name&gt;...</code> </p>',
          ),
        ),
      ]),
    }),
    v.description(
      'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload. Those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors. ',
    ),
  ),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributesSchema = v.pipe(
  v.pipe(v.array(AttributeSchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'Attributes' }),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const DeleteAlarmModelResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAlarmModelResponse' }),
)

export type DeleteAlarmModelResponse = v.InferOutput<typeof DeleteAlarmModelResponseSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DeleteDetectorModelResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDetectorModelResponse' }),
)

export type DeleteDetectorModelResponse = v.InferOutput<typeof DeleteDetectorModelResponseSchema>

export const DeleteInputResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteInputResponse' }),
)

export type DeleteInputResponse = v.InferOutput<typeof DeleteInputResponseSchema>

export const StatusMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'StatusMessage' }))

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const AlarmModelNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'AlarmModelName' }),
)

export type AlarmModelName = v.InferOutput<typeof AlarmModelNameSchema>

export const AlarmModelDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'AlarmModelDescription' }),
)

export type AlarmModelDescription = v.InferOutput<typeof AlarmModelDescriptionSchema>

export const SeveritySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'Severity' }),
)

export type Severity = v.InferOutput<typeof SeveritySchema>

export const AlarmRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        simpleRule: v.intersect([
          SimpleRuleSchema,
          v.pipe(
            v.any(),
            v.description(
              'A rule that compares an input property value to a threshold value with a comparison operator.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Defines when your alarm is invoked.'),
  ),
  v.metadata({ ref: 'AlarmRule' }),
)

export type AlarmRule = v.InferOutput<typeof AlarmRuleSchema>

export const AlarmNotificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        notificationActions: v.intersect([
          NotificationActionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about one or more notification actions.'),
  ),
  v.metadata({ ref: 'AlarmNotification' }),
)

export type AlarmNotification = v.InferOutput<typeof AlarmNotificationSchema>

export const AlarmEventActionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alarmActions: v.intersect([
          AlarmActionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies one or more supported actions to receive notifications when the alarm state changes.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about one or more alarm actions.'),
  ),
  v.metadata({ ref: 'AlarmEventActions' }),
)

export type AlarmEventActions = v.InferOutput<typeof AlarmEventActionsSchema>

export const AlarmCapabilitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        initializationConfiguration: v.intersect([
          InitializationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
            ),
          ),
        ]),
        acknowledgeFlow: v.intersect([
          AcknowledgeFlowSchema,
          v.pipe(
            v.any(),
            v.description('Specifies whether to get notified for alarm state changes.'),
          ),
        ]),
      }),
    ),
    v.description('Contains the configuration information of alarm state changes.'),
  ),
  v.metadata({ ref: 'AlarmCapabilities' }),
)

export type AlarmCapabilities = v.InferOutput<typeof AlarmCapabilitiesSchema>

export const DescribeAlarmModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm model was created, in the Unix epoch format.'),
        ),
      ]),
      alarmModelArn: v.intersect([
        AlarmModelArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      alarmModelVersion: v.intersect([
        AlarmModelVersionSchema,
        v.pipe(v.any(), v.description('The version of the alarm model.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm model was last updated, in the Unix epoch format.'),
        ),
      ]),
      status: v.intersect([
        AlarmModelVersionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
          ),
        ),
      ]),
      statusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(' Contains information about the status of the alarm model. '),
        ),
      ]),
      alarmModelName: v.intersect([
        AlarmModelNameSchema,
        v.pipe(v.any(), v.description('The name of the alarm model.')),
      ]),
      alarmModelDescription: v.intersect([
        AlarmModelDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the alarm model.')),
      ]),
      roleArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      key: v.intersect([
        AttributeJsonPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          ),
        ),
      ]),
      severity: v.intersect([
        SeveritySchema,
        v.pipe(
          v.any(),
          v.description('A non-negative integer that reflects the severity level of the alarm.'),
        ),
      ]),
      alarmRule: v.intersect([
        AlarmRuleSchema,
        v.pipe(v.any(), v.description('Defines when your alarm is invoked.')),
      ]),
      alarmNotification: v.intersect([
        AlarmNotificationSchema,
        v.pipe(
          v.any(),
          v.description('Contains information about one or more notification actions.'),
        ),
      ]),
      alarmEventActions: v.intersect([
        AlarmEventActionsSchema,
        v.pipe(v.any(), v.description('Contains information about one or more alarm actions.')),
      ]),
      alarmCapabilities: v.intersect([
        AlarmCapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of alarm state changes.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAlarmModelResponse' }),
)

export type DescribeAlarmModelResponse = v.InferOutput<typeof DescribeAlarmModelResponseSchema>

export const DetectorModelDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      states: v.intersect([
        StatesSchema,
        v.pipe(v.any(), v.description('Information about the states of the detector.')),
      ]),
      initialStateName: v.intersect([
        StateNameSchema,
        v.pipe(
          v.any(),
          v.description('The state that is entered at the creation of each detector (instance).'),
        ),
      ]),
    }),
    v.description('Information that defines how a detector operates.'),
  ),
  v.metadata({ ref: 'DetectorModelDefinition' }),
)

export type DetectorModelDefinition = v.InferOutput<typeof DetectorModelDefinitionSchema>

export const DetectorModelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectorModelDefinition: v.intersect([
          DetectorModelDefinitionSchema,
          v.pipe(v.any(), v.description('Information that defines how a detector operates.')),
        ]),
        detectorModelConfiguration: v.intersect([
          DetectorModelConfigurationSchema,
          v.pipe(v.any(), v.description('Information about how the detector is configured.')),
        ]),
      }),
    ),
    v.description('Information about the detector model.'),
  ),
  v.metadata({ ref: 'DetectorModel' }),
)

export type DetectorModel = v.InferOutput<typeof DetectorModelSchema>

export const DescribeDetectorModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      detectorModel: v.intersect([
        DetectorModelSchema,
        v.pipe(v.any(), v.description('Information about the detector model.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDetectorModelResponse' }),
)

export type DescribeDetectorModelResponse = v.InferOutput<
  typeof DescribeDetectorModelResponseSchema
>

export const AnalysisStatusSchema = v.pipe(
  v.picklist(['RUNNING', 'COMPLETE', 'FAILED']),
  v.metadata({ ref: 'AnalysisStatus' }),
)

export type AnalysisStatus = v.InferOutput<typeof AnalysisStatusSchema>

export const DescribeDetectorModelAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        AnalysisStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the analysis activity. The status can be one of the following values:</p> <ul> <li> <p> <code>RUNNING</code> - AWS IoT Events is analyzing your detector model. This process can take several minutes to complete.</p> </li> <li> <p> <code>COMPLETE</code> - AWS IoT Events finished analyzing your detector model.</p> </li> <li> <p> <code>FAILED</code> - AWS IoT Events couldn't analyze your detector model. Try again later.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDetectorModelAnalysisResponse' }),
)

export type DescribeDetectorModelAnalysisResponse = v.InferOutput<
  typeof DescribeDetectorModelAnalysisResponseSchema
>

export const InputDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
          ),
        ),
      ]),
    }),
    v.description('The definition of the input.'),
  ),
  v.metadata({ ref: 'InputDefinition' }),
)

export type InputDefinition = v.InferOutput<typeof InputDefinitionSchema>

export const InputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inputConfiguration: v.intersect([
          InputConfigurationSchema,
          v.pipe(v.any(), v.description('Information about the configuration of an input.')),
        ]),
        inputDefinition: v.intersect([
          InputDefinitionSchema,
          v.pipe(v.any(), v.description('The definition of the input.')),
        ]),
      }),
    ),
    v.description('Information about the input.'),
  ),
  v.metadata({ ref: 'Input' }),
)

export type Input = v.InferOutput<typeof InputSchema>

export const DescribeInputResponseSchema = v.pipe(
  v.partial(
    v.object({
      input: v.intersect([
        InputSchema,
        v.pipe(v.any(), v.description('Information about the input.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeInputResponse' }),
)

export type DescribeInputResponse = v.InferOutput<typeof DescribeInputResponseSchema>

export const LoggingLevelSchema = v.pipe(
  v.picklist(['ERROR', 'INFO', 'DEBUG']),
  v.metadata({ ref: 'LoggingLevel' }),
)

export type LoggingLevel = v.InferOutput<typeof LoggingLevelSchema>

export const LoggingEnabledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'LoggingEnabled' }))

export type LoggingEnabled = v.InferOutput<typeof LoggingEnabledSchema>

export const KeyValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_:]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'KeyValue' }),
)

export type KeyValue = v.InferOutput<typeof KeyValueSchema>

export const DetectorDebugOptionSchema = v.pipe(
  v.pipe(
    v.object({
      detectorModelName: v.intersect([
        DetectorModelNameSchema,
        v.pipe(v.any(), v.description('The name of the detector model.')),
      ]),
      keyValue: v.optional(
        v.intersect([
          KeyValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value of the input attribute key used to create the detector (the instance of the detector model).',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The detector model and the specific detectors (instances) for which the logging level is given.',
    ),
  ),
  v.metadata({ ref: 'DetectorDebugOption' }),
)

export type DetectorDebugOption = v.InferOutput<typeof DetectorDebugOptionSchema>

export const DetectorDebugOptionsSchema = v.pipe(
  v.pipe(v.array(DetectorDebugOptionSchema), v.minLength(1)),
  v.metadata({ ref: 'DetectorDebugOptions' }),
)

export type DetectorDebugOptions = v.InferOutput<typeof DetectorDebugOptionsSchema>

export const LoggingOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      roleArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
          ),
        ),
      ]),
      level: v.intersect([
        LoggingLevelSchema,
        v.pipe(v.any(), v.description('The logging level.')),
      ]),
      enabled: v.intersect([
        LoggingEnabledSchema,
        v.pipe(v.any(), v.description('If TRUE, logging is enabled for AWS IoT Events.')),
      ]),
      detectorDebugOptions: v.optional(
        v.intersect([
          DetectorDebugOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The values of the AWS IoT Events logging options.'),
  ),
  v.metadata({ ref: 'LoggingOptions' }),
)

export type LoggingOptions = v.InferOutput<typeof LoggingOptionsSchema>

export const DescribeLoggingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      loggingOptions: v.intersect([
        LoggingOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The current settings of the AWS IoT Events logging options.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeLoggingOptionsResponse' }),
)

export type DescribeLoggingOptionsResponse = v.InferOutput<
  typeof DescribeLoggingOptionsResponseSchema
>

export const UnsupportedOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedOperationException' }),
)

export type UnsupportedOperationException = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const AnalysisTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'AnalysisType' }))

export type AnalysisType = v.InferOutput<typeof AnalysisTypeSchema>

export const AnalysisResultLevelSchema = v.pipe(
  v.picklist(['INFO', 'WARNING', 'ERROR']),
  v.metadata({ ref: 'AnalysisResultLevel' }),
)

export type AnalysisResultLevel = v.InferOutput<typeof AnalysisResultLevelSchema>

export const AnalysisMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'AnalysisMessage' }))

export type AnalysisMessage = v.InferOutput<typeof AnalysisMessageSchema>

export const AnalysisResultLocationPathSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AnalysisResultLocationPath' }),
)

export type AnalysisResultLocationPath = v.InferOutput<typeof AnalysisResultLocationPathSchema>

export const AnalysisResultLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        path: v.intersect([
          AnalysisResultLocationPathSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <a href="https://github.com/json-path/JsonPath">JsonPath</a> expression that identifies the error field in your detector model.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information that you can use to locate the field in your detector model that the analysis result references.',
    ),
  ),
  v.metadata({ ref: 'AnalysisResultLocation' }),
)

export type AnalysisResultLocation = v.InferOutput<typeof AnalysisResultLocationSchema>

export const AnalysisResultLocationsSchema = v.pipe(
  v.array(AnalysisResultLocationSchema),
  v.metadata({ ref: 'AnalysisResultLocations' }),
)

export type AnalysisResultLocations = v.InferOutput<typeof AnalysisResultLocationsSchema>

export const AnalysisResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.intersect([
          AnalysisTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of the analysis result. Analyses fall into the following types based on the validators used to generate the analysis result:</p> <ul> <li> <p> <code>supported-actions</code> - You must specify AWS IoT Events supported actions that work with other AWS services in a supported AWS Region.</p> </li> <li> <p> <code>service-limits</code> - Resources or API operations can\'t exceed service quotas (also known as limits). Update your detector model or request a quota increase.</p> </li> <li> <p> <code>structure</code> - The detector model must follow a structure that AWS IoT Events supports. </p> </li> <li> <p> <code>expression-syntax</code> - Your expression must follow the required syntax.</p> </li> <li> <p> <code>data-type</code> - Data types referenced in the detector model must be compatible.</p> </li> <li> <p> <code>referenced-data</code> - You must define the data referenced in your detector model before you can use the data.</p> </li> <li> <p> <code>referenced-resource</code> - Resources that the detector model uses must be available.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-analyze-api.html">Running detector model analyses</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
            ),
          ),
        ]),
        level: v.intersect([
          AnalysisResultLevelSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The severity level of the analysis result. Based on the severity level, analysis results fall into three general categories:</p> <ul> <li> <p> <code>INFO</code> - An information result tells you about a significant field in your detector model. This type of result usually doesn't require immediate action.</p> </li> <li> <p> <code>WARNING</code> - A warning result draws special attention to fields that might cause issues for your detector model. We recommend that you review warnings and take necessary actions before you use your detector model in production environments. Otherwise, the detector model might not work as expected.</p> </li> <li> <p> <code>ERROR</code> - An error result notifies you about a problem found in your detector model. You must fix all errors before you can publish your detector model.</p> </li> </ul>",
            ),
          ),
        ]),
        message: v.intersect([
          AnalysisMessageSchema,
          v.pipe(
            v.any(),
            v.description('Contains additional information about the analysis result.'),
          ),
        ]),
        locations: v.intersect([
          AnalysisResultLocationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains one or more locations that you can use to locate the fields in your detector model that the analysis result references.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains the result of the analysis.'),
  ),
  v.metadata({ ref: 'AnalysisResult' }),
)

export type AnalysisResult = v.InferOutput<typeof AnalysisResultSchema>

export const AnalysisResultsSchema = v.pipe(
  v.array(AnalysisResultSchema),
  v.metadata({ ref: 'AnalysisResults' }),
)

export type AnalysisResults = v.InferOutput<typeof AnalysisResultsSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetDetectorModelAnalysisResultsResponseSchema = v.pipe(
  v.partial(
    v.object({
      analysisResults: v.intersect([
        AnalysisResultsSchema,
        v.pipe(v.any(), v.description('Contains information about one or more analysis results.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDetectorModelAnalysisResultsResponse' }),
)

export type GetDetectorModelAnalysisResultsResponse = v.InferOutput<
  typeof GetDetectorModelAnalysisResultsResponseSchema
>

export const AlarmModelVersionSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alarmModelName: v.intersect([
          AlarmModelNameSchema,
          v.pipe(v.any(), v.description('The name of the alarm model.')),
        ]),
        alarmModelArn: v.intersect([
          AlarmModelArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
            ),
          ),
        ]),
        alarmModelVersion: v.intersect([
          AlarmModelVersionSchema,
          v.pipe(v.any(), v.description('The version of the alarm model.')),
        ]),
        roleArn: v.intersect([
          AmazonResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
            ),
          ),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time the alarm model was created, in the Unix epoch format.'),
          ),
        ]),
        lastUpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time the alarm model was last updated, in the Unix epoch format.'),
          ),
        ]),
        status: v.intersect([
          AlarmModelVersionStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
            ),
          ),
        ]),
        statusMessage: v.intersect([
          StatusMessageSchema,
          v.pipe(
            v.any(),
            v.description(' Contains information about the status of the alarm model version. '),
          ),
        ]),
      }),
    ),
    v.description('Contains a summary of an alarm model version.'),
  ),
  v.metadata({ ref: 'AlarmModelVersionSummary' }),
)

export type AlarmModelVersionSummary = v.InferOutput<typeof AlarmModelVersionSummarySchema>

export const AlarmModelVersionSummariesSchema = v.pipe(
  v.array(AlarmModelVersionSummarySchema),
  v.metadata({ ref: 'AlarmModelVersionSummaries' }),
)

export type AlarmModelVersionSummaries = v.InferOutput<typeof AlarmModelVersionSummariesSchema>

export const ListAlarmModelVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      alarmModelVersionSummaries: v.intersect([
        AlarmModelVersionSummariesSchema,
        v.pipe(v.any(), v.description('A list that summarizes each alarm model version.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAlarmModelVersionsResponse' }),
)

export type ListAlarmModelVersionsResponse = v.InferOutput<
  typeof ListAlarmModelVersionsResponseSchema
>

export const AlarmModelSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time the alarm model was created, in the Unix epoch format.'),
          ),
        ]),
        alarmModelDescription: v.intersect([
          AlarmModelDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the alarm model.')),
        ]),
        alarmModelName: v.intersect([
          AlarmModelNameSchema,
          v.pipe(v.any(), v.description('The name of the alarm model.')),
        ]),
      }),
    ),
    v.description('Contains a summary of an alarm model.'),
  ),
  v.metadata({ ref: 'AlarmModelSummary' }),
)

export type AlarmModelSummary = v.InferOutput<typeof AlarmModelSummarySchema>

export const AlarmModelSummariesSchema = v.pipe(
  v.array(AlarmModelSummarySchema),
  v.metadata({ ref: 'AlarmModelSummaries' }),
)

export type AlarmModelSummaries = v.InferOutput<typeof AlarmModelSummariesSchema>

export const ListAlarmModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      alarmModelSummaries: v.intersect([
        AlarmModelSummariesSchema,
        v.pipe(v.any(), v.description('A list that summarizes each alarm model.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAlarmModelsResponse' }),
)

export type ListAlarmModelsResponse = v.InferOutput<typeof ListAlarmModelsResponseSchema>

export const DetectorModelVersionSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectorModelName: v.intersect([
          DetectorModelNameSchema,
          v.pipe(v.any(), v.description('The name of the detector model.')),
        ]),
        detectorModelVersion: v.intersect([
          DetectorModelVersionSchema,
          v.pipe(v.any(), v.description('The ID of the detector model version.')),
        ]),
        detectorModelArn: v.intersect([
          DetectorModelArnSchema,
          v.pipe(v.any(), v.description('The ARN of the detector model version.')),
        ]),
        roleArn: v.intersect([
          AmazonResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the role that grants the detector model permission to perform its tasks.',
            ),
          ),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the detector model version was created.')),
        ]),
        lastUpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The last time the detector model version was updated.')),
        ]),
        status: v.intersect([
          DetectorModelVersionStatusSchema,
          v.pipe(v.any(), v.description('The status of the detector model version.')),
        ]),
        evaluationMethod: v.intersect([
          EvaluationMethodSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the order in which events are evaluated and how actions are executed. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the detector model version.'),
  ),
  v.metadata({ ref: 'DetectorModelVersionSummary' }),
)

export type DetectorModelVersionSummary = v.InferOutput<typeof DetectorModelVersionSummarySchema>

export const DetectorModelVersionSummariesSchema = v.pipe(
  v.array(DetectorModelVersionSummarySchema),
  v.metadata({ ref: 'DetectorModelVersionSummaries' }),
)

export type DetectorModelVersionSummaries = v.InferOutput<
  typeof DetectorModelVersionSummariesSchema
>

export const ListDetectorModelVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      detectorModelVersionSummaries: v.intersect([
        DetectorModelVersionSummariesSchema,
        v.pipe(v.any(), v.description('Summary information about the detector model versions.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDetectorModelVersionsResponse' }),
)

export type ListDetectorModelVersionsResponse = v.InferOutput<
  typeof ListDetectorModelVersionsResponseSchema
>

export const DetectorModelSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectorModelName: v.intersect([
          DetectorModelNameSchema,
          v.pipe(v.any(), v.description('The name of the detector model.')),
        ]),
        detectorModelDescription: v.intersect([
          DetectorModelDescriptionSchema,
          v.pipe(v.any(), v.description('A brief description of the detector model.')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the detector model was created.')),
        ]),
      }),
    ),
    v.description('Information about the detector model.'),
  ),
  v.metadata({ ref: 'DetectorModelSummary' }),
)

export type DetectorModelSummary = v.InferOutput<typeof DetectorModelSummarySchema>

export const DetectorModelSummariesSchema = v.pipe(
  v.array(DetectorModelSummarySchema),
  v.metadata({ ref: 'DetectorModelSummaries' }),
)

export type DetectorModelSummaries = v.InferOutput<typeof DetectorModelSummariesSchema>

export const ListDetectorModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      detectorModelSummaries: v.intersect([
        DetectorModelSummariesSchema,
        v.pipe(v.any(), v.description('Summary information about the detector models.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDetectorModelsResponse' }),
)

export type ListDetectorModelsResponse = v.InferOutput<typeof ListDetectorModelsResponseSchema>

export const ResourceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceName' }))

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const RoutedResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description(' The name of the routed resource. ')),
        ]),
        arn: v.intersect([
          AmazonResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ARN of the routed resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Contains information about the routed resource. '),
  ),
  v.metadata({ ref: 'RoutedResource' }),
)

export type RoutedResource = v.InferOutput<typeof RoutedResourceSchema>

export const RoutedResourcesSchema = v.pipe(
  v.array(RoutedResourceSchema),
  v.metadata({ ref: 'RoutedResources' }),
)

export type RoutedResources = v.InferOutput<typeof RoutedResourcesSchema>

export const ListInputRoutingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      routedResources: v.intersect([
        RoutedResourcesSchema,
        v.pipe(v.any(), v.description(' Summary information about the routed resources. ')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The token that you can use to return the next set of results, or <code>null</code> if there are no more results. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInputRoutingsResponse' }),
)

export type ListInputRoutingsResponse = v.InferOutput<typeof ListInputRoutingsResponseSchema>

export const IotEventsInputIdentifierSchema = v.pipe(
  v.pipe(
    v.object({
      inputName: v.intersect([
        InputNameSchema,
        v.pipe(v.any(), v.description(' The name of the input routed to AWS IoT Events. ')),
      ]),
    }),
    v.description(' The identifier of the input routed to AWS IoT Events. '),
  ),
  v.metadata({ ref: 'IotEventsInputIdentifier' }),
)

export type IotEventsInputIdentifier = v.InferOutput<typeof IotEventsInputIdentifierSchema>

export const AssetModelIdSchema = v.pipe(v.string(), v.metadata({ ref: 'AssetModelId' }))

export type AssetModelId = v.InferOutput<typeof AssetModelIdSchema>

export const IotSiteWiseAssetModelPropertyIdentifierSchema = v.pipe(
  v.pipe(
    v.object({
      assetModelId: v.intersect([
        AssetModelIdSchema,
        v.pipe(v.any(), v.description(' The ID of the AWS IoT SiteWise asset model. ')),
      ]),
      propertyId: v.intersect([
        AssetPropertyIdSchema,
        v.pipe(v.any(), v.description(' The ID of the AWS IoT SiteWise asset property. ')),
      ]),
    }),
    v.description(
      ' The asset model property identifer of the input routed from AWS IoT SiteWise. ',
    ),
  ),
  v.metadata({ ref: 'IotSiteWiseAssetModelPropertyIdentifier' }),
)

export type IotSiteWiseAssetModelPropertyIdentifier = v.InferOutput<
  typeof IotSiteWiseAssetModelPropertyIdentifierSchema
>

export const IotSiteWiseInputIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        iotSiteWiseAssetModelPropertyIdentifier: v.intersect([
          IotSiteWiseAssetModelPropertyIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(' The identifier of the AWS IoT SiteWise asset model property. '),
          ),
        ]),
      }),
    ),
    v.description(' The identifer of the input routed from AWS IoT SiteWise. '),
  ),
  v.metadata({ ref: 'IotSiteWiseInputIdentifier' }),
)

export type IotSiteWiseInputIdentifier = v.InferOutput<typeof IotSiteWiseInputIdentifierSchema>

export const InputSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inputName: v.intersect([
          InputNameSchema,
          v.pipe(v.any(), v.description('The name of the input.')),
        ]),
        inputDescription: v.intersect([
          InputDescriptionSchema,
          v.pipe(v.any(), v.description('A brief description of the input.')),
        ]),
        inputArn: v.intersect([
          InputArnSchema,
          v.pipe(v.any(), v.description('The ARN of the input.')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the input was created.')),
        ]),
        lastUpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The last time the input was updated.')),
        ]),
        status: v.intersect([
          InputStatusSchema,
          v.pipe(v.any(), v.description('The status of the input.')),
        ]),
      }),
    ),
    v.description('Information about the input.'),
  ),
  v.metadata({ ref: 'InputSummary' }),
)

export type InputSummary = v.InferOutput<typeof InputSummarySchema>

export const InputSummariesSchema = v.pipe(
  v.array(InputSummarySchema),
  v.metadata({ ref: 'InputSummaries' }),
)

export type InputSummaries = v.InferOutput<typeof InputSummariesSchema>

export const ListInputsResponseSchema = v.pipe(
  v.partial(
    v.object({
      inputSummaries: v.intersect([
        InputSummariesSchema,
        v.pipe(v.any(), v.description('Summary information about the inputs.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInputsResponse' }),
)

export type ListInputsResponse = v.InferOutput<typeof ListInputsResponseSchema>

export const TagsSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The list of tags assigned to the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AnalysisIdSchema = v.pipe(v.string(), v.metadata({ ref: 'AnalysisId' }))

export type AnalysisId = v.InferOutput<typeof AnalysisIdSchema>

export const StartDetectorModelAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      analysisId: v.intersect([
        AnalysisIdSchema,
        v.pipe(v.any(), v.description('The ID that you can use to retrieve the analysis result.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartDetectorModelAnalysisResponse' }),
)

export type StartDetectorModelAnalysisResponse = v.InferOutput<
  typeof StartDetectorModelAnalysisResponseSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateAlarmModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm model was created, in the Unix epoch format.'),
        ),
      ]),
      alarmModelArn: v.intersect([
        AlarmModelArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      alarmModelVersion: v.intersect([
        AlarmModelVersionSchema,
        v.pipe(v.any(), v.description('The version of the alarm model.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm model was last updated, in the Unix epoch format.'),
        ),
      ]),
      status: v.intersect([
        AlarmModelVersionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAlarmModelResponse' }),
)

export type UpdateAlarmModelResponse = v.InferOutput<typeof UpdateAlarmModelResponseSchema>

export const UpdateDetectorModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      detectorModelConfiguration: v.intersect([
        DetectorModelConfigurationSchema,
        v.pipe(v.any(), v.description('Information about how the detector model is configured.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDetectorModelResponse' }),
)

export type UpdateDetectorModelResponse = v.InferOutput<typeof UpdateDetectorModelResponseSchema>

export const UpdateInputResponseSchema = v.pipe(
  v.partial(
    v.object({
      inputConfiguration: v.intersect([
        InputConfigurationSchema,
        v.pipe(v.any(), v.description('Information about the configuration of the input.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateInputResponse' }),
)

export type UpdateInputResponse = v.InferOutput<typeof UpdateInputResponseSchema>

export const CreateAlarmModelRequestSchema = v.pipe(
  v.object({
    alarmModelName: v.intersect([
      AlarmModelNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
        ),
      ),
    ]),
    alarmModelDescription: v.optional(
      v.intersect([
        AlarmModelDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description that tells you what the alarm model detects.'),
        ),
      ]),
    ),
    roleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
          ),
        ),
      ]),
    ),
    key: v.optional(
      v.intersect([
        AttributeJsonPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          ),
        ),
      ]),
    ),
    severity: v.optional(
      v.intersect([
        SeveritySchema,
        v.pipe(
          v.any(),
          v.description('A non-negative integer that reflects the severity level of the alarm.'),
        ),
      ]),
    ),
    alarmRule: v.intersect([
      AlarmRuleSchema,
      v.pipe(v.any(), v.description('Defines when your alarm is invoked.')),
    ]),
    alarmNotification: v.optional(
      v.intersect([
        AlarmNotificationSchema,
        v.pipe(
          v.any(),
          v.description('Contains information about one or more notification actions.'),
        ),
      ]),
    ),
    alarmEventActions: v.optional(
      v.intersect([
        AlarmEventActionsSchema,
        v.pipe(v.any(), v.description('Contains information about one or more alarm actions.')),
      ]),
    ),
    alarmCapabilities: v.optional(
      v.intersect([
        AlarmCapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of alarm state changes.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAlarmModelRequest' }),
)

export type CreateAlarmModelRequest = v.InferOutput<typeof CreateAlarmModelRequestSchema>

export const CreateDetectorModelRequestSchema = v.pipe(
  v.object({
    detectorModelName: v.intersect([
      DetectorModelNameSchema,
      v.pipe(v.any(), v.description('The name of the detector model.')),
    ]),
    detectorModelDefinition: v.intersect([
      DetectorModelDefinitionSchema,
      v.pipe(v.any(), v.description('Information that defines how the detectors operate.')),
    ]),
    detectorModelDescription: v.optional(
      v.intersect([
        DetectorModelDescriptionSchema,
        v.pipe(v.any(), v.description('A brief description of the detector model.')),
      ]),
    ),
    key: v.optional(
      v.intersect([
        AttributeJsonPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
          ),
        ),
      ]),
    ),
    roleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Metadata that can be used to manage the detector model.')),
      ]),
    ),
    evaluationMethod: v.optional(
      v.intersect([
        EvaluationMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the order in which events are evaluated and how actions are executed. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDetectorModelRequest' }),
)

export type CreateDetectorModelRequest = v.InferOutput<typeof CreateDetectorModelRequestSchema>

export const CreateInputRequestSchema = v.pipe(
  v.object({
    inputName: v.intersect([
      InputNameSchema,
      v.pipe(v.any(), v.description('The name you want to give to the input.')),
    ]),
    inputDescription: v.optional(
      v.intersect([
        InputDescriptionSchema,
        v.pipe(v.any(), v.description('A brief description of the input.')),
      ]),
    ),
    inputDefinition: v.intersect([
      InputDefinitionSchema,
      v.pipe(v.any(), v.description('The definition of the input.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Metadata that can be used to manage the input.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateInputRequest' }),
)

export type CreateInputRequest = v.InferOutput<typeof CreateInputRequestSchema>

export const DeleteAlarmModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAlarmModelRequest' }),
)

export type DeleteAlarmModelRequest = v.InferOutput<typeof DeleteAlarmModelRequestSchema>

export const DeleteDetectorModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDetectorModelRequest' }),
)

export type DeleteDetectorModelRequest = v.InferOutput<typeof DeleteDetectorModelRequestSchema>

export const DeleteInputRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteInputRequest' }),
)

export type DeleteInputRequest = v.InferOutput<typeof DeleteInputRequestSchema>

export const DescribeAlarmModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeAlarmModelRequest' }),
)

export type DescribeAlarmModelRequest = v.InferOutput<typeof DescribeAlarmModelRequestSchema>

export const DescribeDetectorModelAnalysisRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeDetectorModelAnalysisRequest' }),
)

export type DescribeDetectorModelAnalysisRequest = v.InferOutput<
  typeof DescribeDetectorModelAnalysisRequestSchema
>

export const DescribeDetectorModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeDetectorModelRequest' }),
)

export type DescribeDetectorModelRequest = v.InferOutput<typeof DescribeDetectorModelRequestSchema>

export const DescribeInputRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeInputRequest' }),
)

export type DescribeInputRequest = v.InferOutput<typeof DescribeInputRequestSchema>

export const DescribeLoggingOptionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeLoggingOptionsRequest' }),
)

export type DescribeLoggingOptionsRequest = v.InferOutput<
  typeof DescribeLoggingOptionsRequestSchema
>

export const MaxAnalysisResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MaxAnalysisResults' }),
)

export type MaxAnalysisResults = v.InferOutput<typeof MaxAnalysisResultsSchema>

export const GetDetectorModelAnalysisResultsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDetectorModelAnalysisResultsRequest' }),
)

export type GetDetectorModelAnalysisResultsRequest = v.InferOutput<
  typeof GetDetectorModelAnalysisResultsRequestSchema
>

export const InputIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        iotEventsInputIdentifier: v.intersect([
          IotEventsInputIdentifierSchema,
          v.pipe(v.any(), v.description(' The identifier of the input routed to AWS IoT Events. ')),
        ]),
        iotSiteWiseInputIdentifier: v.intersect([
          IotSiteWiseInputIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(' The identifer of the input routed from AWS IoT SiteWise. '),
          ),
        ]),
      }),
    ),
    v.description(' The identifer of the input. '),
  ),
  v.metadata({ ref: 'InputIdentifier' }),
)

export type InputIdentifier = v.InferOutput<typeof InputIdentifierSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAlarmModelVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAlarmModelVersionsRequest' }),
)

export type ListAlarmModelVersionsRequest = v.InferOutput<
  typeof ListAlarmModelVersionsRequestSchema
>

export const ListAlarmModelsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAlarmModelsRequest' }),
)

export type ListAlarmModelsRequest = v.InferOutput<typeof ListAlarmModelsRequestSchema>

export const ListDetectorModelVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDetectorModelVersionsRequest' }),
)

export type ListDetectorModelVersionsRequest = v.InferOutput<
  typeof ListDetectorModelVersionsRequestSchema
>

export const ListDetectorModelsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDetectorModelsRequest' }),
)

export type ListDetectorModelsRequest = v.InferOutput<typeof ListDetectorModelsRequestSchema>

export const ListInputRoutingsRequestSchema = v.pipe(
  v.object({
    inputIdentifier: v.intersect([
      InputIdentifierSchema,
      v.pipe(v.any(), v.description(' The identifer of the routed input. ')),
    ]),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(' The maximum number of results to be returned per request. '),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(' The token that you can use to return the next set of results. '),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListInputRoutingsRequest' }),
)

export type ListInputRoutingsRequest = v.InferOutput<typeof ListInputRoutingsRequestSchema>

export const ListInputsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListInputsRequest' }),
)

export type ListInputsRequest = v.InferOutput<typeof ListInputsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutLoggingOptionsRequestSchema = v.pipe(
  v.object({
    loggingOptions: v.intersect([
      LoggingOptionsSchema,
      v.pipe(v.any(), v.description('The new values of the AWS IoT Events logging options.')),
    ]),
  }),
  v.metadata({ ref: 'PutLoggingOptionsRequest' }),
)

export type PutLoggingOptionsRequest = v.InferOutput<typeof PutLoggingOptionsRequestSchema>

export const StartDetectorModelAnalysisRequestSchema = v.pipe(
  v.object({ detectorModelDefinition: DetectorModelDefinitionSchema }),
  v.metadata({ ref: 'StartDetectorModelAnalysisRequest' }),
)

export type StartDetectorModelAnalysisRequest = v.InferOutput<
  typeof StartDetectorModelAnalysisRequestSchema
>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeys' }))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The new or modified tags for the resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAlarmModelRequestSchema = v.pipe(
  v.object({
    alarmModelDescription: v.optional(
      v.intersect([
        AlarmModelDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the alarm model.')),
      ]),
    ),
    roleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    severity: v.optional(
      v.intersect([
        SeveritySchema,
        v.pipe(
          v.any(),
          v.description('A non-negative integer that reflects the severity level of the alarm.'),
        ),
      ]),
    ),
    alarmRule: v.intersect([
      AlarmRuleSchema,
      v.pipe(v.any(), v.description('Defines when your alarm is invoked.')),
    ]),
    alarmNotification: v.optional(
      v.intersect([
        AlarmNotificationSchema,
        v.pipe(
          v.any(),
          v.description('Contains information about one or more notification actions.'),
        ),
      ]),
    ),
    alarmEventActions: v.optional(
      v.intersect([
        AlarmEventActionsSchema,
        v.pipe(v.any(), v.description('Contains information about one or more alarm actions.')),
      ]),
    ),
    alarmCapabilities: v.optional(
      v.intersect([
        AlarmCapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of alarm state changes.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateAlarmModelRequest' }),
)

export type UpdateAlarmModelRequest = v.InferOutput<typeof UpdateAlarmModelRequestSchema>

export const UpdateDetectorModelRequestSchema = v.pipe(
  v.object({
    detectorModelDefinition: v.intersect([
      DetectorModelDefinitionSchema,
      v.pipe(v.any(), v.description('Information that defines how a detector operates.')),
    ]),
    detectorModelDescription: v.optional(
      v.intersect([
        DetectorModelDescriptionSchema,
        v.pipe(v.any(), v.description('A brief description of the detector model.')),
      ]),
    ),
    roleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        ),
      ),
    ]),
    evaluationMethod: v.optional(
      v.intersect([
        EvaluationMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the order in which events are evaluated and how actions are executed. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateDetectorModelRequest' }),
)

export type UpdateDetectorModelRequest = v.InferOutput<typeof UpdateDetectorModelRequestSchema>

export const UpdateInputRequestSchema = v.pipe(
  v.object({
    inputDescription: v.optional(
      v.intersect([
        InputDescriptionSchema,
        v.pipe(v.any(), v.description('A brief description of the input.')),
      ]),
    ),
    inputDefinition: v.intersect([
      InputDefinitionSchema,
      v.pipe(v.any(), v.description('The definition of the input.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateInputRequest' }),
)

export type UpdateInputRequest = v.InferOutput<typeof UpdateInputRequestSchema>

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
