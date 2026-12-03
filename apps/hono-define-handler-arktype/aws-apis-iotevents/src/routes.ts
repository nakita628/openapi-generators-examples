import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const AlarmModelArnSchema = type('string')

export type AlarmModelArn = typeof AlarmModelArnSchema.infer

export const AlarmModelVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AlarmModelVersion = typeof AlarmModelVersionSchema.infer

export const AlarmModelVersionStatusSchema = type("'ACTIVE' | 'ACTIVATING' | 'INACTIVE' | 'FAILED'")

export type AlarmModelVersionStatus = typeof AlarmModelVersionStatusSchema.infer

export const CreateAlarmModelResponseSchema = type({
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the alarm model was created, in the Unix epoch format.'),
  ),
  'alarmModelArn?': type(AlarmModelArnSchema).and(
    type('unknown').describe(
      'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'alarmModelVersion?': type(AlarmModelVersionSchema).and(
    type('unknown').describe('The version of the alarm model.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the alarm model was last updated, in the Unix epoch format.',
    ),
  ),
  'status?': type(AlarmModelVersionStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
    ),
  ),
})

export type CreateAlarmModelResponse = typeof CreateAlarmModelResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe("The tag's key.")),
  value: type(TagValueSchema).and(type('unknown').describe("The tag's value.")),
}).describe('Metadata that can be used to manage the resource.')

export type Tag = typeof TagSchema.infer

export const InputPropertySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type InputProperty = typeof InputPropertySchema.infer

export const ComparisonOperatorSchema = type(
  "'GREATER' | 'GREATER_OR_EQUAL' | 'LESS' | 'LESS_OR_EQUAL' | 'EQUAL' | 'NOT_EQUAL'",
)

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const ThresholdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Threshold = typeof ThresholdSchema.infer

export const SimpleRuleSchema = type({
  inputProperty: type(InputPropertySchema).and(
    type('unknown').describe(
      'The value on the left side of the comparison operator. You can specify an AWS IoT Events input attribute as an input property.',
    ),
  ),
  comparisonOperator: type(ComparisonOperatorSchema).and(
    type('unknown').describe('The comparison operator.'),
  ),
  threshold: type(ThresholdSchema).and(
    type('unknown').describe(
      'The value on the right side of the comparison operator. You can enter a number or specify an AWS IoT Events input attribute.',
    ),
  ),
}).describe(
  'A rule that compares an input property value to a threshold value with a comparison operator.',
)

export type SimpleRule = typeof SimpleRuleSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ContentExpressionSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type ContentExpression = typeof ContentExpressionSchema.infer

export const PayloadTypeSchema = type("'STRING' | 'JSON'")

export type PayloadType = typeof PayloadTypeSchema.infer

export const PayloadSchema = type({
  contentExpression: type(ContentExpressionSchema).and(
    type('unknown').describe(
      "The content of the payload. You can use a string expression that includes quoted strings (<code>'&lt;string&gt;'</code>), variables (<code>$variable.&lt;variable-name&gt;</code>), input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>), string concatenations, and quoted strings that contain <code>${}</code> as the content. The recommended maximum size of a content expression is 1 KB.",
    ),
  ),
  type: type(PayloadTypeSchema).and(
    type('unknown').describe(
      'The value of the payload type can be either <code>STRING</code> or <code>JSON</code>.',
    ),
  ),
}).describe(
  '<p>Information needed to configure the payload.</p> <p>By default, AWS IoT Events generates a standard payload in JSON for any action. This action payload contains all attribute-value pairs that have the information about the detector model instance and the event triggered the action. To configure the action payload, you can use <code>contentExpression</code>.</p>',
)

export type Payload = typeof PayloadSchema.infer

export const LambdaActionSchema = type({
  functionArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the Lambda function that is executed.'),
  ),
  'payload?': type(PayloadSchema).and(
    type('unknown').describe(
      'You can configure the action payload when you send a message to a Lambda function.',
    ),
  ),
}).describe(
  'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
)

export type LambdaAction = typeof LambdaActionSchema.infer

export const NotificationTargetActionsSchema = type({
  'lambdaAction?': LambdaActionSchema,
}).describe(
  'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
)

export type NotificationTargetActions = typeof NotificationTargetActionsSchema.infer

export const SMSSenderIdSchema = type('string')

export type SMSSenderId = typeof SMSSenderIdSchema.infer

export const NotificationAdditionalMessageSchema = type('string')

export type NotificationAdditionalMessage = typeof NotificationAdditionalMessageSchema.infer

export const IdentityStoreIdSchema = type('string')

export type IdentityStoreId = typeof IdentityStoreIdSchema.infer

export const SSOReferenceIdSchema = type('string')

export type SSOReferenceId = typeof SSOReferenceIdSchema.infer

export const SSOIdentitySchema = type({
  identityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The ID of the AWS SSO identity store.'),
  ),
  'userId?': type(SSOReferenceIdSchema).and(type('unknown').describe('The user ID.')),
}).describe(
  'Contains information about your identity source in AWS Single Sign-On. For more information, see the <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html">AWS Single Sign-On User Guide</a>.',
)

export type SSOIdentity = typeof SSOIdentitySchema.infer

export const RecipientDetailSchema = type({
  'ssoIdentity?': type(SSOIdentitySchema).and(
    type('unknown').describe('The AWS Single Sign-On (AWS SSO) authentication information.'),
  ),
}).describe('The information that identifies the recipient.')

export type RecipientDetail = typeof RecipientDetailSchema.infer

export const RecipientDetailsSchema = type(type(RecipientDetailSchema).array()).and(
  type('unknown[] >= 1'),
)

export type RecipientDetails = typeof RecipientDetailsSchema.infer

export const SMSConfigurationSchema = type({
  'senderId?': type(SMSSenderIdSchema).and(type('unknown').describe('The sender ID.')),
  'additionalMessage?': type(NotificationAdditionalMessageSchema).and(
    type('unknown').describe(
      'The message that you want to send. The message can be up to 200 characters.',
    ),
  ),
  recipients: type(RecipientDetailsSchema).and(
    type('unknown').describe(
      '<p>Specifies one or more recipients who receive the message.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive SMS messages to your AWS SSO store</a>.</p> </important>',
    ),
  ),
}).describe('Contains the configuration information of SMS notifications.')

export type SMSConfiguration = typeof SMSConfigurationSchema.infer

export const SMSConfigurationsSchema = type(type(SMSConfigurationSchema).array()).and(
  type('unknown[] >= 1'),
)

export type SMSConfigurations = typeof SMSConfigurationsSchema.infer

export const FromEmailSchema = type('string')

export type FromEmail = typeof FromEmailSchema.infer

export const EmailSubjectSchema = type('string')

export type EmailSubject = typeof EmailSubjectSchema.infer

export const EmailContentSchema = type({
  'subject?': type(EmailSubjectSchema).and(type('unknown').describe('The subject of the email.')),
  'additionalMessage?': type(NotificationAdditionalMessageSchema).and(
    type('unknown').describe(
      'The message that you want to send. The message can be up to 200 characters.',
    ),
  ),
}).describe('Contains the subject and message of an email.')

export type EmailContent = typeof EmailContentSchema.infer

export const EmailRecipientsSchema = type({
  'to?': type(RecipientDetailsSchema).and(
    type('unknown').describe('Specifies one or more recipients who receive the email.'),
  ),
}).describe(
  '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
)

export type EmailRecipients = typeof EmailRecipientsSchema.infer

export const EmailConfigurationSchema = type({
  from: type(FromEmailSchema).and(
    type('unknown').describe(
      '<p>The email address that sends emails.</p> <important> <p>If you use the AWS IoT Events managed AWS Lambda function to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the email address that sends emails in Amazon SES</a>.</p> </important>',
    ),
  ),
  'content?': type(EmailContentSchema).and(
    type('unknown').describe('Contains the subject and message of an email.'),
  ),
  recipients: type(EmailRecipientsSchema).and(
    type('unknown').describe(
      '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
    ),
  ),
}).describe('Contains the configuration information of email notifications.')

export type EmailConfiguration = typeof EmailConfigurationSchema.infer

export const EmailConfigurationsSchema = type(type(EmailConfigurationSchema).array()).and(
  type('unknown[] >= 1'),
)

export type EmailConfigurations = typeof EmailConfigurationsSchema.infer

export const NotificationActionSchema = type({
  action: type(NotificationTargetActionsSchema).and(
    type('unknown').describe(
      'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
    ),
  ),
  'smsConfigurations?': type(SMSConfigurationsSchema).and(
    type('unknown').describe('Contains the configuration information of SMS notifications.'),
  ),
  'emailConfigurations?': type(EmailConfigurationsSchema).and(
    type('unknown').describe('Contains the configuration information of email notifications.'),
  ),
}).describe(
  'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
)

export type NotificationAction = typeof NotificationActionSchema.infer

export const NotificationActionsSchema = type(type(NotificationActionSchema).array()).and(
  type('unknown[] >= 1'),
)

export type NotificationActions = typeof NotificationActionsSchema.infer

export const SNSTopicPublishActionSchema = type({
  targetArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the Amazon SNS target where the message is sent.'),
  ),
  'payload?': type(PayloadSchema).and(
    type('unknown').describe(
      'You can configure the action payload when you send a message as an Amazon SNS push notification.',
    ),
  ),
}).describe('Information required to publish the Amazon SNS message.')

export type SNSTopicPublishAction = typeof SNSTopicPublishActionSchema.infer

export const MQTTTopicSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MQTTTopic = typeof MQTTTopicSchema.infer

export const IotTopicPublishActionSchema = type({
  mqttTopic: type(MQTTTopicSchema).and(
    type('unknown').describe(
      'The MQTT topic of the message. You can use a string expression that includes variables (<code>$variable.&lt;variable-name&gt;</code>) and input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>) as the topic string.',
    ),
  ),
  'payload?': type(PayloadSchema).and(
    type('unknown').describe(
      'You can configure the action payload when you publish a message to an AWS IoT Core topic.',
    ),
  ),
}).describe('Information required to publish the MQTT message through the AWS IoT message broker.')

export type IotTopicPublishAction = typeof IotTopicPublishActionSchema.infer

