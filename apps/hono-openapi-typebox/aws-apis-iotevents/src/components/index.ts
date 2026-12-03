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

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AlarmModelArnSchema = Type.String({ ref: 'AlarmModelArn' })

export type AlarmModelArn = Static<typeof AlarmModelArnSchema>

export const AlarmModelVersionSchema = Type.String({
  ref: 'AlarmModelVersion',
  minLength: 1,
  maxLength: 128,
})

export type AlarmModelVersion = Static<typeof AlarmModelVersionSchema>

export const AlarmModelVersionStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('ACTIVATING'),
    Type.Literal('INACTIVE'),
    Type.Literal('FAILED'),
  ],
  { ref: 'AlarmModelVersionStatus' },
)

export type AlarmModelVersionStatus = Static<typeof AlarmModelVersionStatusSchema>

export const CreateAlarmModelResponseSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the alarm model was created, in the Unix epoch format.',
        }),
      ]),
    ),
    alarmModelArn: Type.Optional(
      Type.Intersect([
        AlarmModelArnSchema,
        Type.Any({
          description:
            'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    alarmModelVersion: Type.Optional(
      Type.Intersect([
        AlarmModelVersionSchema,
        Type.Any({ description: 'The version of the alarm model.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the alarm model was last updated, in the Unix epoch format.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AlarmModelVersionStatusSchema,
        Type.Any({
          description:
            "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'CreateAlarmModelResponse' },
)

export type CreateAlarmModelResponse = Static<typeof CreateAlarmModelResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([TagKeySchema, Type.Any({ description: "The tag's key." })]),
    value: Type.Intersect([TagValueSchema, Type.Any({ description: "The tag's value." })]),
  },
  { ref: 'Tag', description: 'Metadata that can be used to manage the resource.' },
)

export type Tag = Static<typeof TagSchema>

export const InputPropertySchema = Type.String({
  ref: 'InputProperty',
  minLength: 1,
  maxLength: 512,
})

export type InputProperty = Static<typeof InputPropertySchema>

export const ComparisonOperatorSchema = Type.Union(
  [
    Type.Literal('GREATER'),
    Type.Literal('GREATER_OR_EQUAL'),
    Type.Literal('LESS'),
    Type.Literal('LESS_OR_EQUAL'),
    Type.Literal('EQUAL'),
    Type.Literal('NOT_EQUAL'),
  ],
  { ref: 'ComparisonOperator' },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const ThresholdSchema = Type.String({ ref: 'Threshold', minLength: 1, maxLength: 512 })

export type Threshold = Static<typeof ThresholdSchema>

export const SimpleRuleSchema = Type.Object(
  {
    inputProperty: Type.Intersect([
      InputPropertySchema,
      Type.Any({
        description:
          'The value on the left side of the comparison operator. You can specify an AWS IoT Events input attribute as an input property.',
      }),
    ]),
    comparisonOperator: Type.Intersect([
      ComparisonOperatorSchema,
      Type.Any({ description: 'The comparison operator.' }),
    ]),
    threshold: Type.Intersect([
      ThresholdSchema,
      Type.Any({
        description:
          'The value on the right side of the comparison operator. You can enter a number or specify an AWS IoT Events input attribute.',
      }),
    ]),
  },
  {
    ref: 'SimpleRule',
    description:
      'A rule that compares an input property value to a threshold value with a comparison operator.',
  },
)

export type SimpleRule = Static<typeof SimpleRuleSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 2048,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ContentExpressionSchema = Type.String({ ref: 'ContentExpression', minLength: 1 })

export type ContentExpression = Static<typeof ContentExpressionSchema>

export const PayloadTypeSchema = Type.Union([Type.Literal('STRING'), Type.Literal('JSON')], {
  ref: 'PayloadType',
})

export type PayloadType = Static<typeof PayloadTypeSchema>

export const PayloadSchema = Type.Object(
  {
    contentExpression: Type.Intersect([
      ContentExpressionSchema,
      Type.Any({
        description:
          "The content of the payload. You can use a string expression that includes quoted strings (<code>'&lt;string&gt;'</code>), variables (<code>$variable.&lt;variable-name&gt;</code>), input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>), string concatenations, and quoted strings that contain <code>${}</code> as the content. The recommended maximum size of a content expression is 1 KB.",
      }),
    ]),
    type: Type.Intersect([
      PayloadTypeSchema,
      Type.Any({
        description:
          'The value of the payload type can be either <code>STRING</code> or <code>JSON</code>.',
      }),
    ]),
  },
  {
    ref: 'Payload',
    description:
      '<p>Information needed to configure the payload.</p> <p>By default, AWS IoT Events generates a standard payload in JSON for any action. This action payload contains all attribute-value pairs that have the information about the detector model instance and the event triggered the action. To configure the action payload, you can use <code>contentExpression</code>.</p>',
  },
)

export type Payload = Static<typeof PayloadSchema>

export const LambdaActionSchema = Type.Object(
  {
    functionArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the Lambda function that is executed.' }),
    ]),
    payload: Type.Optional(
      Type.Intersect([
        PayloadSchema,
        Type.Any({
          description:
            'You can configure the action payload when you send a message to a Lambda function.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaAction',
    description:
      'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
  },
)

export type LambdaAction = Static<typeof LambdaActionSchema>

export const NotificationTargetActionsSchema = Type.Object(
  { lambdaAction: Type.Optional(LambdaActionSchema) },
  {
    ref: 'NotificationTargetActions',
    description:
      'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
  },
)

export type NotificationTargetActions = Static<typeof NotificationTargetActionsSchema>

export const SMSSenderIdSchema = Type.String({ ref: 'SMSSenderId' })

export type SMSSenderId = Static<typeof SMSSenderIdSchema>

export const NotificationAdditionalMessageSchema = Type.String({
  ref: 'NotificationAdditionalMessage',
})

export type NotificationAdditionalMessage = Static<typeof NotificationAdditionalMessageSchema>

export const IdentityStoreIdSchema = Type.String({ ref: 'IdentityStoreId' })

export type IdentityStoreId = Static<typeof IdentityStoreIdSchema>

export const SSOReferenceIdSchema = Type.String({ ref: 'SSOReferenceId' })

export type SSOReferenceId = Static<typeof SSOReferenceIdSchema>

export const SSOIdentitySchema = Type.Object(
  {
    identityStoreId: Type.Intersect([
      IdentityStoreIdSchema,
      Type.Any({ description: 'The ID of the AWS SSO identity store.' }),
    ]),
    userId: Type.Optional(
      Type.Intersect([SSOReferenceIdSchema, Type.Any({ description: 'The user ID.' })]),
    ),
  },
  {
    ref: 'SSOIdentity',
    description:
      'Contains information about your identity source in AWS Single Sign-On. For more information, see the <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html">AWS Single Sign-On User Guide</a>.',
  },
)

export type SSOIdentity = Static<typeof SSOIdentitySchema>

export const RecipientDetailSchema = Type.Object(
  {
    ssoIdentity: Type.Optional(
      Type.Intersect([
        SSOIdentitySchema,
        Type.Any({ description: 'The AWS Single Sign-On (AWS SSO) authentication information.' }),
      ]),
    ),
  },
  { ref: 'RecipientDetail', description: 'The information that identifies the recipient.' },
)

export type RecipientDetail = Static<typeof RecipientDetailSchema>

export const RecipientDetailsSchema = Type.Array(RecipientDetailSchema, {
  ref: 'RecipientDetails',
  minItems: 1,
})

export type RecipientDetails = Static<typeof RecipientDetailsSchema>

export const SMSConfigurationSchema = Type.Object(
  {
    senderId: Type.Optional(
      Type.Intersect([SMSSenderIdSchema, Type.Any({ description: 'The sender ID.' })]),
    ),
    additionalMessage: Type.Optional(
      Type.Intersect([
        NotificationAdditionalMessageSchema,
        Type.Any({
          description:
            'The message that you want to send. The message can be up to 200 characters.',
        }),
      ]),
    ),
    recipients: Type.Intersect([
      RecipientDetailsSchema,
      Type.Any({
        description:
          '<p>Specifies one or more recipients who receive the message.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive SMS messages to your AWS SSO store</a>.</p> </important>',
      }),
    ]),
  },
  {
    ref: 'SMSConfiguration',
    description: 'Contains the configuration information of SMS notifications.',
  },
)

export type SMSConfiguration = Static<typeof SMSConfigurationSchema>

export const SMSConfigurationsSchema = Type.Array(SMSConfigurationSchema, {
  ref: 'SMSConfigurations',
  minItems: 1,
})

export type SMSConfigurations = Static<typeof SMSConfigurationsSchema>

export const FromEmailSchema = Type.String({ ref: 'FromEmail' })

export type FromEmail = Static<typeof FromEmailSchema>

export const EmailSubjectSchema = Type.String({ ref: 'EmailSubject' })

export type EmailSubject = Static<typeof EmailSubjectSchema>

export const EmailContentSchema = Type.Object(
  {
    subject: Type.Optional(
      Type.Intersect([EmailSubjectSchema, Type.Any({ description: 'The subject of the email.' })]),
    ),
    additionalMessage: Type.Optional(
      Type.Intersect([
        NotificationAdditionalMessageSchema,
        Type.Any({
          description:
            'The message that you want to send. The message can be up to 200 characters.',
        }),
      ]),
    ),
  },
  { ref: 'EmailContent', description: 'Contains the subject and message of an email.' },
)

export type EmailContent = Static<typeof EmailContentSchema>

export const EmailRecipientsSchema = Type.Object(
  {
    to: Type.Optional(
      Type.Intersect([
        RecipientDetailsSchema,
        Type.Any({ description: 'Specifies one or more recipients who receive the email.' }),
      ]),
    ),
  },
  {
    ref: 'EmailRecipients',
    description:
      '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
  },
)

export type EmailRecipients = Static<typeof EmailRecipientsSchema>

export const EmailConfigurationSchema = Type.Object(
  {
    from: Type.Intersect([
      FromEmailSchema,
      Type.Any({
        description:
          '<p>The email address that sends emails.</p> <important> <p>If you use the AWS IoT Events managed AWS Lambda function to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the email address that sends emails in Amazon SES</a>.</p> </important>',
      }),
    ]),
    content: Type.Optional(
      Type.Intersect([
        EmailContentSchema,
        Type.Any({ description: 'Contains the subject and message of an email.' }),
      ]),
    ),
    recipients: Type.Intersect([
      EmailRecipientsSchema,
      Type.Any({
        description:
          '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
      }),
    ]),
  },
  {
    ref: 'EmailConfiguration',
    description: 'Contains the configuration information of email notifications.',
  },
)

export type EmailConfiguration = Static<typeof EmailConfigurationSchema>

export const EmailConfigurationsSchema = Type.Array(EmailConfigurationSchema, {
  ref: 'EmailConfigurations',
  minItems: 1,
})

export type EmailConfigurations = Static<typeof EmailConfigurationsSchema>

export const NotificationActionSchema = Type.Object(
  {
    action: Type.Intersect([
      NotificationTargetActionsSchema,
      Type.Any({
        description:
          'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
      }),
    ]),
    smsConfigurations: Type.Optional(
      Type.Intersect([
        SMSConfigurationsSchema,
        Type.Any({ description: 'Contains the configuration information of SMS notifications.' }),
      ]),
    ),
    emailConfigurations: Type.Optional(
      Type.Intersect([
        EmailConfigurationsSchema,
        Type.Any({ description: 'Contains the configuration information of email notifications.' }),
      ]),
    ),
  },
  {
    ref: 'NotificationAction',
    description:
      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
  },
)

export type NotificationAction = Static<typeof NotificationActionSchema>

export const NotificationActionsSchema = Type.Array(NotificationActionSchema, {
  ref: 'NotificationActions',
  minItems: 1,
})

export type NotificationActions = Static<typeof NotificationActionsSchema>

export const SNSTopicPublishActionSchema = Type.Object(
  {
    targetArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the Amazon SNS target where the message is sent.' }),
    ]),
    payload: Type.Optional(
      Type.Intersect([
        PayloadSchema,
        Type.Any({
          description:
            'You can configure the action payload when you send a message as an Amazon SNS push notification.',
        }),
      ]),
    ),
  },
  {
    ref: 'SNSTopicPublishAction',
    description: 'Information required to publish the Amazon SNS message.',
  },
)

export type SNSTopicPublishAction = Static<typeof SNSTopicPublishActionSchema>

export const MQTTTopicSchema = Type.String({ ref: 'MQTTTopic', minLength: 1, maxLength: 128 })

export type MQTTTopic = Static<typeof MQTTTopicSchema>

export const IotTopicPublishActionSchema = Type.Object(
  {
    mqttTopic: Type.Intersect([
      MQTTTopicSchema,
      Type.Any({
        description:
          'The MQTT topic of the message. You can use a string expression that includes variables (<code>$variable.&lt;variable-name&gt;</code>) and input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>) as the topic string.',
      }),
    ]),
    payload: Type.Optional(
      Type.Intersect([
        PayloadSchema,
        Type.Any({
          description:
            'You can configure the action payload when you publish a message to an AWS IoT Core topic.',
        }),
      ]),
    ),
  },
  {
    ref: 'IotTopicPublishAction',
    description:
      'Information required to publish the MQTT message through the AWS IoT message broker.',
  },
)

export type IotTopicPublishAction = Static<typeof IotTopicPublishActionSchema>

export const InputNameSchema = Type.String({
  ref: 'InputName',
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 128,
})

export type InputName = Static<typeof InputNameSchema>

export const IotEventsActionSchema = Type.Object(
  {
    inputName: Type.Intersect([
      InputNameSchema,
      Type.Any({ description: 'The name of the AWS IoT Events input where the data is sent.' }),
    ]),
    payload: Type.Optional(
      Type.Intersect([
        PayloadSchema,
        Type.Any({
          description:
            'You can configure the action payload when you send a message to an AWS IoT Events input.',
        }),
      ]),
    ),
  },
  {
    ref: 'IotEventsAction',
    description:
      'Sends an AWS IoT Events input, passing in information about the detector model instance and the event that triggered the action.',
  },
)

export type IotEventsAction = Static<typeof IotEventsActionSchema>

export const QueueUrlSchema = Type.String({ ref: 'QueueUrl' })

export type QueueUrl = Static<typeof QueueUrlSchema>

export const UseBase64Schema = Type.Boolean({ ref: 'UseBase64' })

export type UseBase64 = Static<typeof UseBase64Schema>

export const SqsActionSchema = Type.Object(
  {
    queueUrl: Type.Intersect([
      QueueUrlSchema,
      Type.Any({ description: 'The URL of the SQS queue where the data is written.' }),
    ]),
    useBase64: Type.Optional(
      Type.Intersect([
        UseBase64Schema,
        Type.Any({
          description:
            'Set this to TRUE if you want the data to be base-64 encoded before it is written to the queue. Otherwise, set this to FALSE.',
        }),
      ]),
    ),
    payload: Type.Optional(
      Type.Intersect([
        PayloadSchema,
        Type.Any({
          description:
            'You can configure the action payload when you send a message to an Amazon SQS queue.',
        }),
      ]),
    ),
  },
  {
    ref: 'SqsAction',
    description:
      'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
  },
)

export type SqsAction = Static<typeof SqsActionSchema>

export const DeliveryStreamNameSchema = Type.String({ ref: 'DeliveryStreamName' })

export type DeliveryStreamName = Static<typeof DeliveryStreamNameSchema>

export const FirehoseSeparatorSchema = Type.String({
  ref: 'FirehoseSeparator',
  pattern: '([\\n\\t])|(\\r\\n)|(,)',
})

export type FirehoseSeparator = Static<typeof FirehoseSeparatorSchema>

export const FirehoseActionSchema = Type.Object(
  {
    deliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({
        description:
          'The name of the Kinesis Data Firehose delivery stream where the data is written.',
      }),
    ]),
    separator: Type.Optional(
      Type.Intersect([
        FirehoseSeparatorSchema,
        Type.Any({
          description:
            "A character separator that is used to separate records written to the Kinesis Data Firehose delivery stream. Valid values are: '\\n' (newline), '\\t' (tab), '\\r\\n' (Windows newline), ',' (comma).",
        }),
      ]),
    ),
    payload: Type.Optional(
      Type.Intersect([
        PayloadSchema,
        Type.Any({
          description:
            'You can configure the action payload when you send a message to an Amazon Kinesis Data Firehose delivery stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'FirehoseAction',
    description:
      'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
  },
)

export type FirehoseAction = Static<typeof FirehoseActionSchema>

export const DynamoKeyTypeSchema = Type.String({ ref: 'DynamoKeyType' })

export type DynamoKeyType = Static<typeof DynamoKeyTypeSchema>

export const DynamoKeyFieldSchema = Type.String({ ref: 'DynamoKeyField' })

export type DynamoKeyField = Static<typeof DynamoKeyFieldSchema>

export const DynamoKeyValueSchema = Type.String({ ref: 'DynamoKeyValue' })

export type DynamoKeyValue = Static<typeof DynamoKeyValueSchema>

export const DynamoOperationSchema = Type.String({ ref: 'DynamoOperation' })

export type DynamoOperation = Static<typeof DynamoOperationSchema>

export const DynamoTableNameSchema = Type.String({ ref: 'DynamoTableName' })

export type DynamoTableName = Static<typeof DynamoTableNameSchema>

export const DynamoDBActionSchema = Type.Object(
  {
    hashKeyType: Type.Optional(
      Type.Intersect([
        DynamoKeyTypeSchema,
        Type.Any({
          description:
            "<p>The data type for the hash key (also called the partition key). You can specify the following values:</p> <ul> <li> <p> <code>'STRING'</code> - The hash key is a string.</p> </li> <li> <p> <code>'NUMBER'</code> - The hash key is a number.</p> </li> </ul> <p>If you don't specify <code>hashKeyType</code>, the default value is <code>'STRING'</code>.</p>",
        }),
      ]),
    ),
    hashKeyField: Type.Intersect([
      DynamoKeyFieldSchema,
      Type.Any({
        description:
          'The name of the hash key (also called the partition key). The <code>hashKeyField</code> value must match the partition key of the target DynamoDB table.',
      }),
    ]),
    hashKeyValue: Type.Intersect([
      DynamoKeyValueSchema,
      Type.Any({ description: 'The value of the hash key (also called the partition key).' }),
    ]),
    rangeKeyType: Type.Optional(
      Type.Intersect([
        DynamoKeyTypeSchema,
        Type.Any({
          description:
            "<p>The data type for the range key (also called the sort key), You can specify the following values:</p> <ul> <li> <p> <code>'STRING'</code> - The range key is a string.</p> </li> <li> <p> <code>'NUMBER'</code> - The range key is number.</p> </li> </ul> <p>If you don't specify <code>rangeKeyField</code>, the default value is <code>'STRING'</code>.</p>",
        }),
      ]),
    ),
    rangeKeyField: Type.Optional(
      Type.Intersect([
        DynamoKeyFieldSchema,
        Type.Any({
          description:
            'The name of the range key (also called the sort key). The <code>rangeKeyField</code> value must match the sort key of the target DynamoDB table. ',
        }),
      ]),
    ),
    rangeKeyValue: Type.Optional(
      Type.Intersect([
        DynamoKeyValueSchema,
        Type.Any({ description: 'The value of the range key (also called the sort key).' }),
      ]),
    ),
    operation: Type.Optional(
      Type.Intersect([
        DynamoOperationSchema,
        Type.Any({
          description:
            "<p>The type of operation to perform. You can specify the following values: </p> <ul> <li> <p> <code>'INSERT'</code> - Insert data as a new item into the DynamoDB table. This item uses the specified hash key as a partition key. If you specified a range key, the item uses the range key as a sort key.</p> </li> <li> <p> <code>'UPDATE'</code> - Update an existing item of the DynamoDB table with new data. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.</p> </li> <li> <p> <code>'DELETE'</code> - Delete an existing item of the DynamoDB table. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.</p> </li> </ul> <p>If you don't specify this parameter, AWS IoT Events triggers the <code>'INSERT'</code> operation.</p>",
        }),
      ]),
    ),
    payloadField: Type.Optional(
      Type.Intersect([
        DynamoKeyFieldSchema,
        Type.Any({
          description:
            "<p>The name of the DynamoDB column that receives the action payload.</p> <p>If you don't specify this parameter, the name of the DynamoDB column is <code>payload</code>.</p>",
        }),
      ]),
    ),
    tableName: Type.Intersect([
      DynamoTableNameSchema,
      Type.Any({
        description:
          'The name of the DynamoDB table. The <code>tableName</code> value must match the table name of the target DynamoDB table. ',
      }),
    ]),
    payload: Type.Optional(PayloadSchema),
  },
  {
    ref: 'DynamoDBAction',
    description:
      '<p>Defines an action to write to the Amazon DynamoDB table that you created. The standard action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBAction</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>hashKeyType</code> parameter can be <code>\'STRING\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>hashKeyField</code> parameter can be <code>$input.GreenhouseInput.name</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>hashKeyValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.GreenhouseInput.temperature * 6 / 5 + 32} in Fahrenheit\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>If the defined payload type is a string, <code>DynamoDBAction</code> writes non-JSON data to the DynamoDB table as binary data. The DynamoDB console displays the data as Base64-encoded text. The value for the <code>payloadField</code> parameter is <code>&lt;payload-field&gt;_raw</code>.</p>',
  },
)

export type DynamoDBAction = Static<typeof DynamoDBActionSchema>

export const DynamoDBv2ActionSchema = Type.Object(
  {
    tableName: Type.Intersect([
      DynamoTableNameSchema,
      Type.Any({ description: 'The name of the DynamoDB table.' }),
    ]),
    payload: Type.Optional(PayloadSchema),
  },
  {
    ref: 'DynamoDBv2Action',
    description:
      '<p>Defines an action to write to the Amazon DynamoDB table that you created. The default action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBv2Action</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>tableName</code> parameter can be <code>\'GreenhouseTemperatureTable\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>tableName</code> parameter can be <code>$variable.ddbtableName</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>contentExpression</code> parameter in <code>Payload</code> uses a substitution template. </p> <p> <code>\'{\\"sensorID\\": \\"${$input.GreenhouseInput.sensor_id}\\", \\"temperature\\": \\"${$input.GreenhouseInput.temperature * 9 / 5 + 32}\\"}\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>The value for the <code>type</code> parameter in <code>Payload</code> must be <code>JSON</code>.</p>',
  },
)

export type DynamoDBv2Action = Static<typeof DynamoDBv2ActionSchema>

export const AssetPropertyEntryIdSchema = Type.String({ ref: 'AssetPropertyEntryId' })

export type AssetPropertyEntryId = Static<typeof AssetPropertyEntryIdSchema>

export const AssetIdSchema = Type.String({ ref: 'AssetId' })

export type AssetId = Static<typeof AssetIdSchema>

export const AssetPropertyIdSchema = Type.String({ ref: 'AssetPropertyId' })

export type AssetPropertyId = Static<typeof AssetPropertyIdSchema>

export const AssetPropertyAliasSchema = Type.String({ ref: 'AssetPropertyAlias' })

export type AssetPropertyAlias = Static<typeof AssetPropertyAliasSchema>

export const AssetPropertyStringValueSchema = Type.String({ ref: 'AssetPropertyStringValue' })

export type AssetPropertyStringValue = Static<typeof AssetPropertyStringValueSchema>

export const AssetPropertyIntegerValueSchema = Type.String({ ref: 'AssetPropertyIntegerValue' })

export type AssetPropertyIntegerValue = Static<typeof AssetPropertyIntegerValueSchema>

export const AssetPropertyDoubleValueSchema = Type.String({ ref: 'AssetPropertyDoubleValue' })

export type AssetPropertyDoubleValue = Static<typeof AssetPropertyDoubleValueSchema>

export const AssetPropertyBooleanValueSchema = Type.String({ ref: 'AssetPropertyBooleanValue' })

export type AssetPropertyBooleanValue = Static<typeof AssetPropertyBooleanValueSchema>

export const AssetPropertyVariantSchema = Type.Object(
  {
    stringValue: Type.Optional(
      Type.Intersect([
        AssetPropertyStringValueSchema,
        Type.Any({
          description:
            'The asset property value is a string. You must use an expression, and the evaluated result should be a string.',
        }),
      ]),
    ),
    integerValue: Type.Optional(
      Type.Intersect([
        AssetPropertyIntegerValueSchema,
        Type.Any({
          description:
            'The asset property value is an integer. You must use an expression, and the evaluated result should be an integer.',
        }),
      ]),
    ),
    doubleValue: Type.Optional(
      Type.Intersect([
        AssetPropertyDoubleValueSchema,
        Type.Any({
          description:
            'The asset property value is a double. You must use an expression, and the evaluated result should be a double.',
        }),
      ]),
    ),
    booleanValue: Type.Optional(
      Type.Intersect([
        AssetPropertyBooleanValueSchema,
        Type.Any({
          description:
            "The asset property value is a Boolean value that must be <code>'TRUE'</code> or <code>'FALSE'</code>. You must use an expression, and the evaluated result should be a Boolean value.",
        }),
      ]),
    ),
  },
  {
    ref: 'AssetPropertyVariant',
    description:
      '<p>A structure that contains an asset property value. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_Variant.html">Variant</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyVariant</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>integerValue</code> parameter can be <code>\'100\'</code>.</p> </li> <li> <p>For references, you must specify either variables or parameters. For example, the value for the <code>booleanValue</code> parameter can be <code>$variable.offline</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates. </p> <p>In the following example, the value for the <code>doubleValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.TemperatureInput.sensorData.temperature * 6 / 5 + 32}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You must specify one of the following value types, depending on the <code>dataType</code> of the specified asset property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetProperty.html">AssetProperty</a> in the <i>AWS IoT SiteWise API Reference</i>.</p>',
  },
)

export type AssetPropertyVariant = Static<typeof AssetPropertyVariantSchema>

export const AssetPropertyTimeInSecondsSchema = Type.String({ ref: 'AssetPropertyTimeInSeconds' })

export type AssetPropertyTimeInSeconds = Static<typeof AssetPropertyTimeInSecondsSchema>

export const AssetPropertyOffsetInNanosSchema = Type.String({ ref: 'AssetPropertyOffsetInNanos' })

export type AssetPropertyOffsetInNanos = Static<typeof AssetPropertyOffsetInNanosSchema>

export const AssetPropertyTimestampSchema = Type.Object(
  {
    timeInSeconds: Type.Intersect([
      AssetPropertyTimeInSecondsSchema,
      Type.Any({
        description:
          'The timestamp, in seconds, in the Unix epoch format. The valid range is between 1-31556889864403199.',
      }),
    ]),
    offsetInNanos: Type.Optional(
      Type.Intersect([
        AssetPropertyOffsetInNanosSchema,
        Type.Any({
          description:
            'The nanosecond offset converted from <code>timeInSeconds</code>. The valid range is between 0-999999999.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssetPropertyTimestamp',
    description:
      '<p>A structure that contains timestamp information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_TimeInNanos.html">TimeInNanos</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyTimestamp</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>timeInSeconds</code> parameter can be <code>\'1586400675\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>offsetInNanos</code> parameter can be <code>$variable.time</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>timeInSeconds</code> parameter uses a substitution template.</p> <p> <code>\'${$input.TemperatureInput.sensorData.timestamp / 1000}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  },
)

export type AssetPropertyTimestamp = Static<typeof AssetPropertyTimestampSchema>

export const AssetPropertyQualitySchema = Type.String({ ref: 'AssetPropertyQuality' })

export type AssetPropertyQuality = Static<typeof AssetPropertyQualitySchema>

export const AssetPropertyValueSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Intersect([
        AssetPropertyVariantSchema,
        Type.Any({ description: 'The value to send to an asset property.' }),
      ]),
    ),
    timestamp: Type.Optional(
      Type.Intersect([
        AssetPropertyTimestampSchema,
        Type.Any({
          description:
            'The timestamp associated with the asset property value. The default is the current event time.',
        }),
      ]),
    ),
    quality: Type.Optional(
      Type.Intersect([
        AssetPropertyQualitySchema,
        Type.Any({
          description:
            "The quality of the asset property value. The value must be <code>'GOOD'</code>, <code>'BAD'</code>, or <code>'UNCERTAIN'</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'AssetPropertyValue',
    description:
      '<p>A structure that contains value information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetPropertyValue.html">AssetPropertyValue</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyValue</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>quality</code> parameter can be <code>\'GOOD\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>quality</code> parameter can be <code>$input.TemperatureInput.sensorData.quality</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  },
)

export type AssetPropertyValue = Static<typeof AssetPropertyValueSchema>

export const IotSiteWiseActionSchema = Type.Object(
  {
    entryId: Type.Optional(
      Type.Intersect([
        AssetPropertyEntryIdSchema,
        Type.Any({
          description:
            'A unique identifier for this entry. You can use the entry ID to track which data entry causes an error in case of failure. The default is a new unique identifier.',
        }),
      ]),
    ),
    assetId: Type.Optional(
      Type.Intersect([
        AssetIdSchema,
        Type.Any({ description: 'The ID of the asset that has the specified property.' }),
      ]),
    ),
    propertyId: Type.Optional(
      Type.Intersect([
        AssetPropertyIdSchema,
        Type.Any({ description: 'The ID of the asset property.' }),
      ]),
    ),
    propertyAlias: Type.Optional(
      Type.Intersect([
        AssetPropertyAliasSchema,
        Type.Any({ description: 'The alias of the asset property.' }),
      ]),
    ),
    propertyValue: Type.Optional(
      Type.Intersect([
        AssetPropertyValueSchema,
        Type.Any({
          description:
            'The value to send to the asset property. This value contains timestamp, quality, and value (TQV) information. ',
        }),
      ]),
    ),
  },
  {
    ref: 'IotSiteWiseAction',
    description:
      '<p>Sends information about the detector model instance and the event that triggered the action to a specified asset property in AWS IoT SiteWise.</p> <p>You must use expressions for all parameters in <code>IotSiteWiseAction</code>. The expressions accept literals, operators, functions, references, and substitutions templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>propertyAlias</code> parameter can be <code>\'/company/windfarm/3/turbine/7/temperature\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>assetId</code> parameter can be <code>$input.TurbineInput.assetId1</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>propertyAlias</code> parameter uses a substitution template. </p> <p> <code>\'company/windfarm/${$input.TemperatureInput.sensorData.windfarmID}/turbine/ ${$input.TemperatureInput.sensorData.turbineID}/temperature\'</code> </p> </li> </ul> <p>You must specify either <code>propertyAlias</code> or both <code>assetId</code> and <code>propertyId</code> to identify the target asset property in AWS IoT SiteWise.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  },
)

export type IotSiteWiseAction = Static<typeof IotSiteWiseActionSchema>

export const AlarmActionSchema = Type.Object(
  {
    sns: Type.Optional(SNSTopicPublishActionSchema),
    iotTopicPublish: Type.Optional(IotTopicPublishActionSchema),
    lambda: Type.Optional(LambdaActionSchema),
    iotEvents: Type.Optional(IotEventsActionSchema),
    sqs: Type.Optional(SqsActionSchema),
    firehose: Type.Optional(FirehoseActionSchema),
    dynamoDB: Type.Optional(DynamoDBActionSchema),
    dynamoDBv2: Type.Optional(DynamoDBv2ActionSchema),
    iotSiteWise: Type.Optional(IotSiteWiseActionSchema),
  },
  {
    ref: 'AlarmAction',
    description:
      'Specifies one of the following actions to receive notifications when the alarm state changes.',
  },
)

export type AlarmAction = Static<typeof AlarmActionSchema>

export const AlarmActionsSchema = Type.Array(AlarmActionSchema, { ref: 'AlarmActions' })

export type AlarmActions = Static<typeof AlarmActionsSchema>

export const DisabledOnInitializationSchema = Type.Boolean({ ref: 'DisabledOnInitialization' })

export type DisabledOnInitialization = Static<typeof DisabledOnInitializationSchema>

export const InitializationConfigurationSchema = Type.Object(
  {
    disabledOnInitialization: Type.Intersect([
      DisabledOnInitializationSchema,
      Type.Any({
        description:
          'The value must be <code>TRUE</code> or <code>FALSE</code>. If <code>FALSE</code>, all alarm instances created based on the alarm model are activated. The default value is <code>TRUE</code>.',
      }),
    ]),
  },
  {
    ref: 'InitializationConfiguration',
    description:
      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
  },
)

export type InitializationConfiguration = Static<typeof InitializationConfigurationSchema>

export const AcknowledgeFlowEnabledSchema = Type.Boolean({ ref: 'AcknowledgeFlowEnabled' })

export type AcknowledgeFlowEnabled = Static<typeof AcknowledgeFlowEnabledSchema>

export const AcknowledgeFlowSchema = Type.Object(
  {
    enabled: Type.Intersect([
      AcknowledgeFlowEnabledSchema,
      Type.Any({
        description:
          "The value must be <code>TRUE</code> or <code>FALSE</code>. If <code>TRUE</code>, you receive a notification when the alarm state changes. You must choose to acknowledge the notification before the alarm state can return to <code>NORMAL</code>. If <code>FALSE</code>, you won't receive notifications. The alarm automatically changes to the <code>NORMAL</code> state when the input property value returns to the specified range.",
      }),
    ]),
  },
  {
    ref: 'AcknowledgeFlow',
    description: 'Specifies whether to get notified for alarm state changes.',
  },
)

export type AcknowledgeFlow = Static<typeof AcknowledgeFlowSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const DetectorModelNameSchema = Type.String({
  ref: 'DetectorModelName',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type DetectorModelName = Static<typeof DetectorModelNameSchema>

export const DetectorModelVersionSchema = Type.String({
  ref: 'DetectorModelVersion',
  minLength: 1,
  maxLength: 128,
})

export type DetectorModelVersion = Static<typeof DetectorModelVersionSchema>

export const DetectorModelDescriptionSchema = Type.String({
  ref: 'DetectorModelDescription',
  maxLength: 128,
})

export type DetectorModelDescription = Static<typeof DetectorModelDescriptionSchema>

export const DetectorModelArnSchema = Type.String({ ref: 'DetectorModelArn' })

export type DetectorModelArn = Static<typeof DetectorModelArnSchema>

export const DetectorModelVersionStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('ACTIVATING'),
    Type.Literal('INACTIVE'),
    Type.Literal('DEPRECATED'),
    Type.Literal('DRAFT'),
    Type.Literal('PAUSED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'DetectorModelVersionStatus' },
)

export type DetectorModelVersionStatus = Static<typeof DetectorModelVersionStatusSchema>

export const AttributeJsonPathSchema = Type.String({
  ref: 'AttributeJsonPath',
  pattern: '^((`[\\w\\- ]+`)|([\\w\\-]+))(\\.((`[\\w- ]+`)|([\\w\\-]+)))*$',
  minLength: 1,
  maxLength: 128,
})

export type AttributeJsonPath = Static<typeof AttributeJsonPathSchema>

export const EvaluationMethodSchema = Type.Union([Type.Literal('BATCH'), Type.Literal('SERIAL')], {
  ref: 'EvaluationMethod',
})

export type EvaluationMethod = Static<typeof EvaluationMethodSchema>

export const DetectorModelConfigurationSchema = Type.Object(
  {
    detectorModelName: Type.Optional(
      Type.Intersect([
        DetectorModelNameSchema,
        Type.Any({ description: 'The name of the detector model.' }),
      ]),
    ),
    detectorModelVersion: Type.Optional(
      Type.Intersect([
        DetectorModelVersionSchema,
        Type.Any({ description: 'The version of the detector model.' }),
      ]),
    ),
    detectorModelDescription: Type.Optional(
      Type.Intersect([
        DetectorModelDescriptionSchema,
        Type.Any({ description: 'A brief description of the detector model.' }),
      ]),
    ),
    detectorModelArn: Type.Optional(
      Type.Intersect([
        DetectorModelArnSchema,
        Type.Any({ description: 'The ARN of the detector model.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the detector model was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the detector model was last updated.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DetectorModelVersionStatusSchema,
        Type.Any({ description: 'The status of the detector model.' }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        AttributeJsonPathSchema,
        Type.Any({
          description:
            '<p>The value used to identify a detector instance. When a device or system sends input, a new detector instance with a unique key value is created. AWS IoT Events can continue to route input to its corresponding detector instance based on this identifying information. </p> <p>This parameter uses a JSON-path expression to select the attribute-value pair in the message payload that is used for identification. To route the message to the correct detector instance, the device must send a message payload that contains the same attribute-value.</p>',
        }),
      ]),
    ),
    evaluationMethod: Type.Optional(
      Type.Intersect([
        EvaluationMethodSchema,
        Type.Any({
          description:
            'Information about the order in which events are evaluated and how actions are executed. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectorModelConfiguration',
    description: 'Information about how the detector model is configured.',
  },
)

export type DetectorModelConfiguration = Static<typeof DetectorModelConfigurationSchema>

export const CreateDetectorModelResponseSchema = Type.Object(
  {
    detectorModelConfiguration: Type.Optional(
      Type.Intersect([
        DetectorModelConfigurationSchema,
        Type.Any({ description: 'Information about how the detector model is configured.' }),
      ]),
    ),
  },
  { ref: 'CreateDetectorModelResponse' },
)

export type CreateDetectorModelResponse = Static<typeof CreateDetectorModelResponseSchema>

export const StateNameSchema = Type.String({ ref: 'StateName', minLength: 1, maxLength: 128 })

export type StateName = Static<typeof StateNameSchema>

export const EventNameSchema = Type.String({ ref: 'EventName', maxLength: 128 })

export type EventName = Static<typeof EventNameSchema>

export const ConditionSchema = Type.String({ ref: 'Condition', maxLength: 512 })

export type Condition = Static<typeof ConditionSchema>

export const VariableNameSchema = Type.String({
  ref: 'VariableName',
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 128,
})

export type VariableName = Static<typeof VariableNameSchema>

export const VariableValueSchema = Type.String({
  ref: 'VariableValue',
  minLength: 1,
  maxLength: 1024,
})

export type VariableValue = Static<typeof VariableValueSchema>

export const SetVariableActionSchema = Type.Object(
  {
    variableName: Type.Intersect([
      VariableNameSchema,
      Type.Any({ description: 'The name of the variable.' }),
    ]),
    value: Type.Intersect([
      VariableValueSchema,
      Type.Any({ description: 'The new value of the variable.' }),
    ]),
  },
  { ref: 'SetVariableAction', description: 'Information about the variable and its new value.' },
)

export type SetVariableAction = Static<typeof SetVariableActionSchema>

export const TimerNameSchema = Type.String({ ref: 'TimerName', minLength: 1, maxLength: 128 })

export type TimerName = Static<typeof TimerNameSchema>

export const SecondsSchema = Type.Integer({ ref: 'Seconds', minimum: 1, maximum: 31622400 })

export type Seconds = Static<typeof SecondsSchema>

export const SetTimerActionSchema = Type.Object(
  {
    timerName: Type.Intersect([
      TimerNameSchema,
      Type.Any({ description: 'The name of the timer.' }),
    ]),
    seconds: Type.Optional(
      Type.Intersect([
        SecondsSchema,
        Type.Any({
          description:
            'The number of seconds until the timer expires. The minimum value is 60 seconds to ensure accuracy. The maximum value is 31622400 seconds. seconds is deprecated. You can use durationExpression for SetTimerAction. The value of seconds can be used as a string expression for durationExpression.',
          deprecated: true,
        }),
      ]),
    ),
    durationExpression: Type.Optional(
      Type.Intersect([
        VariableValueSchema,
        Type.Any({
          description:
            'The duration of the timer, in seconds. You can use a string expression that includes numbers, variables (<code>$variable.&lt;variable-name&gt;</code>), and input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>) as the duration. The range of the duration is 1-31622400 seconds. To ensure accuracy, the minimum duration is 60 seconds. The evaluated result of the duration is rounded down to the nearest whole number. ',
        }),
      ]),
    ),
  },
  { ref: 'SetTimerAction', description: 'Information needed to set the timer.' },
)

export type SetTimerAction = Static<typeof SetTimerActionSchema>

export const ClearTimerActionSchema = Type.Object(
  {
    timerName: Type.Intersect([
      TimerNameSchema,
      Type.Any({ description: 'The name of the timer to clear.' }),
    ]),
  },
  { ref: 'ClearTimerAction', description: 'Information needed to clear the timer.' },
)

export type ClearTimerAction = Static<typeof ClearTimerActionSchema>

export const ResetTimerActionSchema = Type.Object(
  {
    timerName: Type.Intersect([
      TimerNameSchema,
      Type.Any({ description: 'The name of the timer to reset.' }),
    ]),
  },
  {
    ref: 'ResetTimerAction',
    description:
      "Information required to reset the timer. The timer is reset to the previously evaluated result of the duration. The duration expression isn't reevaluated when you reset the timer.",
  },
)

export type ResetTimerAction = Static<typeof ResetTimerActionSchema>

export const ActionSchema = Type.Object(
  {
    setVariable: Type.Optional(
      Type.Intersect([
        SetVariableActionSchema,
        Type.Any({ description: 'Sets a variable to a specified value.' }),
      ]),
    ),
    sns: Type.Optional(
      Type.Intersect([
        SNSTopicPublishActionSchema,
        Type.Any({ description: 'Sends an Amazon SNS message.' }),
      ]),
    ),
    iotTopicPublish: Type.Optional(
      Type.Intersect([
        IotTopicPublishActionSchema,
        Type.Any({
          description:
            'Publishes an MQTT message with the given topic to the AWS IoT message broker.',
        }),
      ]),
    ),
    setTimer: Type.Optional(
      Type.Intersect([
        SetTimerActionSchema,
        Type.Any({ description: 'Information needed to set the timer.' }),
      ]),
    ),
    clearTimer: Type.Optional(
      Type.Intersect([
        ClearTimerActionSchema,
        Type.Any({ description: 'Information needed to clear the timer.' }),
      ]),
    ),
    resetTimer: Type.Optional(
      Type.Intersect([
        ResetTimerActionSchema,
        Type.Any({ description: 'Information needed to reset the timer.' }),
      ]),
    ),
    lambda: Type.Optional(
      Type.Intersect([
        LambdaActionSchema,
        Type.Any({
          description:
            'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
        }),
      ]),
    ),
    iotEvents: Type.Optional(
      Type.Intersect([
        IotEventsActionSchema,
        Type.Any({
          description:
            'Sends AWS IoT Events input, which passes information about the detector model instance and the event that triggered the action.',
        }),
      ]),
    ),
    sqs: Type.Optional(
      Type.Intersect([
        SqsActionSchema,
        Type.Any({
          description:
            'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
        }),
      ]),
    ),
    firehose: Type.Optional(
      Type.Intersect([
        FirehoseActionSchema,
        Type.Any({
          description:
            'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
        }),
      ]),
    ),
    dynamoDB: Type.Optional(
      Type.Intersect([
        DynamoDBActionSchema,
        Type.Any({
          description:
            'Writes to the DynamoDB table that you created. The default action payload contains all attribute-value pairs that have the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-event-actions.html">Actions</a> in <i>AWS IoT Events Developer Guide</i>.',
        }),
      ]),
    ),
    dynamoDBv2: Type.Optional(
      Type.Intersect([
        DynamoDBv2ActionSchema,
        Type.Any({
          description:
            'Writes to the DynamoDB table that you created. The default action payload contains all attribute-value pairs that have the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-event-actions.html">Actions</a> in <i>AWS IoT Events Developer Guide</i>.',
        }),
      ]),
    ),
    iotSiteWise: Type.Optional(
      Type.Intersect([
        IotSiteWiseActionSchema,
        Type.Any({
          description:
            'Sends information about the detector model instance and the event that triggered the action to an asset property in AWS IoT SiteWise .',
        }),
      ]),
    ),
  },
  {
    ref: 'Action',
    description: 'An action to be performed when the <code>condition</code> is TRUE.',
  },
)

export type Action = Static<typeof ActionSchema>

export const ActionsSchema = Type.Array(ActionSchema, { ref: 'Actions' })

export type Actions = Static<typeof ActionsSchema>

export const EventSchema = Type.Object(
  {
    eventName: Type.Intersect([
      EventNameSchema,
      Type.Any({ description: 'The name of the event.' }),
    ]),
    condition: Type.Optional(
      Type.Intersect([
        ConditionSchema,
        Type.Any({
          description:
            'Optional. The Boolean expression that, when TRUE, causes the <code>actions</code> to be performed. If not present, the actions are performed (=TRUE). If the expression result is not a Boolean value, the actions are not performed (=FALSE).',
        }),
      ]),
    ),
    actions: Type.Optional(
      Type.Intersect([ActionsSchema, Type.Any({ description: 'The actions to be performed.' })]),
    ),
  },
  {
    ref: 'Event',
    description:
      'Specifies the <code>actions</code> to be performed when the <code>condition</code> evaluates to TRUE.',
  },
)

export type Event = Static<typeof EventSchema>

export const EventsSchema = Type.Array(EventSchema, { ref: 'Events' })

export type Events = Static<typeof EventsSchema>

export const TransitionEventSchema = Type.Object(
  {
    eventName: Type.Intersect([
      EventNameSchema,
      Type.Any({ description: 'The name of the transition event.' }),
    ]),
    condition: Type.Intersect([
      ConditionSchema,
      Type.Any({
        description:
          'Required. A Boolean expression that when TRUE causes the actions to be performed and the <code>nextState</code> to be entered.',
      }),
    ]),
    actions: Type.Optional(
      Type.Intersect([ActionsSchema, Type.Any({ description: 'The actions to be performed.' })]),
    ),
    nextState: Type.Intersect([
      StateNameSchema,
      Type.Any({ description: 'The next state to enter.' }),
    ]),
  },
  {
    ref: 'TransitionEvent',
    description:
      'Specifies the actions performed and the next state entered when a <code>condition</code> evaluates to TRUE.',
  },
)

export type TransitionEvent = Static<typeof TransitionEventSchema>

export const TransitionEventsSchema = Type.Array(TransitionEventSchema, { ref: 'TransitionEvents' })

export type TransitionEvents = Static<typeof TransitionEventsSchema>

export const OnInputLifecycleSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Intersect([
        EventsSchema,
        Type.Any({
          description:
            'Specifies the actions performed when the <code>condition</code> evaluates to TRUE.',
        }),
      ]),
    ),
    transitionEvents: Type.Optional(
      Type.Intersect([
        TransitionEventsSchema,
        Type.Any({
          description:
            'Specifies the actions performed, and the next state entered, when a <code>condition</code> evaluates to TRUE.',
        }),
      ]),
    ),
  },
  {
    ref: 'OnInputLifecycle',
    description:
      'Specifies the actions performed when the <code>condition</code> evaluates to TRUE.',
  },
)

export type OnInputLifecycle = Static<typeof OnInputLifecycleSchema>

export const OnEnterLifecycleSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Intersect([
        EventsSchema,
        Type.Any({
          description:
            'Specifies the actions that are performed when the state is entered and the <code>condition</code> is <code>TRUE</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OnEnterLifecycle',
    description:
      'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
  },
)

export type OnEnterLifecycle = Static<typeof OnEnterLifecycleSchema>

export const OnExitLifecycleSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Intersect([
        EventsSchema,
        Type.Any({
          description:
            'Specifies the <code>actions</code> that are performed when the state is exited and the <code>condition</code> is <code>TRUE</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OnExitLifecycle',
    description:
      'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
  },
)

export type OnExitLifecycle = Static<typeof OnExitLifecycleSchema>

export const StateSchema = Type.Object(
  {
    stateName: Type.Intersect([
      StateNameSchema,
      Type.Any({ description: 'The name of the state.' }),
    ]),
    onInput: Type.Optional(
      Type.Intersect([
        OnInputLifecycleSchema,
        Type.Any({
          description:
            'When an input is received and the <code>condition</code> is TRUE, perform the specified <code>actions</code>.',
        }),
      ]),
    ),
    onEnter: Type.Optional(
      Type.Intersect([
        OnEnterLifecycleSchema,
        Type.Any({
          description:
            'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
        }),
      ]),
    ),
    onExit: Type.Optional(
      Type.Intersect([
        OnExitLifecycleSchema,
        Type.Any({
          description:
            'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
        }),
      ]),
    ),
  },
  { ref: 'State', description: 'Information that defines a state of a detector.' },
)

export type State = Static<typeof StateSchema>

export const StatesSchema = Type.Array(StateSchema, { ref: 'States', minItems: 1 })

export type States = Static<typeof StatesSchema>

export const InputDescriptionSchema = Type.String({ ref: 'InputDescription', maxLength: 128 })

export type InputDescription = Static<typeof InputDescriptionSchema>

export const InputArnSchema = Type.String({ ref: 'InputArn' })

export type InputArn = Static<typeof InputArnSchema>

export const InputStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
  ],
  { ref: 'InputStatus' },
)

export type InputStatus = Static<typeof InputStatusSchema>

export const InputConfigurationSchema = Type.Object(
  {
    inputName: Type.Intersect([
      InputNameSchema,
      Type.Any({ description: 'The name of the input.' }),
    ]),
    inputDescription: Type.Optional(
      Type.Intersect([
        InputDescriptionSchema,
        Type.Any({ description: 'A brief description of the input.' }),
      ]),
    ),
    inputArn: Type.Intersect([InputArnSchema, Type.Any({ description: 'The ARN of the input.' })]),
    creationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time the input was created.' }),
    ]),
    lastUpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The last time the input was updated.' }),
    ]),
    status: Type.Intersect([
      InputStatusSchema,
      Type.Any({ description: 'The status of the input.' }),
    ]),
  },
  { ref: 'InputConfiguration', description: 'Information about the configuration of an input.' },
)

export type InputConfiguration = Static<typeof InputConfigurationSchema>

export const CreateInputResponseSchema = Type.Object(
  {
    inputConfiguration: Type.Optional(
      Type.Intersect([
        InputConfigurationSchema,
        Type.Any({ description: 'Information about the configuration of the input.' }),
      ]),
    ),
  },
  { ref: 'CreateInputResponse' },
)

export type CreateInputResponse = Static<typeof CreateInputResponseSchema>

export const AttributeSchema = Type.Object(
  {
    jsonPath: Type.Intersect([
      AttributeJsonPathSchema,
      Type.Any({
        description:
          '<p>An expression that specifies an attribute-value pair in a JSON structure. Use this to specify an attribute from the JSON payload that is made available by the input. Inputs are derived from messages sent to AWS IoT Events (<code>BatchPutMessage</code>). Each such message contains a JSON payload. The attribute (and its paired value) specified here are available for use in the <code>condition</code> expressions used by detectors. </p> <p>Syntax: <code>&lt;field-name&gt;.&lt;field-name&gt;...</code> </p>',
      }),
    ]),
  },
  {
    ref: 'Attribute',
    description:
      'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload. Those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors. ',
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributesSchema = Type.Array(AttributeSchema, {
  ref: 'Attributes',
  minItems: 1,
  maxItems: 200,
})

export type Attributes = Static<typeof AttributesSchema>

export const DeleteAlarmModelResponseSchema = Type.Object({}, { ref: 'DeleteAlarmModelResponse' })

export type DeleteAlarmModelResponse = Static<typeof DeleteAlarmModelResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DeleteDetectorModelResponseSchema = Type.Object(
  {},
  { ref: 'DeleteDetectorModelResponse' },
)

export type DeleteDetectorModelResponse = Static<typeof DeleteDetectorModelResponseSchema>

export const DeleteInputResponseSchema = Type.Object({}, { ref: 'DeleteInputResponse' })

export type DeleteInputResponse = Static<typeof DeleteInputResponseSchema>

export const StatusMessageSchema = Type.String({ ref: 'StatusMessage' })

export type StatusMessage = Static<typeof StatusMessageSchema>

export const AlarmModelNameSchema = Type.String({
  ref: 'AlarmModelName',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type AlarmModelName = Static<typeof AlarmModelNameSchema>

export const AlarmModelDescriptionSchema = Type.String({
  ref: 'AlarmModelDescription',
  maxLength: 128,
})

export type AlarmModelDescription = Static<typeof AlarmModelDescriptionSchema>

export const SeveritySchema = Type.Integer({ ref: 'Severity', minimum: 0, maximum: 2147483647 })

export type Severity = Static<typeof SeveritySchema>

export const AlarmRuleSchema = Type.Object(
  {
    simpleRule: Type.Optional(
      Type.Intersect([
        SimpleRuleSchema,
        Type.Any({
          description:
            'A rule that compares an input property value to a threshold value with a comparison operator.',
        }),
      ]),
    ),
  },
  { ref: 'AlarmRule', description: 'Defines when your alarm is invoked.' },
)

export type AlarmRule = Static<typeof AlarmRuleSchema>

export const AlarmNotificationSchema = Type.Object(
  {
    notificationActions: Type.Optional(
      Type.Intersect([
        NotificationActionsSchema,
        Type.Any({
          description:
            'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
        }),
      ]),
    ),
  },
  {
    ref: 'AlarmNotification',
    description: 'Contains information about one or more notification actions.',
  },
)

export type AlarmNotification = Static<typeof AlarmNotificationSchema>

export const AlarmEventActionsSchema = Type.Object(
  {
    alarmActions: Type.Optional(
      Type.Intersect([
        AlarmActionsSchema,
        Type.Any({
          description:
            'Specifies one or more supported actions to receive notifications when the alarm state changes.',
        }),
      ]),
    ),
  },
  {
    ref: 'AlarmEventActions',
    description: 'Contains information about one or more alarm actions.',
  },
)

export type AlarmEventActions = Static<typeof AlarmEventActionsSchema>

export const AlarmCapabilitiesSchema = Type.Object(
  {
    initializationConfiguration: Type.Optional(
      Type.Intersect([
        InitializationConfigurationSchema,
        Type.Any({
          description:
            'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
        }),
      ]),
    ),
    acknowledgeFlow: Type.Optional(
      Type.Intersect([
        AcknowledgeFlowSchema,
        Type.Any({ description: 'Specifies whether to get notified for alarm state changes.' }),
      ]),
    ),
  },
  {
    ref: 'AlarmCapabilities',
    description: 'Contains the configuration information of alarm state changes.',
  },
)

export type AlarmCapabilities = Static<typeof AlarmCapabilitiesSchema>

export const DescribeAlarmModelResponseSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the alarm model was created, in the Unix epoch format.',
        }),
      ]),
    ),
    alarmModelArn: Type.Optional(
      Type.Intersect([
        AlarmModelArnSchema,
        Type.Any({
          description:
            'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    alarmModelVersion: Type.Optional(
      Type.Intersect([
        AlarmModelVersionSchema,
        Type.Any({ description: 'The version of the alarm model.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the alarm model was last updated, in the Unix epoch format.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AlarmModelVersionStatusSchema,
        Type.Any({
          description:
            "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
        }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: ' Contains information about the status of the alarm model. ' }),
      ]),
    ),
    alarmModelName: Type.Optional(
      Type.Intersect([
        AlarmModelNameSchema,
        Type.Any({ description: 'The name of the alarm model.' }),
      ]),
    ),
    alarmModelDescription: Type.Optional(
      Type.Intersect([
        AlarmModelDescriptionSchema,
        Type.Any({ description: 'The description of the alarm model.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        AttributeJsonPathSchema,
        Type.Any({
          description:
            'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
        }),
      ]),
    ),
    severity: Type.Optional(
      Type.Intersect([
        SeveritySchema,
        Type.Any({
          description: 'A non-negative integer that reflects the severity level of the alarm.',
        }),
      ]),
    ),
    alarmRule: Type.Optional(
      Type.Intersect([
        AlarmRuleSchema,
        Type.Any({ description: 'Defines when your alarm is invoked.' }),
      ]),
    ),
    alarmNotification: Type.Optional(
      Type.Intersect([
        AlarmNotificationSchema,
        Type.Any({ description: 'Contains information about one or more notification actions.' }),
      ]),
    ),
    alarmEventActions: Type.Optional(
      Type.Intersect([
        AlarmEventActionsSchema,
        Type.Any({ description: 'Contains information about one or more alarm actions.' }),
      ]),
    ),
    alarmCapabilities: Type.Optional(
      Type.Intersect([
        AlarmCapabilitiesSchema,
        Type.Any({ description: 'Contains the configuration information of alarm state changes.' }),
      ]),
    ),
  },
  { ref: 'DescribeAlarmModelResponse' },
)

export type DescribeAlarmModelResponse = Static<typeof DescribeAlarmModelResponseSchema>

export const DetectorModelDefinitionSchema = Type.Object(
  {
    states: Type.Intersect([
      StatesSchema,
      Type.Any({ description: 'Information about the states of the detector.' }),
    ]),
    initialStateName: Type.Intersect([
      StateNameSchema,
      Type.Any({
        description: 'The state that is entered at the creation of each detector (instance).',
      }),
    ]),
  },
  {
    ref: 'DetectorModelDefinition',
    description: 'Information that defines how a detector operates.',
  },
)

export type DetectorModelDefinition = Static<typeof DetectorModelDefinitionSchema>

export const DetectorModelSchema = Type.Object(
  {
    detectorModelDefinition: Type.Optional(
      Type.Intersect([
        DetectorModelDefinitionSchema,
        Type.Any({ description: 'Information that defines how a detector operates.' }),
      ]),
    ),
    detectorModelConfiguration: Type.Optional(
      Type.Intersect([
        DetectorModelConfigurationSchema,
        Type.Any({ description: 'Information about how the detector is configured.' }),
      ]),
    ),
  },
  { ref: 'DetectorModel', description: 'Information about the detector model.' },
)

export type DetectorModel = Static<typeof DetectorModelSchema>

export const DescribeDetectorModelResponseSchema = Type.Object(
  {
    detectorModel: Type.Optional(
      Type.Intersect([
        DetectorModelSchema,
        Type.Any({ description: 'Information about the detector model.' }),
      ]),
    ),
  },
  { ref: 'DescribeDetectorModelResponse' },
)

export type DescribeDetectorModelResponse = Static<typeof DescribeDetectorModelResponseSchema>

export const AnalysisStatusSchema = Type.Union(
  [Type.Literal('RUNNING'), Type.Literal('COMPLETE'), Type.Literal('FAILED')],
  { ref: 'AnalysisStatus' },
)

export type AnalysisStatus = Static<typeof AnalysisStatusSchema>

export const DescribeDetectorModelAnalysisResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        AnalysisStatusSchema,
        Type.Any({
          description:
            "<p>The status of the analysis activity. The status can be one of the following values:</p> <ul> <li> <p> <code>RUNNING</code> - AWS IoT Events is analyzing your detector model. This process can take several minutes to complete.</p> </li> <li> <p> <code>COMPLETE</code> - AWS IoT Events finished analyzing your detector model.</p> </li> <li> <p> <code>FAILED</code> - AWS IoT Events couldn't analyze your detector model. Try again later.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'DescribeDetectorModelAnalysisResponse' },
)

export type DescribeDetectorModelAnalysisResponse = Static<
  typeof DescribeDetectorModelAnalysisResponseSchema
>

export const InputDefinitionSchema = Type.Object(
  {
    attributes: Type.Intersect([
      AttributesSchema,
      Type.Any({
        description:
          'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
      }),
    ]),
  },
  { ref: 'InputDefinition', description: 'The definition of the input.' },
)

export type InputDefinition = Static<typeof InputDefinitionSchema>

export const InputSchema = Type.Object(
  {
    inputConfiguration: Type.Optional(
      Type.Intersect([
        InputConfigurationSchema,
        Type.Any({ description: 'Information about the configuration of an input.' }),
      ]),
    ),
    inputDefinition: Type.Optional(
      Type.Intersect([
        InputDefinitionSchema,
        Type.Any({ description: 'The definition of the input.' }),
      ]),
    ),
  },
  { ref: 'Input', description: 'Information about the input.' },
)

export type Input = Static<typeof InputSchema>

export const DescribeInputResponseSchema = Type.Object(
  {
    input: Type.Optional(
      Type.Intersect([InputSchema, Type.Any({ description: 'Information about the input.' })]),
    ),
  },
  { ref: 'DescribeInputResponse' },
)

export type DescribeInputResponse = Static<typeof DescribeInputResponseSchema>

export const LoggingLevelSchema = Type.Union(
  [Type.Literal('ERROR'), Type.Literal('INFO'), Type.Literal('DEBUG')],
  { ref: 'LoggingLevel' },
)

export type LoggingLevel = Static<typeof LoggingLevelSchema>

export const LoggingEnabledSchema = Type.Boolean({ ref: 'LoggingEnabled' })

export type LoggingEnabled = Static<typeof LoggingEnabledSchema>

export const KeyValueSchema = Type.String({
  ref: 'KeyValue',
  pattern: '^[a-zA-Z0-9\\-_:]+$',
  minLength: 1,
  maxLength: 128,
})

export type KeyValue = Static<typeof KeyValueSchema>

export const DetectorDebugOptionSchema = Type.Object(
  {
    detectorModelName: Type.Intersect([
      DetectorModelNameSchema,
      Type.Any({ description: 'The name of the detector model.' }),
    ]),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the input attribute key used to create the detector (the instance of the detector model).',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectorDebugOption',
    description:
      'The detector model and the specific detectors (instances) for which the logging level is given.',
  },
)

export type DetectorDebugOption = Static<typeof DetectorDebugOptionSchema>

export const DetectorDebugOptionsSchema = Type.Array(DetectorDebugOptionSchema, {
  ref: 'DetectorDebugOptions',
  minItems: 1,
})

export type DetectorDebugOptions = Static<typeof DetectorDebugOptionsSchema>

export const LoggingOptionsSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
      }),
    ]),
    level: Type.Intersect([LoggingLevelSchema, Type.Any({ description: 'The logging level.' })]),
    enabled: Type.Intersect([
      LoggingEnabledSchema,
      Type.Any({ description: 'If TRUE, logging is enabled for AWS IoT Events.' }),
    ]),
    detectorDebugOptions: Type.Optional(
      Type.Intersect([
        DetectorDebugOptionsSchema,
        Type.Any({
          description:
            'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
        }),
      ]),
    ),
  },
  { ref: 'LoggingOptions', description: 'The values of the AWS IoT Events logging options.' },
)

export type LoggingOptions = Static<typeof LoggingOptionsSchema>

export const DescribeLoggingOptionsResponseSchema = Type.Object(
  {
    loggingOptions: Type.Optional(
      Type.Intersect([
        LoggingOptionsSchema,
        Type.Any({ description: 'The current settings of the AWS IoT Events logging options.' }),
      ]),
    ),
  },
  { ref: 'DescribeLoggingOptionsResponse' },
)

export type DescribeLoggingOptionsResponse = Static<typeof DescribeLoggingOptionsResponseSchema>

export const UnsupportedOperationExceptionSchema = Type.Any({
  ref: 'UnsupportedOperationException',
})

export type UnsupportedOperationException = Static<typeof UnsupportedOperationExceptionSchema>

export const AnalysisTypeSchema = Type.String({ ref: 'AnalysisType' })

export type AnalysisType = Static<typeof AnalysisTypeSchema>

export const AnalysisResultLevelSchema = Type.Union(
  [Type.Literal('INFO'), Type.Literal('WARNING'), Type.Literal('ERROR')],
  { ref: 'AnalysisResultLevel' },
)

export type AnalysisResultLevel = Static<typeof AnalysisResultLevelSchema>

export const AnalysisMessageSchema = Type.String({ ref: 'AnalysisMessage' })

export type AnalysisMessage = Static<typeof AnalysisMessageSchema>

export const AnalysisResultLocationPathSchema = Type.String({ ref: 'AnalysisResultLocationPath' })

export type AnalysisResultLocationPath = Static<typeof AnalysisResultLocationPathSchema>

export const AnalysisResultLocationSchema = Type.Object(
  {
    path: Type.Optional(
      Type.Intersect([
        AnalysisResultLocationPathSchema,
        Type.Any({
          description:
            'A <a href="https://github.com/json-path/JsonPath">JsonPath</a> expression that identifies the error field in your detector model.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnalysisResultLocation',
    description:
      'Contains information that you can use to locate the field in your detector model that the analysis result references.',
  },
)

export type AnalysisResultLocation = Static<typeof AnalysisResultLocationSchema>

export const AnalysisResultLocationsSchema = Type.Array(AnalysisResultLocationSchema, {
  ref: 'AnalysisResultLocations',
})

export type AnalysisResultLocations = Static<typeof AnalysisResultLocationsSchema>

export const AnalysisResultSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        AnalysisTypeSchema,
        Type.Any({
          description:
            '<p>The type of the analysis result. Analyses fall into the following types based on the validators used to generate the analysis result:</p> <ul> <li> <p> <code>supported-actions</code> - You must specify AWS IoT Events supported actions that work with other AWS services in a supported AWS Region.</p> </li> <li> <p> <code>service-limits</code> - Resources or API operations can\'t exceed service quotas (also known as limits). Update your detector model or request a quota increase.</p> </li> <li> <p> <code>structure</code> - The detector model must follow a structure that AWS IoT Events supports. </p> </li> <li> <p> <code>expression-syntax</code> - Your expression must follow the required syntax.</p> </li> <li> <p> <code>data-type</code> - Data types referenced in the detector model must be compatible.</p> </li> <li> <p> <code>referenced-data</code> - You must define the data referenced in your detector model before you can use the data.</p> </li> <li> <p> <code>referenced-resource</code> - Resources that the detector model uses must be available.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-analyze-api.html">Running detector model analyses</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
        }),
      ]),
    ),
    level: Type.Optional(
      Type.Intersect([
        AnalysisResultLevelSchema,
        Type.Any({
          description:
            "<p>The severity level of the analysis result. Based on the severity level, analysis results fall into three general categories:</p> <ul> <li> <p> <code>INFO</code> - An information result tells you about a significant field in your detector model. This type of result usually doesn't require immediate action.</p> </li> <li> <p> <code>WARNING</code> - A warning result draws special attention to fields that might cause issues for your detector model. We recommend that you review warnings and take necessary actions before you use your detector model in production environments. Otherwise, the detector model might not work as expected.</p> </li> <li> <p> <code>ERROR</code> - An error result notifies you about a problem found in your detector model. You must fix all errors before you can publish your detector model.</p> </li> </ul>",
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        AnalysisMessageSchema,
        Type.Any({ description: 'Contains additional information about the analysis result.' }),
      ]),
    ),
    locations: Type.Optional(
      Type.Intersect([
        AnalysisResultLocationsSchema,
        Type.Any({
          description:
            'Contains one or more locations that you can use to locate the fields in your detector model that the analysis result references.',
        }),
      ]),
    ),
  },
  { ref: 'AnalysisResult', description: 'Contains the result of the analysis.' },
)

export type AnalysisResult = Static<typeof AnalysisResultSchema>

export const AnalysisResultsSchema = Type.Array(AnalysisResultSchema, { ref: 'AnalysisResults' })

export type AnalysisResults = Static<typeof AnalysisResultsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const GetDetectorModelAnalysisResultsResponseSchema = Type.Object(
  {
    analysisResults: Type.Optional(
      Type.Intersect([
        AnalysisResultsSchema,
        Type.Any({ description: 'Contains information about one or more analysis results.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'GetDetectorModelAnalysisResultsResponse' },
)

export type GetDetectorModelAnalysisResultsResponse = Static<
  typeof GetDetectorModelAnalysisResultsResponseSchema
>

export const AlarmModelVersionSummarySchema = Type.Object(
  {
    alarmModelName: Type.Optional(
      Type.Intersect([
        AlarmModelNameSchema,
        Type.Any({ description: 'The name of the alarm model.' }),
      ]),
    ),
    alarmModelArn: Type.Optional(
      Type.Intersect([
        AlarmModelArnSchema,
        Type.Any({
          description:
            'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    alarmModelVersion: Type.Optional(
      Type.Intersect([
        AlarmModelVersionSchema,
        Type.Any({ description: 'The version of the alarm model.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the alarm model was created, in the Unix epoch format.',
        }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the alarm model was last updated, in the Unix epoch format.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AlarmModelVersionStatusSchema,
        Type.Any({
          description:
            "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
        }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description: ' Contains information about the status of the alarm model version. ',
        }),
      ]),
    ),
  },
  { ref: 'AlarmModelVersionSummary', description: 'Contains a summary of an alarm model version.' },
)

export type AlarmModelVersionSummary = Static<typeof AlarmModelVersionSummarySchema>

export const AlarmModelVersionSummariesSchema = Type.Array(AlarmModelVersionSummarySchema, {
  ref: 'AlarmModelVersionSummaries',
})

export type AlarmModelVersionSummaries = Static<typeof AlarmModelVersionSummariesSchema>

export const ListAlarmModelVersionsResponseSchema = Type.Object(
  {
    alarmModelVersionSummaries: Type.Optional(
      Type.Intersect([
        AlarmModelVersionSummariesSchema,
        Type.Any({ description: 'A list that summarizes each alarm model version.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAlarmModelVersionsResponse' },
)

export type ListAlarmModelVersionsResponse = Static<typeof ListAlarmModelVersionsResponseSchema>

export const AlarmModelSummarySchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the alarm model was created, in the Unix epoch format.',
        }),
      ]),
    ),
    alarmModelDescription: Type.Optional(
      Type.Intersect([
        AlarmModelDescriptionSchema,
        Type.Any({ description: 'The description of the alarm model.' }),
      ]),
    ),
    alarmModelName: Type.Optional(
      Type.Intersect([
        AlarmModelNameSchema,
        Type.Any({ description: 'The name of the alarm model.' }),
      ]),
    ),
  },
  { ref: 'AlarmModelSummary', description: 'Contains a summary of an alarm model.' },
)

export type AlarmModelSummary = Static<typeof AlarmModelSummarySchema>

export const AlarmModelSummariesSchema = Type.Array(AlarmModelSummarySchema, {
  ref: 'AlarmModelSummaries',
})

export type AlarmModelSummaries = Static<typeof AlarmModelSummariesSchema>

export const ListAlarmModelsResponseSchema = Type.Object(
  {
    alarmModelSummaries: Type.Optional(
      Type.Intersect([
        AlarmModelSummariesSchema,
        Type.Any({ description: 'A list that summarizes each alarm model.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAlarmModelsResponse' },
)

export type ListAlarmModelsResponse = Static<typeof ListAlarmModelsResponseSchema>

export const DetectorModelVersionSummarySchema = Type.Object(
  {
    detectorModelName: Type.Optional(
      Type.Intersect([
        DetectorModelNameSchema,
        Type.Any({ description: 'The name of the detector model.' }),
      ]),
    ),
    detectorModelVersion: Type.Optional(
      Type.Intersect([
        DetectorModelVersionSchema,
        Type.Any({ description: 'The ID of the detector model version.' }),
      ]),
    ),
    detectorModelArn: Type.Optional(
      Type.Intersect([
        DetectorModelArnSchema,
        Type.Any({ description: 'The ARN of the detector model version.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The ARN of the role that grants the detector model permission to perform its tasks.',
        }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the detector model version was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the detector model version was updated.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DetectorModelVersionStatusSchema,
        Type.Any({ description: 'The status of the detector model version.' }),
      ]),
    ),
    evaluationMethod: Type.Optional(
      Type.Intersect([
        EvaluationMethodSchema,
        Type.Any({
          description:
            'Information about the order in which events are evaluated and how actions are executed. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectorModelVersionSummary',
    description: 'Information about the detector model version.',
  },
)

export type DetectorModelVersionSummary = Static<typeof DetectorModelVersionSummarySchema>

export const DetectorModelVersionSummariesSchema = Type.Array(DetectorModelVersionSummarySchema, {
  ref: 'DetectorModelVersionSummaries',
})

export type DetectorModelVersionSummaries = Static<typeof DetectorModelVersionSummariesSchema>

export const ListDetectorModelVersionsResponseSchema = Type.Object(
  {
    detectorModelVersionSummaries: Type.Optional(
      Type.Intersect([
        DetectorModelVersionSummariesSchema,
        Type.Any({ description: 'Summary information about the detector model versions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDetectorModelVersionsResponse' },
)

export type ListDetectorModelVersionsResponse = Static<
  typeof ListDetectorModelVersionsResponseSchema
>

export const DetectorModelSummarySchema = Type.Object(
  {
    detectorModelName: Type.Optional(
      Type.Intersect([
        DetectorModelNameSchema,
        Type.Any({ description: 'The name of the detector model.' }),
      ]),
    ),
    detectorModelDescription: Type.Optional(
      Type.Intersect([
        DetectorModelDescriptionSchema,
        Type.Any({ description: 'A brief description of the detector model.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the detector model was created.' }),
      ]),
    ),
  },
  { ref: 'DetectorModelSummary', description: 'Information about the detector model.' },
)

export type DetectorModelSummary = Static<typeof DetectorModelSummarySchema>

export const DetectorModelSummariesSchema = Type.Array(DetectorModelSummarySchema, {
  ref: 'DetectorModelSummaries',
})

export type DetectorModelSummaries = Static<typeof DetectorModelSummariesSchema>

export const ListDetectorModelsResponseSchema = Type.Object(
  {
    detectorModelSummaries: Type.Optional(
      Type.Intersect([
        DetectorModelSummariesSchema,
        Type.Any({ description: 'Summary information about the detector models.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDetectorModelsResponse' },
)

export type ListDetectorModelsResponse = Static<typeof ListDetectorModelsResponseSchema>

export const ResourceNameSchema = Type.String({ ref: 'ResourceName' })

export type ResourceName = Static<typeof ResourceNameSchema>

export const RoutedResourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: ' The name of the routed resource. ' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            ' The ARN of the routed resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>. ',
        }),
      ]),
    ),
  },
  { ref: 'RoutedResource', description: ' Contains information about the routed resource. ' },
)

export type RoutedResource = Static<typeof RoutedResourceSchema>

export const RoutedResourcesSchema = Type.Array(RoutedResourceSchema, { ref: 'RoutedResources' })

export type RoutedResources = Static<typeof RoutedResourcesSchema>

export const ListInputRoutingsResponseSchema = Type.Object(
  {
    routedResources: Type.Optional(
      Type.Intersect([
        RoutedResourcesSchema,
        Type.Any({ description: ' Summary information about the routed resources. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' The token that you can use to return the next set of results, or <code>null</code> if there are no more results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListInputRoutingsResponse' },
)

export type ListInputRoutingsResponse = Static<typeof ListInputRoutingsResponseSchema>

export const IotEventsInputIdentifierSchema = Type.Object(
  {
    inputName: Type.Intersect([
      InputNameSchema,
      Type.Any({ description: ' The name of the input routed to AWS IoT Events. ' }),
    ]),
  },
  {
    ref: 'IotEventsInputIdentifier',
    description: ' The identifier of the input routed to AWS IoT Events. ',
  },
)

export type IotEventsInputIdentifier = Static<typeof IotEventsInputIdentifierSchema>

export const AssetModelIdSchema = Type.String({ ref: 'AssetModelId' })

export type AssetModelId = Static<typeof AssetModelIdSchema>

export const IotSiteWiseAssetModelPropertyIdentifierSchema = Type.Object(
  {
    assetModelId: Type.Intersect([
      AssetModelIdSchema,
      Type.Any({ description: ' The ID of the AWS IoT SiteWise asset model. ' }),
    ]),
    propertyId: Type.Intersect([
      AssetPropertyIdSchema,
      Type.Any({ description: ' The ID of the AWS IoT SiteWise asset property. ' }),
    ]),
  },
  {
    ref: 'IotSiteWiseAssetModelPropertyIdentifier',
    description: ' The asset model property identifer of the input routed from AWS IoT SiteWise. ',
  },
)

export type IotSiteWiseAssetModelPropertyIdentifier = Static<
  typeof IotSiteWiseAssetModelPropertyIdentifierSchema
>

export const IotSiteWiseInputIdentifierSchema = Type.Object(
  {
    iotSiteWiseAssetModelPropertyIdentifier: Type.Optional(
      Type.Intersect([
        IotSiteWiseAssetModelPropertyIdentifierSchema,
        Type.Any({ description: ' The identifier of the AWS IoT SiteWise asset model property. ' }),
      ]),
    ),
  },
  {
    ref: 'IotSiteWiseInputIdentifier',
    description: ' The identifer of the input routed from AWS IoT SiteWise. ',
  },
)

export type IotSiteWiseInputIdentifier = Static<typeof IotSiteWiseInputIdentifierSchema>

export const InputSummarySchema = Type.Object(
  {
    inputName: Type.Optional(
      Type.Intersect([InputNameSchema, Type.Any({ description: 'The name of the input.' })]),
    ),
    inputDescription: Type.Optional(
      Type.Intersect([
        InputDescriptionSchema,
        Type.Any({ description: 'A brief description of the input.' }),
      ]),
    ),
    inputArn: Type.Optional(
      Type.Intersect([InputArnSchema, Type.Any({ description: 'The ARN of the input.' })]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the input was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the input was updated.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([InputStatusSchema, Type.Any({ description: 'The status of the input.' })]),
    ),
  },
  { ref: 'InputSummary', description: 'Information about the input.' },
)

export type InputSummary = Static<typeof InputSummarySchema>

export const InputSummariesSchema = Type.Array(InputSummarySchema, { ref: 'InputSummaries' })

export type InputSummaries = Static<typeof InputSummariesSchema>

export const ListInputsResponseSchema = Type.Object(
  {
    inputSummaries: Type.Optional(
      Type.Intersect([
        InputSummariesSchema,
        Type.Any({ description: 'Summary information about the inputs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListInputsResponse' },
)

export type ListInputsResponse = Static<typeof ListInputsResponseSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The list of tags assigned to the resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AnalysisIdSchema = Type.String({ ref: 'AnalysisId' })

export type AnalysisId = Static<typeof AnalysisIdSchema>

export const StartDetectorModelAnalysisResponseSchema = Type.Object(
  {
    analysisId: Type.Optional(
      Type.Intersect([
        AnalysisIdSchema,
        Type.Any({ description: 'The ID that you can use to retrieve the analysis result.' }),
      ]),
    ),
  },
  { ref: 'StartDetectorModelAnalysisResponse' },
)

export type StartDetectorModelAnalysisResponse = Static<
  typeof StartDetectorModelAnalysisResponseSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateAlarmModelResponseSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the alarm model was created, in the Unix epoch format.',
        }),
      ]),
    ),
    alarmModelArn: Type.Optional(
      Type.Intersect([
        AlarmModelArnSchema,
        Type.Any({
          description:
            'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    alarmModelVersion: Type.Optional(
      Type.Intersect([
        AlarmModelVersionSchema,
        Type.Any({ description: 'The version of the alarm model.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the alarm model was last updated, in the Unix epoch format.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AlarmModelVersionStatusSchema,
        Type.Any({
          description:
            "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateAlarmModelResponse' },
)

export type UpdateAlarmModelResponse = Static<typeof UpdateAlarmModelResponseSchema>

export const UpdateDetectorModelResponseSchema = Type.Object(
  {
    detectorModelConfiguration: Type.Optional(
      Type.Intersect([
        DetectorModelConfigurationSchema,
        Type.Any({ description: 'Information about how the detector model is configured.' }),
      ]),
    ),
  },
  { ref: 'UpdateDetectorModelResponse' },
)

export type UpdateDetectorModelResponse = Static<typeof UpdateDetectorModelResponseSchema>

export const UpdateInputResponseSchema = Type.Object(
  {
    inputConfiguration: Type.Optional(
      Type.Intersect([
        InputConfigurationSchema,
        Type.Any({ description: 'Information about the configuration of the input.' }),
      ]),
    ),
  },
  { ref: 'UpdateInputResponse' },
)

export type UpdateInputResponse = Static<typeof UpdateInputResponseSchema>

export const CreateAlarmModelRequestSchema = Type.Object(
  {
    alarmModelName: Type.Intersect([
      AlarmModelNameSchema,
      Type.Any({
        description:
          "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
      }),
    ]),
    alarmModelDescription: Type.Optional(
      Type.Intersect([
        AlarmModelDescriptionSchema,
        Type.Any({ description: 'A description that tells you what the alarm model detects.' }),
      ]),
    ),
    roleArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        AttributeJsonPathSchema,
        Type.Any({
          description:
            'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
        }),
      ]),
    ),
    severity: Type.Optional(
      Type.Intersect([
        SeveritySchema,
        Type.Any({
          description: 'A non-negative integer that reflects the severity level of the alarm.',
        }),
      ]),
    ),
    alarmRule: Type.Intersect([
      AlarmRuleSchema,
      Type.Any({ description: 'Defines when your alarm is invoked.' }),
    ]),
    alarmNotification: Type.Optional(
      Type.Intersect([
        AlarmNotificationSchema,
        Type.Any({ description: 'Contains information about one or more notification actions.' }),
      ]),
    ),
    alarmEventActions: Type.Optional(
      Type.Intersect([
        AlarmEventActionsSchema,
        Type.Any({ description: 'Contains information about one or more alarm actions.' }),
      ]),
    ),
    alarmCapabilities: Type.Optional(
      Type.Intersect([
        AlarmCapabilitiesSchema,
        Type.Any({ description: 'Contains the configuration information of alarm state changes.' }),
      ]),
    ),
  },
  { ref: 'CreateAlarmModelRequest' },
)

export type CreateAlarmModelRequest = Static<typeof CreateAlarmModelRequestSchema>

export const CreateDetectorModelRequestSchema = Type.Object(
  {
    detectorModelName: Type.Intersect([
      DetectorModelNameSchema,
      Type.Any({ description: 'The name of the detector model.' }),
    ]),
    detectorModelDefinition: Type.Intersect([
      DetectorModelDefinitionSchema,
      Type.Any({ description: 'Information that defines how the detectors operate.' }),
    ]),
    detectorModelDescription: Type.Optional(
      Type.Intersect([
        DetectorModelDescriptionSchema,
        Type.Any({ description: 'A brief description of the detector model.' }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        AttributeJsonPathSchema,
        Type.Any({
          description:
            'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Metadata that can be used to manage the detector model.' }),
      ]),
    ),
    evaluationMethod: Type.Optional(
      Type.Intersect([
        EvaluationMethodSchema,
        Type.Any({
          description:
            'Information about the order in which events are evaluated and how actions are executed. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateDetectorModelRequest' },
)

export type CreateDetectorModelRequest = Static<typeof CreateDetectorModelRequestSchema>

export const CreateInputRequestSchema = Type.Object(
  {
    inputName: Type.Intersect([
      InputNameSchema,
      Type.Any({ description: 'The name you want to give to the input.' }),
    ]),
    inputDescription: Type.Optional(
      Type.Intersect([
        InputDescriptionSchema,
        Type.Any({ description: 'A brief description of the input.' }),
      ]),
    ),
    inputDefinition: Type.Intersect([
      InputDefinitionSchema,
      Type.Any({ description: 'The definition of the input.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Metadata that can be used to manage the input.' }),
      ]),
    ),
  },
  { ref: 'CreateInputRequest' },
)

export type CreateInputRequest = Static<typeof CreateInputRequestSchema>

export const DeleteAlarmModelRequestSchema = Type.Object({}, { ref: 'DeleteAlarmModelRequest' })

export type DeleteAlarmModelRequest = Static<typeof DeleteAlarmModelRequestSchema>

export const DeleteDetectorModelRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDetectorModelRequest' },
)

export type DeleteDetectorModelRequest = Static<typeof DeleteDetectorModelRequestSchema>

export const DeleteInputRequestSchema = Type.Object({}, { ref: 'DeleteInputRequest' })

export type DeleteInputRequest = Static<typeof DeleteInputRequestSchema>

export const DescribeAlarmModelRequestSchema = Type.Object({}, { ref: 'DescribeAlarmModelRequest' })

export type DescribeAlarmModelRequest = Static<typeof DescribeAlarmModelRequestSchema>

export const DescribeDetectorModelAnalysisRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDetectorModelAnalysisRequest' },
)

export type DescribeDetectorModelAnalysisRequest = Static<
  typeof DescribeDetectorModelAnalysisRequestSchema
>

export const DescribeDetectorModelRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDetectorModelRequest' },
)

export type DescribeDetectorModelRequest = Static<typeof DescribeDetectorModelRequestSchema>

export const DescribeInputRequestSchema = Type.Object({}, { ref: 'DescribeInputRequest' })

export type DescribeInputRequest = Static<typeof DescribeInputRequestSchema>

export const DescribeLoggingOptionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeLoggingOptionsRequest' },
)

export type DescribeLoggingOptionsRequest = Static<typeof DescribeLoggingOptionsRequestSchema>

export const MaxAnalysisResultsSchema = Type.Integer({ ref: 'MaxAnalysisResults' })

export type MaxAnalysisResults = Static<typeof MaxAnalysisResultsSchema>

export const GetDetectorModelAnalysisResultsRequestSchema = Type.Object(
  {},
  { ref: 'GetDetectorModelAnalysisResultsRequest' },
)

export type GetDetectorModelAnalysisResultsRequest = Static<
  typeof GetDetectorModelAnalysisResultsRequestSchema
>

export const InputIdentifierSchema = Type.Object(
  {
    iotEventsInputIdentifier: Type.Optional(
      Type.Intersect([
        IotEventsInputIdentifierSchema,
        Type.Any({ description: ' The identifier of the input routed to AWS IoT Events. ' }),
      ]),
    ),
    iotSiteWiseInputIdentifier: Type.Optional(
      Type.Intersect([
        IotSiteWiseInputIdentifierSchema,
        Type.Any({ description: ' The identifer of the input routed from AWS IoT SiteWise. ' }),
      ]),
    ),
  },
  { ref: 'InputIdentifier', description: ' The identifer of the input. ' },
)

export type InputIdentifier = Static<typeof InputIdentifierSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 250 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAlarmModelVersionsRequestSchema = Type.Object(
  {},
  { ref: 'ListAlarmModelVersionsRequest' },
)

export type ListAlarmModelVersionsRequest = Static<typeof ListAlarmModelVersionsRequestSchema>

export const ListAlarmModelsRequestSchema = Type.Object({}, { ref: 'ListAlarmModelsRequest' })

export type ListAlarmModelsRequest = Static<typeof ListAlarmModelsRequestSchema>

export const ListDetectorModelVersionsRequestSchema = Type.Object(
  {},
  { ref: 'ListDetectorModelVersionsRequest' },
)

export type ListDetectorModelVersionsRequest = Static<typeof ListDetectorModelVersionsRequestSchema>

export const ListDetectorModelsRequestSchema = Type.Object({}, { ref: 'ListDetectorModelsRequest' })

export type ListDetectorModelsRequest = Static<typeof ListDetectorModelsRequestSchema>

export const ListInputRoutingsRequestSchema = Type.Object(
  {
    inputIdentifier: Type.Intersect([
      InputIdentifierSchema,
      Type.Any({ description: ' The identifer of the routed input. ' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: ' The maximum number of results to be returned per request. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: ' The token that you can use to return the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListInputRoutingsRequest' },
)

export type ListInputRoutingsRequest = Static<typeof ListInputRoutingsRequestSchema>

export const ListInputsRequestSchema = Type.Object({}, { ref: 'ListInputsRequest' })

export type ListInputsRequest = Static<typeof ListInputsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutLoggingOptionsRequestSchema = Type.Object(
  {
    loggingOptions: Type.Intersect([
      LoggingOptionsSchema,
      Type.Any({ description: 'The new values of the AWS IoT Events logging options.' }),
    ]),
  },
  { ref: 'PutLoggingOptionsRequest' },
)

export type PutLoggingOptionsRequest = Static<typeof PutLoggingOptionsRequestSchema>

export const StartDetectorModelAnalysisRequestSchema = Type.Object(
  { detectorModelDefinition: DetectorModelDefinitionSchema },
  { ref: 'StartDetectorModelAnalysisRequest' },
)

export type StartDetectorModelAnalysisRequest = Static<
  typeof StartDetectorModelAnalysisRequestSchema
>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'The new or modified tags for the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAlarmModelRequestSchema = Type.Object(
  {
    alarmModelDescription: Type.Optional(
      Type.Intersect([
        AlarmModelDescriptionSchema,
        Type.Any({ description: 'The description of the alarm model.' }),
      ]),
    ),
    roleArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
      }),
    ]),
    severity: Type.Optional(
      Type.Intersect([
        SeveritySchema,
        Type.Any({
          description: 'A non-negative integer that reflects the severity level of the alarm.',
        }),
      ]),
    ),
    alarmRule: Type.Intersect([
      AlarmRuleSchema,
      Type.Any({ description: 'Defines when your alarm is invoked.' }),
    ]),
    alarmNotification: Type.Optional(
      Type.Intersect([
        AlarmNotificationSchema,
        Type.Any({ description: 'Contains information about one or more notification actions.' }),
      ]),
    ),
    alarmEventActions: Type.Optional(
      Type.Intersect([
        AlarmEventActionsSchema,
        Type.Any({ description: 'Contains information about one or more alarm actions.' }),
      ]),
    ),
    alarmCapabilities: Type.Optional(
      Type.Intersect([
        AlarmCapabilitiesSchema,
        Type.Any({ description: 'Contains the configuration information of alarm state changes.' }),
      ]),
    ),
  },
  { ref: 'UpdateAlarmModelRequest' },
)

export type UpdateAlarmModelRequest = Static<typeof UpdateAlarmModelRequestSchema>

export const UpdateDetectorModelRequestSchema = Type.Object(
  {
    detectorModelDefinition: Type.Intersect([
      DetectorModelDefinitionSchema,
      Type.Any({ description: 'Information that defines how a detector operates.' }),
    ]),
    detectorModelDescription: Type.Optional(
      Type.Intersect([
        DetectorModelDescriptionSchema,
        Type.Any({ description: 'A brief description of the detector model.' }),
      ]),
    ),
    roleArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
      }),
    ]),
    evaluationMethod: Type.Optional(
      Type.Intersect([
        EvaluationMethodSchema,
        Type.Any({
          description:
            'Information about the order in which events are evaluated and how actions are executed. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDetectorModelRequest' },
)

export type UpdateDetectorModelRequest = Static<typeof UpdateDetectorModelRequestSchema>

export const UpdateInputRequestSchema = Type.Object(
  {
    inputDescription: Type.Optional(
      Type.Intersect([
        InputDescriptionSchema,
        Type.Any({ description: 'A brief description of the input.' }),
      ]),
    ),
    inputDefinition: Type.Intersect([
      InputDefinitionSchema,
      Type.Any({ description: 'The definition of the input.' }),
    ]),
  },
  { ref: 'UpdateInputRequest' },
)

export type UpdateInputRequest = Static<typeof UpdateInputRequestSchema>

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
