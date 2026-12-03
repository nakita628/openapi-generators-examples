import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AlarmModelArnSchema = z.string().meta({ ref: 'AlarmModelArn' })

export type AlarmModelArn = z.infer<typeof AlarmModelArnSchema>

export const AlarmModelVersionSchema = z.string().min(1).max(128).meta({ ref: 'AlarmModelVersion' })

export type AlarmModelVersion = z.infer<typeof AlarmModelVersionSchema>

export const AlarmModelVersionStatusSchema = z
  .enum(['ACTIVE', 'ACTIVATING', 'INACTIVE', 'FAILED'])
  .meta({ ref: 'AlarmModelVersionStatus' })

export type AlarmModelVersionStatus = z.infer<typeof AlarmModelVersionStatusSchema>

export const CreateAlarmModelResponseSchema = z
  .object({
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time the alarm model was created, in the Unix epoch format.' }),
      )
      .exactOptional(),
    alarmModelArn: z
      .intersection(
        AlarmModelArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    alarmModelVersion: z
      .intersection(
        AlarmModelVersionSchema,
        z.any().meta({ description: 'The version of the alarm model.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time the alarm model was last updated, in the Unix epoch format.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AlarmModelVersionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateAlarmModelResponse' })

export type CreateAlarmModelResponse = z.infer<typeof CreateAlarmModelResponseSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: "The tag's key." })),
    value: z.intersection(TagValueSchema, z.any().meta({ description: "The tag's value." })),
  })
  .meta({ description: 'Metadata that can be used to manage the resource.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const InputPropertySchema = z.string().min(1).max(512).meta({ ref: 'InputProperty' })

export type InputProperty = z.infer<typeof InputPropertySchema>

export const ComparisonOperatorSchema = z
  .enum(['GREATER', 'GREATER_OR_EQUAL', 'LESS', 'LESS_OR_EQUAL', 'EQUAL', 'NOT_EQUAL'])
  .meta({ ref: 'ComparisonOperator' })

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const ThresholdSchema = z.string().min(1).max(512).meta({ ref: 'Threshold' })

export type Threshold = z.infer<typeof ThresholdSchema>

export const SimpleRuleSchema = z
  .object({
    inputProperty: z.intersection(
      InputPropertySchema,
      z
        .any()
        .meta({
          description:
            'The value on the left side of the comparison operator. You can specify an AWS IoT Events input attribute as an input property.',
        }),
    ),
    comparisonOperator: z.intersection(
      ComparisonOperatorSchema,
      z.any().meta({ description: 'The comparison operator.' }),
    ),
    threshold: z.intersection(
      ThresholdSchema,
      z
        .any()
        .meta({
          description:
            'The value on the right side of the comparison operator. You can enter a number or specify an AWS IoT Events input attribute.',
        }),
    ),
  })
  .meta({
    description:
      'A rule that compares an input property value to a threshold value with a comparison operator.',
  })
  .meta({ ref: 'SimpleRule' })

export type SimpleRule = z.infer<typeof SimpleRuleSchema>

export const AmazonResourceNameSchema = z
  .string()
  .min(1)
  .max(2048)
  .meta({ ref: 'AmazonResourceName' })

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ContentExpressionSchema = z.string().min(1).meta({ ref: 'ContentExpression' })

export type ContentExpression = z.infer<typeof ContentExpressionSchema>

export const PayloadTypeSchema = z.enum(['STRING', 'JSON']).meta({ ref: 'PayloadType' })

export type PayloadType = z.infer<typeof PayloadTypeSchema>

export const PayloadSchema = z
  .object({
    contentExpression: z.intersection(
      ContentExpressionSchema,
      z
        .any()
        .meta({
          description:
            "The content of the payload. You can use a string expression that includes quoted strings (<code>'&lt;string&gt;'</code>), variables (<code>$variable.&lt;variable-name&gt;</code>), input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>), string concatenations, and quoted strings that contain <code>${}</code> as the content. The recommended maximum size of a content expression is 1 KB.",
        }),
    ),
    type: z.intersection(
      PayloadTypeSchema,
      z
        .any()
        .meta({
          description:
            'The value of the payload type can be either <code>STRING</code> or <code>JSON</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Information needed to configure the payload.</p> <p>By default, AWS IoT Events generates a standard payload in JSON for any action. This action payload contains all attribute-value pairs that have the information about the detector model instance and the event triggered the action. To configure the action payload, you can use <code>contentExpression</code>.</p>',
  })
  .meta({ ref: 'Payload' })

export type Payload = z.infer<typeof PayloadSchema>

export const LambdaActionSchema = z
  .object({
    functionArn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The ARN of the Lambda function that is executed.' }),
    ),
    payload: z
      .intersection(
        PayloadSchema,
        z
          .any()
          .meta({
            description:
              'You can configure the action payload when you send a message to a Lambda function.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
  })
  .meta({ ref: 'LambdaAction' })

export type LambdaAction = z.infer<typeof LambdaActionSchema>

export const NotificationTargetActionsSchema = z
  .object({ lambdaAction: LambdaActionSchema.exactOptional() })
  .meta({
    description:
      'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
  })
  .meta({ ref: 'NotificationTargetActions' })

export type NotificationTargetActions = z.infer<typeof NotificationTargetActionsSchema>

export const SMSSenderIdSchema = z.string().meta({ ref: 'SMSSenderId' })

export type SMSSenderId = z.infer<typeof SMSSenderIdSchema>

export const NotificationAdditionalMessageSchema = z
  .string()
  .meta({ ref: 'NotificationAdditionalMessage' })

export type NotificationAdditionalMessage = z.infer<typeof NotificationAdditionalMessageSchema>

export const IdentityStoreIdSchema = z.string().meta({ ref: 'IdentityStoreId' })

export type IdentityStoreId = z.infer<typeof IdentityStoreIdSchema>

export const SSOReferenceIdSchema = z.string().meta({ ref: 'SSOReferenceId' })

export type SSOReferenceId = z.infer<typeof SSOReferenceIdSchema>

export const SSOIdentitySchema = z
  .object({
    identityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The ID of the AWS SSO identity store.' }),
    ),
    userId: z
      .intersection(SSOReferenceIdSchema, z.any().meta({ description: 'The user ID.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about your identity source in AWS Single Sign-On. For more information, see the <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html">AWS Single Sign-On User Guide</a>.',
  })
  .meta({ ref: 'SSOIdentity' })

export type SSOIdentity = z.infer<typeof SSOIdentitySchema>

export const RecipientDetailSchema = z
  .object({
    ssoIdentity: z
      .intersection(
        SSOIdentitySchema,
        z
          .any()
          .meta({ description: 'The AWS Single Sign-On (AWS SSO) authentication information.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The information that identifies the recipient.' })
  .meta({ ref: 'RecipientDetail' })

export type RecipientDetail = z.infer<typeof RecipientDetailSchema>

export const RecipientDetailsSchema = z
  .array(RecipientDetailSchema)
  .min(1)
  .meta({ ref: 'RecipientDetails' })

export type RecipientDetails = z.infer<typeof RecipientDetailsSchema>

export const SMSConfigurationSchema = z
  .object({
    senderId: z
      .intersection(SMSSenderIdSchema, z.any().meta({ description: 'The sender ID.' }))
      .exactOptional(),
    additionalMessage: z
      .intersection(
        NotificationAdditionalMessageSchema,
        z
          .any()
          .meta({
            description:
              'The message that you want to send. The message can be up to 200 characters.',
          }),
      )
      .exactOptional(),
    recipients: z.intersection(
      RecipientDetailsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies one or more recipients who receive the message.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive SMS messages to your AWS SSO store</a>.</p> </important>',
        }),
    ),
  })
  .meta({ description: 'Contains the configuration information of SMS notifications.' })
  .meta({ ref: 'SMSConfiguration' })

export type SMSConfiguration = z.infer<typeof SMSConfigurationSchema>

export const SMSConfigurationsSchema = z
  .array(SMSConfigurationSchema)
  .min(1)
  .meta({ ref: 'SMSConfigurations' })

export type SMSConfigurations = z.infer<typeof SMSConfigurationsSchema>

export const FromEmailSchema = z.string().meta({ ref: 'FromEmail' })

export type FromEmail = z.infer<typeof FromEmailSchema>

export const EmailSubjectSchema = z.string().meta({ ref: 'EmailSubject' })

export type EmailSubject = z.infer<typeof EmailSubjectSchema>

export const EmailContentSchema = z
  .object({
    subject: z
      .intersection(EmailSubjectSchema, z.any().meta({ description: 'The subject of the email.' }))
      .exactOptional(),
    additionalMessage: z
      .intersection(
        NotificationAdditionalMessageSchema,
        z
          .any()
          .meta({
            description:
              'The message that you want to send. The message can be up to 200 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the subject and message of an email.' })
  .meta({ ref: 'EmailContent' })

export type EmailContent = z.infer<typeof EmailContentSchema>

export const EmailRecipientsSchema = z
  .object({
    to: z
      .intersection(
        RecipientDetailsSchema,
        z.any().meta({ description: 'Specifies one or more recipients who receive the email.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
  })
  .meta({ ref: 'EmailRecipients' })

export type EmailRecipients = z.infer<typeof EmailRecipientsSchema>

export const EmailConfigurationSchema = z
  .object({
    from: z.intersection(
      FromEmailSchema,
      z
        .any()
        .meta({
          description:
            '<p>The email address that sends emails.</p> <important> <p>If you use the AWS IoT Events managed AWS Lambda function to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the email address that sends emails in Amazon SES</a>.</p> </important>',
        }),
    ),
    content: z
      .intersection(
        EmailContentSchema,
        z.any().meta({ description: 'Contains the subject and message of an email.' }),
      )
      .exactOptional(),
    recipients: z.intersection(
      EmailRecipientsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
        }),
    ),
  })
  .meta({ description: 'Contains the configuration information of email notifications.' })
  .meta({ ref: 'EmailConfiguration' })

export type EmailConfiguration = z.infer<typeof EmailConfigurationSchema>

export const EmailConfigurationsSchema = z
  .array(EmailConfigurationSchema)
  .min(1)
  .meta({ ref: 'EmailConfigurations' })

export type EmailConfigurations = z.infer<typeof EmailConfigurationsSchema>

export const NotificationActionSchema = z
  .object({
    action: z.intersection(
      NotificationTargetActionsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
        }),
    ),
    smsConfigurations: z
      .intersection(
        SMSConfigurationsSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of SMS notifications.' }),
      )
      .exactOptional(),
    emailConfigurations: z
      .intersection(
        EmailConfigurationsSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of email notifications.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
  })
  .meta({ ref: 'NotificationAction' })

export type NotificationAction = z.infer<typeof NotificationActionSchema>

export const NotificationActionsSchema = z
  .array(NotificationActionSchema)
  .min(1)
  .meta({ ref: 'NotificationActions' })

export type NotificationActions = z.infer<typeof NotificationActionsSchema>

export const SNSTopicPublishActionSchema = z
  .object({
    targetArn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The ARN of the Amazon SNS target where the message is sent.' }),
    ),
    payload: z
      .intersection(
        PayloadSchema,
        z
          .any()
          .meta({
            description:
              'You can configure the action payload when you send a message as an Amazon SNS push notification.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information required to publish the Amazon SNS message.' })
  .meta({ ref: 'SNSTopicPublishAction' })

export type SNSTopicPublishAction = z.infer<typeof SNSTopicPublishActionSchema>

export const MQTTTopicSchema = z.string().min(1).max(128).meta({ ref: 'MQTTTopic' })

export type MQTTTopic = z.infer<typeof MQTTTopicSchema>

export const IotTopicPublishActionSchema = z
  .object({
    mqttTopic: z.intersection(
      MQTTTopicSchema,
      z
        .any()
        .meta({
          description:
            'The MQTT topic of the message. You can use a string expression that includes variables (<code>$variable.&lt;variable-name&gt;</code>) and input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>) as the topic string.',
        }),
    ),
    payload: z
      .intersection(
        PayloadSchema,
        z
          .any()
          .meta({
            description:
              'You can configure the action payload when you publish a message to an AWS IoT Core topic.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information required to publish the MQTT message through the AWS IoT message broker.',
  })
  .meta({ ref: 'IotTopicPublishAction' })

export type IotTopicPublishAction = z.infer<typeof IotTopicPublishActionSchema>

export const InputNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .min(1)
  .max(128)
  .meta({ ref: 'InputName' })

export type InputName = z.infer<typeof InputNameSchema>

export const IotEventsActionSchema = z
  .object({
    inputName: z.intersection(
      InputNameSchema,
      z.any().meta({ description: 'The name of the AWS IoT Events input where the data is sent.' }),
    ),
    payload: z
      .intersection(
        PayloadSchema,
        z
          .any()
          .meta({
            description:
              'You can configure the action payload when you send a message to an AWS IoT Events input.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sends an AWS IoT Events input, passing in information about the detector model instance and the event that triggered the action.',
  })
  .meta({ ref: 'IotEventsAction' })

export type IotEventsAction = z.infer<typeof IotEventsActionSchema>

export const QueueUrlSchema = z.string().meta({ ref: 'QueueUrl' })

export type QueueUrl = z.infer<typeof QueueUrlSchema>

export const UseBase64Schema = z.boolean().meta({ ref: 'UseBase64' })

export type UseBase64 = z.infer<typeof UseBase64Schema>

export const SqsActionSchema = z
  .object({
    queueUrl: z.intersection(
      QueueUrlSchema,
      z.any().meta({ description: 'The URL of the SQS queue where the data is written.' }),
    ),
    useBase64: z
      .intersection(
        UseBase64Schema,
        z
          .any()
          .meta({
            description:
              'Set this to TRUE if you want the data to be base-64 encoded before it is written to the queue. Otherwise, set this to FALSE.',
          }),
      )
      .exactOptional(),
    payload: z
      .intersection(
        PayloadSchema,
        z
          .any()
          .meta({
            description:
              'You can configure the action payload when you send a message to an Amazon SQS queue.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
  })
  .meta({ ref: 'SqsAction' })

export type SqsAction = z.infer<typeof SqsActionSchema>

export const DeliveryStreamNameSchema = z.string().meta({ ref: 'DeliveryStreamName' })

export type DeliveryStreamName = z.infer<typeof DeliveryStreamNameSchema>

export const FirehoseSeparatorSchema = z
  .string()
  .regex(/([\n\t])|(\r\n)|(,)/)
  .meta({ ref: 'FirehoseSeparator' })

export type FirehoseSeparator = z.infer<typeof FirehoseSeparatorSchema>

export const FirehoseActionSchema = z
  .object({
    deliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Kinesis Data Firehose delivery stream where the data is written.',
        }),
    ),
    separator: z
      .intersection(
        FirehoseSeparatorSchema,
        z
          .any()
          .meta({
            description:
              "A character separator that is used to separate records written to the Kinesis Data Firehose delivery stream. Valid values are: '\\n' (newline), '\\t' (tab), '\\r\\n' (Windows newline), ',' (comma).",
          }),
      )
      .exactOptional(),
    payload: z
      .intersection(
        PayloadSchema,
        z
          .any()
          .meta({
            description:
              'You can configure the action payload when you send a message to an Amazon Kinesis Data Firehose delivery stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
  })
  .meta({ ref: 'FirehoseAction' })

export type FirehoseAction = z.infer<typeof FirehoseActionSchema>

export const DynamoKeyTypeSchema = z.string().meta({ ref: 'DynamoKeyType' })

export type DynamoKeyType = z.infer<typeof DynamoKeyTypeSchema>

export const DynamoKeyFieldSchema = z.string().meta({ ref: 'DynamoKeyField' })

export type DynamoKeyField = z.infer<typeof DynamoKeyFieldSchema>

export const DynamoKeyValueSchema = z.string().meta({ ref: 'DynamoKeyValue' })

export type DynamoKeyValue = z.infer<typeof DynamoKeyValueSchema>

export const DynamoOperationSchema = z.string().meta({ ref: 'DynamoOperation' })

export type DynamoOperation = z.infer<typeof DynamoOperationSchema>

export const DynamoTableNameSchema = z.string().meta({ ref: 'DynamoTableName' })

export type DynamoTableName = z.infer<typeof DynamoTableNameSchema>

export const DynamoDBActionSchema = z
  .object({
    hashKeyType: z
      .intersection(
        DynamoKeyTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The data type for the hash key (also called the partition key). You can specify the following values:</p> <ul> <li> <p> <code>'STRING'</code> - The hash key is a string.</p> </li> <li> <p> <code>'NUMBER'</code> - The hash key is a number.</p> </li> </ul> <p>If you don't specify <code>hashKeyType</code>, the default value is <code>'STRING'</code>.</p>",
          }),
      )
      .exactOptional(),
    hashKeyField: z.intersection(
      DynamoKeyFieldSchema,
      z
        .any()
        .meta({
          description:
            'The name of the hash key (also called the partition key). The <code>hashKeyField</code> value must match the partition key of the target DynamoDB table.',
        }),
    ),
    hashKeyValue: z.intersection(
      DynamoKeyValueSchema,
      z.any().meta({ description: 'The value of the hash key (also called the partition key).' }),
    ),
    rangeKeyType: z
      .intersection(
        DynamoKeyTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The data type for the range key (also called the sort key), You can specify the following values:</p> <ul> <li> <p> <code>'STRING'</code> - The range key is a string.</p> </li> <li> <p> <code>'NUMBER'</code> - The range key is number.</p> </li> </ul> <p>If you don't specify <code>rangeKeyField</code>, the default value is <code>'STRING'</code>.</p>",
          }),
      )
      .exactOptional(),
    rangeKeyField: z
      .intersection(
        DynamoKeyFieldSchema,
        z
          .any()
          .meta({
            description:
              'The name of the range key (also called the sort key). The <code>rangeKeyField</code> value must match the sort key of the target DynamoDB table. ',
          }),
      )
      .exactOptional(),
    rangeKeyValue: z
      .intersection(
        DynamoKeyValueSchema,
        z.any().meta({ description: 'The value of the range key (also called the sort key).' }),
      )
      .exactOptional(),
    operation: z
      .intersection(
        DynamoOperationSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of operation to perform. You can specify the following values: </p> <ul> <li> <p> <code>'INSERT'</code> - Insert data as a new item into the DynamoDB table. This item uses the specified hash key as a partition key. If you specified a range key, the item uses the range key as a sort key.</p> </li> <li> <p> <code>'UPDATE'</code> - Update an existing item of the DynamoDB table with new data. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.</p> </li> <li> <p> <code>'DELETE'</code> - Delete an existing item of the DynamoDB table. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.</p> </li> </ul> <p>If you don't specify this parameter, AWS IoT Events triggers the <code>'INSERT'</code> operation.</p>",
          }),
      )
      .exactOptional(),
    payloadField: z
      .intersection(
        DynamoKeyFieldSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the DynamoDB column that receives the action payload.</p> <p>If you don't specify this parameter, the name of the DynamoDB column is <code>payload</code>.</p>",
          }),
      )
      .exactOptional(),
    tableName: z.intersection(
      DynamoTableNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the DynamoDB table. The <code>tableName</code> value must match the table name of the target DynamoDB table. ',
        }),
    ),
    payload: PayloadSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>Defines an action to write to the Amazon DynamoDB table that you created. The standard action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBAction</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>hashKeyType</code> parameter can be <code>\'STRING\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>hashKeyField</code> parameter can be <code>$input.GreenhouseInput.name</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>hashKeyValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.GreenhouseInput.temperature * 6 / 5 + 32} in Fahrenheit\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>If the defined payload type is a string, <code>DynamoDBAction</code> writes non-JSON data to the DynamoDB table as binary data. The DynamoDB console displays the data as Base64-encoded text. The value for the <code>payloadField</code> parameter is <code>&lt;payload-field&gt;_raw</code>.</p>',
  })
  .meta({ ref: 'DynamoDBAction' })

export type DynamoDBAction = z.infer<typeof DynamoDBActionSchema>

export const DynamoDBv2ActionSchema = z
  .object({
    tableName: z.intersection(
      DynamoTableNameSchema,
      z.any().meta({ description: 'The name of the DynamoDB table.' }),
    ),
    payload: PayloadSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>Defines an action to write to the Amazon DynamoDB table that you created. The default action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBv2Action</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>tableName</code> parameter can be <code>\'GreenhouseTemperatureTable\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>tableName</code> parameter can be <code>$variable.ddbtableName</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>contentExpression</code> parameter in <code>Payload</code> uses a substitution template. </p> <p> <code>\'{\\"sensorID\\": \\"${$input.GreenhouseInput.sensor_id}\\", \\"temperature\\": \\"${$input.GreenhouseInput.temperature * 9 / 5 + 32}\\"}\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>The value for the <code>type</code> parameter in <code>Payload</code> must be <code>JSON</code>.</p>',
  })
  .meta({ ref: 'DynamoDBv2Action' })

export type DynamoDBv2Action = z.infer<typeof DynamoDBv2ActionSchema>

export const AssetPropertyEntryIdSchema = z.string().meta({ ref: 'AssetPropertyEntryId' })

export type AssetPropertyEntryId = z.infer<typeof AssetPropertyEntryIdSchema>

export const AssetIdSchema = z.string().meta({ ref: 'AssetId' })

export type AssetId = z.infer<typeof AssetIdSchema>

export const AssetPropertyIdSchema = z.string().meta({ ref: 'AssetPropertyId' })

export type AssetPropertyId = z.infer<typeof AssetPropertyIdSchema>

export const AssetPropertyAliasSchema = z.string().meta({ ref: 'AssetPropertyAlias' })

export type AssetPropertyAlias = z.infer<typeof AssetPropertyAliasSchema>

export const AssetPropertyStringValueSchema = z.string().meta({ ref: 'AssetPropertyStringValue' })

export type AssetPropertyStringValue = z.infer<typeof AssetPropertyStringValueSchema>

export const AssetPropertyIntegerValueSchema = z.string().meta({ ref: 'AssetPropertyIntegerValue' })

export type AssetPropertyIntegerValue = z.infer<typeof AssetPropertyIntegerValueSchema>

export const AssetPropertyDoubleValueSchema = z.string().meta({ ref: 'AssetPropertyDoubleValue' })

export type AssetPropertyDoubleValue = z.infer<typeof AssetPropertyDoubleValueSchema>

export const AssetPropertyBooleanValueSchema = z.string().meta({ ref: 'AssetPropertyBooleanValue' })

export type AssetPropertyBooleanValue = z.infer<typeof AssetPropertyBooleanValueSchema>

export const AssetPropertyVariantSchema = z
  .object({
    stringValue: z
      .intersection(
        AssetPropertyStringValueSchema,
        z
          .any()
          .meta({
            description:
              'The asset property value is a string. You must use an expression, and the evaluated result should be a string.',
          }),
      )
      .exactOptional(),
    integerValue: z
      .intersection(
        AssetPropertyIntegerValueSchema,
        z
          .any()
          .meta({
            description:
              'The asset property value is an integer. You must use an expression, and the evaluated result should be an integer.',
          }),
      )
      .exactOptional(),
    doubleValue: z
      .intersection(
        AssetPropertyDoubleValueSchema,
        z
          .any()
          .meta({
            description:
              'The asset property value is a double. You must use an expression, and the evaluated result should be a double.',
          }),
      )
      .exactOptional(),
    booleanValue: z
      .intersection(
        AssetPropertyBooleanValueSchema,
        z
          .any()
          .meta({
            description:
              "The asset property value is a Boolean value that must be <code>'TRUE'</code> or <code>'FALSE'</code>. You must use an expression, and the evaluated result should be a Boolean value.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure that contains an asset property value. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_Variant.html">Variant</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyVariant</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>integerValue</code> parameter can be <code>\'100\'</code>.</p> </li> <li> <p>For references, you must specify either variables or parameters. For example, the value for the <code>booleanValue</code> parameter can be <code>$variable.offline</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates. </p> <p>In the following example, the value for the <code>doubleValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.TemperatureInput.sensorData.temperature * 6 / 5 + 32}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You must specify one of the following value types, depending on the <code>dataType</code> of the specified asset property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetProperty.html">AssetProperty</a> in the <i>AWS IoT SiteWise API Reference</i>.</p>',
  })
  .meta({ ref: 'AssetPropertyVariant' })

export type AssetPropertyVariant = z.infer<typeof AssetPropertyVariantSchema>

export const AssetPropertyTimeInSecondsSchema = z
  .string()
  .meta({ ref: 'AssetPropertyTimeInSeconds' })

export type AssetPropertyTimeInSeconds = z.infer<typeof AssetPropertyTimeInSecondsSchema>

export const AssetPropertyOffsetInNanosSchema = z
  .string()
  .meta({ ref: 'AssetPropertyOffsetInNanos' })

export type AssetPropertyOffsetInNanos = z.infer<typeof AssetPropertyOffsetInNanosSchema>

export const AssetPropertyTimestampSchema = z
  .object({
    timeInSeconds: z.intersection(
      AssetPropertyTimeInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp, in seconds, in the Unix epoch format. The valid range is between 1-31556889864403199.',
        }),
    ),
    offsetInNanos: z
      .intersection(
        AssetPropertyOffsetInNanosSchema,
        z
          .any()
          .meta({
            description:
              'The nanosecond offset converted from <code>timeInSeconds</code>. The valid range is between 0-999999999.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure that contains timestamp information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_TimeInNanos.html">TimeInNanos</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyTimestamp</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>timeInSeconds</code> parameter can be <code>\'1586400675\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>offsetInNanos</code> parameter can be <code>$variable.time</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>timeInSeconds</code> parameter uses a substitution template.</p> <p> <code>\'${$input.TemperatureInput.sensorData.timestamp / 1000}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  })
  .meta({ ref: 'AssetPropertyTimestamp' })

export type AssetPropertyTimestamp = z.infer<typeof AssetPropertyTimestampSchema>

export const AssetPropertyQualitySchema = z.string().meta({ ref: 'AssetPropertyQuality' })

export type AssetPropertyQuality = z.infer<typeof AssetPropertyQualitySchema>

export const AssetPropertyValueSchema = z
  .object({
    value: z
      .intersection(
        AssetPropertyVariantSchema,
        z.any().meta({ description: 'The value to send to an asset property.' }),
      )
      .exactOptional(),
    timestamp: z
      .intersection(
        AssetPropertyTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp associated with the asset property value. The default is the current event time.',
          }),
      )
      .exactOptional(),
    quality: z
      .intersection(
        AssetPropertyQualitySchema,
        z
          .any()
          .meta({
            description:
              "The quality of the asset property value. The value must be <code>'GOOD'</code>, <code>'BAD'</code>, or <code>'UNCERTAIN'</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure that contains value information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetPropertyValue.html">AssetPropertyValue</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyValue</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>quality</code> parameter can be <code>\'GOOD\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>quality</code> parameter can be <code>$input.TemperatureInput.sensorData.quality</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  })
  .meta({ ref: 'AssetPropertyValue' })

export type AssetPropertyValue = z.infer<typeof AssetPropertyValueSchema>

export const IotSiteWiseActionSchema = z
  .object({
    entryId: z
      .intersection(
        AssetPropertyEntryIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for this entry. You can use the entry ID to track which data entry causes an error in case of failure. The default is a new unique identifier.',
          }),
      )
      .exactOptional(),
    assetId: z
      .intersection(
        AssetIdSchema,
        z.any().meta({ description: 'The ID of the asset that has the specified property.' }),
      )
      .exactOptional(),
    propertyId: z
      .intersection(
        AssetPropertyIdSchema,
        z.any().meta({ description: 'The ID of the asset property.' }),
      )
      .exactOptional(),
    propertyAlias: z
      .intersection(
        AssetPropertyAliasSchema,
        z.any().meta({ description: 'The alias of the asset property.' }),
      )
      .exactOptional(),
    propertyValue: z
      .intersection(
        AssetPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value to send to the asset property. This value contains timestamp, quality, and value (TQV) information. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Sends information about the detector model instance and the event that triggered the action to a specified asset property in AWS IoT SiteWise.</p> <p>You must use expressions for all parameters in <code>IotSiteWiseAction</code>. The expressions accept literals, operators, functions, references, and substitutions templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>propertyAlias</code> parameter can be <code>\'/company/windfarm/3/turbine/7/temperature\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>assetId</code> parameter can be <code>$input.TurbineInput.assetId1</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>propertyAlias</code> parameter uses a substitution template. </p> <p> <code>\'company/windfarm/${$input.TemperatureInput.sensorData.windfarmID}/turbine/ ${$input.TemperatureInput.sensorData.turbineID}/temperature\'</code> </p> </li> </ul> <p>You must specify either <code>propertyAlias</code> or both <code>assetId</code> and <code>propertyId</code> to identify the target asset property in AWS IoT SiteWise.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  })
  .meta({ ref: 'IotSiteWiseAction' })

export type IotSiteWiseAction = z.infer<typeof IotSiteWiseActionSchema>

export const AlarmActionSchema = z
  .object({
    sns: SNSTopicPublishActionSchema.exactOptional(),
    iotTopicPublish: IotTopicPublishActionSchema.exactOptional(),
    lambda: LambdaActionSchema.exactOptional(),
    iotEvents: IotEventsActionSchema.exactOptional(),
    sqs: SqsActionSchema.exactOptional(),
    firehose: FirehoseActionSchema.exactOptional(),
    dynamoDB: DynamoDBActionSchema.exactOptional(),
    dynamoDBv2: DynamoDBv2ActionSchema.exactOptional(),
    iotSiteWise: IotSiteWiseActionSchema.exactOptional(),
  })
  .meta({
    description:
      'Specifies one of the following actions to receive notifications when the alarm state changes.',
  })
  .meta({ ref: 'AlarmAction' })

export type AlarmAction = z.infer<typeof AlarmActionSchema>

export const AlarmActionsSchema = z.array(AlarmActionSchema).meta({ ref: 'AlarmActions' })

export type AlarmActions = z.infer<typeof AlarmActionsSchema>

export const DisabledOnInitializationSchema = z.boolean().meta({ ref: 'DisabledOnInitialization' })

export type DisabledOnInitialization = z.infer<typeof DisabledOnInitializationSchema>

export const InitializationConfigurationSchema = z
  .object({
    disabledOnInitialization: z.intersection(
      DisabledOnInitializationSchema,
      z
        .any()
        .meta({
          description:
            'The value must be <code>TRUE</code> or <code>FALSE</code>. If <code>FALSE</code>, all alarm instances created based on the alarm model are activated. The default value is <code>TRUE</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
  })
  .meta({ ref: 'InitializationConfiguration' })

export type InitializationConfiguration = z.infer<typeof InitializationConfigurationSchema>

export const AcknowledgeFlowEnabledSchema = z.boolean().meta({ ref: 'AcknowledgeFlowEnabled' })

export type AcknowledgeFlowEnabled = z.infer<typeof AcknowledgeFlowEnabledSchema>

export const AcknowledgeFlowSchema = z
  .object({
    enabled: z.intersection(
      AcknowledgeFlowEnabledSchema,
      z
        .any()
        .meta({
          description:
            "The value must be <code>TRUE</code> or <code>FALSE</code>. If <code>TRUE</code>, you receive a notification when the alarm state changes. You must choose to acknowledge the notification before the alarm state can return to <code>NORMAL</code>. If <code>FALSE</code>, you won't receive notifications. The alarm automatically changes to the <code>NORMAL</code> state when the input property value returns to the specified range.",
        }),
    ),
  })
  .meta({ description: 'Specifies whether to get notified for alarm state changes.' })
  .meta({ ref: 'AcknowledgeFlow' })

export type AcknowledgeFlow = z.infer<typeof AcknowledgeFlowSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ResourceInUseExceptionSchema = z.any().meta({ ref: 'ResourceInUseException' })

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceAlreadyExistsException' })

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InternalFailureExceptionSchema = z.any().meta({ ref: 'InternalFailureException' })

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const DetectorModelNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'DetectorModelName' })

export type DetectorModelName = z.infer<typeof DetectorModelNameSchema>

export const DetectorModelVersionSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ ref: 'DetectorModelVersion' })

export type DetectorModelVersion = z.infer<typeof DetectorModelVersionSchema>

export const DetectorModelDescriptionSchema = z
  .string()
  .max(128)
  .meta({ ref: 'DetectorModelDescription' })

export type DetectorModelDescription = z.infer<typeof DetectorModelDescriptionSchema>

export const DetectorModelArnSchema = z.string().meta({ ref: 'DetectorModelArn' })

export type DetectorModelArn = z.infer<typeof DetectorModelArnSchema>

export const DetectorModelVersionStatusSchema = z
  .enum(['ACTIVE', 'ACTIVATING', 'INACTIVE', 'DEPRECATED', 'DRAFT', 'PAUSED', 'FAILED'])
  .meta({ ref: 'DetectorModelVersionStatus' })

export type DetectorModelVersionStatus = z.infer<typeof DetectorModelVersionStatusSchema>

export const AttributeJsonPathSchema = z
  .string()
  .regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
  .min(1)
  .max(128)
  .meta({ ref: 'AttributeJsonPath' })

export type AttributeJsonPath = z.infer<typeof AttributeJsonPathSchema>

export const EvaluationMethodSchema = z.enum(['BATCH', 'SERIAL']).meta({ ref: 'EvaluationMethod' })

export type EvaluationMethod = z.infer<typeof EvaluationMethodSchema>

export const DetectorModelConfigurationSchema = z
  .object({
    detectorModelName: z
      .intersection(
        DetectorModelNameSchema,
        z.any().meta({ description: 'The name of the detector model.' }),
      )
      .exactOptional(),
    detectorModelVersion: z
      .intersection(
        DetectorModelVersionSchema,
        z.any().meta({ description: 'The version of the detector model.' }),
      )
      .exactOptional(),
    detectorModelDescription: z
      .intersection(
        DetectorModelDescriptionSchema,
        z.any().meta({ description: 'A brief description of the detector model.' }),
      )
      .exactOptional(),
    detectorModelArn: z
      .intersection(
        DetectorModelArnSchema,
        z.any().meta({ description: 'The ARN of the detector model.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector model was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector model was last updated.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DetectorModelVersionStatusSchema,
        z.any().meta({ description: 'The status of the detector model.' }),
      )
      .exactOptional(),
    key: z
      .intersection(
        AttributeJsonPathSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value used to identify a detector instance. When a device or system sends input, a new detector instance with a unique key value is created. AWS IoT Events can continue to route input to its corresponding detector instance based on this identifying information. </p> <p>This parameter uses a JSON-path expression to select the attribute-value pair in the message payload that is used for identification. To route the message to the correct detector instance, the device must send a message payload that contains the same attribute-value.</p>',
          }),
      )
      .exactOptional(),
    evaluationMethod: z
      .intersection(
        EvaluationMethodSchema,
        z
          .any()
          .meta({
            description:
              'Information about the order in which events are evaluated and how actions are executed. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about how the detector model is configured.' })
  .meta({ ref: 'DetectorModelConfiguration' })

export type DetectorModelConfiguration = z.infer<typeof DetectorModelConfigurationSchema>

export const CreateDetectorModelResponseSchema = z
  .object({
    detectorModelConfiguration: z
      .intersection(
        DetectorModelConfigurationSchema,
        z.any().meta({ description: 'Information about how the detector model is configured.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDetectorModelResponse' })

export type CreateDetectorModelResponse = z.infer<typeof CreateDetectorModelResponseSchema>

export const StateNameSchema = z.string().min(1).max(128).meta({ ref: 'StateName' })

export type StateName = z.infer<typeof StateNameSchema>

export const EventNameSchema = z.string().max(128).meta({ ref: 'EventName' })

export type EventName = z.infer<typeof EventNameSchema>

export const ConditionSchema = z.string().max(512).meta({ ref: 'Condition' })

export type Condition = z.infer<typeof ConditionSchema>

export const VariableNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .min(1)
  .max(128)
  .meta({ ref: 'VariableName' })

export type VariableName = z.infer<typeof VariableNameSchema>

export const VariableValueSchema = z.string().min(1).max(1024).meta({ ref: 'VariableValue' })

export type VariableValue = z.infer<typeof VariableValueSchema>

export const SetVariableActionSchema = z
  .object({
    variableName: z.intersection(
      VariableNameSchema,
      z.any().meta({ description: 'The name of the variable.' }),
    ),
    value: z.intersection(
      VariableValueSchema,
      z.any().meta({ description: 'The new value of the variable.' }),
    ),
  })
  .meta({ description: 'Information about the variable and its new value.' })
  .meta({ ref: 'SetVariableAction' })

export type SetVariableAction = z.infer<typeof SetVariableActionSchema>

export const TimerNameSchema = z.string().min(1).max(128).meta({ ref: 'TimerName' })

export type TimerName = z.infer<typeof TimerNameSchema>

export const SecondsSchema = z.int().min(1).max(31622400).meta({ ref: 'Seconds' })

export type Seconds = z.infer<typeof SecondsSchema>

export const SetTimerActionSchema = z
  .object({
    timerName: z.intersection(
      TimerNameSchema,
      z.any().meta({ description: 'The name of the timer.' }),
    ),
    seconds: z
      .intersection(
        SecondsSchema,
        z
          .any()
          .meta({
            description:
              'The number of seconds until the timer expires. The minimum value is 60 seconds to ensure accuracy. The maximum value is 31622400 seconds. seconds is deprecated. You can use durationExpression for SetTimerAction. The value of seconds can be used as a string expression for durationExpression.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    durationExpression: z
      .intersection(
        VariableValueSchema,
        z
          .any()
          .meta({
            description:
              'The duration of the timer, in seconds. You can use a string expression that includes numbers, variables (<code>$variable.&lt;variable-name&gt;</code>), and input values (<code>$input.&lt;input-name&gt;.&lt;path-to-datum&gt;</code>) as the duration. The range of the duration is 1-31622400 seconds. To ensure accuracy, the minimum duration is 60 seconds. The evaluated result of the duration is rounded down to the nearest whole number. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to set the timer.' })
  .meta({ ref: 'SetTimerAction' })

export type SetTimerAction = z.infer<typeof SetTimerActionSchema>

export const ClearTimerActionSchema = z
  .object({
    timerName: z.intersection(
      TimerNameSchema,
      z.any().meta({ description: 'The name of the timer to clear.' }),
    ),
  })
  .meta({ description: 'Information needed to clear the timer.' })
  .meta({ ref: 'ClearTimerAction' })

export type ClearTimerAction = z.infer<typeof ClearTimerActionSchema>

export const ResetTimerActionSchema = z
  .object({
    timerName: z.intersection(
      TimerNameSchema,
      z.any().meta({ description: 'The name of the timer to reset.' }),
    ),
  })
  .meta({
    description:
      "Information required to reset the timer. The timer is reset to the previously evaluated result of the duration. The duration expression isn't reevaluated when you reset the timer.",
  })
  .meta({ ref: 'ResetTimerAction' })

export type ResetTimerAction = z.infer<typeof ResetTimerActionSchema>

export const ActionSchema = z
  .object({
    setVariable: z
      .intersection(
        SetVariableActionSchema,
        z.any().meta({ description: 'Sets a variable to a specified value.' }),
      )
      .exactOptional(),
    sns: z
      .intersection(
        SNSTopicPublishActionSchema,
        z.any().meta({ description: 'Sends an Amazon SNS message.' }),
      )
      .exactOptional(),
    iotTopicPublish: z
      .intersection(
        IotTopicPublishActionSchema,
        z
          .any()
          .meta({
            description:
              'Publishes an MQTT message with the given topic to the AWS IoT message broker.',
          }),
      )
      .exactOptional(),
    setTimer: z
      .intersection(
        SetTimerActionSchema,
        z.any().meta({ description: 'Information needed to set the timer.' }),
      )
      .exactOptional(),
    clearTimer: z
      .intersection(
        ClearTimerActionSchema,
        z.any().meta({ description: 'Information needed to clear the timer.' }),
      )
      .exactOptional(),
    resetTimer: z
      .intersection(
        ResetTimerActionSchema,
        z.any().meta({ description: 'Information needed to reset the timer.' }),
      )
      .exactOptional(),
    lambda: z
      .intersection(
        LambdaActionSchema,
        z
          .any()
          .meta({
            description:
              'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
          }),
      )
      .exactOptional(),
    iotEvents: z
      .intersection(
        IotEventsActionSchema,
        z
          .any()
          .meta({
            description:
              'Sends AWS IoT Events input, which passes information about the detector model instance and the event that triggered the action.',
          }),
      )
      .exactOptional(),
    sqs: z
      .intersection(
        SqsActionSchema,
        z
          .any()
          .meta({
            description:
              'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
          }),
      )
      .exactOptional(),
    firehose: z
      .intersection(
        FirehoseActionSchema,
        z
          .any()
          .meta({
            description:
              'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
          }),
      )
      .exactOptional(),
    dynamoDB: z
      .intersection(
        DynamoDBActionSchema,
        z
          .any()
          .meta({
            description:
              'Writes to the DynamoDB table that you created. The default action payload contains all attribute-value pairs that have the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-event-actions.html">Actions</a> in <i>AWS IoT Events Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    dynamoDBv2: z
      .intersection(
        DynamoDBv2ActionSchema,
        z
          .any()
          .meta({
            description:
              'Writes to the DynamoDB table that you created. The default action payload contains all attribute-value pairs that have the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-event-actions.html">Actions</a> in <i>AWS IoT Events Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    iotSiteWise: z
      .intersection(
        IotSiteWiseActionSchema,
        z
          .any()
          .meta({
            description:
              'Sends information about the detector model instance and the event that triggered the action to an asset property in AWS IoT SiteWise .',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An action to be performed when the <code>condition</code> is TRUE.' })
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const ActionsSchema = z.array(ActionSchema).meta({ ref: 'Actions' })

export type Actions = z.infer<typeof ActionsSchema>

export const EventSchema = z
  .object({
    eventName: z.intersection(
      EventNameSchema,
      z.any().meta({ description: 'The name of the event.' }),
    ),
    condition: z
      .intersection(
        ConditionSchema,
        z
          .any()
          .meta({
            description:
              'Optional. The Boolean expression that, when TRUE, causes the <code>actions</code> to be performed. If not present, the actions are performed (=TRUE). If the expression result is not a Boolean value, the actions are not performed (=FALSE).',
          }),
      )
      .exactOptional(),
    actions: z
      .intersection(ActionsSchema, z.any().meta({ description: 'The actions to be performed.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the <code>actions</code> to be performed when the <code>condition</code> evaluates to TRUE.',
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const EventsSchema = z.array(EventSchema).meta({ ref: 'Events' })

export type Events = z.infer<typeof EventsSchema>

export const TransitionEventSchema = z
  .object({
    eventName: z.intersection(
      EventNameSchema,
      z.any().meta({ description: 'The name of the transition event.' }),
    ),
    condition: z.intersection(
      ConditionSchema,
      z
        .any()
        .meta({
          description:
            'Required. A Boolean expression that when TRUE causes the actions to be performed and the <code>nextState</code> to be entered.',
        }),
    ),
    actions: z
      .intersection(ActionsSchema, z.any().meta({ description: 'The actions to be performed.' }))
      .exactOptional(),
    nextState: z.intersection(
      StateNameSchema,
      z.any().meta({ description: 'The next state to enter.' }),
    ),
  })
  .meta({
    description:
      'Specifies the actions performed and the next state entered when a <code>condition</code> evaluates to TRUE.',
  })
  .meta({ ref: 'TransitionEvent' })

export type TransitionEvent = z.infer<typeof TransitionEventSchema>

export const TransitionEventsSchema = z
  .array(TransitionEventSchema)
  .meta({ ref: 'TransitionEvents' })

export type TransitionEvents = z.infer<typeof TransitionEventsSchema>

export const OnInputLifecycleSchema = z
  .object({
    events: z
      .intersection(
        EventsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the actions performed when the <code>condition</code> evaluates to TRUE.',
          }),
      )
      .exactOptional(),
    transitionEvents: z
      .intersection(
        TransitionEventsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the actions performed, and the next state entered, when a <code>condition</code> evaluates to TRUE.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the actions performed when the <code>condition</code> evaluates to TRUE.',
  })
  .meta({ ref: 'OnInputLifecycle' })

export type OnInputLifecycle = z.infer<typeof OnInputLifecycleSchema>

export const OnEnterLifecycleSchema = z
  .object({
    events: z
      .intersection(
        EventsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the actions that are performed when the state is entered and the <code>condition</code> is <code>TRUE</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
  })
  .meta({ ref: 'OnEnterLifecycle' })

export type OnEnterLifecycle = z.infer<typeof OnEnterLifecycleSchema>

export const OnExitLifecycleSchema = z
  .object({
    events: z
      .intersection(
        EventsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code>actions</code> that are performed when the state is exited and the <code>condition</code> is <code>TRUE</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
  })
  .meta({ ref: 'OnExitLifecycle' })

export type OnExitLifecycle = z.infer<typeof OnExitLifecycleSchema>

export const StateSchema = z
  .object({
    stateName: z.intersection(
      StateNameSchema,
      z.any().meta({ description: 'The name of the state.' }),
    ),
    onInput: z
      .intersection(
        OnInputLifecycleSchema,
        z
          .any()
          .meta({
            description:
              'When an input is received and the <code>condition</code> is TRUE, perform the specified <code>actions</code>.',
          }),
      )
      .exactOptional(),
    onEnter: z
      .intersection(
        OnEnterLifecycleSchema,
        z
          .any()
          .meta({
            description:
              'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
          }),
      )
      .exactOptional(),
    onExit: z
      .intersection(
        OnExitLifecycleSchema,
        z
          .any()
          .meta({
            description:
              'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information that defines a state of a detector.' })
  .meta({ ref: 'State' })

export type State = z.infer<typeof StateSchema>

export const StatesSchema = z.array(StateSchema).min(1).meta({ ref: 'States' })

export type States = z.infer<typeof StatesSchema>

export const InputDescriptionSchema = z.string().max(128).meta({ ref: 'InputDescription' })

export type InputDescription = z.infer<typeof InputDescriptionSchema>

export const InputArnSchema = z.string().meta({ ref: 'InputArn' })

export type InputArn = z.infer<typeof InputArnSchema>

export const InputStatusSchema = z
  .enum(['CREATING', 'UPDATING', 'ACTIVE', 'DELETING'])
  .meta({ ref: 'InputStatus' })

export type InputStatus = z.infer<typeof InputStatusSchema>

export const InputConfigurationSchema = z
  .object({
    inputName: z.intersection(
      InputNameSchema,
      z.any().meta({ description: 'The name of the input.' }),
    ),
    inputDescription: z
      .intersection(
        InputDescriptionSchema,
        z.any().meta({ description: 'A brief description of the input.' }),
      )
      .exactOptional(),
    inputArn: z.intersection(
      InputArnSchema,
      z.any().meta({ description: 'The ARN of the input.' }),
    ),
    creationTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time the input was created.' }),
    ),
    lastUpdateTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The last time the input was updated.' }),
    ),
    status: z.intersection(
      InputStatusSchema,
      z.any().meta({ description: 'The status of the input.' }),
    ),
  })
  .meta({ description: 'Information about the configuration of an input.' })
  .meta({ ref: 'InputConfiguration' })

export type InputConfiguration = z.infer<typeof InputConfigurationSchema>

export const CreateInputResponseSchema = z
  .object({
    inputConfiguration: z
      .intersection(
        InputConfigurationSchema,
        z.any().meta({ description: 'Information about the configuration of the input.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateInputResponse' })

export type CreateInputResponse = z.infer<typeof CreateInputResponseSchema>

export const AttributeSchema = z
  .object({
    jsonPath: z.intersection(
      AttributeJsonPathSchema,
      z
        .any()
        .meta({
          description:
            '<p>An expression that specifies an attribute-value pair in a JSON structure. Use this to specify an attribute from the JSON payload that is made available by the input. Inputs are derived from messages sent to AWS IoT Events (<code>BatchPutMessage</code>). Each such message contains a JSON payload. The attribute (and its paired value) specified here are available for use in the <code>condition</code> expressions used by detectors. </p> <p>Syntax: <code>&lt;field-name&gt;.&lt;field-name&gt;...</code> </p>',
        }),
    ),
  })
  .meta({
    description:
      'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload. Those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors. ',
  })
  .meta({ ref: 'Attribute' })

export type Attribute = z.infer<typeof AttributeSchema>

export const AttributesSchema = z.array(AttributeSchema).min(1).max(200).meta({ ref: 'Attributes' })

export type Attributes = z.infer<typeof AttributesSchema>

export const DeleteAlarmModelResponseSchema = z.object({}).meta({ ref: 'DeleteAlarmModelResponse' })

export type DeleteAlarmModelResponse = z.infer<typeof DeleteAlarmModelResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DeleteDetectorModelResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteDetectorModelResponse' })

export type DeleteDetectorModelResponse = z.infer<typeof DeleteDetectorModelResponseSchema>

export const DeleteInputResponseSchema = z.object({}).meta({ ref: 'DeleteInputResponse' })

export type DeleteInputResponse = z.infer<typeof DeleteInputResponseSchema>

export const StatusMessageSchema = z.string().meta({ ref: 'StatusMessage' })

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const AlarmModelNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'AlarmModelName' })

export type AlarmModelName = z.infer<typeof AlarmModelNameSchema>

export const AlarmModelDescriptionSchema = z
  .string()
  .max(128)
  .meta({ ref: 'AlarmModelDescription' })

export type AlarmModelDescription = z.infer<typeof AlarmModelDescriptionSchema>

export const SeveritySchema = z.int().min(0).max(2147483647).meta({ ref: 'Severity' })

export type Severity = z.infer<typeof SeveritySchema>

export const AlarmRuleSchema = z
  .object({
    simpleRule: z
      .intersection(
        SimpleRuleSchema,
        z
          .any()
          .meta({
            description:
              'A rule that compares an input property value to a threshold value with a comparison operator.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines when your alarm is invoked.' })
  .meta({ ref: 'AlarmRule' })

export type AlarmRule = z.infer<typeof AlarmRuleSchema>

export const AlarmNotificationSchema = z
  .object({
    notificationActions: z
      .intersection(
        NotificationActionsSchema,
        z
          .any()
          .meta({
            description:
              'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about one or more notification actions.' })
  .meta({ ref: 'AlarmNotification' })

export type AlarmNotification = z.infer<typeof AlarmNotificationSchema>

export const AlarmEventActionsSchema = z
  .object({
    alarmActions: z
      .intersection(
        AlarmActionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies one or more supported actions to receive notifications when the alarm state changes.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about one or more alarm actions.' })
  .meta({ ref: 'AlarmEventActions' })

export type AlarmEventActions = z.infer<typeof AlarmEventActionsSchema>

export const AlarmCapabilitiesSchema = z
  .object({
    initializationConfiguration: z
      .intersection(
        InitializationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
          }),
      )
      .exactOptional(),
    acknowledgeFlow: z
      .intersection(
        AcknowledgeFlowSchema,
        z.any().meta({ description: 'Specifies whether to get notified for alarm state changes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of alarm state changes.' })
  .meta({ ref: 'AlarmCapabilities' })

export type AlarmCapabilities = z.infer<typeof AlarmCapabilitiesSchema>

export const DescribeAlarmModelResponseSchema = z
  .object({
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time the alarm model was created, in the Unix epoch format.' }),
      )
      .exactOptional(),
    alarmModelArn: z
      .intersection(
        AlarmModelArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    alarmModelVersion: z
      .intersection(
        AlarmModelVersionSchema,
        z.any().meta({ description: 'The version of the alarm model.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time the alarm model was last updated, in the Unix epoch format.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AlarmModelVersionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({ description: ' Contains information about the status of the alarm model. ' }),
      )
      .exactOptional(),
    alarmModelName: z
      .intersection(
        AlarmModelNameSchema,
        z.any().meta({ description: 'The name of the alarm model.' }),
      )
      .exactOptional(),
    alarmModelDescription: z
      .intersection(
        AlarmModelDescriptionSchema,
        z.any().meta({ description: 'The description of the alarm model.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        AttributeJsonPathSchema,
        z
          .any()
          .meta({
            description:
              'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          }),
      )
      .exactOptional(),
    severity: z
      .intersection(
        SeveritySchema,
        z
          .any()
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          }),
      )
      .exactOptional(),
    alarmRule: z
      .intersection(
        AlarmRuleSchema,
        z.any().meta({ description: 'Defines when your alarm is invoked.' }),
      )
      .exactOptional(),
    alarmNotification: z
      .intersection(
        AlarmNotificationSchema,
        z
          .any()
          .meta({ description: 'Contains information about one or more notification actions.' }),
      )
      .exactOptional(),
    alarmEventActions: z
      .intersection(
        AlarmEventActionsSchema,
        z.any().meta({ description: 'Contains information about one or more alarm actions.' }),
      )
      .exactOptional(),
    alarmCapabilities: z
      .intersection(
        AlarmCapabilitiesSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of alarm state changes.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAlarmModelResponse' })

export type DescribeAlarmModelResponse = z.infer<typeof DescribeAlarmModelResponseSchema>

export const DetectorModelDefinitionSchema = z
  .object({
    states: z.intersection(
      StatesSchema,
      z.any().meta({ description: 'Information about the states of the detector.' }),
    ),
    initialStateName: z.intersection(
      StateNameSchema,
      z
        .any()
        .meta({
          description: 'The state that is entered at the creation of each detector (instance).',
        }),
    ),
  })
  .meta({ description: 'Information that defines how a detector operates.' })
  .meta({ ref: 'DetectorModelDefinition' })

export type DetectorModelDefinition = z.infer<typeof DetectorModelDefinitionSchema>

export const DetectorModelSchema = z
  .object({
    detectorModelDefinition: z
      .intersection(
        DetectorModelDefinitionSchema,
        z.any().meta({ description: 'Information that defines how a detector operates.' }),
      )
      .exactOptional(),
    detectorModelConfiguration: z
      .intersection(
        DetectorModelConfigurationSchema,
        z.any().meta({ description: 'Information about how the detector is configured.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the detector model.' })
  .meta({ ref: 'DetectorModel' })

export type DetectorModel = z.infer<typeof DetectorModelSchema>

export const DescribeDetectorModelResponseSchema = z
  .object({
    detectorModel: z
      .intersection(
        DetectorModelSchema,
        z.any().meta({ description: 'Information about the detector model.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDetectorModelResponse' })

export type DescribeDetectorModelResponse = z.infer<typeof DescribeDetectorModelResponseSchema>

export const AnalysisStatusSchema = z
  .enum(['RUNNING', 'COMPLETE', 'FAILED'])
  .meta({ ref: 'AnalysisStatus' })

export type AnalysisStatus = z.infer<typeof AnalysisStatusSchema>

export const DescribeDetectorModelAnalysisResponseSchema = z
  .object({
    status: z
      .intersection(
        AnalysisStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the analysis activity. The status can be one of the following values:</p> <ul> <li> <p> <code>RUNNING</code> - AWS IoT Events is analyzing your detector model. This process can take several minutes to complete.</p> </li> <li> <p> <code>COMPLETE</code> - AWS IoT Events finished analyzing your detector model.</p> </li> <li> <p> <code>FAILED</code> - AWS IoT Events couldn't analyze your detector model. Try again later.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDetectorModelAnalysisResponse' })

export type DescribeDetectorModelAnalysisResponse = z.infer<
  typeof DescribeDetectorModelAnalysisResponseSchema
>

export const InputDefinitionSchema = z
  .object({
    attributes: z.intersection(
      AttributesSchema,
      z
        .any()
        .meta({
          description:
            'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
        }),
    ),
  })
  .meta({ description: 'The definition of the input.' })
  .meta({ ref: 'InputDefinition' })

export type InputDefinition = z.infer<typeof InputDefinitionSchema>

export const InputSchema = z
  .object({
    inputConfiguration: z
      .intersection(
        InputConfigurationSchema,
        z.any().meta({ description: 'Information about the configuration of an input.' }),
      )
      .exactOptional(),
    inputDefinition: z
      .intersection(
        InputDefinitionSchema,
        z.any().meta({ description: 'The definition of the input.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the input.' })
  .meta({ ref: 'Input' })

export type Input = z.infer<typeof InputSchema>

export const DescribeInputResponseSchema = z
  .object({
    input: z
      .intersection(InputSchema, z.any().meta({ description: 'Information about the input.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeInputResponse' })

export type DescribeInputResponse = z.infer<typeof DescribeInputResponseSchema>

export const LoggingLevelSchema = z.enum(['ERROR', 'INFO', 'DEBUG']).meta({ ref: 'LoggingLevel' })

export type LoggingLevel = z.infer<typeof LoggingLevelSchema>

export const LoggingEnabledSchema = z.boolean().meta({ ref: 'LoggingEnabled' })

export type LoggingEnabled = z.infer<typeof LoggingEnabledSchema>

export const KeyValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-_:]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'KeyValue' })

export type KeyValue = z.infer<typeof KeyValueSchema>

export const DetectorDebugOptionSchema = z
  .object({
    detectorModelName: z.intersection(
      DetectorModelNameSchema,
      z.any().meta({ description: 'The name of the detector model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the input attribute key used to create the detector (the instance of the detector model).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The detector model and the specific detectors (instances) for which the logging level is given.',
  })
  .meta({ ref: 'DetectorDebugOption' })

export type DetectorDebugOption = z.infer<typeof DetectorDebugOptionSchema>

export const DetectorDebugOptionsSchema = z
  .array(DetectorDebugOptionSchema)
  .min(1)
  .meta({ ref: 'DetectorDebugOptions' })

export type DetectorDebugOptions = z.infer<typeof DetectorDebugOptionsSchema>

export const LoggingOptionsSchema = z
  .object({
    roleArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
        }),
    ),
    level: z.intersection(LoggingLevelSchema, z.any().meta({ description: 'The logging level.' })),
    enabled: z.intersection(
      LoggingEnabledSchema,
      z.any().meta({ description: 'If TRUE, logging is enabled for AWS IoT Events.' }),
    ),
    detectorDebugOptions: z
      .intersection(
        DetectorDebugOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The values of the AWS IoT Events logging options.' })
  .meta({ ref: 'LoggingOptions' })

export type LoggingOptions = z.infer<typeof LoggingOptionsSchema>

export const DescribeLoggingOptionsResponseSchema = z
  .object({
    loggingOptions: z
      .intersection(
        LoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The current settings of the AWS IoT Events logging options.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeLoggingOptionsResponse' })

export type DescribeLoggingOptionsResponse = z.infer<typeof DescribeLoggingOptionsResponseSchema>

export const UnsupportedOperationExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedOperationException' })

export type UnsupportedOperationException = z.infer<typeof UnsupportedOperationExceptionSchema>

export const AnalysisTypeSchema = z.string().meta({ ref: 'AnalysisType' })

export type AnalysisType = z.infer<typeof AnalysisTypeSchema>

export const AnalysisResultLevelSchema = z
  .enum(['INFO', 'WARNING', 'ERROR'])
  .meta({ ref: 'AnalysisResultLevel' })

export type AnalysisResultLevel = z.infer<typeof AnalysisResultLevelSchema>

export const AnalysisMessageSchema = z.string().meta({ ref: 'AnalysisMessage' })

export type AnalysisMessage = z.infer<typeof AnalysisMessageSchema>

export const AnalysisResultLocationPathSchema = z
  .string()
  .meta({ ref: 'AnalysisResultLocationPath' })

export type AnalysisResultLocationPath = z.infer<typeof AnalysisResultLocationPathSchema>

export const AnalysisResultLocationSchema = z
  .object({
    path: z
      .intersection(
        AnalysisResultLocationPathSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://github.com/json-path/JsonPath">JsonPath</a> expression that identifies the error field in your detector model.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information that you can use to locate the field in your detector model that the analysis result references.',
  })
  .meta({ ref: 'AnalysisResultLocation' })

export type AnalysisResultLocation = z.infer<typeof AnalysisResultLocationSchema>

export const AnalysisResultLocationsSchema = z
  .array(AnalysisResultLocationSchema)
  .meta({ ref: 'AnalysisResultLocations' })

export type AnalysisResultLocations = z.infer<typeof AnalysisResultLocationsSchema>

export const AnalysisResultSchema = z
  .object({
    type: z
      .intersection(
        AnalysisTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the analysis result. Analyses fall into the following types based on the validators used to generate the analysis result:</p> <ul> <li> <p> <code>supported-actions</code> - You must specify AWS IoT Events supported actions that work with other AWS services in a supported AWS Region.</p> </li> <li> <p> <code>service-limits</code> - Resources or API operations can\'t exceed service quotas (also known as limits). Update your detector model or request a quota increase.</p> </li> <li> <p> <code>structure</code> - The detector model must follow a structure that AWS IoT Events supports. </p> </li> <li> <p> <code>expression-syntax</code> - Your expression must follow the required syntax.</p> </li> <li> <p> <code>data-type</code> - Data types referenced in the detector model must be compatible.</p> </li> <li> <p> <code>referenced-data</code> - You must define the data referenced in your detector model before you can use the data.</p> </li> <li> <p> <code>referenced-resource</code> - Resources that the detector model uses must be available.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-analyze-api.html">Running detector model analyses</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    level: z
      .intersection(
        AnalysisResultLevelSchema,
        z
          .any()
          .meta({
            description:
              "<p>The severity level of the analysis result. Based on the severity level, analysis results fall into three general categories:</p> <ul> <li> <p> <code>INFO</code> - An information result tells you about a significant field in your detector model. This type of result usually doesn't require immediate action.</p> </li> <li> <p> <code>WARNING</code> - A warning result draws special attention to fields that might cause issues for your detector model. We recommend that you review warnings and take necessary actions before you use your detector model in production environments. Otherwise, the detector model might not work as expected.</p> </li> <li> <p> <code>ERROR</code> - An error result notifies you about a problem found in your detector model. You must fix all errors before you can publish your detector model.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        AnalysisMessageSchema,
        z.any().meta({ description: 'Contains additional information about the analysis result.' }),
      )
      .exactOptional(),
    locations: z
      .intersection(
        AnalysisResultLocationsSchema,
        z
          .any()
          .meta({
            description:
              'Contains one or more locations that you can use to locate the fields in your detector model that the analysis result references.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the result of the analysis.' })
  .meta({ ref: 'AnalysisResult' })

export type AnalysisResult = z.infer<typeof AnalysisResultSchema>

export const AnalysisResultsSchema = z.array(AnalysisResultSchema).meta({ ref: 'AnalysisResults' })

export type AnalysisResults = z.infer<typeof AnalysisResultsSchema>

export const NextTokenSchema = z.string().meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetDetectorModelAnalysisResultsResponseSchema = z
  .object({
    analysisResults: z
      .intersection(
        AnalysisResultsSchema,
        z.any().meta({ description: 'Contains information about one or more analysis results.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDetectorModelAnalysisResultsResponse' })

export type GetDetectorModelAnalysisResultsResponse = z.infer<
  typeof GetDetectorModelAnalysisResultsResponseSchema
>

export const AlarmModelVersionSummarySchema = z
  .object({
    alarmModelName: z
      .intersection(
        AlarmModelNameSchema,
        z.any().meta({ description: 'The name of the alarm model.' }),
      )
      .exactOptional(),
    alarmModelArn: z
      .intersection(
        AlarmModelArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    alarmModelVersion: z
      .intersection(
        AlarmModelVersionSchema,
        z.any().meta({ description: 'The version of the alarm model.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time the alarm model was created, in the Unix epoch format.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time the alarm model was last updated, in the Unix epoch format.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AlarmModelVersionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({
            description: ' Contains information about the status of the alarm model version. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a summary of an alarm model version.' })
  .meta({ ref: 'AlarmModelVersionSummary' })

export type AlarmModelVersionSummary = z.infer<typeof AlarmModelVersionSummarySchema>

export const AlarmModelVersionSummariesSchema = z
  .array(AlarmModelVersionSummarySchema)
  .meta({ ref: 'AlarmModelVersionSummaries' })

export type AlarmModelVersionSummaries = z.infer<typeof AlarmModelVersionSummariesSchema>

export const ListAlarmModelVersionsResponseSchema = z
  .object({
    alarmModelVersionSummaries: z
      .intersection(
        AlarmModelVersionSummariesSchema,
        z.any().meta({ description: 'A list that summarizes each alarm model version.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAlarmModelVersionsResponse' })

export type ListAlarmModelVersionsResponse = z.infer<typeof ListAlarmModelVersionsResponseSchema>

export const AlarmModelSummarySchema = z
  .object({
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time the alarm model was created, in the Unix epoch format.' }),
      )
      .exactOptional(),
    alarmModelDescription: z
      .intersection(
        AlarmModelDescriptionSchema,
        z.any().meta({ description: 'The description of the alarm model.' }),
      )
      .exactOptional(),
    alarmModelName: z
      .intersection(
        AlarmModelNameSchema,
        z.any().meta({ description: 'The name of the alarm model.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a summary of an alarm model.' })
  .meta({ ref: 'AlarmModelSummary' })

export type AlarmModelSummary = z.infer<typeof AlarmModelSummarySchema>

export const AlarmModelSummariesSchema = z
  .array(AlarmModelSummarySchema)
  .meta({ ref: 'AlarmModelSummaries' })

export type AlarmModelSummaries = z.infer<typeof AlarmModelSummariesSchema>

export const ListAlarmModelsResponseSchema = z
  .object({
    alarmModelSummaries: z
      .intersection(
        AlarmModelSummariesSchema,
        z.any().meta({ description: 'A list that summarizes each alarm model.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAlarmModelsResponse' })

export type ListAlarmModelsResponse = z.infer<typeof ListAlarmModelsResponseSchema>

export const DetectorModelVersionSummarySchema = z
  .object({
    detectorModelName: z
      .intersection(
        DetectorModelNameSchema,
        z.any().meta({ description: 'The name of the detector model.' }),
      )
      .exactOptional(),
    detectorModelVersion: z
      .intersection(
        DetectorModelVersionSchema,
        z.any().meta({ description: 'The ID of the detector model version.' }),
      )
      .exactOptional(),
    detectorModelArn: z
      .intersection(
        DetectorModelArnSchema,
        z.any().meta({ description: 'The ARN of the detector model version.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the role that grants the detector model permission to perform its tasks.',
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector model version was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the detector model version was updated.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DetectorModelVersionStatusSchema,
        z.any().meta({ description: 'The status of the detector model version.' }),
      )
      .exactOptional(),
    evaluationMethod: z
      .intersection(
        EvaluationMethodSchema,
        z
          .any()
          .meta({
            description:
              'Information about the order in which events are evaluated and how actions are executed. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the detector model version.' })
  .meta({ ref: 'DetectorModelVersionSummary' })

export type DetectorModelVersionSummary = z.infer<typeof DetectorModelVersionSummarySchema>

export const DetectorModelVersionSummariesSchema = z
  .array(DetectorModelVersionSummarySchema)
  .meta({ ref: 'DetectorModelVersionSummaries' })

export type DetectorModelVersionSummaries = z.infer<typeof DetectorModelVersionSummariesSchema>

export const ListDetectorModelVersionsResponseSchema = z
  .object({
    detectorModelVersionSummaries: z
      .intersection(
        DetectorModelVersionSummariesSchema,
        z.any().meta({ description: 'Summary information about the detector model versions.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDetectorModelVersionsResponse' })

export type ListDetectorModelVersionsResponse = z.infer<
  typeof ListDetectorModelVersionsResponseSchema
>

export const DetectorModelSummarySchema = z
  .object({
    detectorModelName: z
      .intersection(
        DetectorModelNameSchema,
        z.any().meta({ description: 'The name of the detector model.' }),
      )
      .exactOptional(),
    detectorModelDescription: z
      .intersection(
        DetectorModelDescriptionSchema,
        z.any().meta({ description: 'A brief description of the detector model.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector model was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the detector model.' })
  .meta({ ref: 'DetectorModelSummary' })

export type DetectorModelSummary = z.infer<typeof DetectorModelSummarySchema>

export const DetectorModelSummariesSchema = z
  .array(DetectorModelSummarySchema)
  .meta({ ref: 'DetectorModelSummaries' })

export type DetectorModelSummaries = z.infer<typeof DetectorModelSummariesSchema>

export const ListDetectorModelsResponseSchema = z
  .object({
    detectorModelSummaries: z
      .intersection(
        DetectorModelSummariesSchema,
        z.any().meta({ description: 'Summary information about the detector models.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDetectorModelsResponse' })

export type ListDetectorModelsResponse = z.infer<typeof ListDetectorModelsResponseSchema>

export const ResourceNameSchema = z.string().meta({ ref: 'ResourceName' })

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const RoutedResourceSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: ' The name of the routed resource. ' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              ' The ARN of the routed resource. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contains information about the routed resource. ' })
  .meta({ ref: 'RoutedResource' })

export type RoutedResource = z.infer<typeof RoutedResourceSchema>

export const RoutedResourcesSchema = z.array(RoutedResourceSchema).meta({ ref: 'RoutedResources' })

export type RoutedResources = z.infer<typeof RoutedResourcesSchema>

export const ListInputRoutingsResponseSchema = z
  .object({
    routedResources: z
      .intersection(
        RoutedResourcesSchema,
        z.any().meta({ description: ' Summary information about the routed resources. ' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' The token that you can use to return the next set of results, or <code>null</code> if there are no more results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInputRoutingsResponse' })

export type ListInputRoutingsResponse = z.infer<typeof ListInputRoutingsResponseSchema>

export const IotEventsInputIdentifierSchema = z
  .object({
    inputName: z.intersection(
      InputNameSchema,
      z.any().meta({ description: ' The name of the input routed to AWS IoT Events. ' }),
    ),
  })
  .meta({ description: ' The identifier of the input routed to AWS IoT Events. ' })
  .meta({ ref: 'IotEventsInputIdentifier' })

export type IotEventsInputIdentifier = z.infer<typeof IotEventsInputIdentifierSchema>

export const AssetModelIdSchema = z.string().meta({ ref: 'AssetModelId' })

export type AssetModelId = z.infer<typeof AssetModelIdSchema>

export const IotSiteWiseAssetModelPropertyIdentifierSchema = z
  .object({
    assetModelId: z.intersection(
      AssetModelIdSchema,
      z.any().meta({ description: ' The ID of the AWS IoT SiteWise asset model. ' }),
    ),
    propertyId: z.intersection(
      AssetPropertyIdSchema,
      z.any().meta({ description: ' The ID of the AWS IoT SiteWise asset property. ' }),
    ),
  })
  .meta({
    description: ' The asset model property identifer of the input routed from AWS IoT SiteWise. ',
  })
  .meta({ ref: 'IotSiteWiseAssetModelPropertyIdentifier' })

export type IotSiteWiseAssetModelPropertyIdentifier = z.infer<
  typeof IotSiteWiseAssetModelPropertyIdentifierSchema
>

export const IotSiteWiseInputIdentifierSchema = z
  .object({
    iotSiteWiseAssetModelPropertyIdentifier: z
      .intersection(
        IotSiteWiseAssetModelPropertyIdentifierSchema,
        z
          .any()
          .meta({ description: ' The identifier of the AWS IoT SiteWise asset model property. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The identifer of the input routed from AWS IoT SiteWise. ' })
  .meta({ ref: 'IotSiteWiseInputIdentifier' })

export type IotSiteWiseInputIdentifier = z.infer<typeof IotSiteWiseInputIdentifierSchema>

export const InputSummarySchema = z
  .object({
    inputName: z
      .intersection(InputNameSchema, z.any().meta({ description: 'The name of the input.' }))
      .exactOptional(),
    inputDescription: z
      .intersection(
        InputDescriptionSchema,
        z.any().meta({ description: 'A brief description of the input.' }),
      )
      .exactOptional(),
    inputArn: z
      .intersection(InputArnSchema, z.any().meta({ description: 'The ARN of the input.' }))
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the input was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the input was updated.' }),
      )
      .exactOptional(),
    status: z
      .intersection(InputStatusSchema, z.any().meta({ description: 'The status of the input.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the input.' })
  .meta({ ref: 'InputSummary' })

export type InputSummary = z.infer<typeof InputSummarySchema>

export const InputSummariesSchema = z.array(InputSummarySchema).meta({ ref: 'InputSummaries' })

export type InputSummaries = z.infer<typeof InputSummariesSchema>

export const ListInputsResponseSchema = z
  .object({
    inputSummaries: z
      .intersection(
        InputSummariesSchema,
        z.any().meta({ description: 'Summary information about the inputs.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInputsResponse' })

export type ListInputsResponse = z.infer<typeof ListInputsResponseSchema>

export const TagsSchema = z.array(TagSchema).meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The list of tags assigned to the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AnalysisIdSchema = z.string().meta({ ref: 'AnalysisId' })

export type AnalysisId = z.infer<typeof AnalysisIdSchema>

export const StartDetectorModelAnalysisResponseSchema = z
  .object({
    analysisId: z
      .intersection(
        AnalysisIdSchema,
        z.any().meta({ description: 'The ID that you can use to retrieve the analysis result.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartDetectorModelAnalysisResponse' })

export type StartDetectorModelAnalysisResponse = z.infer<
  typeof StartDetectorModelAnalysisResponseSchema
>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateAlarmModelResponseSchema = z
  .object({
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time the alarm model was created, in the Unix epoch format.' }),
      )
      .exactOptional(),
    alarmModelArn: z
      .intersection(
        AlarmModelArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the alarm model. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    alarmModelVersion: z
      .intersection(
        AlarmModelVersionSchema,
        z.any().meta({ description: 'The version of the alarm model.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time the alarm model was last updated, in the Unix epoch format.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AlarmModelVersionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the alarm model. The status can be one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The alarm model is active and it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVATING</code> - AWS IoT Events is activating your alarm model. Activating an alarm model can take up to a few minutes.</p> </li> <li> <p> <code>INACTIVE</code> - The alarm model is inactive, so it isn't ready to evaluate data. Check your alarm model information and update the alarm model.</p> </li> <li> <p> <code>FAILED</code> - You couldn't create or update the alarm model. Check your alarm model information and try again.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateAlarmModelResponse' })

export type UpdateAlarmModelResponse = z.infer<typeof UpdateAlarmModelResponseSchema>

export const UpdateDetectorModelResponseSchema = z
  .object({
    detectorModelConfiguration: z
      .intersection(
        DetectorModelConfigurationSchema,
        z.any().meta({ description: 'Information about how the detector model is configured.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDetectorModelResponse' })

export type UpdateDetectorModelResponse = z.infer<typeof UpdateDetectorModelResponseSchema>

export const UpdateInputResponseSchema = z
  .object({
    inputConfiguration: z
      .intersection(
        InputConfigurationSchema,
        z.any().meta({ description: 'Information about the configuration of the input.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateInputResponse' })

export type UpdateInputResponse = z.infer<typeof UpdateInputResponseSchema>

export const CreateAlarmModelRequestSchema = z
  .object({
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z
        .any()
        .meta({
          description:
            "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
        }),
    ),
    alarmModelDescription: z
      .intersection(
        AlarmModelDescriptionSchema,
        z.any().meta({ description: 'A description that tells you what the alarm model detects.' }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        }),
    ),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        AttributeJsonPathSchema,
        z
          .any()
          .meta({
            description:
              'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          }),
      )
      .exactOptional(),
    severity: z
      .intersection(
        SeveritySchema,
        z
          .any()
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          }),
      )
      .exactOptional(),
    alarmRule: z.intersection(
      AlarmRuleSchema,
      z.any().meta({ description: 'Defines when your alarm is invoked.' }),
    ),
    alarmNotification: z
      .intersection(
        AlarmNotificationSchema,
        z
          .any()
          .meta({ description: 'Contains information about one or more notification actions.' }),
      )
      .exactOptional(),
    alarmEventActions: z
      .intersection(
        AlarmEventActionsSchema,
        z.any().meta({ description: 'Contains information about one or more alarm actions.' }),
      )
      .exactOptional(),
    alarmCapabilities: z
      .intersection(
        AlarmCapabilitiesSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of alarm state changes.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateAlarmModelRequest' })

export type CreateAlarmModelRequest = z.infer<typeof CreateAlarmModelRequestSchema>

export const CreateDetectorModelRequestSchema = z
  .object({
    detectorModelName: z.intersection(
      DetectorModelNameSchema,
      z.any().meta({ description: 'The name of the detector model.' }),
    ),
    detectorModelDefinition: z.intersection(
      DetectorModelDefinitionSchema,
      z.any().meta({ description: 'Information that defines how the detectors operate.' }),
    ),
    detectorModelDescription: z
      .intersection(
        DetectorModelDescriptionSchema,
        z.any().meta({ description: 'A brief description of the detector model.' }),
      )
      .exactOptional(),
    key: z
      .intersection(
        AttributeJsonPathSchema,
        z
          .any()
          .meta({
            description:
              'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
          }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        }),
    ),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Metadata that can be used to manage the detector model.' }),
      )
      .exactOptional(),
    evaluationMethod: z
      .intersection(
        EvaluationMethodSchema,
        z
          .any()
          .meta({
            description:
              'Information about the order in which events are evaluated and how actions are executed. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDetectorModelRequest' })

export type CreateDetectorModelRequest = z.infer<typeof CreateDetectorModelRequestSchema>

export const CreateInputRequestSchema = z
  .object({
    inputName: z.intersection(
      InputNameSchema,
      z.any().meta({ description: 'The name you want to give to the input.' }),
    ),
    inputDescription: z
      .intersection(
        InputDescriptionSchema,
        z.any().meta({ description: 'A brief description of the input.' }),
      )
      .exactOptional(),
    inputDefinition: z.intersection(
      InputDefinitionSchema,
      z.any().meta({ description: 'The definition of the input.' }),
    ),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Metadata that can be used to manage the input.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateInputRequest' })

export type CreateInputRequest = z.infer<typeof CreateInputRequestSchema>

export const DeleteAlarmModelRequestSchema = z.object({}).meta({ ref: 'DeleteAlarmModelRequest' })

export type DeleteAlarmModelRequest = z.infer<typeof DeleteAlarmModelRequestSchema>

export const DeleteDetectorModelRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteDetectorModelRequest' })

export type DeleteDetectorModelRequest = z.infer<typeof DeleteDetectorModelRequestSchema>

export const DeleteInputRequestSchema = z.object({}).meta({ ref: 'DeleteInputRequest' })

export type DeleteInputRequest = z.infer<typeof DeleteInputRequestSchema>

export const DescribeAlarmModelRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeAlarmModelRequest' })

export type DescribeAlarmModelRequest = z.infer<typeof DescribeAlarmModelRequestSchema>

export const DescribeDetectorModelAnalysisRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeDetectorModelAnalysisRequest' })

export type DescribeDetectorModelAnalysisRequest = z.infer<
  typeof DescribeDetectorModelAnalysisRequestSchema
>

export const DescribeDetectorModelRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeDetectorModelRequest' })

export type DescribeDetectorModelRequest = z.infer<typeof DescribeDetectorModelRequestSchema>

export const DescribeInputRequestSchema = z.object({}).meta({ ref: 'DescribeInputRequest' })

export type DescribeInputRequest = z.infer<typeof DescribeInputRequestSchema>

export const DescribeLoggingOptionsRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeLoggingOptionsRequest' })

export type DescribeLoggingOptionsRequest = z.infer<typeof DescribeLoggingOptionsRequestSchema>

export const MaxAnalysisResultsSchema = z.int().meta({ ref: 'MaxAnalysisResults' })

export type MaxAnalysisResults = z.infer<typeof MaxAnalysisResultsSchema>

export const GetDetectorModelAnalysisResultsRequestSchema = z
  .object({})
  .meta({ ref: 'GetDetectorModelAnalysisResultsRequest' })

export type GetDetectorModelAnalysisResultsRequest = z.infer<
  typeof GetDetectorModelAnalysisResultsRequestSchema
>

export const InputIdentifierSchema = z
  .object({
    iotEventsInputIdentifier: z
      .intersection(
        IotEventsInputIdentifierSchema,
        z.any().meta({ description: ' The identifier of the input routed to AWS IoT Events. ' }),
      )
      .exactOptional(),
    iotSiteWiseInputIdentifier: z
      .intersection(
        IotSiteWiseInputIdentifierSchema,
        z.any().meta({ description: ' The identifer of the input routed from AWS IoT SiteWise. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The identifer of the input. ' })
  .meta({ ref: 'InputIdentifier' })

export type InputIdentifier = z.infer<typeof InputIdentifierSchema>

export const MaxResultsSchema = z.int().min(1).max(250).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAlarmModelVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListAlarmModelVersionsRequest' })

export type ListAlarmModelVersionsRequest = z.infer<typeof ListAlarmModelVersionsRequestSchema>

export const ListAlarmModelsRequestSchema = z.object({}).meta({ ref: 'ListAlarmModelsRequest' })

export type ListAlarmModelsRequest = z.infer<typeof ListAlarmModelsRequestSchema>

export const ListDetectorModelVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListDetectorModelVersionsRequest' })

export type ListDetectorModelVersionsRequest = z.infer<
  typeof ListDetectorModelVersionsRequestSchema
>

export const ListDetectorModelsRequestSchema = z
  .object({})
  .meta({ ref: 'ListDetectorModelsRequest' })

export type ListDetectorModelsRequest = z.infer<typeof ListDetectorModelsRequestSchema>

export const ListInputRoutingsRequestSchema = z
  .object({
    inputIdentifier: z.intersection(
      InputIdentifierSchema,
      z.any().meta({ description: ' The identifer of the routed input. ' }),
    ),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: ' The maximum number of results to be returned per request. ' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({ description: ' The token that you can use to return the next set of results. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInputRoutingsRequest' })

export type ListInputRoutingsRequest = z.infer<typeof ListInputRoutingsRequestSchema>

export const ListInputsRequestSchema = z.object({}).meta({ ref: 'ListInputsRequest' })

export type ListInputsRequest = z.infer<typeof ListInputsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutLoggingOptionsRequestSchema = z
  .object({
    loggingOptions: z.intersection(
      LoggingOptionsSchema,
      z.any().meta({ description: 'The new values of the AWS IoT Events logging options.' }),
    ),
  })
  .meta({ ref: 'PutLoggingOptionsRequest' })

export type PutLoggingOptionsRequest = z.infer<typeof PutLoggingOptionsRequestSchema>

export const StartDetectorModelAnalysisRequestSchema = z
  .object({ detectorModelDefinition: DetectorModelDefinitionSchema })
  .meta({ ref: 'StartDetectorModelAnalysisRequest' })

export type StartDetectorModelAnalysisRequest = z.infer<
  typeof StartDetectorModelAnalysisRequestSchema
>

export const TagKeysSchema = z.array(TagKeySchema).meta({ ref: 'TagKeys' })

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(
      TagsSchema,
      z.any().meta({ description: 'The new or modified tags for the resource.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAlarmModelRequestSchema = z
  .object({
    alarmModelDescription: z
      .intersection(
        AlarmModelDescriptionSchema,
        z.any().meta({ description: 'The description of the alarm model.' }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        }),
    ),
    severity: z
      .intersection(
        SeveritySchema,
        z
          .any()
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          }),
      )
      .exactOptional(),
    alarmRule: z.intersection(
      AlarmRuleSchema,
      z.any().meta({ description: 'Defines when your alarm is invoked.' }),
    ),
    alarmNotification: z
      .intersection(
        AlarmNotificationSchema,
        z
          .any()
          .meta({ description: 'Contains information about one or more notification actions.' }),
      )
      .exactOptional(),
    alarmEventActions: z
      .intersection(
        AlarmEventActionsSchema,
        z.any().meta({ description: 'Contains information about one or more alarm actions.' }),
      )
      .exactOptional(),
    alarmCapabilities: z
      .intersection(
        AlarmCapabilitiesSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of alarm state changes.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateAlarmModelRequest' })

export type UpdateAlarmModelRequest = z.infer<typeof UpdateAlarmModelRequestSchema>

export const UpdateDetectorModelRequestSchema = z
  .object({
    detectorModelDefinition: z.intersection(
      DetectorModelDefinitionSchema,
      z.any().meta({ description: 'Information that defines how a detector operates.' }),
    ),
    detectorModelDescription: z
      .intersection(
        DetectorModelDescriptionSchema,
        z.any().meta({ description: 'A brief description of the detector model.' }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        }),
    ),
    evaluationMethod: z
      .intersection(
        EvaluationMethodSchema,
        z
          .any()
          .meta({
            description:
              'Information about the order in which events are evaluated and how actions are executed. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDetectorModelRequest' })

export type UpdateDetectorModelRequest = z.infer<typeof UpdateDetectorModelRequestSchema>

export const UpdateInputRequestSchema = z
  .object({
    inputDescription: z
      .intersection(
        InputDescriptionSchema,
        z.any().meta({ description: 'A brief description of the input.' }),
      )
      .exactOptional(),
    inputDefinition: z.intersection(
      InputDefinitionSchema,
      z.any().meta({ description: 'The definition of the input.' }),
    ),
  })
  .meta({ ref: 'UpdateInputRequest' })

export type UpdateInputRequest = z.infer<typeof UpdateInputRequestSchema>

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