export const InputNameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type InputName = typeof InputNameSchema.infer

export const IotEventsActionSchema = type({
  inputName: type(InputNameSchema).and(
    type('unknown').describe('The name of the AWS IoT Events input where the data is sent.'),
  ),
  'payload?': type(PayloadSchema).and(
    type('unknown').describe(
      'You can configure the action payload when you send a message to an AWS IoT Events input.',
    ),
  ),
}).describe(
  'Sends an AWS IoT Events input, passing in information about the detector model instance and the event that triggered the action.',
)

export type IotEventsAction = typeof IotEventsActionSchema.infer

export const QueueUrlSchema = type('string')

export type QueueUrl = typeof QueueUrlSchema.infer

export const UseBase64Schema = type('boolean')

export type UseBase64 = typeof UseBase64Schema.infer

export const SqsActionSchema = type({
  queueUrl: type(QueueUrlSchema).and(
    type('unknown').describe('The URL of the SQS queue where the data is written.'),
  ),
  'useBase64?': type(UseBase64Schema).and(
    type('unknown').describe(
      'Set this to TRUE if you want the data to be base-64 encoded before it is written to the queue. Otherwise, set this to FALSE.',
    ),
  ),
  'payload?': type(PayloadSchema).and(
    type('unknown').describe(
      'You can configure the action payload when you send a message to an Amazon SQS queue.',
    ),
  ),
}).describe(
  'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
)

export type SqsAction = typeof SqsActionSchema.infer

export const DeliveryStreamNameSchema = type('string')

export type DeliveryStreamName = typeof DeliveryStreamNameSchema.infer

export const FirehoseSeparatorSchema = type('string').and(/([\n\t])|(\r\n)|(,)/)

export type FirehoseSeparator = typeof FirehoseSeparatorSchema.infer

export const FirehoseActionSchema = type({
  deliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe(
      'The name of the Kinesis Data Firehose delivery stream where the data is written.',
    ),
  ),
  'separator?': type(FirehoseSeparatorSchema).and(
    type('unknown').describe(
      "A character separator that is used to separate records written to the Kinesis Data Firehose delivery stream. Valid values are: '\\n' (newline), '\\t' (tab), '\\r\\n' (Windows newline), ',' (comma).",
    ),
  ),
  'payload?': type(PayloadSchema).and(
    type('unknown').describe(
      'You can configure the action payload when you send a message to an Amazon Kinesis Data Firehose delivery stream.',
    ),
  ),
}).describe(
  'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
)

export type FirehoseAction = typeof FirehoseActionSchema.infer

export const DynamoKeyTypeSchema = type('string')

export type DynamoKeyType = typeof DynamoKeyTypeSchema.infer

export const DynamoKeyFieldSchema = type('string')

export type DynamoKeyField = typeof DynamoKeyFieldSchema.infer

export const DynamoKeyValueSchema = type('string')

export type DynamoKeyValue = typeof DynamoKeyValueSchema.infer

export const DynamoOperationSchema = type('string')

export type DynamoOperation = typeof DynamoOperationSchema.infer

export const DynamoTableNameSchema = type('string')

export type DynamoTableName = typeof DynamoTableNameSchema.infer

export const DynamoDBActionSchema = type({
  'hashKeyType?': type(DynamoKeyTypeSchema).and(
    type('unknown').describe(
      "<p>The data type for the hash key (also called the partition key). You can specify the following values:</p> <ul> <li> <p> <code>'STRING'</code> - The hash key is a string.</p> </li> <li> <p> <code>'NUMBER'</code> - The hash key is a number.</p> </li> </ul> <p>If you don't specify <code>hashKeyType</code>, the default value is <code>'STRING'</code>.</p>",
    ),
  ),
  hashKeyField: type(DynamoKeyFieldSchema).and(
    type('unknown').describe(
      'The name of the hash key (also called the partition key). The <code>hashKeyField</code> value must match the partition key of the target DynamoDB table.',
    ),
  ),
  hashKeyValue: type(DynamoKeyValueSchema).and(
    type('unknown').describe('The value of the hash key (also called the partition key).'),
  ),
  'rangeKeyType?': type(DynamoKeyTypeSchema).and(
    type('unknown').describe(
      "<p>The data type for the range key (also called the sort key), You can specify the following values:</p> <ul> <li> <p> <code>'STRING'</code> - The range key is a string.</p> </li> <li> <p> <code>'NUMBER'</code> - The range key is number.</p> </li> </ul> <p>If you don't specify <code>rangeKeyField</code>, the default value is <code>'STRING'</code>.</p>",
    ),
  ),
  'rangeKeyField?': type(DynamoKeyFieldSchema).and(
    type('unknown').describe(
      'The name of the range key (also called the sort key). The <code>rangeKeyField</code> value must match the sort key of the target DynamoDB table. ',
    ),
  ),
  'rangeKeyValue?': type(DynamoKeyValueSchema).and(
    type('unknown').describe('The value of the range key (also called the sort key).'),
  ),
  'operation?': type(DynamoOperationSchema).and(
    type('unknown').describe(
      "<p>The type of operation to perform. You can specify the following values: </p> <ul> <li> <p> <code>'INSERT'</code> - Insert data as a new item into the DynamoDB table. This item uses the specified hash key as a partition key. If you specified a range key, the item uses the range key as a sort key.</p> </li> <li> <p> <code>'UPDATE'</code> - Update an existing item of the DynamoDB table with new data. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.</p> </li> <li> <p> <code>'DELETE'</code> - Delete an existing item of the DynamoDB table. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.</p> </li> </ul> <p>If you don't specify this parameter, AWS IoT Events triggers the <code>'INSERT'</code> operation.</p>",
    ),
  ),
  'payloadField?': type(DynamoKeyFieldSchema).and(
    type('unknown').describe(
      "<p>The name of the DynamoDB column that receives the action payload.</p> <p>If you don't specify this parameter, the name of the DynamoDB column is <code>payload</code>.</p>",
    ),
  ),
  tableName: type(DynamoTableNameSchema).and(
    type('unknown').describe(
      'The name of the DynamoDB table. The <code>tableName</code> value must match the table name of the target DynamoDB table. ',
    ),
  ),
  'payload?': PayloadSchema,
}).describe(
  '<p>Defines an action to write to the Amazon DynamoDB table that you created. The standard action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBAction</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>hashKeyType</code> parameter can be <code>\'STRING\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>hashKeyField</code> parameter can be <code>$input.GreenhouseInput.name</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>hashKeyValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.GreenhouseInput.temperature * 6 / 5 + 32} in Fahrenheit\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>If the defined payload type is a string, <code>DynamoDBAction</code> writes non-JSON data to the DynamoDB table as binary data. The DynamoDB console displays the data as Base64-encoded text. The value for the <code>payloadField</code> parameter is <code>&lt;payload-field&gt;_raw</code>.</p>',
)

export type DynamoDBAction = typeof DynamoDBActionSchema.infer

export const DynamoDBv2ActionSchema = type({
  tableName: type(DynamoTableNameSchema).and(
    type('unknown').describe('The name of the DynamoDB table.'),
  ),
  'payload?': PayloadSchema,
}).describe(
  '<p>Defines an action to write to the Amazon DynamoDB table that you created. The default action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBv2Action</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>tableName</code> parameter can be <code>\'GreenhouseTemperatureTable\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>tableName</code> parameter can be <code>$variable.ddbtableName</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>contentExpression</code> parameter in <code>Payload</code> uses a substitution template. </p> <p> <code>\'{\\"sensorID\\": \\"${$input.GreenhouseInput.sensor_id}\\", \\"temperature\\": \\"${$input.GreenhouseInput.temperature * 9 / 5 + 32}\\"}\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>The value for the <code>type</code> parameter in <code>Payload</code> must be <code>JSON</code>.</p>',
)

export type DynamoDBv2Action = typeof DynamoDBv2ActionSchema.infer

export const AssetPropertyEntryIdSchema = type('string')

export type AssetPropertyEntryId = typeof AssetPropertyEntryIdSchema.infer

export const AssetIdSchema = type('string')

export type AssetId = typeof AssetIdSchema.infer

export const AssetPropertyIdSchema = type('string')

export type AssetPropertyId = typeof AssetPropertyIdSchema.infer

export const AssetPropertyAliasSchema = type('string')

export type AssetPropertyAlias = typeof AssetPropertyAliasSchema.infer

export const AssetPropertyStringValueSchema = type('string')

export type AssetPropertyStringValue = typeof AssetPropertyStringValueSchema.infer

export const AssetPropertyIntegerValueSchema = type('string')

export type AssetPropertyIntegerValue = typeof AssetPropertyIntegerValueSchema.infer

export const AssetPropertyDoubleValueSchema = type('string')

export type AssetPropertyDoubleValue = typeof AssetPropertyDoubleValueSchema.infer

export const AssetPropertyBooleanValueSchema = type('string')

export type AssetPropertyBooleanValue = typeof AssetPropertyBooleanValueSchema.infer

export const AssetPropertyVariantSchema = type({
  'stringValue?': type(AssetPropertyStringValueSchema).and(
    type('unknown').describe(
      'The asset property value is a string. You must use an expression, and the evaluated result should be a string.',
    ),
  ),
  'integerValue?': type(AssetPropertyIntegerValueSchema).and(
    type('unknown').describe(
      'The asset property value is an integer. You must use an expression, and the evaluated result should be an integer.',
    ),
  ),
  'doubleValue?': type(AssetPropertyDoubleValueSchema).and(
    type('unknown').describe(
      'The asset property value is a double. You must use an expression, and the evaluated result should be a double.',
    ),
  ),
  'booleanValue?': type(AssetPropertyBooleanValueSchema).and(
    type('unknown').describe(
      "The asset property value is a Boolean value that must be <code>'TRUE'</code> or <code>'FALSE'</code>. You must use an expression, and the evaluated result should be a Boolean value.",
    ),
  ),
}).describe(
  '<p>A structure that contains an asset property value. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_Variant.html">Variant</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyVariant</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>integerValue</code> parameter can be <code>\'100\'</code>.</p> </li> <li> <p>For references, you must specify either variables or parameters. For example, the value for the <code>booleanValue</code> parameter can be <code>$variable.offline</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates. </p> <p>In the following example, the value for the <code>doubleValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.TemperatureInput.sensorData.temperature * 6 / 5 + 32}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You must specify one of the following value types, depending on the <code>dataType</code> of the specified asset property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetProperty.html">AssetProperty</a> in the <i>AWS IoT SiteWise API Reference</i>.</p>',
)

