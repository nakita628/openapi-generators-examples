import { t } from 'elysia'

export const TimestampSchema = t.Date()

export const AlarmModelArnSchema = t.String()

export const AlarmModelVersionSchema = t.String({ minLength: 1, maxLength: 128 })

export const AlarmModelVersionStatusSchema = t.UnionEnum(
  ['ACTIVE', 'ACTIVATING', 'INACTIVE', 'FAILED'],
  { default: undefined },
)

export const CreateAlarmModelResponseSchema = t.Object({
  creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  alarmModelArn: t.Optional(t.Intersect([AlarmModelArnSchema, t.Unknown()])),
  alarmModelVersion: t.Optional(t.Intersect([AlarmModelVersionSchema, t.Unknown()])),
  lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([AlarmModelVersionStatusSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'Metadata that can be used to manage the resource.' },
)

export const InputPropertySchema = t.String({ minLength: 1, maxLength: 512 })

export const ComparisonOperatorSchema = t.UnionEnum(
  ['GREATER', 'GREATER_OR_EQUAL', 'LESS', 'LESS_OR_EQUAL', 'EQUAL', 'NOT_EQUAL'],
  { default: undefined },
)

export const ThresholdSchema = t.String({ minLength: 1, maxLength: 512 })

export const SimpleRuleSchema = t.Object(
  {
    inputProperty: t.Intersect([InputPropertySchema, t.Unknown()]),
    comparisonOperator: t.Intersect([ComparisonOperatorSchema, t.Unknown()]),
    threshold: t.Intersect([ThresholdSchema, t.Unknown()]),
  },
  {
    description:
      'A rule that compares an input property value to a threshold value with a comparison operator.',
  },
)

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ContentExpressionSchema = t.String({ minLength: 1 })

export const PayloadTypeSchema = t.UnionEnum(['STRING', 'JSON'], { default: undefined })

export const PayloadSchema = t.Object(
  {
    contentExpression: t.Intersect([ContentExpressionSchema, t.Unknown()]),
    type: t.Intersect([PayloadTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Information needed to configure the payload.</p> <p>By default, AWS IoT Events generates a standard payload in JSON for any action. This action payload contains all attribute-value pairs that have the information about the detector model instance and the event triggered the action. To configure the action payload, you can use <code>contentExpression</code>.</p>',
  },
)

export const LambdaActionSchema = t.Object(
  {
    functionArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
  },
  {
    description:
      'Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.',
  },
)

export const NotificationTargetActionsSchema = t.Object(
  { lambdaAction: t.Optional(LambdaActionSchema) },
  {
    description:
      'Specifies an AWS Lambda function to manage alarm notifications. You can create one or use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">AWS Lambda function provided by AWS IoT Events</a>.',
  },
)

export const SMSSenderIdSchema = t.String()

export const NotificationAdditionalMessageSchema = t.String()

export const IdentityStoreIdSchema = t.String()

export const SSOReferenceIdSchema = t.String()

export const SSOIdentitySchema = t.Object(
  {
    identityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    userId: t.Optional(t.Intersect([SSOReferenceIdSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about your identity source in AWS Single Sign-On. For more information, see the <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html">AWS Single Sign-On User Guide</a>.',
  },
)

export const RecipientDetailSchema = t.Object(
  { ssoIdentity: t.Optional(t.Intersect([SSOIdentitySchema, t.Unknown()])) },
  { description: 'The information that identifies the recipient.' },
)

export const RecipientDetailsSchema = t.Array(RecipientDetailSchema, { minItems: 1 })

export const SMSConfigurationSchema = t.Object(
  {
    senderId: t.Optional(t.Intersect([SMSSenderIdSchema, t.Unknown()])),
    additionalMessage: t.Optional(t.Intersect([NotificationAdditionalMessageSchema, t.Unknown()])),
    recipients: t.Intersect([RecipientDetailsSchema, t.Unknown()]),
  },
  { description: 'Contains the configuration information of SMS notifications.' },
)

export const SMSConfigurationsSchema = t.Array(SMSConfigurationSchema, { minItems: 1 })

export const FromEmailSchema = t.String()

export const EmailSubjectSchema = t.String()

export const EmailContentSchema = t.Object(
  {
    subject: t.Optional(t.Intersect([EmailSubjectSchema, t.Unknown()])),
    additionalMessage: t.Optional(t.Intersect([NotificationAdditionalMessageSchema, t.Unknown()])),
  },
  { description: 'Contains the subject and message of an email.' },
)

export const EmailRecipientsSchema = t.Object(
  { to: t.Optional(t.Intersect([RecipientDetailsSchema, t.Unknown()])) },
  {
    description:
      '<p>Contains the information of one or more recipients who receive the emails.</p> <important> <p>You must <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/addusers.html">add the users that receive emails to your AWS SSO store</a>.</p> </important>',
  },
)

export const EmailConfigurationSchema = t.Object(
  {
    from: t.Intersect([FromEmailSchema, t.Unknown()]),
    content: t.Optional(t.Intersect([EmailContentSchema, t.Unknown()])),
    recipients: t.Intersect([EmailRecipientsSchema, t.Unknown()]),
  },
  { description: 'Contains the configuration information of email notifications.' },
)

export const EmailConfigurationsSchema = t.Array(EmailConfigurationSchema, { minItems: 1 })

export const NotificationActionSchema = t.Object(
  {
    action: t.Intersect([NotificationTargetActionsSchema, t.Unknown()]),
    smsConfigurations: t.Optional(t.Intersect([SMSConfigurationsSchema, t.Unknown()])),
    emailConfigurations: t.Optional(t.Intersect([EmailConfigurationsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
  },
)

export const NotificationActionsSchema = t.Array(NotificationActionSchema, { minItems: 1 })

export const SNSTopicPublishActionSchema = t.Object(
  {
    targetArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
  },
  { description: 'Information required to publish the Amazon SNS message.' },
)

export const MQTTTopicSchema = t.String({ minLength: 1, maxLength: 128 })

export const IotTopicPublishActionSchema = t.Object(
  {
    mqttTopic: t.Intersect([MQTTTopicSchema, t.Unknown()]),
    payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
  },
  {
    description:
      'Information required to publish the MQTT message through the AWS IoT message broker.',
  },
)

export const InputNameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 128,
})

export const IotEventsActionSchema = t.Object(
  {
    inputName: t.Intersect([InputNameSchema, t.Unknown()]),
    payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
  },
  {
    description:
      'Sends an AWS IoT Events input, passing in information about the detector model instance and the event that triggered the action.',
  },
)

export const QueueUrlSchema = t.String()

export const UseBase64Schema = t.Boolean()

export const SqsActionSchema = t.Object(
  {
    queueUrl: t.Intersect([QueueUrlSchema, t.Unknown()]),
    useBase64: t.Optional(t.Intersect([UseBase64Schema, t.Unknown()])),
    payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
  },
  {
    description:
      'Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.',
  },
)

export const DeliveryStreamNameSchema = t.String()

export const FirehoseSeparatorSchema = t.String({ pattern: '([\\n\\t])|(\\r\\n)|(,)' })

export const FirehoseActionSchema = t.Object(
  {
    deliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    separator: t.Optional(t.Intersect([FirehoseSeparatorSchema, t.Unknown()])),
    payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
  },
  {
    description:
      'Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.',
  },
)

export const DynamoKeyTypeSchema = t.String()

export const DynamoKeyFieldSchema = t.String()

export const DynamoKeyValueSchema = t.String()

export const DynamoOperationSchema = t.String()

export const DynamoTableNameSchema = t.String()

export const DynamoDBActionSchema = t.Object(
  {
    hashKeyType: t.Optional(t.Intersect([DynamoKeyTypeSchema, t.Unknown()])),
    hashKeyField: t.Intersect([DynamoKeyFieldSchema, t.Unknown()]),
    hashKeyValue: t.Intersect([DynamoKeyValueSchema, t.Unknown()]),
    rangeKeyType: t.Optional(t.Intersect([DynamoKeyTypeSchema, t.Unknown()])),
    rangeKeyField: t.Optional(t.Intersect([DynamoKeyFieldSchema, t.Unknown()])),
    rangeKeyValue: t.Optional(t.Intersect([DynamoKeyValueSchema, t.Unknown()])),
    operation: t.Optional(t.Intersect([DynamoOperationSchema, t.Unknown()])),
    payloadField: t.Optional(t.Intersect([DynamoKeyFieldSchema, t.Unknown()])),
    tableName: t.Intersect([DynamoTableNameSchema, t.Unknown()]),
    payload: t.Optional(PayloadSchema),
  },
  {
    description:
      '<p>Defines an action to write to the Amazon DynamoDB table that you created. The standard action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBAction</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>hashKeyType</code> parameter can be <code>\'STRING\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>hashKeyField</code> parameter can be <code>$input.GreenhouseInput.name</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>hashKeyValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.GreenhouseInput.temperature * 6 / 5 + 32} in Fahrenheit\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>If the defined payload type is a string, <code>DynamoDBAction</code> writes non-JSON data to the DynamoDB table as binary data. The DynamoDB console displays the data as Base64-encoded text. The value for the <code>payloadField</code> parameter is <code>&lt;payload-field&gt;_raw</code>.</p>',
  },
)

export const DynamoDBv2ActionSchema = t.Object(
  {
    tableName: t.Intersect([DynamoTableNameSchema, t.Unknown()]),
    payload: t.Optional(PayloadSchema),
  },
  {
    description:
      '<p>Defines an action to write to the Amazon DynamoDB table that you created. The default action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html">payload</a>. A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify.</p> <p>You must use expressions for all parameters in <code>DynamoDBv2Action</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>tableName</code> parameter can be <code>\'GreenhouseTemperatureTable\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>tableName</code> parameter can be <code>$variable.ddbtableName</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>contentExpression</code> parameter in <code>Payload</code> uses a substitution template. </p> <p> <code>\'{\\"sensorID\\": \\"${$input.GreenhouseInput.sensor_id}\\", \\"temperature\\": \\"${$input.GreenhouseInput.temperature * 9 / 5 + 32}\\"}\'</code> </p> </li> <li> <p>For a string concatenation, you must use <code>+</code>. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>tableName</code> parameter uses a string concatenation. </p> <p> <code>\'GreenhouseTemperatureTable \' + $input.GreenhouseInput.date</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>The value for the <code>type</code> parameter in <code>Payload</code> must be <code>JSON</code>.</p>',
  },
)

export const AssetPropertyEntryIdSchema = t.String()

export const AssetIdSchema = t.String()

export const AssetPropertyIdSchema = t.String()

export const AssetPropertyAliasSchema = t.String()

export const AssetPropertyStringValueSchema = t.String()

export const AssetPropertyIntegerValueSchema = t.String()

export const AssetPropertyDoubleValueSchema = t.String()

export const AssetPropertyBooleanValueSchema = t.String()

export const AssetPropertyVariantSchema = t.Object(
  {
    stringValue: t.Optional(t.Intersect([AssetPropertyStringValueSchema, t.Unknown()])),
    integerValue: t.Optional(t.Intersect([AssetPropertyIntegerValueSchema, t.Unknown()])),
    doubleValue: t.Optional(t.Intersect([AssetPropertyDoubleValueSchema, t.Unknown()])),
    booleanValue: t.Optional(t.Intersect([AssetPropertyBooleanValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A structure that contains an asset property value. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_Variant.html">Variant</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyVariant</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>integerValue</code> parameter can be <code>\'100\'</code>.</p> </li> <li> <p>For references, you must specify either variables or parameters. For example, the value for the <code>booleanValue</code> parameter can be <code>$variable.offline</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates. </p> <p>In the following example, the value for the <code>doubleValue</code> parameter uses a substitution template. </p> <p> <code>\'${$input.TemperatureInput.sensorData.temperature * 6 / 5 + 32}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You must specify one of the following value types, depending on the <code>dataType</code> of the specified asset property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetProperty.html">AssetProperty</a> in the <i>AWS IoT SiteWise API Reference</i>.</p>',
  },
)

export const AssetPropertyTimeInSecondsSchema = t.String()

export const AssetPropertyOffsetInNanosSchema = t.String()

export const AssetPropertyTimestampSchema = t.Object(
  {
    timeInSeconds: t.Intersect([AssetPropertyTimeInSecondsSchema, t.Unknown()]),
    offsetInNanos: t.Optional(t.Intersect([AssetPropertyOffsetInNanosSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A structure that contains timestamp information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_TimeInNanos.html">TimeInNanos</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyTimestamp</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>timeInSeconds</code> parameter can be <code>\'1586400675\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>offsetInNanos</code> parameter can be <code>$variable.time</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>timeInSeconds</code> parameter uses a substitution template.</p> <p> <code>\'${$input.TemperatureInput.sensorData.timestamp / 1000}\'</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  },
)

export const AssetPropertyQualitySchema = t.String()

export const AssetPropertyValueSchema = t.Object(
  {
    value: t.Optional(t.Intersect([AssetPropertyVariantSchema, t.Unknown()])),
    timestamp: t.Optional(t.Intersect([AssetPropertyTimestampSchema, t.Unknown()])),
    quality: t.Optional(t.Intersect([AssetPropertyQualitySchema, t.Unknown()])),
  },
  {
    description:
      '<p>A structure that contains value information. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetPropertyValue.html">AssetPropertyValue</a> in the <i>AWS IoT SiteWise API Reference</i>.</p> <p>You must use expressions for all parameters in <code>AssetPropertyValue</code>. The expressions accept literals, operators, functions, references, and substitution templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>quality</code> parameter can be <code>\'GOOD\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>quality</code> parameter can be <code>$input.TemperatureInput.sensorData.quality</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  },
)

export const IotSiteWiseActionSchema = t.Object(
  {
    entryId: t.Optional(t.Intersect([AssetPropertyEntryIdSchema, t.Unknown()])),
    assetId: t.Optional(t.Intersect([AssetIdSchema, t.Unknown()])),
    propertyId: t.Optional(t.Intersect([AssetPropertyIdSchema, t.Unknown()])),
    propertyAlias: t.Optional(t.Intersect([AssetPropertyAliasSchema, t.Unknown()])),
    propertyValue: t.Optional(t.Intersect([AssetPropertyValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Sends information about the detector model instance and the event that triggered the action to a specified asset property in AWS IoT SiteWise.</p> <p>You must use expressions for all parameters in <code>IotSiteWiseAction</code>. The expressions accept literals, operators, functions, references, and substitutions templates.</p> <p class="title"> <b>Examples</b> </p> <ul> <li> <p>For literal values, the expressions must contain single quotes. For example, the value for the <code>propertyAlias</code> parameter can be <code>\'/company/windfarm/3/turbine/7/temperature\'</code>.</p> </li> <li> <p>For references, you must specify either variables or input values. For example, the value for the <code>assetId</code> parameter can be <code>$input.TurbineInput.assetId1</code>.</p> </li> <li> <p>For a substitution template, you must use <code>${}</code>, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.</p> <p>In the following example, the value for the <code>propertyAlias</code> parameter uses a substitution template. </p> <p> <code>\'company/windfarm/${$input.TemperatureInput.sensorData.windfarmID}/turbine/ ${$input.TemperatureInput.sensorData.turbineID}/temperature\'</code> </p> </li> </ul> <p>You must specify either <code>propertyAlias</code> or both <code>assetId</code> and <code>propertyId</code> to identify the target asset property in AWS IoT SiteWise.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html">Expressions</a> in the <i>AWS IoT Events Developer Guide</i>.</p>',
  },
)

export const AlarmActionSchema = t.Object(
  {
    sns: t.Optional(SNSTopicPublishActionSchema),
    iotTopicPublish: t.Optional(IotTopicPublishActionSchema),
    lambda: t.Optional(LambdaActionSchema),
    iotEvents: t.Optional(IotEventsActionSchema),
    sqs: t.Optional(SqsActionSchema),
    firehose: t.Optional(FirehoseActionSchema),
    dynamoDB: t.Optional(DynamoDBActionSchema),
    dynamoDBv2: t.Optional(DynamoDBv2ActionSchema),
    iotSiteWise: t.Optional(IotSiteWiseActionSchema),
  },
  {
    description:
      'Specifies one of the following actions to receive notifications when the alarm state changes.',
  },
)

export const AlarmActionsSchema = t.Array(AlarmActionSchema)

export const DisabledOnInitializationSchema = t.Boolean()

export const InitializationConfigurationSchema = t.Object(
  { disabledOnInitialization: t.Intersect([DisabledOnInitializationSchema, t.Unknown()]) },
  {
    description:
      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
  },
)

export const AcknowledgeFlowEnabledSchema = t.Boolean()

export const AcknowledgeFlowSchema = t.Object(
  { enabled: t.Intersect([AcknowledgeFlowEnabledSchema, t.Unknown()]) },
  { description: 'Specifies whether to get notified for alarm state changes.' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const DetectorModelNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export const DetectorModelVersionSchema = t.String({ minLength: 1, maxLength: 128 })

export const DetectorModelDescriptionSchema = t.String({ maxLength: 128 })

export const DetectorModelArnSchema = t.String()

export const DetectorModelVersionStatusSchema = t.UnionEnum(
  ['ACTIVE', 'ACTIVATING', 'INACTIVE', 'DEPRECATED', 'DRAFT', 'PAUSED', 'FAILED'],
  { default: undefined },
)

export const AttributeJsonPathSchema = t.String({
  pattern: '^((`[\\w\\- ]+`)|([\\w\\-]+))(\\.((`[\\w- ]+`)|([\\w\\-]+)))*$',
  minLength: 1,
  maxLength: 128,
})

export const EvaluationMethodSchema = t.UnionEnum(['BATCH', 'SERIAL'], { default: undefined })

export const DetectorModelConfigurationSchema = t.Object(
  {
    detectorModelName: t.Optional(t.Intersect([DetectorModelNameSchema, t.Unknown()])),
    detectorModelVersion: t.Optional(t.Intersect([DetectorModelVersionSchema, t.Unknown()])),
    detectorModelDescription: t.Optional(
      t.Intersect([DetectorModelDescriptionSchema, t.Unknown()]),
    ),
    detectorModelArn: t.Optional(t.Intersect([DetectorModelArnSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DetectorModelVersionStatusSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([AttributeJsonPathSchema, t.Unknown()])),
    evaluationMethod: t.Optional(t.Intersect([EvaluationMethodSchema, t.Unknown()])),
  },
  { description: 'Information about how the detector model is configured.' },
)

export const CreateDetectorModelResponseSchema = t.Object({
  detectorModelConfiguration: t.Optional(
    t.Intersect([DetectorModelConfigurationSchema, t.Unknown()]),
  ),
})

export const StateNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const EventNameSchema = t.String({ maxLength: 128 })

export const ConditionSchema = t.String({ maxLength: 512 })

export const VariableNameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 128,
})

export const VariableValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const SetVariableActionSchema = t.Object(
  {
    variableName: t.Intersect([VariableNameSchema, t.Unknown()]),
    value: t.Intersect([VariableValueSchema, t.Unknown()]),
  },
  { description: 'Information about the variable and its new value.' },
)

export const TimerNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const SecondsSchema = t.Integer({ minimum: 1, maximum: 31622400 })

export const SetTimerActionSchema = t.Object(
  {
    timerName: t.Intersect([TimerNameSchema, t.Unknown()]),
    seconds: t.Optional(t.Intersect([SecondsSchema, t.Unknown()])),
    durationExpression: t.Optional(t.Intersect([VariableValueSchema, t.Unknown()])),
  },
  { description: 'Information needed to set the timer.' },
)

export const ClearTimerActionSchema = t.Object(
  { timerName: t.Intersect([TimerNameSchema, t.Unknown()]) },
  { description: 'Information needed to clear the timer.' },
)

export const ResetTimerActionSchema = t.Object(
  { timerName: t.Intersect([TimerNameSchema, t.Unknown()]) },
  {
    description:
      "Information required to reset the timer. The timer is reset to the previously evaluated result of the duration. The duration expression isn't reevaluated when you reset the timer.",
  },
)

export const ActionSchema = t.Object(
  {
    setVariable: t.Optional(t.Intersect([SetVariableActionSchema, t.Unknown()])),
    sns: t.Optional(t.Intersect([SNSTopicPublishActionSchema, t.Unknown()])),
    iotTopicPublish: t.Optional(t.Intersect([IotTopicPublishActionSchema, t.Unknown()])),
    setTimer: t.Optional(t.Intersect([SetTimerActionSchema, t.Unknown()])),
    clearTimer: t.Optional(t.Intersect([ClearTimerActionSchema, t.Unknown()])),
    resetTimer: t.Optional(t.Intersect([ResetTimerActionSchema, t.Unknown()])),
    lambda: t.Optional(t.Intersect([LambdaActionSchema, t.Unknown()])),
    iotEvents: t.Optional(t.Intersect([IotEventsActionSchema, t.Unknown()])),
    sqs: t.Optional(t.Intersect([SqsActionSchema, t.Unknown()])),
    firehose: t.Optional(t.Intersect([FirehoseActionSchema, t.Unknown()])),
    dynamoDB: t.Optional(t.Intersect([DynamoDBActionSchema, t.Unknown()])),
    dynamoDBv2: t.Optional(t.Intersect([DynamoDBv2ActionSchema, t.Unknown()])),
    iotSiteWise: t.Optional(t.Intersect([IotSiteWiseActionSchema, t.Unknown()])),
  },
  { description: 'An action to be performed when the <code>condition</code> is TRUE.' },
)

export const ActionsSchema = t.Array(ActionSchema)

export const EventSchema = t.Object(
  {
    eventName: t.Intersect([EventNameSchema, t.Unknown()]),
    condition: t.Optional(t.Intersect([ConditionSchema, t.Unknown()])),
    actions: t.Optional(t.Intersect([ActionsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the <code>actions</code> to be performed when the <code>condition</code> evaluates to TRUE.',
  },
)

export const EventsSchema = t.Array(EventSchema)

export const TransitionEventSchema = t.Object(
  {
    eventName: t.Intersect([EventNameSchema, t.Unknown()]),
    condition: t.Intersect([ConditionSchema, t.Unknown()]),
    actions: t.Optional(t.Intersect([ActionsSchema, t.Unknown()])),
    nextState: t.Intersect([StateNameSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the actions performed and the next state entered when a <code>condition</code> evaluates to TRUE.',
  },
)

export const TransitionEventsSchema = t.Array(TransitionEventSchema)

export const OnInputLifecycleSchema = t.Object(
  {
    events: t.Optional(t.Intersect([EventsSchema, t.Unknown()])),
    transitionEvents: t.Optional(t.Intersect([TransitionEventsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the actions performed when the <code>condition</code> evaluates to TRUE.',
  },
)

export const OnEnterLifecycleSchema = t.Object(
  { events: t.Optional(t.Intersect([EventsSchema, t.Unknown()])) },
  {
    description:
      'When entering this state, perform these <code>actions</code> if the <code>condition</code> is TRUE.',
  },
)

export const OnExitLifecycleSchema = t.Object(
  { events: t.Optional(t.Intersect([EventsSchema, t.Unknown()])) },
  {
    description:
      'When exiting this state, perform these <code>actions</code> if the specified <code>condition</code> is <code>TRUE</code>.',
  },
)

export const StateSchema = t.Object(
  {
    stateName: t.Intersect([StateNameSchema, t.Unknown()]),
    onInput: t.Optional(t.Intersect([OnInputLifecycleSchema, t.Unknown()])),
    onEnter: t.Optional(t.Intersect([OnEnterLifecycleSchema, t.Unknown()])),
    onExit: t.Optional(t.Intersect([OnExitLifecycleSchema, t.Unknown()])),
  },
  { description: 'Information that defines a state of a detector.' },
)

export const StatesSchema = t.Array(StateSchema, { minItems: 1 })

export const InputDescriptionSchema = t.String({ maxLength: 128 })

export const InputArnSchema = t.String()

export const InputStatusSchema = t.UnionEnum(['CREATING', 'UPDATING', 'ACTIVE', 'DELETING'], {
  default: undefined,
})

export const InputConfigurationSchema = t.Object(
  {
    inputName: t.Intersect([InputNameSchema, t.Unknown()]),
    inputDescription: t.Optional(t.Intersect([InputDescriptionSchema, t.Unknown()])),
    inputArn: t.Intersect([InputArnSchema, t.Unknown()]),
    creationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([InputStatusSchema, t.Unknown()]),
  },
  { description: 'Information about the configuration of an input.' },
)

export const CreateInputResponseSchema = t.Object({
  inputConfiguration: t.Optional(t.Intersect([InputConfigurationSchema, t.Unknown()])),
})

export const AttributeSchema = t.Object(
  { jsonPath: t.Intersect([AttributeJsonPathSchema, t.Unknown()]) },
  {
    description:
      'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload. Those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors. ',
  },
)

export const AttributesSchema = t.Array(AttributeSchema, { minItems: 1, maxItems: 200 })

export const DeleteAlarmModelResponseSchema = t.Object({})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DeleteDetectorModelResponseSchema = t.Object({})

export const DeleteInputResponseSchema = t.Object({})

export const StatusMessageSchema = t.String()

export const AlarmModelNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export const AlarmModelDescriptionSchema = t.String({ maxLength: 128 })

export const SeveritySchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const AlarmRuleSchema = t.Object(
  { simpleRule: t.Optional(t.Intersect([SimpleRuleSchema, t.Unknown()])) },
  { description: 'Defines when your alarm is invoked.' },
)

export const AlarmNotificationSchema = t.Object(
  { notificationActions: t.Optional(t.Intersect([NotificationActionsSchema, t.Unknown()])) },
  { description: 'Contains information about one or more notification actions.' },
)

export const AlarmEventActionsSchema = t.Object(
  { alarmActions: t.Optional(t.Intersect([AlarmActionsSchema, t.Unknown()])) },
  { description: 'Contains information about one or more alarm actions.' },
)

export const AlarmCapabilitiesSchema = t.Object(
  {
    initializationConfiguration: t.Optional(
      t.Intersect([InitializationConfigurationSchema, t.Unknown()]),
    ),
    acknowledgeFlow: t.Optional(t.Intersect([AcknowledgeFlowSchema, t.Unknown()])),
  },
  { description: 'Contains the configuration information of alarm state changes.' },
)

export const DescribeAlarmModelResponseSchema = t.Object({
  creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  alarmModelArn: t.Optional(t.Intersect([AlarmModelArnSchema, t.Unknown()])),
  alarmModelVersion: t.Optional(t.Intersect([AlarmModelVersionSchema, t.Unknown()])),
  lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([AlarmModelVersionStatusSchema, t.Unknown()])),
  statusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  alarmModelName: t.Optional(t.Intersect([AlarmModelNameSchema, t.Unknown()])),
  alarmModelDescription: t.Optional(t.Intersect([AlarmModelDescriptionSchema, t.Unknown()])),
  roleArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  key: t.Optional(t.Intersect([AttributeJsonPathSchema, t.Unknown()])),
  severity: t.Optional(t.Intersect([SeveritySchema, t.Unknown()])),
  alarmRule: t.Optional(t.Intersect([AlarmRuleSchema, t.Unknown()])),
  alarmNotification: t.Optional(t.Intersect([AlarmNotificationSchema, t.Unknown()])),
  alarmEventActions: t.Optional(t.Intersect([AlarmEventActionsSchema, t.Unknown()])),
  alarmCapabilities: t.Optional(t.Intersect([AlarmCapabilitiesSchema, t.Unknown()])),
})

export const DetectorModelDefinitionSchema = t.Object(
  {
    states: t.Intersect([StatesSchema, t.Unknown()]),
    initialStateName: t.Intersect([StateNameSchema, t.Unknown()]),
  },
  { description: 'Information that defines how a detector operates.' },
)

export const DetectorModelSchema = t.Object(
  {
    detectorModelDefinition: t.Optional(t.Intersect([DetectorModelDefinitionSchema, t.Unknown()])),
    detectorModelConfiguration: t.Optional(
      t.Intersect([DetectorModelConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the detector model.' },
)

export const DescribeDetectorModelResponseSchema = t.Object({
  detectorModel: t.Optional(t.Intersect([DetectorModelSchema, t.Unknown()])),
})

export const AnalysisStatusSchema = t.UnionEnum(['RUNNING', 'COMPLETE', 'FAILED'], {
  default: undefined,
})

export const DescribeDetectorModelAnalysisResponseSchema = t.Object({
  status: t.Optional(t.Intersect([AnalysisStatusSchema, t.Unknown()])),
})

export const InputDefinitionSchema = t.Object(
  { attributes: t.Intersect([AttributesSchema, t.Unknown()]) },
  { description: 'The definition of the input.' },
)

export const InputSchema = t.Object(
  {
    inputConfiguration: t.Optional(t.Intersect([InputConfigurationSchema, t.Unknown()])),
    inputDefinition: t.Optional(t.Intersect([InputDefinitionSchema, t.Unknown()])),
  },
  { description: 'Information about the input.' },
)

export const DescribeInputResponseSchema = t.Object({
  input: t.Optional(t.Intersect([InputSchema, t.Unknown()])),
})

export const LoggingLevelSchema = t.UnionEnum(['ERROR', 'INFO', 'DEBUG'], { default: undefined })

export const LoggingEnabledSchema = t.Boolean()

export const KeyValueSchema = t.String({
  pattern: '^[a-zA-Z0-9\\-_:]+$',
  minLength: 1,
  maxLength: 128,
})

export const DetectorDebugOptionSchema = t.Object(
  {
    detectorModelName: t.Intersect([DetectorModelNameSchema, t.Unknown()]),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
  },
  {
    description:
      'The detector model and the specific detectors (instances) for which the logging level is given.',
  },
)

export const DetectorDebugOptionsSchema = t.Array(DetectorDebugOptionSchema, { minItems: 1 })

export const LoggingOptionsSchema = t.Object(
  {
    roleArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    level: t.Intersect([LoggingLevelSchema, t.Unknown()]),
    enabled: t.Intersect([LoggingEnabledSchema, t.Unknown()]),
    detectorDebugOptions: t.Optional(t.Intersect([DetectorDebugOptionsSchema, t.Unknown()])),
  },
  { description: 'The values of the AWS IoT Events logging options.' },
)

export const DescribeLoggingOptionsResponseSchema = t.Object({
  loggingOptions: t.Optional(t.Intersect([LoggingOptionsSchema, t.Unknown()])),
})

export const UnsupportedOperationExceptionSchema = t.Unknown()

export const AnalysisTypeSchema = t.String()

export const AnalysisResultLevelSchema = t.UnionEnum(['INFO', 'WARNING', 'ERROR'], {
  default: undefined,
})

export const AnalysisMessageSchema = t.String()

export const AnalysisResultLocationPathSchema = t.String()

export const AnalysisResultLocationSchema = t.Object(
  { path: t.Optional(t.Intersect([AnalysisResultLocationPathSchema, t.Unknown()])) },
  {
    description:
      'Contains information that you can use to locate the field in your detector model that the analysis result references.',
  },
)

export const AnalysisResultLocationsSchema = t.Array(AnalysisResultLocationSchema)

export const AnalysisResultSchema = t.Object(
  {
    type: t.Optional(t.Intersect([AnalysisTypeSchema, t.Unknown()])),
    level: t.Optional(t.Intersect([AnalysisResultLevelSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([AnalysisMessageSchema, t.Unknown()])),
    locations: t.Optional(t.Intersect([AnalysisResultLocationsSchema, t.Unknown()])),
  },
  { description: 'Contains the result of the analysis.' },
)

export const AnalysisResultsSchema = t.Array(AnalysisResultSchema)

export const NextTokenSchema = t.String()

export const GetDetectorModelAnalysisResultsResponseSchema = t.Object({
  analysisResults: t.Optional(t.Intersect([AnalysisResultsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AlarmModelVersionSummarySchema = t.Object(
  {
    alarmModelName: t.Optional(t.Intersect([AlarmModelNameSchema, t.Unknown()])),
    alarmModelArn: t.Optional(t.Intersect([AlarmModelArnSchema, t.Unknown()])),
    alarmModelVersion: t.Optional(t.Intersect([AlarmModelVersionSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AlarmModelVersionStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  },
  { description: 'Contains a summary of an alarm model version.' },
)

export const AlarmModelVersionSummariesSchema = t.Array(AlarmModelVersionSummarySchema)

export const ListAlarmModelVersionsResponseSchema = t.Object({
  alarmModelVersionSummaries: t.Optional(
    t.Intersect([AlarmModelVersionSummariesSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AlarmModelSummarySchema = t.Object(
  {
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    alarmModelDescription: t.Optional(t.Intersect([AlarmModelDescriptionSchema, t.Unknown()])),
    alarmModelName: t.Optional(t.Intersect([AlarmModelNameSchema, t.Unknown()])),
  },
  { description: 'Contains a summary of an alarm model.' },
)

export const AlarmModelSummariesSchema = t.Array(AlarmModelSummarySchema)

export const ListAlarmModelsResponseSchema = t.Object({
  alarmModelSummaries: t.Optional(t.Intersect([AlarmModelSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DetectorModelVersionSummarySchema = t.Object(
  {
    detectorModelName: t.Optional(t.Intersect([DetectorModelNameSchema, t.Unknown()])),
    detectorModelVersion: t.Optional(t.Intersect([DetectorModelVersionSchema, t.Unknown()])),
    detectorModelArn: t.Optional(t.Intersect([DetectorModelArnSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DetectorModelVersionStatusSchema, t.Unknown()])),
    evaluationMethod: t.Optional(t.Intersect([EvaluationMethodSchema, t.Unknown()])),
  },
  { description: 'Information about the detector model version.' },
)

export const DetectorModelVersionSummariesSchema = t.Array(DetectorModelVersionSummarySchema)

export const ListDetectorModelVersionsResponseSchema = t.Object({
  detectorModelVersionSummaries: t.Optional(
    t.Intersect([DetectorModelVersionSummariesSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DetectorModelSummarySchema = t.Object(
  {
    detectorModelName: t.Optional(t.Intersect([DetectorModelNameSchema, t.Unknown()])),
    detectorModelDescription: t.Optional(
      t.Intersect([DetectorModelDescriptionSchema, t.Unknown()]),
    ),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about the detector model.' },
)

export const DetectorModelSummariesSchema = t.Array(DetectorModelSummarySchema)

export const ListDetectorModelsResponseSchema = t.Object({
  detectorModelSummaries: t.Optional(t.Intersect([DetectorModelSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourceNameSchema = t.String()

export const RoutedResourceSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  },
  { description: ' Contains information about the routed resource. ' },
)

export const RoutedResourcesSchema = t.Array(RoutedResourceSchema)

export const ListInputRoutingsResponseSchema = t.Object({
  routedResources: t.Optional(t.Intersect([RoutedResourcesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IotEventsInputIdentifierSchema = t.Object(
  { inputName: t.Intersect([InputNameSchema, t.Unknown()]) },
  { description: ' The identifier of the input routed to AWS IoT Events. ' },
)

export const AssetModelIdSchema = t.String()

export const IotSiteWiseAssetModelPropertyIdentifierSchema = t.Object(
  {
    assetModelId: t.Intersect([AssetModelIdSchema, t.Unknown()]),
    propertyId: t.Intersect([AssetPropertyIdSchema, t.Unknown()]),
  },
  {
    description: ' The asset model property identifer of the input routed from AWS IoT SiteWise. ',
  },
)

export const IotSiteWiseInputIdentifierSchema = t.Object(
  {
    iotSiteWiseAssetModelPropertyIdentifier: t.Optional(
      t.Intersect([IotSiteWiseAssetModelPropertyIdentifierSchema, t.Unknown()]),
    ),
  },
  { description: ' The identifer of the input routed from AWS IoT SiteWise. ' },
)

export const InputSummarySchema = t.Object(
  {
    inputName: t.Optional(t.Intersect([InputNameSchema, t.Unknown()])),
    inputDescription: t.Optional(t.Intersect([InputDescriptionSchema, t.Unknown()])),
    inputArn: t.Optional(t.Intersect([InputArnSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([InputStatusSchema, t.Unknown()])),
  },
  { description: 'Information about the input.' },
)

export const InputSummariesSchema = t.Array(InputSummarySchema)

export const ListInputsResponseSchema = t.Object({
  inputSummaries: t.Optional(t.Intersect([InputSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TagsSchema = t.Array(TagSchema)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const AnalysisIdSchema = t.String()

export const StartDetectorModelAnalysisResponseSchema = t.Object({
  analysisId: t.Optional(t.Intersect([AnalysisIdSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateAlarmModelResponseSchema = t.Object({
  creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  alarmModelArn: t.Optional(t.Intersect([AlarmModelArnSchema, t.Unknown()])),
  alarmModelVersion: t.Optional(t.Intersect([AlarmModelVersionSchema, t.Unknown()])),
  lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([AlarmModelVersionStatusSchema, t.Unknown()])),
})

export const UpdateDetectorModelResponseSchema = t.Object({
  detectorModelConfiguration: t.Optional(
    t.Intersect([DetectorModelConfigurationSchema, t.Unknown()]),
  ),
})

export const UpdateInputResponseSchema = t.Object({
  inputConfiguration: t.Optional(t.Intersect([InputConfigurationSchema, t.Unknown()])),
})

export const CreateAlarmModelRequestSchema = t.Object(
  {
    alarmModelName: t.Intersect([AlarmModelNameSchema, t.Unknown()]),
    alarmModelDescription: t.Optional(t.Intersect([AlarmModelDescriptionSchema, t.Unknown()])),
    roleArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([AttributeJsonPathSchema, t.Unknown()])),
    severity: t.Optional(t.Intersect([SeveritySchema, t.Unknown()])),
    alarmRule: t.Intersect([AlarmRuleSchema, t.Unknown()]),
    alarmNotification: t.Optional(t.Intersect([AlarmNotificationSchema, t.Unknown()])),
    alarmEventActions: t.Optional(t.Intersect([AlarmEventActionsSchema, t.Unknown()])),
    alarmCapabilities: t.Optional(t.Intersect([AlarmCapabilitiesSchema, t.Unknown()])),
  },
  { title: 'CreateAlarmModelRequest' },
)

export const CreateDetectorModelRequestSchema = t.Object(
  {
    detectorModelName: t.Intersect([DetectorModelNameSchema, t.Unknown()]),
    detectorModelDefinition: t.Intersect([DetectorModelDefinitionSchema, t.Unknown()]),
    detectorModelDescription: t.Optional(
      t.Intersect([DetectorModelDescriptionSchema, t.Unknown()]),
    ),
    key: t.Optional(t.Intersect([AttributeJsonPathSchema, t.Unknown()])),
    roleArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    evaluationMethod: t.Optional(t.Intersect([EvaluationMethodSchema, t.Unknown()])),
  },
  { title: 'CreateDetectorModelRequest' },
)

export const CreateInputRequestSchema = t.Object(
  {
    inputName: t.Intersect([InputNameSchema, t.Unknown()]),
    inputDescription: t.Optional(t.Intersect([InputDescriptionSchema, t.Unknown()])),
    inputDefinition: t.Intersect([InputDefinitionSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateInputRequest' },
)

export const DeleteAlarmModelRequestSchema = t.Object({}, { title: 'DeleteAlarmModelRequest' })

export const DeleteDetectorModelRequestSchema = t.Object(
  {},
  { title: 'DeleteDetectorModelRequest' },
)

export const DeleteInputRequestSchema = t.Object({}, { title: 'DeleteInputRequest' })

export const DescribeAlarmModelRequestSchema = t.Object({}, { title: 'DescribeAlarmModelRequest' })

export const DescribeDetectorModelAnalysisRequestSchema = t.Object(
  {},
  { title: 'DescribeDetectorModelAnalysisRequest' },
)

export const DescribeDetectorModelRequestSchema = t.Object(
  {},
  { title: 'DescribeDetectorModelRequest' },
)

export const DescribeInputRequestSchema = t.Object({}, { title: 'DescribeInputRequest' })

export const DescribeLoggingOptionsRequestSchema = t.Object(
  {},
  { title: 'DescribeLoggingOptionsRequest' },
)

export const MaxAnalysisResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const GetDetectorModelAnalysisResultsRequestSchema = t.Object(
  {},
  { title: 'GetDetectorModelAnalysisResultsRequest' },
)

export const InputIdentifierSchema = t.Object(
  {
    iotEventsInputIdentifier: t.Optional(
      t.Intersect([IotEventsInputIdentifierSchema, t.Unknown()]),
    ),
    iotSiteWiseInputIdentifier: t.Optional(
      t.Intersect([IotSiteWiseInputIdentifierSchema, t.Unknown()]),
    ),
  },
  { description: ' The identifer of the input. ' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const ListAlarmModelVersionsRequestSchema = t.Object(
  {},
  { title: 'ListAlarmModelVersionsRequest' },
)

export const ListAlarmModelsRequestSchema = t.Object({}, { title: 'ListAlarmModelsRequest' })

export const ListDetectorModelVersionsRequestSchema = t.Object(
  {},
  { title: 'ListDetectorModelVersionsRequest' },
)

export const ListDetectorModelsRequestSchema = t.Object({}, { title: 'ListDetectorModelsRequest' })

export const ListInputRoutingsRequestSchema = t.Object(
  {
    inputIdentifier: t.Intersect([InputIdentifierSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListInputRoutingsRequest' },
)

export const ListInputsRequestSchema = t.Object({}, { title: 'ListInputsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PutLoggingOptionsRequestSchema = t.Object(
  { loggingOptions: t.Intersect([LoggingOptionsSchema, t.Unknown()]) },
  { title: 'PutLoggingOptionsRequest' },
)

export const StartDetectorModelAnalysisRequestSchema = t.Object(
  { detectorModelDefinition: DetectorModelDefinitionSchema },
  { title: 'StartDetectorModelAnalysisRequest' },
)

export const TagKeysSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAlarmModelRequestSchema = t.Object(
  {
    alarmModelDescription: t.Optional(t.Intersect([AlarmModelDescriptionSchema, t.Unknown()])),
    roleArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    severity: t.Optional(t.Intersect([SeveritySchema, t.Unknown()])),
    alarmRule: t.Intersect([AlarmRuleSchema, t.Unknown()]),
    alarmNotification: t.Optional(t.Intersect([AlarmNotificationSchema, t.Unknown()])),
    alarmEventActions: t.Optional(t.Intersect([AlarmEventActionsSchema, t.Unknown()])),
    alarmCapabilities: t.Optional(t.Intersect([AlarmCapabilitiesSchema, t.Unknown()])),
  },
  { title: 'UpdateAlarmModelRequest' },
)

export const UpdateDetectorModelRequestSchema = t.Object(
  {
    detectorModelDefinition: t.Intersect([DetectorModelDefinitionSchema, t.Unknown()]),
    detectorModelDescription: t.Optional(
      t.Intersect([DetectorModelDescriptionSchema, t.Unknown()]),
    ),
    roleArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    evaluationMethod: t.Optional(t.Intersect([EvaluationMethodSchema, t.Unknown()])),
  },
  { title: 'UpdateDetectorModelRequest' },
)

export const UpdateInputRequestSchema = t.Object(
  {
    inputDescription: t.Optional(t.Intersect([InputDescriptionSchema, t.Unknown()])),
    inputDefinition: t.Intersect([InputDefinitionSchema, t.Unknown()]),
  },
  { title: 'UpdateInputRequest' },
)