export type AssetPropertyVariant = typeof AssetPropertyVariantSchema.infer

export const AssetPropertyTimeInSecondsSchema = type('string')

export type AssetPropertyTimeInSeconds = typeof AssetPropertyTimeInSecondsSchema.infer

export const AssetPropertyOffsetInNanosSchema = type('string')

export type AssetPropertyOffsetInNanos = typeof AssetPropertyOffsetInNanosSchema.infer

export const AssetPropertyTimestampSchema = type({
  timeInSeconds: type(AssetPropertyTimeInSecondsSchema).and(
    type('unknown').describe(
      'The timestamp, in seconds, in the Unix epoch format. The valid range is between 1-31556889864403199.',
    ),
  ),
  'offsetInNanos?': type(AssetPropertyOffsetInNanosSchema).and(
    type('unknown').describe(
      'The nanosecond offset converted from <code>timeInSeconds</code>. The valid range is between 0-999999999.',
    ),
  ),
}).describe(
  '<p>A structure that contains timestamp information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_TimeInNanos.html">TimeInNanos</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyTimestamp</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>timeInSeconds</code> parameter can be <code>\'1586400675\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>offsetInNanos</code> parameter can be <code>$variable.time</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>timeInSeconds</code> parameter uses a substitution template.</p> <p> <code>\'${$input.TemperatureInput.sensorData.timestamp / 1000}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
)

export type AssetPropertyTimestamp = typeof AssetPropertyTimestampSchema.infer

export const AssetPropertyQualitySchema = type('string')

export type AssetPropertyQuality = typeof AssetPropertyQualitySchema.infer

export const AssetPropertyValueSchema = type({
  'value?': type(AssetPropertyVariantSchema).and(
    type('unknown').describe('The value to send to an asset property.'),
  ),
  'timestamp?': type(AssetPropertyTimestampSchema).and(
    type('unknown').describe(
      'The timestamp associated with the asset property value. The default is the current event time.',
    ),
  ),
  'quality?': type(AssetPropertyQualitySchema).and(
    type('unknown').describe(
      "The quality of the asset property value. The value must be <code>'GOOD'</code>, <code>'BAD'</code>, or <code>'UNCERTAIN'</code>.",
    ),
  ),
}).describe(
  '<p>A structure that contains value information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetPropertyValue.html">AssetPropertyValue</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyValue</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>quality</code> parameter can be <code>\'GOOD\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>quality</code> parameter can be <code>$input.TemperatureInput.sensorData.quality</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
)

export type AssetPropertyValue = typeof AssetPropertyValueSchema.infer

export const IotSiteWiseActionSchema = type({
  'entryId?': type(AssetPropertyEntryIdSchema).and(
    type('unknown').describe(
      'A unique identifier for this entry. You can use the entry ID to track which data entry causes an error in case of failure. The default is a new unique identifier.',
    ),
  ),
  'assetId?': type(AssetIdSchema).and(
    type('unknown').describe('The ID of the asset that has the specified property.'),
  ),
  'propertyId?': type(AssetPropertyIdSchema).and(
    type('unknown').describe('The ID of the asset property.'),
  ),
  'propertyAlias?': type(AssetPropertyAliasSchema).and(
    type('unknown').describe('The alias of the asset property.'),
  ),
  'propertyValue?': type(AssetPropertyValueSchema).and(
    type('unknown').describe(
      'The value to send to the asset property. This value contains timestamp, quality, and value (TQV) information. ',
    ),
  ),
}).describe(
  '<p>Sends information about the detector model instance and the event that triggered the action to a specified asset property in AWS IoT SiteWise.</p> <p>You must use expressions for all parameters in <code>IotSiteWiseAction</code>. The expressions accept literals, operators, functions, references, and substitutions templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>propertyAlias</code> parameter can be <code>\'/company/windfarm/3/turbine/7/temperature\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>assetId</code> parameter can be <code>$input.TurbineInput.assetId1</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>propertyAlias</code> parameter uses a substitution template. </p> <p> <code>\'company/windfarm/${$input.TemperatureInput.sensorData.windfarmID}/turbine/ ${$input.TemperatureInput.sensorData.turbineID}/temperature\'</code> </p> </li> </ul> <p>You must specify either <code>propertyAlias</code> or both <code>assetId</code> and <code>propertyId</code> to identify the target asset property in AWS IoT SiteWise.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
)

export type IotSiteWiseAction = typeof IotSiteWiseActionSchema.infer

export const AlarmActionSchema = type({
  'sns?': SNSTopicPublishActionSchema,
  'iotTopicPublish?': IotTopicPublishActionSchema,
  'lambda?': LambdaActionSchema,
  'iotEvents?': IotEventsActionSchema,
  'sqs?': SqsActionSchema,
  'firehose?': FirehoseActionSchema,
  'dynamoDB?': DynamoDBActionSchema,
  'dynamoDBv2?': DynamoDBv2ActionSchema,
  'iotSiteWise?': IotSiteWiseActionSchema,
}).describe(
  'Specifies one of the following actions to receive notifications when the alarm state changes.',
)

export type AlarmAction = typeof AlarmActionSchema.infer

export const AlarmActionsSchema = type(AlarmActionSchema).array()

export type AlarmActions = typeof AlarmActionsSchema.infer

export const DisabledOnInitializationSchema = type('boolean')

export type DisabledOnInitialization = typeof DisabledOnInitializationSchema.infer

export const InitializationConfigurationSchema = type({
  disabledOnInitialization: type(DisabledOnInitializationSchema).and(
    type('unknown').describe(
      'The value must be <code>TRUE</code> or <code>FALSE</code>. If <code>FALSE</code>, all alarm instances created based on the alarm model are activated. The default value is <code>TRUE</code>.',
    ),
  ),
}).describe(
  'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
)

export type InitializationConfiguration = typeof InitializationConfigurationSchema.infer

export const AcknowledgeFlowEnabledSchema = type('boolean')

export type AcknowledgeFlowEnabled = typeof AcknowledgeFlowEnabledSchema.infer

export const AcknowledgeFlowSchema = type({
  enabled: type(AcknowledgeFlowEnabledSchema).and(
    type('unknown').describe(
      "The value must be <code>TRUE</code> or <code>FALSE</code>. If <code>TRUE</code>, you receive a notification when the alarm state changes. You must choose to acknowledge the notification before the alarm state can return to <code>NORMAL</code>. If <code>FALSE</code>, you won't receive notifications. The alarm automatically changes to the <code>NORMAL</code> state when the input property value returns to the specified range.",
    ),
  ),
}).describe('Specifies whether to get notified for alarm state changes.')

export type AcknowledgeFlow = typeof AcknowledgeFlowSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const DetectorModelNameSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DetectorModelName = typeof DetectorModelNameSchema.infer

export const DetectorModelVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DetectorModelVersion = typeof DetectorModelVersionSchema.infer

export const DetectorModelDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type DetectorModelDescription = typeof DetectorModelDescriptionSchema.infer

export const DetectorModelArnSchema = type('string')

export type DetectorModelArn = typeof DetectorModelArnSchema.infer

export const DetectorModelVersionStatusSchema = type(
  "'ACTIVE' | 'ACTIVATING' | 'INACTIVE' | 'DEPRECATED' | 'DRAFT' | 'PAUSED' | 'FAILED'",
)

export type DetectorModelVersionStatus = typeof DetectorModelVersionStatusSchema.infer

export const AttributeJsonPathSchema = type('string')
  .and(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AttributeJsonPath = typeof AttributeJsonPathSchema.infer

export const EvaluationMethodSchema = type("'BATCH' | 'SERIAL'")

export type EvaluationMethod = typeof EvaluationMethodSchema.infer

export const DetectorModelConfigurationSchema = type({
  'detectorModelName?': type(DetectorModelNameSchema).and(
    type('unknown').describe('The name of the detector model.'),
  ),
  'detectorModelVersion?': type(DetectorModelVersionSchema).and(
    type('unknown').describe('The version of the detector model.'),
  ),
  'detectorModelDescription?': type(DetectorModelDescriptionSchema).and(
    type('unknown').describe('A brief description of the detector model.'),
  ),
  'detectorModelArn?': type(DetectorModelArnSchema).and(
    type('unknown').describe('The ARN of the detector model.'),
  ),
  'roleArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
    ),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the detector model was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the detector model was last updated.'),
  ),
  'status?': type(DetectorModelVersionStatusSchema).and(
    type('unknown').describe('The status of the detector model.'),
  ),
  'key?': type(AttributeJsonPathSchema).and(
    type('unknown').describe(
      '<p>The value used to identify a detector instance. When a device or system sends input, a new detector instance with a unique key value is created. AWS IoT Events can continue to route input to its corresponding detector instance based on this identifying information. </p> <p>This parameter uses a JSON-path expression to select the attribute-value pair in the message payload that is used for identification. To route the message to the correct detector instance, the device must send a message payload that contains the same attribute-value.</p>',
    ),
  ),
  'evaluationMethod?': type(EvaluationMethodSchema).and(
    type('unknown').describe(
      'Information about the order in which events are evaluated and how actions are executed. ',
    ),
  ),
}).describe('Information about how the detector model is configured.')

export type DetectorModelConfiguration = typeof DetectorModelConfigurationSchema.infer

export const CreateDetectorModelResponseSchema = type({
  'detectorModelConfiguration?': type(DetectorModelConfigurationSchema).and(
    type('unknown').describe('Information about how the detector model is configured.'),
  ),
})

export type CreateDetectorModelResponse = typeof CreateDetectorModelResponseSchema.infer

export const StateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StateName = typeof StateNameSchema.infer

export const EventNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type EventName = typeof EventNameSchema.infer

export const ConditionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
)

export type Condition = typeof ConditionSchema.infer

export const VariableNameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type VariableName = typeof VariableNameSchema.infer

export const VariableValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type VariableValue = typeof VariableValueSchema.infer

export const SetVariableActionSchema = type({
  variableName: type(VariableNameSchema).and(type('unknown').describe('The name of the variable.')),
  value: type(VariableValueSchema).and(type('unknown').describe('The new value of the variable.')),
}).describe('Information about the variable and its new value.')

export type SetVariableAction = typeof SetVariableActionSchema.infer

export const TimerNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TimerName = typeof TimerNameSchema.infer

export const SecondsSchema = type('number.integer >= 1 & number.integer <= 31622400')

export type Seconds = typeof SecondsSchema.infer

export const SetTimerActionSchema = type({
  timerName: type(TimerNameSchema).and(type('unknown').describe('The name of the timer.')),
  'seconds?': type(SecondsSchema).and(
    type('unknown').describe(
      'The number of seconds until the timer expires. The minimum value is 60 seconds to ensure accuracy. The maximum value is 31622400 seconds. seconds is deprecated. You can use durationExpression for SetTimerAction. The value of seconds can be used as a string expression for durationExpression.',
    ),
  ),
  'durationExpression?': type(VariableValueSchema).and(
    type('unknown').describe(
      'The duration of the timer, in seconds. You can use a string expression that includes numbers, variables (<code>$variable.&lt;variable-name&gt;</code>), and input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>) as the duration. The range of the duration is 1-31622400 seconds. To ensure accuracy, the minimum duration is 60 seconds. The evaluated result of the duration is rounded down to the nearest whole number. ',
    ),
  ),
}).describe('Information needed to set the timer.')

export type SetTimerAction = typeof SetTimerActionSchema.infer

export const ClearTimerActionSchema = type({
  timerName: type(TimerNameSchema).and(type('unknown').describe('The name of the timer to clear.')),
}).describe('Information needed to clear the timer.')

export type ClearTimerAction = typeof ClearTimerActionSchema.infer

export const ResetTimerActionSchema = type({
  timerName: type(TimerNameSchema).and(type('unknown').describe('The name of the timer to reset.')),
}).describe(
  "Information required to reset the timer. The timer is reset to the previously evaluated result of the duration. The duration expression isn't reevaluated when you reset the timer.",
)

export type ResetTimerAction = typeof ResetTimerActionSchema.infer

export const ActionSchema = type({
  'setVariable?': type(SetVariableActionSchema).and(
    type('unknown').describe('Sets a variable to a specified value.'),
  ),
  'sns?': type(SNSTopicPublishActionSchema).and(
    type('unknown').describe('Sends an Amazon SNS message.'),
  ),
  'iotTopicPublish?': type(IotTopicPublishActionSchema).and(
    type('unknown').describe(
      'Publishes an MQTT message with the given topic to the AWS IoT message broker.',
    ),
  ),
  'setTimer?': type(SetTimerActionSchema).and(
    type('unknown').describe('Information needed to set the timer.'),
  ),
  'clearTimer?': type(ClearTimerActionSchema).and(
    type('unknown').describe('Information needed to clear the timer.'),
  ),
  'resetTimer?': type(ResetTimerActionSchema).and(
    type('unknown').describe('Information needed to reset the timer.'),
  ),
  'lambda?': type(LambdaActionSchema).and(
    type('unknown').describe(
      'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
    ),
  ),
  'iotEvents?': type(IotEventsActionSchema).and(
    type('unknown').describe(
      'Sends AWS IoT Events input, which passes information about the detector model instance and the event that triggered the action.',
    ),
  ),
  'sqs?': type(SqsActionSchema).and(
    type('unknown').describe(
      'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
    ),
  ),
  'firehose?': type(FirehoseActionSchema).and(
    type('unknown').describe(
      'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
    ),
  ),
  'dynamoDB?': type(DynamoDBActionSchema).and(
    type('unknown').describe(
      'Writes to the DynamoDB table that you created. The default action payload contains all attribute-value pairs that have the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-event-actions.html">Actions</a> in <i>AWS IoT Events Developer Guide</i>.',
    ),
  ),
  'dynamoDBv2?': type(DynamoDBv2ActionSchema).and(
    type('unknown').describe(
      'Writes to the DynamoDB table that you created. The default action payload contains all attribute-value pairs that have the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-event-actions.html">Actions</a> in <i>AWS IoT Events Developer Guide</i>.',
    ),
  ),
  'iotSiteWise?': type(IotSiteWiseActionSchema).and(
    type('unknown').describe(
      'Sends information about the detector model instance and the event that triggered the action to an asset property in AWS IoT SiteWise .',
    ),
  ),
}).describe('An action to be performed when the <code>condition</code> is TRUE.')

export type Action = typeof ActionSchema.infer

export const ActionsSchema = type(ActionSchema).array()

export type Actions = typeof ActionsSchema.infer

export const EventSchema = type({
  eventName: type(EventNameSchema).and(type('unknown').describe('The name of the event.')),
  'condition?': type(ConditionSchema).and(
    type('unknown').describe(
      'Optional. The Boolean expression that, when TRUE, causes the <code>actions</code> to be performed. If not present, the actions are performed (=TRUE). If the expression result is not a Boolean value, the actions are not performed (=FALSE).',
    ),
  ),
  'actions?': type(ActionsSchema).and(type('unknown').describe('The actions to be performed.')),
}).describe(
  'Specifies the <code>actions</code> to be performed when the <code>condition</code> evaluates to TRUE.',
)

export type Event = typeof EventSchema.infer

export const EventsSchema = type(EventSchema).array()

export type Events = typeof EventsSchema.infer

export const TransitionEventSchema = type({
  eventName: type(EventNameSchema).and(
    type('unknown').describe('The name of the transition event.'),
  ),
  condition: type(ConditionSchema).and(
    type('unknown').describe(
      'Required. A Boolean expression that when TRUE causes the actions to be performed and the <code>nextState</code> to be entered.',
    ),
  ),
  'actions?': type(ActionsSchema).and(type('unknown').describe('The actions to be performed.')),
  nextState: type(StateNameSchema).and(type('unknown').describe('The next state to enter.')),
}).describe(
  'Specifies the actions performed and the next state entered when a <code>condition</code> evaluates to TRUE.',
)

export type TransitionEvent = typeof TransitionEventSchema.infer

export const TransitionEventsSchema = type(TransitionEventSchema).array()

export type TransitionEvents = typeof TransitionEventsSchema.infer

export const OnInputLifecycleSchema = type({
  'events?': type(EventsSchema).and(
    type('unknown').describe(
      'Specifies the actions performed when the <code>condition</code> evaluates to TRUE.',
    ),
  ),
  'transitionEvents?': type(TransitionEventsSchema).and(
    type('unknown').describe(
      'Specifies the actions performed, and the next state entered, when a <code>condition</code> evaluates to TRUE.',
    ),
  ),
}).describe('Specifies the actions performed when the <code>condition</code> evaluates to TRUE.')

export type OnInputLifecycle = typeof OnInputLifecycleSchema.infer

export const OnEnterLifecycleSchema = type({
  'events?': type(EventsSchema).and(
    type('unknown').describe(
      'Specifies the actions that are performed when the state is entered and the <code>condition</code> is <code>TRUE</code>.',
    ),
  ),
}).describe(
  'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
)

export type OnEnterLifecycle = typeof OnEnterLifecycleSchema.infer

export const OnExitLifecycleSchema = type({
  'events?': type(EventsSchema).and(
    type('unknown').describe(
      'Specifies the <code>actions</code> that are performed when the state is exited and the <code>condition</code> is <code>TRUE</code>.',
    ),
  ),
}).describe(
  'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
)

export type OnExitLifecycle = typeof OnExitLifecycleSchema.infer

export const StateSchema = type({
  stateName: type(StateNameSchema).and(type('unknown').describe('The name of the state.')),
  'onInput?': type(OnInputLifecycleSchema).and(
    type('unknown').describe(
      'When an input is received and the <code>condition</code> is TRUE, perform the specified <code>actions</code>.',
    ),
  ),
  'onEnter?': type(OnEnterLifecycleSchema).and(
    type('unknown').describe(
      'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
    ),
  ),
  'onExit?': type(OnExitLifecycleSchema).and(
    type('unknown').describe(
      'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
    ),
  ),
}).describe('Information that defines a state of a detector.')

export type State = typeof StateSchema.infer

export const StatesSchema = type(type(StateSchema).array()).and(type('unknown[] >= 1'))

export type States = typeof StatesSchema.infer

export const InputDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type InputDescription = typeof InputDescriptionSchema.infer

export const InputArnSchema = type('string')

export type InputArn = typeof InputArnSchema.infer

export const InputStatusSchema = type("'CREATING' | 'UPDATING' | 'ACTIVE' | 'DELETING'")

export type InputStatus = typeof InputStatusSchema.infer

export const InputConfigurationSchema = type({
  inputName: type(InputNameSchema).and(type('unknown').describe('The name of the input.')),
  'inputDescription?': type(InputDescriptionSchema).and(
    type('unknown').describe('A brief description of the input.'),
  ),
  inputArn: type(InputArnSchema).and(type('unknown').describe('The ARN of the input.')),
  creationTime: type(TimestampSchema).and(
    type('unknown').describe('The time the input was created.'),
  ),
  lastUpdateTime: type(TimestampSchema).and(
    type('unknown').describe('The last time the input was updated.'),
  ),
  status: type(InputStatusSchema).and(type('unknown').describe('The status of the input.')),
}).describe('Information about the configuration of an input.')

export type InputConfiguration = typeof InputConfigurationSchema.infer

export const CreateInputResponseSchema = type({
  'inputConfiguration?': type(InputConfigurationSchema).and(
    type('unknown').describe('Information about the configuration of the input.'),
  ),
})

export type CreateInputResponse = typeof CreateInputResponseSchema.infer

export const AttributeSchema = type({
  jsonPath: type(AttributeJsonPathSchema).and(
    type('unknown').describe(
      '<p>An expression that specifies an attribute-value pair in a JSON structure. Use this to specify an attribute from the JSON payload that is made available by the input. Inputs are derived from messages sent to AWS IoT Events (<code>BatchPutMessage</code>). Each such message contains a JSON payload. The attribute (and its paired value) specified here are available for use in the <code>condition</code> expressions used by detectors. </p> <p>Syntax: <code>&lt;field-name&gt;.&lt;field-name&gt;...</code> </p>',
    ),
  ),
}).describe(
  'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload. Those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors. ',
)

export type Attribute = typeof AttributeSchema.infer

export const AttributesSchema = type(type(AttributeSchema).array()).and(
  type('1 <= unknown[] <= 200'),
)

export type Attributes = typeof AttributesSchema.infer

export const DeleteAlarmModelResponseSchema = type({})

export type DeleteAlarmModelResponse = typeof DeleteAlarmModelResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const DeleteDetectorModelResponseSchema = type({})

export type DeleteDetectorModelResponse = typeof DeleteDetectorModelResponseSchema.infer

export const DeleteInputResponseSchema = type({})

export type DeleteInputResponse = typeof DeleteInputResponseSchema.infer

export const StatusMessageSchema = type('string')

export type StatusMessage = typeof StatusMessageSchema.infer

export const AlarmModelNameSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AlarmModelName = typeof AlarmModelNameSchema.infer

export const AlarmModelDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type AlarmModelDescription = typeof AlarmModelDescriptionSchema.infer

export const SeveritySchema = type('number.integer >= 0 & number.integer <= 2147483647')

export type Severity = typeof SeveritySchema.infer

export const AlarmRuleSchema = type({
  'simpleRule?': type(SimpleRuleSchema).and(
    type('unknown').describe(
      'A rule that compares an input property value to a threshold value with a comparison operator.',
    ),
  ),
}).describe('Defines when your alarm is invoked.')

export type AlarmRule = typeof AlarmRuleSchema.infer

export const AlarmNotificationSchema = type({
  'notificationActions?': type(NotificationActionsSchema).and(
    type('unknown').describe(
      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
    ),
  ),
}).describe('Contains information about one or more notification actions.')

export type AlarmNotification = typeof AlarmNotificationSchema.infer

export const AlarmEventActionsSchema = type({
  'alarmActions?': type(AlarmActionsSchema).and(
    type('unknown').describe(
      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
    ),
  ),
}).describe('Contains information about one or more alarm actions.')

export type AlarmEventActions = typeof AlarmEventActionsSchema.infer

export const AlarmCapabilitiesSchema = type({
  'initializationConfiguration?': type(InitializationConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
    ),
  ),
  'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
    type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
  ),
}).describe('Contains the configuration information of alarm state changes.')

export type AlarmCapabilities = typeof AlarmCapabilitiesSchema.infer

export const DescribeAlarmModelResponseSchema = type({
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the alarm model was created, in the Unix epoch format.'),
  ),
  'alarmModelArn?': type(AlarmModelArnSchema).and(
    type('unknown').describe(
      'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'alarmModelVersion?': type(AlarmModelVersionSchema).and(
    type('unknown').describe('The version of the alarm model.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the alarm model was last updated, in the Unix epoch format.',
    ),
  ),
  'status?': type(AlarmModelVersionStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
    ),
  ),
  'statusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(' Contains information about the status of the alarm model. '),
  ),
  'alarmModelName?': type(AlarmModelNameSchema).and(
    type('unknown').describe('The name of the alarm model.'),
  ),
  'alarmModelDescription?': type(AlarmModelDescriptionSchema).and(
    type('unknown').describe('The description of the alarm model.'),
  ),
  'roleArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'key?': type(AttributeJsonPathSchema).and(
    type('unknown').describe(
      'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
    ),
  ),
  'severity?': type(SeveritySchema).and(
    type('unknown').describe(
      'A non-negative integer that reflects the severity level of the alarm.',
    ),
  ),
  'alarmRule?': type(AlarmRuleSchema).and(
    type('unknown').describe('Defines when your alarm is invoked.'),
  ),
  'alarmNotification?': type(AlarmNotificationSchema).and(
    type('unknown').describe('Contains information about one or more notification actions.'),
  ),
  'alarmEventActions?': type(AlarmEventActionsSchema).and(
    type('unknown').describe('Contains information about one or more alarm actions.'),
  ),
  'alarmCapabilities?': type(AlarmCapabilitiesSchema).and(
    type('unknown').describe('Contains the configuration information of alarm state changes.'),
  ),
})

export type DescribeAlarmModelResponse = typeof DescribeAlarmModelResponseSchema.infer

export const DetectorModelDefinitionSchema = type({
  states: type(StatesSchema).and(
    type('unknown').describe('Information about the states of the detector.'),
  ),
  initialStateName: type(StateNameSchema).and(
    type('unknown').describe(
      'The state that is entered at the creation of each detector (instance).',
    ),
  ),
}).describe('Information that defines how a detector operates.')

export type DetectorModelDefinition = typeof DetectorModelDefinitionSchema.infer

export const DetectorModelSchema = type({
  'detectorModelDefinition?': type(DetectorModelDefinitionSchema).and(
    type('unknown').describe('Information that defines how a detector operates.'),
  ),
  'detectorModelConfiguration?': type(DetectorModelConfigurationSchema).and(
    type('unknown').describe('Information about how the detector is configured.'),
  ),
}).describe('Information about the detector model.')

export type DetectorModel = typeof DetectorModelSchema.infer

export const DescribeDetectorModelResponseSchema = type({
  'detectorModel?': type(DetectorModelSchema).and(
    type('unknown').describe('Information about the detector model.'),
  ),
})

export type DescribeDetectorModelResponse = typeof DescribeDetectorModelResponseSchema.infer

export const AnalysisStatusSchema = type("'RUNNING' | 'COMPLETE' | 'FAILED'")

export type AnalysisStatus = typeof AnalysisStatusSchema.infer

export const DescribeDetectorModelAnalysisResponseSchema = type({
  'status?': type(AnalysisStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the analysis activity. The status can be one of the following values:</p> <ul> <li> <p> <code>RUNNING</code> - AWS IoT Events is analyzing your detector model. This process can take several minutes to complete.</p> </li> <li> <p> <code>COMPLETE</code> - AWS IoT Events finished analyzing your detector model.</p> </li> <li> <p> <code>FAILED</code> - AWS IoT Events couldn't analyze your detector model. Try again later.</p> </li> </ul>",
    ),
  ),
})

export type DescribeDetectorModelAnalysisResponse =
  typeof DescribeDetectorModelAnalysisResponseSchema.infer

export const InputDefinitionSchema = type({
  attributes: type(AttributesSchema).and(
    type('unknown').describe(
      'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
    ),
  ),
}).describe('The definition of the input.')

export type InputDefinition = typeof InputDefinitionSchema.infer

export const InputSchema = type({
  'inputConfiguration?': type(InputConfigurationSchema).and(
    type('unknown').describe('Information about the configuration of an input.'),
  ),
  'inputDefinition?': type(InputDefinitionSchema).and(
    type('unknown').describe('The definition of the input.'),
  ),
}).describe('Information about the input.')

export type Input = typeof InputSchema.infer

export const DescribeInputResponseSchema = type({
  'input?': type(InputSchema).and(type('unknown').describe('Information about the input.')),
})

export type DescribeInputResponse = typeof DescribeInputResponseSchema.infer

export const LoggingLevelSchema = type("'ERROR' | 'INFO' | 'DEBUG'")

export type LoggingLevel = typeof LoggingLevelSchema.infer

export const LoggingEnabledSchema = type('boolean')

export type LoggingEnabled = typeof LoggingEnabledSchema.infer

export const KeyValueSchema = type('string')
  .and(/^[a-zA-Z0-9\-_:]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type KeyValue = typeof KeyValueSchema.infer

export const DetectorDebugOptionSchema = type({
  detectorModelName: type(DetectorModelNameSchema).and(
    type('unknown').describe('The name of the detector model.'),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the input attribute key used to create the detector (the instance of the detector model).',
    ),
  ),
}).describe(
  'The detector model and the specific detectors (instances) for which the logging level is given.',
)

export type DetectorDebugOption = typeof DetectorDebugOptionSchema.infer

export const DetectorDebugOptionsSchema = type(type(DetectorDebugOptionSchema).array()).and(
  type('unknown[] >= 1'),
)

export type DetectorDebugOptions = typeof DetectorDebugOptionsSchema.infer

export const LoggingOptionsSchema = type({
  roleArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
    ),
  ),
  level: type(LoggingLevelSchema).and(type('unknown').describe('The logging level.')),
  enabled: type(LoggingEnabledSchema).and(
    type('unknown').describe('If TRUE, logging is enabled for AWS IoT Events.'),
  ),
  'detectorDebugOptions?': type(DetectorDebugOptionsSchema).and(
    type('unknown').describe(
      'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
    ),
  ),
}).describe('The values of the AWS IoT Events logging options.')

export type LoggingOptions = typeof LoggingOptionsSchema.infer

export const DescribeLoggingOptionsResponseSchema = type({
  'loggingOptions?': type(LoggingOptionsSchema).and(
    type('unknown').describe('The current settings of the AWS IoT Events logging options.'),
  ),
})

export type DescribeLoggingOptionsResponse = typeof DescribeLoggingOptionsResponseSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown')

export type UnsupportedOperationException = typeof UnsupportedOperationExceptionSchema.infer

export const AnalysisTypeSchema = type('string')

export type AnalysisType = typeof AnalysisTypeSchema.infer

export const AnalysisResultLevelSchema = type("'INFO' | 'WARNING' | 'ERROR'")

export type AnalysisResultLevel = typeof AnalysisResultLevelSchema.infer

export const AnalysisMessageSchema = type('string')

export type AnalysisMessage = typeof AnalysisMessageSchema.infer

export const AnalysisResultLocationPathSchema = type('string')

export type AnalysisResultLocationPath = typeof AnalysisResultLocationPathSchema.infer

export const AnalysisResultLocationSchema = type({
  'path?': type(AnalysisResultLocationPathSchema).and(
    type('unknown').describe(
      'A <a href="https://github.com/json-path/JsonPath">JsonPath</a> expression that identifies the error field in your detector model.',
    ),
  ),
}).describe(
  'Contains information that you can use to locate the field in your detector model that the analysis result references.',
)

export type AnalysisResultLocation = typeof AnalysisResultLocationSchema.infer

export const AnalysisResultLocationsSchema = type(AnalysisResultLocationSchema).array()

export type AnalysisResultLocations = typeof AnalysisResultLocationsSchema.infer

export const AnalysisResultSchema = type({
  'type?': type(AnalysisTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the analysis result. Analyses fall into the following types based on the validators used to generate the analysis result:</p> <ul> <li> <p> <code>supported-actions</code> - You must specify AWS IoT Events supported actions that work with other AWS services in a supported AWS Region.</p> </li> <li> <p> <code>service-limits</code> - Resources or API operations can\'t exceed service quotas (also known as limits). Update your detector model or request a quota increase.</p> </li> <li> <p> <code>structure</code> - The detector model must follow a structure that AWS IoT Events supports. </p> </li> <li> <p> <code>expression-syntax</code> - Your expression must follow the required syntax.</p> </li> <li> <p> <code>data-type</code> - Data types referenced in the detector model must be compatible.</p> </li> <li> <p> <code>referenced-data</code> - You must define the data referenced in your detector model before you can use the data.</p> </li> <li> <p> <code>referenced-resource</code> - Resources that the detector model uses must be available.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-analyze-api.html">Running detector model analyses</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
    ),
  ),
  'level?': type(AnalysisResultLevelSchema).and(
    type('unknown').describe(
      "<p>The severity level of the analysis result. Based on the severity level, analysis results fall into three general categories:</p> <ul> <li> <p> <code>INFO</code> - An information result tells you about a significant field in your detector model. This type of result usually doesn't require immediate action.</p> </li> <li> <p> <code>WARNING</code> - A warning result draws special attention to fields that might cause issues for your detector model. We recommend that you review warnings and take necessary actions before you use your detector model in production environments. Otherwise, the detector model might not work as expected.</p> </li> <li> <p> <code>ERROR</code> - An error result notifies you about a problem found in your detector model. You must fix all errors before you can publish your detector model.</p> </li> </ul>",
    ),
  ),
  'message?': type(AnalysisMessageSchema).and(
    type('unknown').describe('Contains additional information about the analysis result.'),
  ),
  'locations?': type(AnalysisResultLocationsSchema).and(
    type('unknown').describe(
      'Contains one or more locations that you can use to locate the fields in your detector model that the analysis result references.',
    ),
  ),
}).describe('Contains the result of the analysis.')

export type AnalysisResult = typeof AnalysisResultSchema.infer

export const AnalysisResultsSchema = type(AnalysisResultSchema).array()

export type AnalysisResults = typeof AnalysisResultsSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const GetDetectorModelAnalysisResultsResponseSchema = type({
  'analysisResults?': type(AnalysisResultsSchema).and(
    type('unknown').describe('Contains information about one or more analysis results.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
})

export type GetDetectorModelAnalysisResultsResponse =
  typeof GetDetectorModelAnalysisResultsResponseSchema.infer

export const AlarmModelVersionSummarySchema = type({
  'alarmModelName?': type(AlarmModelNameSchema).and(
    type('unknown').describe('The name of the alarm model.'),
  ),
  'alarmModelArn?': type(AlarmModelArnSchema).and(
    type('unknown').describe(
      'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'alarmModelVersion?': type(AlarmModelVersionSchema).and(
    type('unknown').describe('The version of the alarm model.'),
  ),
  'roleArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the alarm model was created, in the Unix epoch format.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the alarm model was last updated, in the Unix epoch format.',
    ),
  ),
  'status?': type(AlarmModelVersionStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
    ),
  ),
  'statusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(' Contains information about the status of the alarm model version. '),
  ),
}).describe('Contains a summary of an alarm model version.')

export type AlarmModelVersionSummary = typeof AlarmModelVersionSummarySchema.infer

export const AlarmModelVersionSummariesSchema = type(AlarmModelVersionSummarySchema).array()

export type AlarmModelVersionSummaries = typeof AlarmModelVersionSummariesSchema.infer

export const ListAlarmModelVersionsResponseSchema = type({
  'alarmModelVersionSummaries?': type(AlarmModelVersionSummariesSchema).and(
    type('unknown').describe('A list that summarizes each alarm model version.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
})

export type ListAlarmModelVersionsResponse = typeof ListAlarmModelVersionsResponseSchema.infer

export const AlarmModelSummarySchema = type({
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the alarm model was created, in the Unix epoch format.'),
  ),
  'alarmModelDescription?': type(AlarmModelDescriptionSchema).and(
    type('unknown').describe('The description of the alarm model.'),
  ),
  'alarmModelName?': type(AlarmModelNameSchema).and(
    type('unknown').describe('The name of the alarm model.'),
  ),
}).describe('Contains a summary of an alarm model.')

export type AlarmModelSummary = typeof AlarmModelSummarySchema.infer

export const AlarmModelSummariesSchema = type(AlarmModelSummarySchema).array()

export type AlarmModelSummaries = typeof AlarmModelSummariesSchema.infer

export const ListAlarmModelsResponseSchema = type({
  'alarmModelSummaries?': type(AlarmModelSummariesSchema).and(
    type('unknown').describe('A list that summarizes each alarm model.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
})

export type ListAlarmModelsResponse = typeof ListAlarmModelsResponseSchema.infer

export const DetectorModelVersionSummarySchema = type({
  'detectorModelName?': type(DetectorModelNameSchema).and(
    type('unknown').describe('The name of the detector model.'),
  ),
  'detectorModelVersion?': type(DetectorModelVersionSchema).and(
    type('unknown').describe('The ID of the detector model version.'),
  ),
  'detectorModelArn?': type(DetectorModelArnSchema).and(
    type('unknown').describe('The ARN of the detector model version.'),
  ),
  'roleArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants the detector model permission to perform its tasks.',
    ),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the detector model version was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time the detector model version was updated.'),
  ),
  'status?': type(DetectorModelVersionStatusSchema).and(
    type('unknown').describe('The status of the detector model version.'),
  ),
  'evaluationMethod?': type(EvaluationMethodSchema).and(
    type('unknown').describe(
      'Information about the order in which events are evaluated and how actions are executed. ',
    ),
  ),
}).describe('Information about the detector model version.')

export type DetectorModelVersionSummary = typeof DetectorModelVersionSummarySchema.infer

export const DetectorModelVersionSummariesSchema = type(DetectorModelVersionSummarySchema).array()

export type DetectorModelVersionSummaries = typeof DetectorModelVersionSummariesSchema.infer

export const ListDetectorModelVersionsResponseSchema = type({
  'detectorModelVersionSummaries?': type(DetectorModelVersionSummariesSchema).and(
    type('unknown').describe('Summary information about the detector model versions.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
})

export type ListDetectorModelVersionsResponse = typeof ListDetectorModelVersionsResponseSchema.infer

export const DetectorModelSummarySchema = type({
  'detectorModelName?': type(DetectorModelNameSchema).and(
    type('unknown').describe('The name of the detector model.'),
  ),
  'detectorModelDescription?': type(DetectorModelDescriptionSchema).and(
    type('unknown').describe('A brief description of the detector model.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the detector model was created.'),
  ),
}).describe('Information about the detector model.')

export type DetectorModelSummary = typeof DetectorModelSummarySchema.infer

export const DetectorModelSummariesSchema = type(DetectorModelSummarySchema).array()

export type DetectorModelSummaries = typeof DetectorModelSummariesSchema.infer

export const ListDetectorModelsResponseSchema = type({
  'detectorModelSummaries?': type(DetectorModelSummariesSchema).and(
    type('unknown').describe('Summary information about the detector models.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
})

export type ListDetectorModelsResponse = typeof ListDetectorModelsResponseSchema.infer

export const ResourceNameSchema = type('string')

export type ResourceName = typeof ResourceNameSchema.infer

export const RoutedResourceSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe(' The name of the routed resource. '),
  ),
  'arn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      ' The ARN of the routed resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>. ',
    ),
  ),
}).describe(' Contains information about the routed resource. ')

export type RoutedResource = typeof RoutedResourceSchema.infer

export const RoutedResourcesSchema = type(RoutedResourceSchema).array()

export type RoutedResources = typeof RoutedResourcesSchema.infer

export const ListInputRoutingsResponseSchema = type({
  'routedResources?': type(RoutedResourcesSchema).and(
    type('unknown').describe(' Summary information about the routed resources. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' The token that you can use to return the next set of results, or <code>null</code> if there are no more results. ',
    ),
  ),
})

export type ListInputRoutingsResponse = typeof ListInputRoutingsResponseSchema.infer

export const IotEventsInputIdentifierSchema = type({
  inputName: type(InputNameSchema).and(
    type('unknown').describe(' The name of the input routed to AWS IoT Events. '),
  ),
}).describe(' The identifier of the input routed to AWS IoT Events. ')

export type IotEventsInputIdentifier = typeof IotEventsInputIdentifierSchema.infer

export const AssetModelIdSchema = type('string')

export type AssetModelId = typeof AssetModelIdSchema.infer

export const IotSiteWiseAssetModelPropertyIdentifierSchema = type({
  assetModelId: type(AssetModelIdSchema).and(
    type('unknown').describe(' The ID of the AWS IoT SiteWise asset model. '),
  ),
  propertyId: type(AssetPropertyIdSchema).and(
    type('unknown').describe(' The ID of the AWS IoT SiteWise asset property. '),
  ),
}).describe(' The asset model property identifer of the input routed from AWS IoT SiteWise. ')

export type IotSiteWiseAssetModelPropertyIdentifier =
  typeof IotSiteWiseAssetModelPropertyIdentifierSchema.infer

export const IotSiteWiseInputIdentifierSchema = type({
  'iotSiteWiseAssetModelPropertyIdentifier?': type(
    IotSiteWiseAssetModelPropertyIdentifierSchema,
  ).and(type('unknown').describe(' The identifier of the AWS IoT SiteWise asset model property. ')),
}).describe(' The identifer of the input routed from AWS IoT SiteWise. ')

export type IotSiteWiseInputIdentifier = typeof IotSiteWiseInputIdentifierSchema.infer

export const InputSummarySchema = type({
  'inputName?': type(InputNameSchema).and(type('unknown').describe('The name of the input.')),
  'inputDescription?': type(InputDescriptionSchema).and(
    type('unknown').describe('A brief description of the input.'),
  ),
  'inputArn?': type(InputArnSchema).and(type('unknown').describe('The ARN of the input.')),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the input was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time the input was updated.'),
  ),
  'status?': type(InputStatusSchema).and(type('unknown').describe('The status of the input.')),
}).describe('Information about the input.')

export type InputSummary = typeof InputSummarySchema.infer

export const InputSummariesSchema = type(InputSummarySchema).array()

export type InputSummaries = typeof InputSummariesSchema.infer

export const ListInputsResponseSchema = type({
  'inputSummaries?': type(InputSummariesSchema).and(
    type('unknown').describe('Summary information about the inputs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
})

export type ListInputsResponse = typeof ListInputsResponseSchema.infer

export const TagsSchema = type(TagSchema).array()

export type Tags = typeof TagsSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsSchema).and(
    type('unknown').describe('The list of tags assigned to the resource.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AnalysisIdSchema = type('string')

export type AnalysisId = typeof AnalysisIdSchema.infer

export const StartDetectorModelAnalysisResponseSchema = type({
  'analysisId?': type(AnalysisIdSchema).and(
    type('unknown').describe('The ID that you can use to retrieve the analysis result.'),
  ),
})

export type StartDetectorModelAnalysisResponse =
  typeof StartDetectorModelAnalysisResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateAlarmModelResponseSchema = type({
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the alarm model was created, in the Unix epoch format.'),
  ),
  'alarmModelArn?': type(AlarmModelArnSchema).and(
    type('unknown').describe(
      'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'alarmModelVersion?': type(AlarmModelVersionSchema).and(
    type('unknown').describe('The version of the alarm model.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the alarm model was last updated, in the Unix epoch format.',
    ),
  ),
  'status?': type(AlarmModelVersionStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
    ),
  ),
})

export type UpdateAlarmModelResponse = typeof UpdateAlarmModelResponseSchema.infer

export const UpdateDetectorModelResponseSchema = type({
  'detectorModelConfiguration?': type(DetectorModelConfigurationSchema).and(
    type('unknown').describe('Information about how the detector model is configured.'),
  ),
})

export type UpdateDetectorModelResponse = typeof UpdateDetectorModelResponseSchema.infer

export const UpdateInputResponseSchema = type({
  'inputConfiguration?': type(InputConfigurationSchema).and(
    type('unknown').describe('Information about the configuration of the input.'),
  ),
})

export type UpdateInputResponse = typeof UpdateInputResponseSchema.infer

export const CreateAlarmModelRequestSchema = type({
  alarmModelName: type(AlarmModelNameSchema).and(
    type('unknown').describe(
      "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
    ),
  ),
  'alarmModelDescription?': type(AlarmModelDescriptionSchema).and(
    type('unknown').describe('A description that tells you what the alarm model detects.'),
  ),
  roleArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
    ),
  ),
  'key?': type(AttributeJsonPathSchema).and(
    type('unknown').describe(
      'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
    ),
  ),
  'severity?': type(SeveritySchema).and(
    type('unknown').describe(
      'A non-negative integer that reflects the severity level of the alarm.',
    ),
  ),
  alarmRule: type(AlarmRuleSchema).and(
    type('unknown').describe('Defines when your alarm is invoked.'),
  ),
  'alarmNotification?': type(AlarmNotificationSchema).and(
    type('unknown').describe('Contains information about one or more notification actions.'),
  ),
  'alarmEventActions?': type(AlarmEventActionsSchema).and(
    type('unknown').describe('Contains information about one or more alarm actions.'),
  ),
  'alarmCapabilities?': type(AlarmCapabilitiesSchema).and(
    type('unknown').describe('Contains the configuration information of alarm state changes.'),
  ),
})

export type CreateAlarmModelRequest = typeof CreateAlarmModelRequestSchema.infer

export const CreateDetectorModelRequestSchema = type({
  detectorModelName: type(DetectorModelNameSchema).and(
    type('unknown').describe('The name of the detector model.'),
  ),
  detectorModelDefinition: type(DetectorModelDefinitionSchema).and(
    type('unknown').describe('Information that defines how the detectors operate.'),
  ),
  'detectorModelDescription?': type(DetectorModelDescriptionSchema).and(
    type('unknown').describe('A brief description of the detector model.'),
  ),
  'key?': type(AttributeJsonPathSchema).and(
    type('unknown').describe(
      'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
    ),
  ),
  roleArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('Metadata that can be used to manage the detector model.'),
  ),
  'evaluationMethod?': type(EvaluationMethodSchema).and(
    type('unknown').describe(
      'Information about the order in which events are evaluated and how actions are executed. ',
    ),
  ),
})

export type CreateDetectorModelRequest = typeof CreateDetectorModelRequestSchema.infer

export const CreateInputRequestSchema = type({
  inputName: type(InputNameSchema).and(
    type('unknown').describe('The name you want to give to the input.'),
  ),
  'inputDescription?': type(InputDescriptionSchema).and(
    type('unknown').describe('A brief description of the input.'),
  ),
  inputDefinition: type(InputDefinitionSchema).and(
    type('unknown').describe('The definition of the input.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('Metadata that can be used to manage the input.'),
  ),
})

export type CreateInputRequest = typeof CreateInputRequestSchema.infer

export const DeleteAlarmModelRequestSchema = type({})

export type DeleteAlarmModelRequest = typeof DeleteAlarmModelRequestSchema.infer

export const DeleteDetectorModelRequestSchema = type({})

export type DeleteDetectorModelRequest = typeof DeleteDetectorModelRequestSchema.infer

export const DeleteInputRequestSchema = type({})

export type DeleteInputRequest = typeof DeleteInputRequestSchema.infer

export const DescribeAlarmModelRequestSchema = type({})

export type DescribeAlarmModelRequest = typeof DescribeAlarmModelRequestSchema.infer

export const DescribeDetectorModelAnalysisRequestSchema = type({})

export type DescribeDetectorModelAnalysisRequest =
  typeof DescribeDetectorModelAnalysisRequestSchema.infer

export const DescribeDetectorModelRequestSchema = type({})

export type DescribeDetectorModelRequest = typeof DescribeDetectorModelRequestSchema.infer

export const DescribeInputRequestSchema = type({})

export type DescribeInputRequest = typeof DescribeInputRequestSchema.infer

export const DescribeLoggingOptionsRequestSchema = type({})

export type DescribeLoggingOptionsRequest = typeof DescribeLoggingOptionsRequestSchema.infer

export const MaxAnalysisResultsSchema = type('number.integer')

export type MaxAnalysisResults = typeof MaxAnalysisResultsSchema.infer

export const GetDetectorModelAnalysisResultsRequestSchema = type({})

export type GetDetectorModelAnalysisResultsRequest =
  typeof GetDetectorModelAnalysisResultsRequestSchema.infer

export const InputIdentifierSchema = type({
  'iotEventsInputIdentifier?': type(IotEventsInputIdentifierSchema).and(
    type('unknown').describe(' The identifier of the input routed to AWS IoT Events. '),
  ),
  'iotSiteWiseInputIdentifier?': type(IotSiteWiseInputIdentifierSchema).and(
    type('unknown').describe(' The identifer of the input routed from AWS IoT SiteWise. '),
  ),
}).describe(' The identifer of the input. ')

export type InputIdentifier = typeof InputIdentifierSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAlarmModelVersionsRequestSchema = type({})

export type ListAlarmModelVersionsRequest = typeof ListAlarmModelVersionsRequestSchema.infer

export const ListAlarmModelsRequestSchema = type({})

export type ListAlarmModelsRequest = typeof ListAlarmModelsRequestSchema.infer

export const ListDetectorModelVersionsRequestSchema = type({})

export type ListDetectorModelVersionsRequest = typeof ListDetectorModelVersionsRequestSchema.infer

export const ListDetectorModelsRequestSchema = type({})

export type ListDetectorModelsRequest = typeof ListDetectorModelsRequestSchema.infer

export const ListInputRoutingsRequestSchema = type({
  inputIdentifier: type(InputIdentifierSchema).and(
    type('unknown').describe(' The identifer of the routed input. '),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(' The maximum number of results to be returned per request. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The token that you can use to return the next set of results. '),
  ),
})

export type ListInputRoutingsRequest = typeof ListInputRoutingsRequestSchema.infer

export const ListInputsRequestSchema = type({})

export type ListInputsRequest = typeof ListInputsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutLoggingOptionsRequestSchema = type({
  loggingOptions: type(LoggingOptionsSchema).and(
    type('unknown').describe('The new values of the AWS IoT Events logging options.'),
  ),
})

export type PutLoggingOptionsRequest = typeof PutLoggingOptionsRequestSchema.infer

export const StartDetectorModelAnalysisRequestSchema = type({
  detectorModelDefinition: DetectorModelDefinitionSchema,
})

export type StartDetectorModelAnalysisRequest = typeof StartDetectorModelAnalysisRequestSchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagsSchema).and(
    type('unknown').describe('The new or modified tags for the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAlarmModelRequestSchema = type({
  'alarmModelDescription?': type(AlarmModelDescriptionSchema).and(
    type('unknown').describe('The description of the alarm model.'),
  ),
  roleArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'severity?': type(SeveritySchema).and(
    type('unknown').describe(
      'A non-negative integer that reflects the severity level of the alarm.',
    ),
  ),
  alarmRule: type(AlarmRuleSchema).and(
    type('unknown').describe('Defines when your alarm is invoked.'),
  ),
  'alarmNotification?': type(AlarmNotificationSchema).and(
    type('unknown').describe('Contains information about one or more notification actions.'),
  ),
  'alarmEventActions?': type(AlarmEventActionsSchema).and(
    type('unknown').describe('Contains information about one or more alarm actions.'),
  ),
  'alarmCapabilities?': type(AlarmCapabilitiesSchema).and(
    type('unknown').describe('Contains the configuration information of alarm state changes.'),
  ),
})

export type UpdateAlarmModelRequest = typeof UpdateAlarmModelRequestSchema.infer

export const UpdateDetectorModelRequestSchema = type({
  detectorModelDefinition: type(DetectorModelDefinitionSchema).and(
    type('unknown').describe('Information that defines how a detector operates.'),
  ),
  'detectorModelDescription?': type(DetectorModelDescriptionSchema).and(
    type('unknown').describe('A brief description of the detector model.'),
  ),
  roleArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
    ),
  ),
  'evaluationMethod?': type(EvaluationMethodSchema).and(
    type('unknown').describe(
      'Information about the order in which events are evaluated and how actions are executed. ',
    ),
  ),
})

export type UpdateDetectorModelRequest = typeof UpdateDetectorModelRequestSchema.infer

export const UpdateInputRequestSchema = type({
  'inputDescription?': type(InputDescriptionSchema).and(
    type('unknown').describe('A brief description of the input.'),
  ),
  inputDefinition: type(InputDefinitionSchema).and(
    type('unknown').describe('The definition of the input.'),
  ),
})

export type UpdateInputRequest = typeof UpdateInputRequestSchema.infer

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

export const getAlarmModelsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAlarmModelsResponseSchema['~standard'] },
})

export const postAlarmModelsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
        ),
      'alarmModelDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('A description that tells you what the alarm model detects.'),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
        ),
      'key?': type('string')
        .and(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
        ),
      'severity?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'A non-negative integer that reflects the severity level of the alarm.',
      ),
      alarmRule: type({
        'simpleRule?': type(SimpleRuleSchema).and(
          type('unknown').describe(
            'A rule that compares an input property value to a threshold value with a comparison operator.',
          ),
        ),
      }).describe('Defines when your alarm is invoked.'),
      'alarmNotification?': type({
        'notificationActions?': type(NotificationActionsSchema).and(
          type('unknown').describe(
            'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
          ),
        ),
      }).describe('Contains information about one or more notification actions.'),
      'alarmEventActions?': type({
        'alarmActions?': type(AlarmActionsSchema).and(
          type('unknown').describe(
            'Specifies one or more supported actions to receive notifications when the alarm state changes.',
          ),
        ),
      }).describe('Contains information about one or more alarm actions.'),
      'alarmCapabilities?': type({
        'initializationConfiguration?': type(InitializationConfigurationSchema).and(
          type('unknown').describe(
            'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
          ),
        ),
        'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
          type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
        ),
      }).describe('Contains the configuration information of alarm state changes.'),
    })['~standard'],
  },
  response: { '~standard': CreateAlarmModelResponseSchema['~standard'] },
})

export const getAlarmModelsAlarmModelNameHandler = defineHandler({
  param: {
    '~standard': type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAlarmModelResponseSchema['~standard'] },
})

export const postAlarmModelsAlarmModelNameHandler = defineHandler({
  param: {
    '~standard': type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'alarmModelDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The description of the alarm model.'),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        ),
      'severity?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'A non-negative integer that reflects the severity level of the alarm.',
      ),
      alarmRule: type({
        'simpleRule?': type(SimpleRuleSchema).and(
          type('unknown').describe(
            'A rule that compares an input property value to a threshold value with a comparison operator.',
          ),
        ),
      }).describe('Defines when your alarm is invoked.'),
      'alarmNotification?': type({
        'notificationActions?': type(NotificationActionsSchema).and(
          type('unknown').describe(
            'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
          ),
        ),
      }).describe('Contains information about one or more notification actions.'),
      'alarmEventActions?': type({
        'alarmActions?': type(AlarmActionsSchema).and(
          type('unknown').describe(
            'Specifies one or more supported actions to receive notifications when the alarm state changes.',
          ),
        ),
      }).describe('Contains information about one or more alarm actions.'),
      'alarmCapabilities?': type({
        'initializationConfiguration?': type(InitializationConfigurationSchema).and(
          type('unknown').describe(
            'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
          ),
        ),
        'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
          type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
        ),
      }).describe('Contains the configuration information of alarm state changes.'),
    })['~standard'],
  },
  response: { '~standard': UpdateAlarmModelResponseSchema['~standard'] },
})

export const deleteAlarmModelsAlarmModelNameHandler = defineHandler({
  param: {
    '~standard': type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAlarmModelResponseSchema['~standard'] },
})

export const getAlarmModelsAlarmModelNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAlarmModelVersionsResponseSchema['~standard'] },
})

export const getDetectorModelsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDetectorModelsResponseSchema['~standard'] },
})

export const postDetectorModelsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the detector model.'),
      detectorModelDefinition: type({
        'states?': type(StatesSchema).and(
          type('unknown').describe('Information about the states of the detector.'),
        ),
        'initialStateName?': type(StateNameSchema).and(
          type('unknown').describe(
            'The state that is entered at the creation of each detector (instance).',
          ),
        ),
      }).describe('Information that defines how a detector operates.'),
      'detectorModelDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('A brief description of the detector model.'),
      'key?': type('string')
        .and(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
        ),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata that can be used to manage the detector model.'),
      'evaluationMethod?': type("'BATCH' | 'SERIAL'").describe(
        'Information about the order in which events are evaluated and how actions are executed. ',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateDetectorModelResponseSchema['~standard'] },
})

export const getDetectorModelsDetectorModelNameHandler = defineHandler({
  param: {
    '~standard': type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDetectorModelResponseSchema['~standard'] },
})

export const postDetectorModelsDetectorModelNameHandler = defineHandler({
  param: {
    '~standard': type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      detectorModelDefinition: type({
        'states?': type(StatesSchema).and(
          type('unknown').describe('Information about the states of the detector.'),
        ),
        'initialStateName?': type(StateNameSchema).and(
          type('unknown').describe(
            'The state that is entered at the creation of each detector (instance).',
          ),
        ),
      }).describe('Information that defines how a detector operates.'),
      'detectorModelDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('A brief description of the detector model.'),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        ),
      'evaluationMethod?': type("'BATCH' | 'SERIAL'").describe(
        'Information about the order in which events are evaluated and how actions are executed. ',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateDetectorModelResponseSchema['~standard'] },
})

export const deleteDetectorModelsDetectorModelNameHandler = defineHandler({
  param: {
    '~standard': type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDetectorModelResponseSchema['~standard'] },
})

export const getDetectorModelsDetectorModelNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDetectorModelVersionsResponseSchema['~standard'] },
})

export const getInputsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInputsResponseSchema['~standard'] },
})

export const postInputsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      inputName: type('string')
        .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name you want to give to the input.'),
      'inputDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('A brief description of the input.'),
      inputDefinition: type({
        'attributes?': type(AttributesSchema).and(
          type('unknown').describe(
            'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
          ),
        ),
      }).describe('The definition of the input.'),
      'tags?': type(TagSchema).array().describe('Metadata that can be used to manage the input.'),
    })['~standard'],
  },
  response: { '~standard': CreateInputResponseSchema['~standard'] },
})

export const getInputsInputNameHandler = defineHandler({
  param: {
    '~standard': type({
      inputName: type('string')
        .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeInputResponseSchema['~standard'] },
})

export const putInputsInputNameHandler = defineHandler({
  param: {
    '~standard': type({
      inputName: type('string')
        .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'inputDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('A brief description of the input.'),
      inputDefinition: type({
        'attributes?': type(AttributesSchema).and(
          type('unknown').describe(
            'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
          ),
        ),
      }).describe('The definition of the input.'),
    })['~standard'],
  },
  response: { '~standard': UpdateInputResponseSchema['~standard'] },
})

export const deleteInputsInputNameHandler = defineHandler({
  param: {
    '~standard': type({
      inputName: type('string')
        .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteInputResponseSchema['~standard'] },
})

export const getAnalysisDetectorModelsAnalysisIdHandler = defineHandler({
  param: { '~standard': type({ analysisId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDetectorModelAnalysisResponseSchema['~standard'] },
})

export const getAnalysisDetectorModelsAnalysisIdResultsHandler = defineHandler({
  param: { '~standard': type({ analysisId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDetectorModelAnalysisResultsResponseSchema['~standard'] },
})

export const postAnalysisDetectorModelsIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      detectorModelDefinition: type({
        'states?': type(StatesSchema).and(
          type('unknown').describe('Information about the states of the detector.'),
        ),
        'initialStateName?': type(StateNameSchema).and(
          type('unknown').describe(
            'The state that is entered at the creation of each detector (instance).',
          ),
        ),
      }).describe('Information that defines how a detector operates.'),
    })['~standard'],
  },
  response: { '~standard': StartDetectorModelAnalysisResponseSchema['~standard'] },
})

export const getLoggingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeLoggingOptionsResponseSchema['~standard'] },
})

export const putLoggingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      loggingOptions: type({
        'roleArn?': type(AmazonResourceNameSchema).and(
          type('unknown').describe(
            'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
          ),
        ),
        'level?': type(LoggingLevelSchema).and(type('unknown').describe('The logging level.')),
        'enabled?': type(LoggingEnabledSchema).and(
          type('unknown').describe('If TRUE, logging is enabled for AWS IoT Events.'),
        ),
        'detectorDebugOptions?': type(DetectorDebugOptionsSchema).and(
          type('unknown').describe(
            'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
          ),
        ),
      }).describe('The values of the AWS IoT Events logging options.'),
    })['~standard'],
  },
})

export const postInputRoutingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      inputIdentifier: type({
        'iotEventsInputIdentifier?': type(IotEventsInputIdentifierSchema).and(
          type('unknown').describe(' The identifier of the input routed to AWS IoT Events. '),
        ),
        'iotSiteWiseInputIdentifier?': type(IotSiteWiseInputIdentifierSchema).and(
          type('unknown').describe(' The identifer of the input routed from AWS IoT SiteWise. '),
        ),
      }).describe(' The identifer of the input. '),
      'maxResults?': type('number.integer >= 1 & number.integer <= 250').describe(
        ' The maximum number of results to be returned per request. ',
      ),
      'nextToken?': type('string').describe(
        ' The token that you can use to return the next set of results. ',
      ),
    })['~standard'],
  },
  response: { '~standard': ListInputRoutingsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type(TagSchema).array().describe('The new or modified tags for the resource.'),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
