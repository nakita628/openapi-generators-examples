import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DelegateSchema = Schema.String

export type Delegate = Schema.Schema.Type<typeof DelegateSchema>

export const ActionSchema = Schema.String

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const InvalidParameterExceptionSchema = Schema.Unknown

export type InvalidParameterException = Schema.Schema.Type<typeof InvalidParameterExceptionSchema>

export const InternalErrorExceptionSchema = Schema.Unknown

export type InternalErrorException = Schema.Schema.Type<typeof InternalErrorExceptionSchema>

export const AuthorizationErrorExceptionSchema = Schema.Unknown

export type AuthorizationErrorException = Schema.Schema.Type<
  typeof AuthorizationErrorExceptionSchema
>

export const NotFoundExceptionSchema = Schema.Unknown

export type NotFoundException = Schema.Schema.Type<typeof NotFoundExceptionSchema>

export const BooleanSchema = Schema.Boolean

export type Boolean = Schema.Schema.Type<typeof BooleanSchema>

export const CheckIfPhoneNumberIsOptedOutResponseSchema = Schema.Struct({
  isOptedOut: Schema.optionalKey(
    (() => {
      const M0 = BooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Indicates whether the phone number is opted out:</p> <ul> <li> <p> <code>true</code> – The phone number is opted out, meaning you cannot publish SMS messages to it.</p> </li> <li> <p> <code>false</code> – The phone number is opted in, meaning you can publish SMS messages to it.</p> </li> </ul>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description: 'The response from the <code>CheckIfPhoneNumberIsOptedOut</code> action.',
})

export type CheckIfPhoneNumberIsOptedOutResponse = Schema.Schema.Type<
  typeof CheckIfPhoneNumberIsOptedOutResponseSchema
>

export const ThrottledExceptionSchema = Schema.Unknown

export type ThrottledException = Schema.Schema.Type<typeof ThrottledExceptionSchema>

export const SubscriptionARNSchema = Schema.String

export type SubscriptionARN = Schema.Schema.Type<typeof SubscriptionARNSchema>

export const ConfirmSubscriptionResponseSchema = Schema.Struct({
  SubscriptionArn: Schema.optionalKey(
    (() => {
      const M0 = SubscriptionARNSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN of the created subscription.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for ConfirmSubscriptions action.' })

export type ConfirmSubscriptionResponse = Schema.Schema.Type<
  typeof ConfirmSubscriptionResponseSchema
>

export const SubscriptionLimitExceededExceptionSchema = Schema.Unknown

export type SubscriptionLimitExceededException = Schema.Schema.Type<
  typeof SubscriptionLimitExceededExceptionSchema
>

export const FilterPolicyLimitExceededExceptionSchema = Schema.Unknown

export type FilterPolicyLimitExceededException = Schema.Schema.Type<
  typeof FilterPolicyLimitExceededExceptionSchema
>

export const StringSchema = Schema.String

export type String = Schema.Schema.Type<typeof StringSchema>

export const CreatePlatformApplicationResponseSchema = Schema.Struct({
  PlatformApplicationArn: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({ description: 'PlatformApplicationArn is returned.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response from CreatePlatformApplication action.' })

export type CreatePlatformApplicationResponse = Schema.Schema.Type<
  typeof CreatePlatformApplicationResponseSchema
>

export const CreateEndpointResponseSchema = Schema.Struct({
  EndpointArn: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'EndpointArn returned from CreateEndpoint action.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response from CreateEndpoint action.' })

export type CreateEndpointResponse = Schema.Schema.Type<typeof CreateEndpointResponseSchema>

export const CreateSMSSandboxPhoneNumberResultSchema = Schema.Struct({})

export type CreateSMSSandboxPhoneNumberResult = Schema.Schema.Type<
  typeof CreateSMSSandboxPhoneNumberResultSchema
>

export const OptedOutExceptionSchema = Schema.Unknown

export type OptedOutException = Schema.Schema.Type<typeof OptedOutExceptionSchema>

export const UserErrorExceptionSchema = Schema.Unknown

export type UserErrorException = Schema.Schema.Type<typeof UserErrorExceptionSchema>

export const TopicARNSchema = Schema.String

export type TopicARN = Schema.Schema.Type<typeof TopicARNSchema>

export const CreateTopicResponseSchema = Schema.Struct({
  TopicArn: Schema.optionalKey(
    (() => {
      const M0 = TopicARNSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) assigned to the created topic.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response from CreateTopic action.' })

export type CreateTopicResponse = Schema.Schema.Type<typeof CreateTopicResponseSchema>

export const AttributeValueSchema = Schema.String

export type AttributeValue = Schema.Schema.Type<typeof AttributeValueSchema>

export const TagKeySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)

export type TagKey = Schema.Schema.Type<typeof TagKeySchema>

export const TagValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type TagValue = Schema.Schema.Type<typeof TagValueSchema>

export const TagSchema = Schema.Struct({
  Key: (() => {
    const M0 = TagKeySchema
    const M1 = Schema.Unknown.annotate({ description: 'The required key portion of the tag.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Value: (() => {
    const M0 = TagValueSchema
    const M1 = Schema.Unknown.annotate({ description: 'The optional value portion of the tag.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'The list of tags to be added to the specified topic.' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TopicLimitExceededExceptionSchema = Schema.Unknown

export type TopicLimitExceededException = Schema.Schema.Type<
  typeof TopicLimitExceededExceptionSchema
>

export const InvalidSecurityExceptionSchema = Schema.Unknown

export type InvalidSecurityException = Schema.Schema.Type<typeof InvalidSecurityExceptionSchema>

export const TagLimitExceededExceptionSchema = Schema.Unknown

export type TagLimitExceededException = Schema.Schema.Type<typeof TagLimitExceededExceptionSchema>

export const StaleTagExceptionSchema = Schema.Unknown

export type StaleTagException = Schema.Schema.Type<typeof StaleTagExceptionSchema>

export const TagPolicyExceptionSchema = Schema.Unknown

export type TagPolicyException = Schema.Schema.Type<typeof TagPolicyExceptionSchema>

export const ConcurrentAccessExceptionSchema = Schema.Unknown

export type ConcurrentAccessException = Schema.Schema.Type<typeof ConcurrentAccessExceptionSchema>

export const DeleteSMSSandboxPhoneNumberResultSchema = Schema.Struct({})

export type DeleteSMSSandboxPhoneNumberResult = Schema.Schema.Type<
  typeof DeleteSMSSandboxPhoneNumberResultSchema
>

export const ResourceNotFoundExceptionSchema = Schema.Unknown

export type ResourceNotFoundException = Schema.Schema.Type<typeof ResourceNotFoundExceptionSchema>

export const GetDataProtectionPolicyResponseSchema = Schema.Struct({
  DataProtectionPolicy: Schema.optionalKey(
    (() => {
      const M0 = AttributeValueSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Retrieves the <code>DataProtectionPolicy</code> in JSON string format.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type GetDataProtectionPolicyResponse = Schema.Schema.Type<
  typeof GetDataProtectionPolicyResponseSchema
>

export const MapStringToStringSchema = Schema.Record(Schema.String, StringSchema)

export type MapStringToString = Schema.Schema.Type<typeof MapStringToStringSchema>

export const GetEndpointAttributesResponseSchema = Schema.Struct({
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = MapStringToStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Attributes include the following:</p> <ul> <li> <p> <code>CustomUserData</code> – arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p> </li> <li> <p> <code>Enabled</code> – flag that enables/disables delivery to the endpoint. Amazon SNS will set this to false when a notification service indicates to Amazon SNS that the endpoint is invalid. Users can set it back to true, typically after updating Token.</p> </li> <li> <p> <code>Token</code> – device token, also referred to as a registration id, for an app and mobile device. This is returned from the notification service when an app and mobile device are registered with the notification service.</p> <note> <p>The device token for the iOS platform is returned in lowercase.</p> </note> </li> </ul>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response from GetEndpointAttributes of the EndpointArn.' })

export type GetEndpointAttributesResponse = Schema.Schema.Type<
  typeof GetEndpointAttributesResponseSchema
>

export const GetPlatformApplicationAttributesResponseSchema = Schema.Struct({
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = MapStringToStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>Attributes include the following:</p> <ul> <li> <p> <code>AppleCertificateExpiryDate</code> – The expiry date of the SSL certificate used to configure certificate-based authentication.</p> </li> <li> <p> <code>ApplePlatformTeamID</code> – The Apple developer account ID used to configure token-based authentication.</p> </li> <li> <p> <code>ApplePlatformBundleID</code> – The app identifier used to configure token-based authentication.</p> </li> <li> <p> <code>EventEndpointCreated</code> – Topic ARN to which EndpointCreated event notifications should be sent.</p> </li> <li> <p> <code>EventEndpointDeleted</code> – Topic ARN to which EndpointDeleted event notifications should be sent.</p> </li> <li> <p> <code>EventEndpointUpdated</code> – Topic ARN to which EndpointUpdate event notifications should be sent.</p> </li> <li> <p> <code>EventDeliveryFailure</code> – Topic ARN to which DeliveryFailure event notifications should be sent upon Direct Publish delivery failure (permanent) to one of the application's endpoints.</p> </li> </ul>",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for GetPlatformApplicationAttributes action.' })

export type GetPlatformApplicationAttributesResponse = Schema.Schema.Type<
  typeof GetPlatformApplicationAttributesResponseSchema
>

export const GetSMSAttributesResponseSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    (() => {
      const M0 = MapStringToStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The SMS attribute names and their values.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'The response from the <code>GetSMSAttributes</code> request.' })

export type GetSMSAttributesResponse = Schema.Schema.Type<typeof GetSMSAttributesResponseSchema>

export const GetSMSSandboxAccountStatusResultSchema = Schema.Struct({
  IsInSandbox: (() => {
    const M0 = BooleanSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Indicates whether the calling Amazon Web Services account is in the SMS sandbox.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type GetSMSSandboxAccountStatusResult = Schema.Schema.Type<
  typeof GetSMSSandboxAccountStatusResultSchema
>

export const SubscriptionAttributesMapSchema = Schema.Record(Schema.String, AttributeValueSchema)

export type SubscriptionAttributesMap = Schema.Schema.Type<typeof SubscriptionAttributesMapSchema>

export const GetSubscriptionAttributesResponseSchema = Schema.Struct({
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = SubscriptionAttributesMapSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>A map of the subscription's attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>ConfirmationWasAuthenticated</code> – <code>true</code> if the subscription confirmation request was authenticated.</p> </li> <li> <p> <code>DeliveryPolicy</code> – The JSON serialization of the subscription's delivery policy.</p> </li> <li> <p> <code>EffectiveDeliveryPolicy</code> – The JSON serialization of the effective delivery policy that takes into account the topic delivery policy and account system defaults.</p> </li> <li> <p> <code>FilterPolicy</code> – The filter policy JSON that is assigned to the subscription. For more information, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html\">Amazon SNS Message Filtering</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>Owner</code> – The Amazon Web Services account ID of the subscription's owner.</p> </li> <li> <p> <code>PendingConfirmation</code> – <code>true</code> if the subscription hasn't been confirmed. To confirm a pending subscription, call the <code>ConfirmSubscription</code> action with a confirmation token.</p> </li> <li> <p> <code>RawMessageDelivery</code> – <code>true</code> if raw message delivery is enabled for the subscription. Raw messages are free of JSON formatting and can be sent to HTTP/S and Amazon SQS endpoints.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can't be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> <li> <p> <code>SubscriptionArn</code> – The subscription's ARN.</p> </li> <li> <p> <code>TopicArn</code> – The topic ARN that the subscription is associated with.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html\">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for GetSubscriptionAttributes action.' })

export type GetSubscriptionAttributesResponse = Schema.Schema.Type<
  typeof GetSubscriptionAttributesResponseSchema
>

export const TopicAttributesMapSchema = Schema.Record(Schema.String, AttributeValueSchema)

export type TopicAttributesMap = Schema.Schema.Type<typeof TopicAttributesMapSchema>

export const GetTopicAttributesResponseSchema = Schema.Struct({
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = TopicAttributesMapSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>A map of the topic\'s attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The JSON serialization of the topic\'s delivery policy.</p> </li> <li> <p> <code>DisplayName</code> – The human-readable name used in the <code>From</code> field for notifications to <code>email</code> and <code>email-json</code> endpoints.</p> </li> <li> <p> <code>EffectiveDeliveryPolicy</code> – The JSON serialization of the effective delivery policy, taking system defaults into account.</p> </li> <li> <p> <code>Owner</code> – The Amazon Web Services account ID of the topic\'s owner.</p> </li> <li> <p> <code>Policy</code> – The JSON serialization of the topic\'s access control policy.</p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS.</p> <ul> <li> <p>By default, <code>SignatureVersion</code> is set to <b>1</b>. The signature is a Base64-encoded <b>SHA1withRSA</b> signature.</p> </li> <li> <p>When you set <code>SignatureVersion</code> to <b>2</b>. Amazon SNS uses a Base64-encoded <b>SHA256withRSA</b> signature. </p> <note> <p>If the API response does not include the <code>SignatureVersion</code> attribute, it means that the <code>SignatureVersion</code> for the topic has value <b>1</b>.</p> </note> </li> </ul> </li> <li> <p> <code>SubscriptionsConfirmed</code> – The number of confirmed subscriptions for the topic.</p> </li> <li> <p> <code>SubscriptionsDeleted</code> – The number of deleted subscriptions for the topic.</p> </li> <li> <p> <code>SubscriptionsPending</code> – The number of subscriptions pending confirmation for the topic.</p> </li> <li> <p> <code>TopicArn</code> – The topic\'s ARN.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side-encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> - The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>.</p> </li> </ul> <p>The following attributes apply only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>FifoTopic</code> – When this is set to <code>true</code>, a FIFO topic is created.</p> </li> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for GetTopicAttributes action.' })

export type GetTopicAttributesResponse = Schema.Schema.Type<typeof GetTopicAttributesResponseSchema>

export const EndpointSchema = Schema.Struct({
  EndpointArn: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The <code>EndpointArn</code> for mobile app and device.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = MapStringToStringSchema
      const M1 = Schema.Unknown.annotate({ description: 'Attributes for endpoint.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'The endpoint for mobile app and device.' })

export type Endpoint = Schema.Schema.Type<typeof EndpointSchema>

export const ListOfEndpointsSchema = Schema.Array(EndpointSchema)

export type ListOfEndpoints = Schema.Schema.Type<typeof ListOfEndpointsSchema>

export const ListEndpointsByPlatformApplicationResponseSchema = Schema.Struct({
  Endpoints: Schema.optionalKey(
    (() => {
      const M0 = ListOfEndpointsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Endpoints returned for ListEndpointsByPlatformApplication action.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'NextToken string is returned when calling ListEndpointsByPlatformApplication action if additional records are available after the first page results.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for ListEndpointsByPlatformApplication action.' })

export type ListEndpointsByPlatformApplicationResponse = Schema.Schema.Type<
  typeof ListEndpointsByPlatformApplicationResponseSchema
>

export const NextTokenSchema = Schema.String

export type NextToken = Schema.Schema.Type<typeof NextTokenSchema>

export const TimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const Iso2CountryCodeSchema = Schema.String.check(
  Schema.isPattern(/^[A-Za-z]{2}$/),
  Schema.makeFilter((input) => [...input].length <= 2, {
    expected: 'a string of at most 2 characters',
  }),
).annotate({
  description:
    'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region. For example, GB or US.',
})

export type Iso2CountryCode = Schema.Schema.Type<typeof Iso2CountryCodeSchema>

export const RouteTypeSchema = Schema.Literals([
  'Transactional',
  'Promotional',
  'Premium',
]).annotate({
  description:
    'Enum listing out all supported route types. The following enum values are supported. 1. Transactional : Non-marketing traffic 2. Promotional : Marketing 3. Premium : Premium routes for OTP delivery to the carriers',
})

export type RouteType = Schema.Schema.Type<typeof RouteTypeSchema>

export const NumberCapabilitySchema = Schema.Literals(['SMS', 'MMS', 'VOICE']).annotate({
  description: 'Enum listing out all supported number capabilities.',
})

export type NumberCapability = Schema.Schema.Type<typeof NumberCapabilitySchema>

export const NumberCapabilityListSchema = Schema.Array(NumberCapabilitySchema).annotate({
  description: 'List of number capability (SMS,MMS,Voice).',
})

export type NumberCapabilityList = Schema.Schema.Type<typeof NumberCapabilityListSchema>

export const PhoneNumberInformationSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    (() => {
      const M0 = TimestampSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The date and time when the phone number was created.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  PhoneNumber: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({ description: 'The phone number.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Status: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the phone number.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Iso2CountryCode: Schema.optionalKey(
    (() => {
      const M0 = Iso2CountryCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The two-character code for the country or region, in ISO 3166-1 alpha-2 format.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  RouteType: Schema.optionalKey(
    (() => {
      const M0 = RouteTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The list of supported routes.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NumberCapabilities: Schema.optionalKey(
    (() => {
      const M0 = NumberCapabilityListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The capabilities of each phone number.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'A list of phone numbers and their metadata.' })

export type PhoneNumberInformation = Schema.Schema.Type<typeof PhoneNumberInformationSchema>

export const PhoneNumberInformationListSchema = Schema.Array(PhoneNumberInformationSchema).annotate(
  { description: 'List of customer owned phone numbers.' },
)

export type PhoneNumberInformationList = Schema.Schema.Type<typeof PhoneNumberInformationListSchema>

export const ListOriginationNumbersResultSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A <code>NextToken</code> string is returned when you call the <code>ListOriginationNumbers</code> operation if additional pages of records are available.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  PhoneNumbers: Schema.optionalKey(
    (() => {
      const M0 = PhoneNumberInformationListSchema
      const M1 = Schema.Unknown.annotate({
        description: "A list of the calling account's verified and pending origination numbers.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListOriginationNumbersResult = Schema.Schema.Type<
  typeof ListOriginationNumbersResultSchema
>

export const ValidationExceptionSchema = Schema.Unknown

export type ValidationException = Schema.Schema.Type<typeof ValidationExceptionSchema>

export const PhoneNumberSchema = Schema.String

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const PhoneNumberListSchema = Schema.Array(PhoneNumberSchema)

export type PhoneNumberList = Schema.Schema.Type<typeof PhoneNumberListSchema>

export const String2Schema = Schema.String

export type String2 = Schema.Schema.Type<typeof String2Schema>

export const ListPhoneNumbersOptedOutResponseSchema = Schema.Struct({
  phoneNumbers: Schema.optionalKey(
    (() => {
      const M0 = PhoneNumberListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A list of phone numbers that are opted out of receiving SMS messages. The list is paginated, and each page can contain up to 100 phone numbers.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = String2Schema
      const M1 = Schema.Unknown.annotate({
        description:
          'A <code>NextToken</code> string is returned when you call the <code>ListPhoneNumbersOptedOut</code> action if additional records are available after the first page of results.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'The response from the <code>ListPhoneNumbersOptedOut</code> action.' })

export type ListPhoneNumbersOptedOutResponse = Schema.Schema.Type<
  typeof ListPhoneNumbersOptedOutResponseSchema
>

export const PlatformApplicationSchema = Schema.Struct({
  PlatformApplicationArn: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'PlatformApplicationArn for platform application object.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = MapStringToStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Attributes for platform application object.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Platform application object.' })

export type PlatformApplication = Schema.Schema.Type<typeof PlatformApplicationSchema>

export const ListOfPlatformApplicationsSchema = Schema.Array(PlatformApplicationSchema)

export type ListOfPlatformApplications = Schema.Schema.Type<typeof ListOfPlatformApplicationsSchema>

export const ListPlatformApplicationsResponseSchema = Schema.Struct({
  PlatformApplications: Schema.optionalKey(
    (() => {
      const M0 = ListOfPlatformApplicationsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Platform applications returned when calling ListPlatformApplications action.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'NextToken string is returned when calling ListPlatformApplications action if additional records are available after the first page results.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for ListPlatformApplications action.' })

export type ListPlatformApplicationsResponse = Schema.Schema.Type<
  typeof ListPlatformApplicationsResponseSchema
>

export const PhoneNumberStringSchema = Schema.String.check(
  Schema.isPattern(/^(\+[0-9]{8,}|[0-9]{0,9})$/),
  Schema.makeFilter((input) => [...input].length <= 20, {
    expected: 'a string of at most 20 characters',
  }),
)

export type PhoneNumberString = Schema.Schema.Type<typeof PhoneNumberStringSchema>

export const SMSSandboxPhoneNumberVerificationStatusSchema = Schema.Literals([
  'Pending',
  'Verified',
]).annotate({
  description:
    'Enum listing out all supported destination phone number verification statuses. The following enum values are supported. 1. PENDING : The destination phone number is pending verification. 2. VERIFIED : The destination phone number is verified.',
})

export type SMSSandboxPhoneNumberVerificationStatus = Schema.Schema.Type<
  typeof SMSSandboxPhoneNumberVerificationStatusSchema
>

export const SMSSandboxPhoneNumberSchema = Schema.Struct({
  PhoneNumber: Schema.optionalKey(
    (() => {
      const M0 = PhoneNumberStringSchema
      const M1 = Schema.Unknown.annotate({ description: 'The destination phone number.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Status: Schema.optionalKey(
    (() => {
      const M0 = SMSSandboxPhoneNumberVerificationStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: "The destination phone number's verification status.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    '<p>A verified or pending destination phone number in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
})

export type SMSSandboxPhoneNumber = Schema.Schema.Type<typeof SMSSandboxPhoneNumberSchema>

export const SMSSandboxPhoneNumberListSchema = Schema.Array(SMSSandboxPhoneNumberSchema)

export type SMSSandboxPhoneNumberList = Schema.Schema.Type<typeof SMSSandboxPhoneNumberListSchema>

export const ListSMSSandboxPhoneNumbersResultSchema = Schema.Struct({
  PhoneNumbers: (() => {
    const M0 = SMSSandboxPhoneNumberListSchema
    const M1 = Schema.Unknown.annotate({
      description: "A list of the calling account's pending and verified phone numbers.",
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = String2Schema
      const M1 = Schema.Unknown.annotate({
        description:
          'A <code>NextToken</code> string is returned when you call the <code>ListSMSSandboxPhoneNumbersInput</code> operation if additional pages of records are available.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListSMSSandboxPhoneNumbersResult = Schema.Schema.Type<
  typeof ListSMSSandboxPhoneNumbersResultSchema
>

export const AccountSchema = Schema.String

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const ProtocolSchema = Schema.String

export type Protocol = Schema.Schema.Type<typeof ProtocolSchema>

export const Endpoint2Schema = Schema.String

export type Endpoint2 = Schema.Schema.Type<typeof Endpoint2Schema>

export const SubscriptionSchema = Schema.Struct({
  SubscriptionArn: Schema.optionalKey(
    (() => {
      const M0 = SubscriptionARNSchema
      const M1 = Schema.Unknown.annotate({ description: "The subscription's ARN." })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Owner: Schema.optionalKey(
    (() => {
      const M0 = AccountSchema
      const M1 = Schema.Unknown.annotate({ description: "The subscription's owner." })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Protocol: Schema.optionalKey(
    (() => {
      const M0 = ProtocolSchema
      const M1 = Schema.Unknown.annotate({ description: "The subscription's protocol." })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Endpoint: Schema.optionalKey(
    (() => {
      const M0 = Endpoint2Schema
      const M1 = Schema.Unknown.annotate({
        description: "The subscription's endpoint (format depends on the protocol).",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  TopicArn: Schema.optionalKey(
    (() => {
      const M0 = TopicARNSchema
      const M1 = Schema.Unknown.annotate({ description: "The ARN of the subscription's topic." })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'A wrapper type for the attributes of an Amazon SNS subscription.' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionsListSchema = Schema.Array(SubscriptionSchema)

export type SubscriptionsList = Schema.Schema.Type<typeof SubscriptionsListSchema>

export const ListSubscriptionsResponseSchema = Schema.Struct({
  Subscriptions: Schema.optionalKey(
    (() => {
      const M0 = SubscriptionsListSchema
      const M1 = Schema.Unknown.annotate({ description: 'A list of subscriptions.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Token to pass along to the next <code>ListSubscriptions</code> request. This element is returned if there are more subscriptions to retrieve.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for ListSubscriptions action' })

export type ListSubscriptionsResponse = Schema.Schema.Type<typeof ListSubscriptionsResponseSchema>

export const ListSubscriptionsByTopicResponseSchema = Schema.Struct({
  Subscriptions: Schema.optionalKey(
    (() => {
      const M0 = SubscriptionsListSchema
      const M1 = Schema.Unknown.annotate({ description: 'A list of subscriptions.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Token to pass along to the next <code>ListSubscriptionsByTopic</code> request. This element is returned if there are more subscriptions to retrieve.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for ListSubscriptionsByTopic action.' })

export type ListSubscriptionsByTopicResponse = Schema.Schema.Type<
  typeof ListSubscriptionsByTopicResponseSchema
>

export const TagListSchema = Schema.Array(TagSchema)

export type TagList = Schema.Schema.Type<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Schema.Struct({
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The tags associated with the specified topic.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListTagsForResourceResponse = Schema.Schema.Type<
  typeof ListTagsForResourceResponseSchema
>

export const TopicSchema = Schema.Struct({
  TopicArn: Schema.optionalKey(
    (() => {
      const M0 = TopicARNSchema
      const M1 = Schema.Unknown.annotate({ description: "The topic's ARN." })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    "A wrapper type for the topic's Amazon Resource Name (ARN). To retrieve a topic's attributes, use <code>GetTopicAttributes</code>.",
})

export type Topic = Schema.Schema.Type<typeof TopicSchema>

export const TopicsListSchema = Schema.Array(TopicSchema)

export type TopicsList = Schema.Schema.Type<typeof TopicsListSchema>

export const ListTopicsResponseSchema = Schema.Struct({
  Topics: Schema.optionalKey(
    (() => {
      const M0 = TopicsListSchema
      const M1 = Schema.Unknown.annotate({ description: 'A list of topic ARNs.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Token to pass along to the next <code>ListTopics</code> request. This element is returned if there are additional topics to retrieve.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for ListTopics action.' })

export type ListTopicsResponse = Schema.Schema.Type<typeof ListTopicsResponseSchema>

export const OptInPhoneNumberResponseSchema = Schema.Struct({}).annotate({
  description: 'The response for the OptInPhoneNumber action.',
})

export type OptInPhoneNumberResponse = Schema.Schema.Type<typeof OptInPhoneNumberResponseSchema>

export const MessageIdSchema = Schema.String

export type MessageId = Schema.Schema.Type<typeof MessageIdSchema>

export const PublishResponseSchema = Schema.Struct({
  MessageId: Schema.optionalKey(
    (() => {
      const M0 = MessageIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Unique identifier assigned to the published message.</p> <p>Length Constraint: Maximum 100 characters</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SequenceNumber: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>This response element applies only to FIFO (first-in-first-out) topics. </p> <p>The sequence number is a large, non-consecutive number that Amazon SNS assigns to each message. The length of <code>SequenceNumber</code> is 128 bits. <code>SequenceNumber</code> continues to increase for each <code>MessageGroupId</code>.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for Publish action.' })

export type PublishResponse = Schema.Schema.Type<typeof PublishResponseSchema>

export const BinarySchema = Schema.String

export type Binary = Schema.Schema.Type<typeof BinarySchema>

export const MessageAttributeValueSchema = Schema.Struct({
  DataType: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Amazon SNS supports the following logical data types: String, String.Array, Number, and Binary. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html#SNSMessageAttributes.DataTypes">Message Attribute Data Types</a>.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  StringValue: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Strings are Unicode with UTF8 binary encoding. For a list of code values, see <a href="https://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  BinaryValue: Schema.optionalKey(
    (() => {
      const M0 = BinarySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Binary type attributes can store any binary data, for example, compressed data, encrypted data, or images.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    '<p>The user-specified message attribute value. For string data types, the value attribute has the same restrictions on the content as the message body. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a>.</p> <p>Name, type, and value must not be empty or null. In addition, the message body should not be empty or null. All parts of the message attribute, including name, type, and value, are included in the message size restriction, which is currently 256 KB (262,144 bytes). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html">Amazon SNS message attributes</a> and <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_publish-to-phone.html">Publishing to a mobile phone</a> in the <i>Amazon SNS Developer Guide.</i> </p>',
})

export type MessageAttributeValue = Schema.Schema.Type<typeof MessageAttributeValueSchema>

export const InvalidParameterValueExceptionSchema = Schema.Unknown

export type InvalidParameterValueException = Schema.Schema.Type<
  typeof InvalidParameterValueExceptionSchema
>

export const EndpointDisabledExceptionSchema = Schema.Unknown

export type EndpointDisabledException = Schema.Schema.Type<typeof EndpointDisabledExceptionSchema>

export const PlatformApplicationDisabledExceptionSchema = Schema.Unknown

export type PlatformApplicationDisabledException = Schema.Schema.Type<
  typeof PlatformApplicationDisabledExceptionSchema
>

export const KMSDisabledExceptionSchema = Schema.Unknown

export type KMSDisabledException = Schema.Schema.Type<typeof KMSDisabledExceptionSchema>

export const KMSInvalidStateExceptionSchema = Schema.Unknown

export type KMSInvalidStateException = Schema.Schema.Type<typeof KMSInvalidStateExceptionSchema>

export const KMSNotFoundExceptionSchema = Schema.Unknown

export type KMSNotFoundException = Schema.Schema.Type<typeof KMSNotFoundExceptionSchema>

export const KMSOptInRequiredSchema = Schema.Unknown

export type KMSOptInRequired = Schema.Schema.Type<typeof KMSOptInRequiredSchema>

export const KMSThrottlingExceptionSchema = Schema.Unknown

export type KMSThrottlingException = Schema.Schema.Type<typeof KMSThrottlingExceptionSchema>

export const KMSAccessDeniedExceptionSchema = Schema.Unknown

export type KMSAccessDeniedException = Schema.Schema.Type<typeof KMSAccessDeniedExceptionSchema>

export const PublishBatchResultEntrySchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The <code>Id</code> of an entry in a batch request.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MessageId: Schema.optionalKey(
    (() => {
      const M0 = MessageIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'An identifier for the message.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SequenceNumber: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The large, non-consecutive number that Amazon SNS assigns to each message.</p> <p>The length of <code>SequenceNumber</code> is 128 bits. <code>SequenceNumber</code> continues to increase for a particular <code>MessageGroupId</code>.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description: 'Encloses data related to a successful message in a batch request for topic.',
})

export type PublishBatchResultEntry = Schema.Schema.Type<typeof PublishBatchResultEntrySchema>

export const PublishBatchResultEntryListSchema = Schema.Array(PublishBatchResultEntrySchema)

export type PublishBatchResultEntryList = Schema.Schema.Type<
  typeof PublishBatchResultEntryListSchema
>

export const BatchResultErrorEntrySchema = Schema.Struct({
  Id: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The <code>Id</code> of an entry in a batch request',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Code: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'An error code representing why the action failed on this entry.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Message: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A message explaining why the action failed on this entry.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SenderFault: (() => {
    const M0 = BooleanSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Specifies whether the error happened due to the caller of the batch API action.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Gives a detailed description of failed messages in the batch.' })

export type BatchResultErrorEntry = Schema.Schema.Type<typeof BatchResultErrorEntrySchema>

export const BatchResultErrorEntryListSchema = Schema.Array(BatchResultErrorEntrySchema)

export type BatchResultErrorEntryList = Schema.Schema.Type<typeof BatchResultErrorEntryListSchema>

export const PublishBatchResponseSchema = Schema.Struct({
  Successful: Schema.optionalKey(
    (() => {
      const M0 = PublishBatchResultEntryListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A list of successful <code>PublishBatch</code> responses.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Failed: Schema.optionalKey(
    (() => {
      const M0 = BatchResultErrorEntryListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A list of failed <code>PublishBatch</code> responses. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type PublishBatchResponse = Schema.Schema.Type<typeof PublishBatchResponseSchema>

export const MessageSchema = Schema.String

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const SubjectSchema = Schema.String

export type Subject = Schema.Schema.Type<typeof SubjectSchema>

export const MessageStructureSchema = Schema.String

export type MessageStructure = Schema.Schema.Type<typeof MessageStructureSchema>

export const MessageAttributeMapSchema = Schema.Record(Schema.String, MessageAttributeValueSchema)

export type MessageAttributeMap = Schema.Schema.Type<typeof MessageAttributeMapSchema>

export const PublishBatchRequestEntrySchema = Schema.Struct({
  Id: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>An identifier for the message in this batch.</p> <note> <p>The <code>Ids</code> of a batch request must be unique within a request. </p> <p>This identifier can have up to 80 characters. The following characters are accepted: alphanumeric characters, hyphens(-), and underscores (_). </p> </note>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Message: (() => {
    const M0 = MessageSchema
    const M1 = Schema.Unknown.annotate({ description: 'The body of the message.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Subject: Schema.optionalKey(
    (() => {
      const M0 = SubjectSchema
      const M1 = Schema.Unknown.annotate({ description: 'The subject of the batch message.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MessageStructure: Schema.optionalKey(
    (() => {
      const M0 = MessageStructureSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Set <code>MessageStructure</code> to <code>json</code> if you want to send a different message for each protocol. For example, using one publish action, you can send a short message to your SMS subscribers and a longer message to your email subscribers. If you set <code>MessageStructure</code> to <code>json</code>, the value of the <code>Message</code> parameter must: </p> <ul> <li> <p>be a syntactically valid JSON object; and</p> </li> <li> <p>contain at least a top-level JSON key of "default" with a value that is a string.</p> </li> </ul> <p>You can define other top-level keys that define the message you want to send to a specific transport protocol (e.g. http). </p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MessageAttributes: Schema.optionalKey(
    (() => {
      const M0 = MessageAttributeMapSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Each message attribute consists of a <code>Name</code>, <code>Type</code>, and <code>Value</code>. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-message-attributes.html">Amazon SNS message attributes</a> in the Amazon SNS Developer Guide.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MessageDeduplicationId: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The token used for deduplication of messages within a 5-minute minimum deduplication interval. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, subsequent messages with the same <code>MessageDeduplicationId</code> are accepted successfully but aren't delivered.</p> <ul> <li> <p>Every message must have a unique <code>MessageDeduplicationId</code>.</p> <ul> <li> <p>You may provide a <code>MessageDeduplicationId</code> explicitly.</p> </li> <li> <p>If you aren't able to provide a <code>MessageDeduplicationId</code> and you enable <code>ContentBasedDeduplication</code> for your topic, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> </li> <li> <p>If you don't provide a <code>MessageDeduplicationId</code> and the topic doesn't have <code>ContentBasedDeduplication</code> set, the action fails with an error.</p> </li> <li> <p>If the topic has a <code>ContentBasedDeduplication</code> set, your <code>MessageDeduplicationId</code> overrides the generated one. </p> </li> </ul> </li> <li> <p>When <code>ContentBasedDeduplication</code> is in effect, messages with identical content sent within the deduplication interval are treated as duplicates and only one copy of the message is delivered.</p> </li> <li> <p>If you send one message with <code>ContentBasedDeduplication</code> enabled, and then another message with a <code>MessageDeduplicationId</code> that is the same as the one generated for the first <code>MessageDeduplicationId</code>, the two messages are treated as duplicates and only one copy of the message is delivered. </p> </li> </ul> <note> <p>The <code>MessageDeduplicationId</code> is available to the consumer of the message (this can be useful for troubleshooting delivery issues).</p> <p>If a message is sent successfully but the acknowledgement is lost and the message is resent with the same <code>MessageDeduplicationId</code> after the deduplication interval, Amazon SNS can't detect duplicate messages. </p> <p>Amazon SNS continues to keep track of the message deduplication ID even after the message is received and deleted. </p> </note> <p>The length of <code>MessageDeduplicationId</code> is 128 characters.</p> <p> <code>MessageDeduplicationId</code> can contain alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p>",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MessageGroupId: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). To interleave multiple ordered streams within a single topic, use <code>MessageGroupId</code> values (for example, session data for multiple users). In this scenario, multiple consumers can process the topic, but the session data of each user is processed in a FIFO fashion. </p> <p>You must associate a non-empty <code>MessageGroupId</code> with a message. If you don't provide a <code>MessageGroupId</code>, the action fails. </p> <p>The length of <code>MessageGroupId</code> is 128 characters.</p> <p> <code>MessageGroupId</code> can contain alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <important> <p> <code>MessageGroupId</code> is required for FIFO topics. You can't use it for standard topics. </p> </important>",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'Contains the details of a single Amazon SNS message along with an <code>Id</code> that identifies a message within the batch. ',
})

export type PublishBatchRequestEntry = Schema.Schema.Type<typeof PublishBatchRequestEntrySchema>

export const BatchEntryIdsNotDistinctExceptionSchema = Schema.Unknown

export type BatchEntryIdsNotDistinctException = Schema.Schema.Type<
  typeof BatchEntryIdsNotDistinctExceptionSchema
>

export const BatchRequestTooLongExceptionSchema = Schema.Unknown

export type BatchRequestTooLongException = Schema.Schema.Type<
  typeof BatchRequestTooLongExceptionSchema
>

export const EmptyBatchRequestExceptionSchema = Schema.Unknown

export type EmptyBatchRequestException = Schema.Schema.Type<typeof EmptyBatchRequestExceptionSchema>

export const InvalidBatchEntryIdExceptionSchema = Schema.Unknown

export type InvalidBatchEntryIdException = Schema.Schema.Type<
  typeof InvalidBatchEntryIdExceptionSchema
>

export const TooManyEntriesInBatchRequestExceptionSchema = Schema.Unknown

export type TooManyEntriesInBatchRequestException = Schema.Schema.Type<
  typeof TooManyEntriesInBatchRequestExceptionSchema
>

export const SetSMSAttributesResponseSchema = Schema.Struct({}).annotate({
  description: 'The response for the SetSMSAttributes action.',
})

export type SetSMSAttributesResponse = Schema.Schema.Type<typeof SetSMSAttributesResponseSchema>

export const SubscribeResponseSchema = Schema.Struct({
  SubscriptionArn: Schema.optionalKey(
    (() => {
      const M0 = SubscriptionARNSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The ARN of the subscription if it is confirmed, or the string "pending confirmation" if the subscription requires confirmation. However, if the API request parameter <code>ReturnSubscriptionArn</code> is true, then the value is always the subscription ARN, even if the subscription requires confirmation.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Response for Subscribe action.' })

export type SubscribeResponse = Schema.Schema.Type<typeof SubscribeResponseSchema>

export const TagResourceResponseSchema = Schema.Struct({})

export type TagResourceResponse = Schema.Schema.Type<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Schema.Struct({})

export type UntagResourceResponse = Schema.Schema.Type<typeof UntagResourceResponseSchema>

export const VerifySMSSandboxPhoneNumberResultSchema = Schema.Struct({}).annotate({
  description: "The destination phone number's verification status.",
})

export type VerifySMSSandboxPhoneNumberResult = Schema.Schema.Type<
  typeof VerifySMSSandboxPhoneNumberResultSchema
>

export const VerificationExceptionSchema = Schema.Unknown

export type VerificationException = Schema.Schema.Type<typeof VerificationExceptionSchema>

export const ActionsListSchema = Schema.Array(ActionSchema)

export type ActionsList = Schema.Schema.Type<typeof ActionsListSchema>

export const LabelSchema = Schema.String

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const DelegatesListSchema = Schema.Array(DelegateSchema)

export type DelegatesList = Schema.Schema.Type<typeof DelegatesListSchema>

export const AddPermissionInputSchema = Schema.Struct({
  TopicArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the topic whose access control policy you wish to modify.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Label: (() => {
    const M0 = LabelSchema
    const M1 = Schema.Unknown.annotate({
      description: 'A unique identifier for the new policy statement.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  AWSAccountId: (() => {
    const M0 = DelegatesListSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The Amazon Web Services account IDs of the users (principals) who will be given access to the specified actions. The users must have Amazon Web Services account, but do not need to be signed up for this service.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  ActionName: (() => {
    const M0 = ActionsListSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The action you want to allow for the specified principal(s).</p> <p>Valid values: Any Amazon SNS action name, for example <code>Publish</code>.</p>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type AddPermissionInput = Schema.Schema.Type<typeof AddPermissionInputSchema>

export const AmazonResourceNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1011, {
    expected: 'a string of at most 1011 characters',
  }),
)

export type AmazonResourceName = Schema.Schema.Type<typeof AmazonResourceNameSchema>

export const CheckIfPhoneNumberIsOptedOutInputSchema = Schema.Struct({
  phoneNumber: (() => {
    const M0 = PhoneNumberSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The phone number for which you want to check the opt out status.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'The input for the <code>CheckIfPhoneNumberIsOptedOut</code> action.' })

export type CheckIfPhoneNumberIsOptedOutInput = Schema.Schema.Type<
  typeof CheckIfPhoneNumberIsOptedOutInputSchema
>

export const TokenSchema = Schema.String

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const AuthenticateOnUnsubscribeSchema = Schema.String

export type AuthenticateOnUnsubscribe = Schema.Schema.Type<typeof AuthenticateOnUnsubscribeSchema>

export const ConfirmSubscriptionInputSchema = Schema.Struct({
  TopicArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the topic for which you wish to confirm a subscription.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Token: (() => {
    const M0 = TokenSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Short-lived token sent to an endpoint during the <code>Subscribe</code> action.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  AuthenticateOnUnsubscribe: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateOnUnsubscribeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Disallows unauthenticated unsubscribes of the subscription. If the value of this parameter is <code>true</code> and the request has an Amazon Web Services signature, then only the topic owner and the subscription owner can unsubscribe the endpoint. The unsubscribe action requires Amazon Web Services authentication. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for ConfirmSubscription action.' })

export type ConfirmSubscriptionInput = Schema.Schema.Type<typeof ConfirmSubscriptionInputSchema>

export const CreatePlatformApplicationInputSchema = Schema.Struct({
  Name: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Application names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, hyphens, and periods, and must be between 1 and 256 characters long.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Platform: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The following platforms are supported: ADM (Amazon Device Messaging), APNS (Apple Push Notification Service), APNS_SANDBOX, and GCM (Firebase Cloud Messaging).',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Attributes: (() => {
    const M0 = MapStringToStringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'For a list of attributes, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetPlatformApplicationAttributes.html">SetPlatformApplicationAttributes</a>.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for CreatePlatformApplication action.' })

export type CreatePlatformApplicationInput = Schema.Schema.Type<
  typeof CreatePlatformApplicationInputSchema
>

export const CreatePlatformEndpointInputSchema = Schema.Struct({
  PlatformApplicationArn: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'PlatformApplicationArn returned from CreatePlatformApplication is used to create a an endpoint.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Token: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Unique identifier created by the notification service for an app on a device. The specific name for Token will vary, depending on which notification service is being used. For example, when using APNS as the notification service, you need the device token. Alternatively, when using GCM (Firebase Cloud Messaging) or ADM, the device token equivalent is called the registration ID.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  CustomUserData: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = MapStringToStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'For a list of attributes, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetEndpointAttributes.html">SetEndpointAttributes</a>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for CreatePlatformEndpoint action.' })

export type CreatePlatformEndpointInput = Schema.Schema.Type<
  typeof CreatePlatformEndpointInputSchema
>

export const LanguageCodeStringSchema = Schema.Literals([
  'en-US',
  'en-GB',
  'es-419',
  'es-ES',
  'de-DE',
  'fr-CA',
  'fr-FR',
  'it-IT',
  'ja-JP',
  'pt-BR',
  'kr-KR',
  'zh-CN',
  'zh-TW',
]).annotate({ description: 'Supported language code for sending OTP message' })

export type LanguageCodeString = Schema.Schema.Type<typeof LanguageCodeStringSchema>

export const CreateSMSSandboxPhoneNumberInputSchema = Schema.Struct({
  PhoneNumber: (() => {
    const M0 = PhoneNumberStringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The destination phone number to verify. On verification, Amazon SNS adds this phone number to the list of verified phone numbers that you can send SMS messages to.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  LanguageCode: Schema.optionalKey(
    (() => {
      const M0 = LanguageCodeStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The language to use for sending the OTP. The default value is <code>en-US</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type CreateSMSSandboxPhoneNumberInput = Schema.Schema.Type<
  typeof CreateSMSSandboxPhoneNumberInputSchema
>

export const TopicNameSchema = Schema.String

export type TopicName = Schema.Schema.Type<typeof TopicNameSchema>

export const CreateTopicInputSchema = Schema.Struct({
  Name: (() => {
    const M0 = TopicNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The name of the topic you want to create.</p> <p>Constraints: Topic names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, and hyphens, and must be between 1 and 256 characters long.</p> <p>For a FIFO (first-in-first-out) topic, the name must end with the <code>.fifo</code> suffix. </p>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = TopicAttributesMapSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>CreateTopic</code> action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>DisplayName</code> – The display name to use for a topic with SMS subscriptions.</p> </li> <li> <p> <code>FifoTopic</code> – Set to true to create a FIFO topic.</p> </li> <li> <p> <code>Policy</code> – The policy that defines who can access your topic. By default, only the topic owner can publish or subscribe to the topic.</p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, <code>SignatureVersion</code> is set to <code>1</code>.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> – The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>. </p> </li> </ul> <p>The following attributes apply only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>FifoTopic</code> – When this is set to <code>true</code>, a FIFO topic is created.</p> </li> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The list of tags to add to a new topic.</p> <note> <p>To be able to tag a topic on creation, you must have the <code>sns:CreateTopic</code> and <code>sns:TagResource</code> permissions.</p> </note>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  DataProtectionPolicy: Schema.optionalKey(
    (() => {
      const M0 = AttributeValueSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The body of the policy document you want to use for this topic.</p> <p>You can only add one policy per topic.</p> <p>The policy must be in JSON string format.</p> <p>Length Constraints: Maximum length of 30,720.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for CreateTopic action.' })

export type CreateTopicInput = Schema.Schema.Type<typeof CreateTopicInputSchema>

export const DeleteEndpointInputSchema = Schema.Struct({
  EndpointArn: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({ description: 'EndpointArn of endpoint to delete.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for DeleteEndpoint action.' })

export type DeleteEndpointInput = Schema.Schema.Type<typeof DeleteEndpointInputSchema>

export const DeletePlatformApplicationInputSchema = Schema.Struct({
  PlatformApplicationArn: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'PlatformApplicationArn of platform application object to delete.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for DeletePlatformApplication action.' })

export type DeletePlatformApplicationInput = Schema.Schema.Type<
  typeof DeletePlatformApplicationInputSchema
>

export const DeleteSMSSandboxPhoneNumberInputSchema = Schema.Struct({
  PhoneNumber: (() => {
    const M0 = PhoneNumberStringSchema
    const M1 = Schema.Unknown.annotate({ description: 'The destination phone number to delete.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type DeleteSMSSandboxPhoneNumberInput = Schema.Schema.Type<
  typeof DeleteSMSSandboxPhoneNumberInputSchema
>

export const DeleteTopicInputSchema = Schema.Struct({
  TopicArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({ description: 'The ARN of the topic you want to delete.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type DeleteTopicInput = Schema.Schema.Type<typeof DeleteTopicInputSchema>

export const GetDataProtectionPolicyInputSchema = Schema.Struct({
  ResourceArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The ARN of the topic whose <code>DataProtectionPolicy</code> you want to get.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the Amazon Web Services General Reference.</p>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type GetDataProtectionPolicyInput = Schema.Schema.Type<
  typeof GetDataProtectionPolicyInputSchema
>

export const GetEndpointAttributesInputSchema = Schema.Struct({
  EndpointArn: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'EndpointArn for GetEndpointAttributes input.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for GetEndpointAttributes action.' })

export type GetEndpointAttributesInput = Schema.Schema.Type<typeof GetEndpointAttributesInputSchema>

export const GetPlatformApplicationAttributesInputSchema = Schema.Struct({
  PlatformApplicationArn: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'PlatformApplicationArn for GetPlatformApplicationAttributesInput.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for GetPlatformApplicationAttributes action.' })

export type GetPlatformApplicationAttributesInput = Schema.Schema.Type<
  typeof GetPlatformApplicationAttributesInputSchema
>

export const ListStringSchema = Schema.Array(StringSchema)

export type ListString = Schema.Schema.Type<typeof ListStringSchema>

export const GetSMSAttributesInputSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    (() => {
      const M0 = ListStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>A list of the individual attribute names, such as <code>MonthlySpendLimit</code>, for which you want values.</p> <p>For all attribute names, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetSMSAttributes.html">SetSMSAttributes</a>.</p> <p>If you don\'t use this parameter, Amazon SNS returns all SMS attributes.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'The input for the <code>GetSMSAttributes</code> request.' })

export type GetSMSAttributesInput = Schema.Schema.Type<typeof GetSMSAttributesInputSchema>

export const GetSMSSandboxAccountStatusInputSchema = Schema.Struct({})

export type GetSMSSandboxAccountStatusInput = Schema.Schema.Type<
  typeof GetSMSSandboxAccountStatusInputSchema
>

export const GetSubscriptionAttributesInputSchema = Schema.Struct({
  SubscriptionArn: (() => {
    const M0 = SubscriptionARNSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the subscription whose properties you want to get.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for GetSubscriptionAttributes.' })

export type GetSubscriptionAttributesInput = Schema.Schema.Type<
  typeof GetSubscriptionAttributesInputSchema
>

export const GetTopicAttributesInputSchema = Schema.Struct({
  TopicArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the topic whose properties you want to get.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for GetTopicAttributes action.' })

export type GetTopicAttributesInput = Schema.Schema.Type<typeof GetTopicAttributesInputSchema>

export const ListEndpointsByPlatformApplicationInputSchema = Schema.Struct({
  PlatformApplicationArn: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'PlatformApplicationArn for ListEndpointsByPlatformApplicationInput action.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'NextToken string is used when calling ListEndpointsByPlatformApplication action to retrieve additional records that are available after the first page results.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for ListEndpointsByPlatformApplication action.' })

export type ListEndpointsByPlatformApplicationInput = Schema.Schema.Type<
  typeof ListEndpointsByPlatformApplicationInputSchema
>

export const MaxItemsListOriginationNumbersSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(30),
)

export type MaxItemsListOriginationNumbers = Schema.Schema.Type<
  typeof MaxItemsListOriginationNumbersSchema
>

export const ListOriginationNumbersRequestSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Token that the previous <code>ListOriginationNumbers</code> request returns.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MaxResults: Schema.optionalKey(
    (() => {
      const M0 = MaxItemsListOriginationNumbersSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of origination numbers to return.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListOriginationNumbersRequest = Schema.Schema.Type<
  typeof ListOriginationNumbersRequestSchema
>

export const ListPhoneNumbersOptedOutInputSchema = Schema.Struct({
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = String2Schema
      const M1 = Schema.Unknown.annotate({
        description:
          'A <code>NextToken</code> string is used when you call the <code>ListPhoneNumbersOptedOut</code> action to retrieve additional records that are available after the first page of results.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'The input for the <code>ListPhoneNumbersOptedOut</code> action.' })

export type ListPhoneNumbersOptedOutInput = Schema.Schema.Type<
  typeof ListPhoneNumbersOptedOutInputSchema
>

export const ListPlatformApplicationsInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'NextToken string is used when calling ListPlatformApplications action to retrieve additional records that are available after the first page results.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for ListPlatformApplications action.' })

export type ListPlatformApplicationsInput = Schema.Schema.Type<
  typeof ListPlatformApplicationsInputSchema
>

export const MaxItemsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
)

export type MaxItems = Schema.Schema.Type<typeof MaxItemsSchema>

export const ListSMSSandboxPhoneNumbersInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Token that the previous <code>ListSMSSandboxPhoneNumbersInput</code> request returns.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MaxResults: Schema.optionalKey(
    (() => {
      const M0 = MaxItemsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of phone numbers to return.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListSMSSandboxPhoneNumbersInput = Schema.Schema.Type<
  typeof ListSMSSandboxPhoneNumbersInputSchema
>

export const ListSubscriptionsByTopicInputSchema = Schema.Struct({
  TopicArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the topic for which you wish to find subscriptions.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Token returned by the previous <code>ListSubscriptionsByTopic</code> request.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for ListSubscriptionsByTopic action.' })

export type ListSubscriptionsByTopicInput = Schema.Schema.Type<
  typeof ListSubscriptionsByTopicInputSchema
>

export const ListSubscriptionsInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Token returned by the previous <code>ListSubscriptions</code> request.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for ListSubscriptions action.' })

export type ListSubscriptionsInput = Schema.Schema.Type<typeof ListSubscriptionsInputSchema>

export const ListTagsForResourceRequestSchema = Schema.Struct({
  ResourceArn: (() => {
    const M0 = AmazonResourceNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the topic for which to list tags.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type ListTagsForResourceRequest = Schema.Schema.Type<typeof ListTagsForResourceRequestSchema>

export const ListTopicsInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Token returned by the previous <code>ListTopics</code> request.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListTopicsInput = Schema.Schema.Type<typeof ListTopicsInputSchema>

export const OTPCodeSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]+$/),
  Schema.makeFilter((input) => [...input].length >= 5, {
    expected: 'a string of at least 5 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 8, {
    expected: 'a string of at most 8 characters',
  }),
).annotate({
  description:
    'String of Origination/Destination address including phone numbers and email addresses',
})

export type OTPCode = Schema.Schema.Type<typeof OTPCodeSchema>

export const OptInPhoneNumberInputSchema = Schema.Struct({
  phoneNumber: (() => {
    const M0 = PhoneNumberSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The phone number to opt in. Use E.164 format.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for the OptInPhoneNumber action.' })

export type OptInPhoneNumberInput = Schema.Schema.Type<typeof OptInPhoneNumberInputSchema>

export const PublishBatchRequestEntryListSchema = Schema.Array(PublishBatchRequestEntrySchema)

export type PublishBatchRequestEntryList = Schema.Schema.Type<
  typeof PublishBatchRequestEntryListSchema
>

export const PublishBatchInputSchema = Schema.Struct({
  TopicArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon resource name (ARN) of the topic you want to batch publish to.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  PublishBatchRequestEntries: (() => {
    const M0 = PublishBatchRequestEntryListSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'A list of <code>PublishBatch</code> request entries to be sent to the SNS topic.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type PublishBatchInput = Schema.Schema.Type<typeof PublishBatchInputSchema>

export const PublishInputSchema = Schema.Struct({
  TopicArn: Schema.optionalKey(
    (() => {
      const M0 = TopicARNSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>The topic you want to publish to.</p> <p>If you don't specify a value for the <code>TopicArn</code> parameter, you must specify a value for the <code>PhoneNumber</code> or <code>TargetArn</code> parameters.</p>",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  TargetArn: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "If you don't specify a value for the <code>TargetArn</code> parameter, you must specify a value for the <code>PhoneNumber</code> or <code>TopicArn</code> parameters.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  PhoneNumber: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>The phone number to which you want to deliver an SMS message. Use E.164 format.</p> <p>If you don't specify a value for the <code>PhoneNumber</code> parameter, you must specify a value for the <code>TargetArn</code> or <code>TopicArn</code> parameters.</p>",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Message: (() => {
    const M0 = MessageSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The message you want to send.</p> <p>If you are publishing to a topic and you want to send the same message to all transport protocols, include the text of the message as a String value. If you want to send different messages for each transport protocol, set the value of the <code>MessageStructure</code> parameter to <code>json</code> and use a JSON object for the <code>Message</code> parameter. </p> <p/> <p>Constraints:</p> <ul> <li> <p>With the exception of SMS, messages must be UTF-8 encoded strings and at most 256 KB in size (262,144 bytes, not 262,144 characters).</p> </li> <li> <p>For SMS, each message can contain up to 140 characters. This character limit depends on the encoding schema. For example, an SMS message can contain 160 GSM characters, 140 ASCII characters, or 70 UCS-2 characters.</p> <p>If you publish a message that exceeds this size limit, Amazon SNS sends the message as multiple messages, each fitting within the size limit. Messages aren\'t truncated mid-word but are cut off at whole-word boundaries.</p> <p>The total size limit for a single SMS <code>Publish</code> action is 1,600 characters.</p> </li> </ul> <p>JSON-specific constraints:</p> <ul> <li> <p>Keys in the JSON object that correspond to supported transport protocols must have simple JSON string values.</p> </li> <li> <p>The values will be parsed (unescaped) before they are used in outgoing messages.</p> </li> <li> <p>Outbound notifications are JSON encoded (meaning that the characters will be reescaped for sending).</p> </li> <li> <p>Values have a minimum length of 0 (the empty string, "", is allowed).</p> </li> <li> <p>Values have a maximum length bounded by the overall message size (so, including multiple protocols may limit message sizes).</p> </li> <li> <p>Non-string values will cause the key to be ignored.</p> </li> <li> <p>Keys that do not correspond to supported transport protocols are ignored.</p> </li> <li> <p>Duplicate keys are not allowed.</p> </li> <li> <p>Failure to parse or validate any key or value in the message will cause the <code>Publish</code> call to return an error (no partial delivery).</p> </li> </ul>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Subject: Schema.optionalKey(
    (() => {
      const M0 = SubjectSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Optional parameter to be used as the "Subject" line when the message is delivered to email endpoints. This field will also be included, if present, in the standard JSON messages delivered to other endpoints.</p> <p>Constraints: Subjects must be ASCII text that begins with a letter, number, or punctuation mark; must not include line breaks or control characters; and must be less than 100 characters long.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MessageStructure: Schema.optionalKey(
    (() => {
      const M0 = MessageStructureSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Set <code>MessageStructure</code> to <code>json</code> if you want to send a different message for each protocol. For example, using one publish action, you can send a short message to your SMS subscribers and a longer message to your email subscribers. If you set <code>MessageStructure</code> to <code>json</code>, the value of the <code>Message</code> parameter must: </p> <ul> <li> <p>be a syntactically valid JSON object; and</p> </li> <li> <p>contain at least a top-level JSON key of "default" with a value that is a string.</p> </li> </ul> <p>You can define other top-level keys that define the message you want to send to a specific transport protocol (e.g., "http").</p> <p>Valid value: <code>json</code> </p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MessageAttributes: Schema.optionalKey(
    (() => {
      const M0 = MessageAttributeMapSchema
      const M1 = Schema.Unknown.annotate({ description: 'Message attributes for Publish action.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MessageDeduplicationId: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>This parameter applies only to FIFO (first-in-first-out) topics. The <code>MessageDeduplicationId</code> can contain up to 128 alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!"#$%&amp;\'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>Every message must have a unique <code>MessageDeduplicationId</code>, which is a token used for deduplication of sent messages. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, any message sent with the same <code>MessageDeduplicationId</code> during the 5-minute deduplication interval is treated as a duplicate. </p> <p>If the topic has <code>ContentBasedDeduplication</code> set, the system generates a <code>MessageDeduplicationId</code> based on the contents of the message. Your <code>MessageDeduplicationId</code> overrides the generated one.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MessageGroupId: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>This parameter applies only to FIFO (first-in-first-out) topics. The <code>MessageGroupId</code> can contain up to 128 alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!"#$%&amp;\'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>The <code>MessageGroupId</code> is a tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). Every message must include a <code>MessageGroupId</code>.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for Publish action.' })

export type PublishInput = Schema.Schema.Type<typeof PublishInputSchema>

export const PutDataProtectionPolicyInputSchema = Schema.Struct({
  ResourceArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The ARN of the topic whose <code>DataProtectionPolicy</code> you want to add or update.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the Amazon Web Services General Reference.</p>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  DataProtectionPolicy: (() => {
    const M0 = AttributeValueSchema
    const M1 = Schema.Unknown.annotate({
      description:
        "<p>The JSON serialization of the topic's <code>DataProtectionPolicy</code>.</p> <p>The <code>DataProtectionPolicy</code> must be in JSON string format.</p> <p>Length Constraints: Maximum length of 30,720.</p>",
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type PutDataProtectionPolicyInput = Schema.Schema.Type<
  typeof PutDataProtectionPolicyInputSchema
>

export const RemovePermissionInputSchema = Schema.Struct({
  TopicArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the topic whose access control policy you wish to modify.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Label: (() => {
    const M0 = LabelSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The unique label of the statement you want to remove.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for RemovePermission action.' })

export type RemovePermissionInput = Schema.Schema.Type<typeof RemovePermissionInputSchema>

export const SetEndpointAttributesInputSchema = Schema.Struct({
  EndpointArn: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'EndpointArn used for SetEndpointAttributes action.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Attributes: (() => {
    const M0 = MapStringToStringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>A map of the endpoint attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>CustomUserData</code> – arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p> </li> <li> <p> <code>Enabled</code> – flag that enables/disables delivery to the endpoint. Amazon SNS will set this to false when a notification service indicates to Amazon SNS that the endpoint is invalid. Users can set it back to true, typically after updating Token.</p> </li> <li> <p> <code>Token</code> – device token, also referred to as a registration id, for an app and mobile device. This is returned from the notification service when an app and mobile device are registered with the notification service.</p> </li> </ul>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for SetEndpointAttributes action.' })

export type SetEndpointAttributesInput = Schema.Schema.Type<typeof SetEndpointAttributesInputSchema>

export const SetPlatformApplicationAttributesInputSchema = Schema.Struct({
  PlatformApplicationArn: (() => {
    const M0 = StringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'PlatformApplicationArn for SetPlatformApplicationAttributes action.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Attributes: (() => {
    const M0 = MapStringToStringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        "<p>A map of the platform application attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>PlatformCredential</code> – The credential received from the notification service.</p> <ul> <li> <p>For ADM, <code>PlatformCredential</code>is client secret.</p> </li> <li> <p>For Apple Services using certificate credentials, <code>PlatformCredential</code> is private key.</p> </li> <li> <p>For Apple Services using token credentials, <code>PlatformCredential</code> is signing key.</p> </li> <li> <p>For GCM (Firebase Cloud Messaging), <code>PlatformCredential</code> is API key. </p> </li> </ul> </li> </ul> <ul> <li> <p> <code>PlatformPrincipal</code> – The principal received from the notification service.</p> <ul> <li> <p>For ADM, <code>PlatformPrincipal</code>is client id.</p> </li> <li> <p>For Apple Services using certificate credentials, <code>PlatformPrincipal</code> is SSL certificate.</p> </li> <li> <p>For Apple Services using token credentials, <code>PlatformPrincipal</code> is signing key ID.</p> </li> <li> <p>For GCM (Firebase Cloud Messaging), there is no <code>PlatformPrincipal</code>. </p> </li> </ul> </li> </ul> <ul> <li> <p> <code>EventEndpointCreated</code> – Topic ARN to which <code>EndpointCreated</code> event notifications are sent.</p> </li> <li> <p> <code>EventEndpointDeleted</code> – Topic ARN to which <code>EndpointDeleted</code> event notifications are sent.</p> </li> <li> <p> <code>EventEndpointUpdated</code> – Topic ARN to which <code>EndpointUpdate</code> event notifications are sent.</p> </li> <li> <p> <code>EventDeliveryFailure</code> – Topic ARN to which <code>DeliveryFailure</code> event notifications are sent upon Direct Publish delivery failure (permanent) to one of the application's endpoints.</p> </li> <li> <p> <code>SuccessFeedbackRoleArn</code> – IAM role ARN used to give Amazon SNS write access to use CloudWatch Logs on your behalf.</p> </li> <li> <p> <code>FailureFeedbackRoleArn</code> – IAM role ARN used to give Amazon SNS write access to use CloudWatch Logs on your behalf.</p> </li> <li> <p> <code>SuccessFeedbackSampleRate</code> – Sample rate percentage (0-100) of successfully delivered messages.</p> </li> </ul> <p>The following attributes only apply to <code>APNs</code> token-based authentication:</p> <ul> <li> <p> <code>ApplePlatformTeamID</code> – The identifier that's assigned to your Apple developer account team.</p> </li> <li> <p> <code>ApplePlatformBundleID</code> – The bundle identifier that's assigned to your iOS app.</p> </li> </ul>",
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for SetPlatformApplicationAttributes action.' })

export type SetPlatformApplicationAttributesInput = Schema.Schema.Type<
  typeof SetPlatformApplicationAttributesInputSchema
>

export const SetSMSAttributesInputSchema = Schema.Struct({
  attributes: (() => {
    const M0 = MapStringToStringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The default settings for sending SMS messages from your Amazon Web Services account. You can set values for the following attribute names:</p> <p> <code>MonthlySpendLimit</code> – The maximum amount in USD that you are willing to spend each month to send SMS messages. When Amazon SNS determines that sending an SMS message would incur a cost that exceeds this limit, it stops sending SMS messages within minutes.</p> <important> <p>Amazon SNS stops sending SMS messages within minutes of the limit being crossed. During that interval, if you continue to send SMS messages, you will incur costs that exceed your limit.</p> </important> <p>By default, the spend limit is set to the maximum allowed by Amazon SNS. If you want to raise the limit, submit an <a href="https://console.aws.amazon.com/support/home#/case/create?issueType=service-limit-increase&amp;limitType=service-code-sns">SNS Limit Increase case</a>. For <b>New limit value</b>, enter your desired monthly spend limit. In the <b>Use Case Description</b> field, explain that you are requesting an SMS monthly spend limit increase.</p> <p> <code>DeliveryStatusIAMRole</code> – The ARN of the IAM role that allows Amazon SNS to write logs about SMS deliveries in CloudWatch Logs. For each SMS message that you send, Amazon SNS writes a log that includes the message price, the success or failure status, the reason for failure (if the message failed), the message dwell time, and other information.</p> <p> <code>DeliveryStatusSuccessSamplingRate</code> – The percentage of successful SMS deliveries for which Amazon SNS will write logs in CloudWatch Logs. The value can be an integer from 0 - 100. For example, to write logs only for failed deliveries, set this value to <code>0</code>. To write logs for 10% of your successful deliveries, set it to <code>10</code>.</p> <p> <code>DefaultSenderID</code> – A string, such as your business brand, that is displayed as the sender on the receiving device. Support for sender IDs varies by country. The sender ID can be 1 - 11 alphanumeric characters, and it must contain at least one letter.</p> <p> <code>DefaultSMSType</code> – The type of SMS message that you will send by default. You can assign the following values:</p> <ul> <li> <p> <code>Promotional</code> – (Default) Noncritical messages, such as marketing messages. Amazon SNS optimizes the message delivery to incur the lowest cost.</p> </li> <li> <p> <code>Transactional</code> – Critical messages that support customer transactions, such as one-time passcodes for multi-factor authentication. Amazon SNS optimizes the message delivery to achieve the highest reliability.</p> </li> </ul> <p> <code>UsageReportS3Bucket</code> – The name of the Amazon S3 bucket to receive daily SMS usage reports from Amazon SNS. Each day, Amazon SNS will deliver a usage report as a CSV file to the bucket. The report includes the following information for each SMS message that was successfully delivered by your Amazon Web Services account:</p> <ul> <li> <p>Time that the message was published (in UTC)</p> </li> <li> <p>Message ID</p> </li> <li> <p>Destination phone number</p> </li> <li> <p>Message type</p> </li> <li> <p>Delivery status</p> </li> <li> <p>Message price (in USD)</p> </li> <li> <p>Part number (a message is split into multiple parts if it is too long for a single message)</p> </li> <li> <p>Total number of parts</p> </li> </ul> <p>To receive the report, the bucket must have a policy that allows the Amazon SNS service principal to perform the <code>s3:PutObject</code> and <code>s3:GetBucketLocation</code> actions.</p> <p>For an example bucket policy and usage report, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_stats.html">Monitoring SMS Activity</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'The input for the SetSMSAttributes action.' })

export type SetSMSAttributesInput = Schema.Schema.Type<typeof SetSMSAttributesInputSchema>

export const AttributeNameSchema = Schema.String

export type AttributeName = Schema.Schema.Type<typeof AttributeNameSchema>

export const SetSubscriptionAttributesInputSchema = Schema.Struct({
  SubscriptionArn: (() => {
    const M0 = SubscriptionARNSchema
    const M1 = Schema.Unknown.annotate({ description: 'The ARN of the subscription to modify.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  AttributeName: (() => {
    const M0 = AttributeNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that this action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>FilterPolicy</code> – The simple JSON object that lets your subscriber receive only a subset of messages, rather than receiving every message published to the topic.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>RawMessageDelivery</code> – When set to <code>true</code>, enables raw message delivery to Amazon SQS or HTTP/S endpoints. This eliminates the need for the endpoints to process JSON formatting, which is otherwise created for Amazon SNS metadata.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can\'t be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  AttributeValue: Schema.optionalKey(
    (() => {
      const M0 = AttributeValueSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The new value for the attribute in JSON format.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for SetSubscriptionAttributes action.' })

export type SetSubscriptionAttributesInput = Schema.Schema.Type<
  typeof SetSubscriptionAttributesInputSchema
>

export const SetTopicAttributesInputSchema = Schema.Struct({
  TopicArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({ description: 'The ARN of the topic to modify.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  AttributeName: (() => {
    const M0 = AttributeNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>SetTopicAttributes</code> action uses:</p> <ul> <li> <p> <code>ApplicationSuccessFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to a platform application endpoint.</p> </li> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>DisplayName</code> – The display name to use for a topic with SMS subscriptions.</p> </li> <li> <p> <code>Policy</code> – The policy that defines who can access your topic. By default, only the topic owner can publish or subscribe to the topic.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> <li> <p>HTTP</p> <ul> <li> <p> <code>HTTPSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint. </p> </li> <li> <p> <code>HTTPSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an HTTP endpoint.</p> </li> <li> <p> <code>HTTPFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint.</p> </li> </ul> </li> <li> <p>Amazon Kinesis Data Firehose</p> <ul> <li> <p> <code>FirehoseSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint.</p> </li> <li> <p> <code>FirehoseSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint.</p> </li> <li> <p> <code>FirehoseFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint. </p> </li> </ul> </li> <li> <p>Lambda</p> <ul> <li> <p> <code>LambdaSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Lambda endpoint.</p> </li> <li> <p> <code>LambdaSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Lambda endpoint.</p> </li> <li> <p> <code>LambdaFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Lambda endpoint. </p> </li> </ul> </li> <li> <p>Platform application endpoint</p> <ul> <li> <p> <code>ApplicationSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> <li> <p> <code>ApplicationSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> <li> <p> <code>ApplicationFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> </ul> <note> <p>In addition to being able to configure topic attributes for message delivery status of notification messages sent to Amazon SNS application endpoints, you can also configure application attributes for the delivery status of push notification messages sent to push notification services.</p> <p>For example, For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. </p> </note> </li> <li> <p>Amazon SQS</p> <ul> <li> <p> <code>SQSSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> <li> <p> <code>SQSSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> <li> <p> <code>SQSFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> </ul> </li> </ul> <note> <p>The &lt;ENDPOINT&gt;SuccessFeedbackRoleArn and &lt;ENDPOINT&gt;FailureFeedbackRoleArn attributes are used to give Amazon SNS write access to use CloudWatch Logs on your behalf. The &lt;ENDPOINT&gt;SuccessFeedbackSampleRate attribute is for specifying the sample rate percentage (0-100) of successfully delivered messages. After you configure the &lt;ENDPOINT&gt;FailureFeedbackRoleArn attribute, then all failed message deliveries generate CloudWatch Logs. </p> </note> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side-encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> – The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>. </p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, <code>SignatureVersion</code> is set to <code>1</code>.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  AttributeValue: Schema.optionalKey(
    (() => {
      const M0 = AttributeValueSchema
      const M1 = Schema.Unknown.annotate({ description: 'The new value for the attribute.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for SetTopicAttributes action.' })

export type SetTopicAttributesInput = Schema.Schema.Type<typeof SetTopicAttributesInputSchema>

export const SubscribeInputSchema = Schema.Struct({
  TopicArn: (() => {
    const M0 = TopicARNSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the topic you want to subscribe to.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Protocol: (() => {
    const M0 = ProtocolSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The protocol that you want to use. Supported protocols include:</p> <ul> <li> <p> <code>http</code> – delivery of JSON-encoded message via HTTP POST</p> </li> <li> <p> <code>https</code> – delivery of JSON-encoded message via HTTPS POST</p> </li> <li> <p> <code>email</code> – delivery of message via SMTP</p> </li> <li> <p> <code>email-json</code> – delivery of JSON-encoded message via SMTP</p> </li> <li> <p> <code>sms</code> – delivery of message via SMS</p> </li> <li> <p> <code>sqs</code> – delivery of JSON-encoded message to an Amazon SQS queue</p> </li> <li> <p> <code>application</code> – delivery of JSON-encoded message to an EndpointArn for a mobile app and device</p> </li> <li> <p> <code>lambda</code> – delivery of JSON-encoded message to an Lambda function</p> </li> <li> <p> <code>firehose</code> – delivery of JSON-encoded message to an Amazon Kinesis Data Firehose delivery stream.</p> </li> </ul>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Endpoint: Schema.optionalKey(
    (() => {
      const M0 = Endpoint2Schema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The endpoint that you want to receive notifications. Endpoints vary by protocol:</p> <ul> <li> <p>For the <code>http</code> protocol, the (public) endpoint is a URL beginning with <code>http://</code>.</p> </li> <li> <p>For the <code>https</code> protocol, the (public) endpoint is a URL beginning with <code>https://</code>.</p> </li> <li> <p>For the <code>email</code> protocol, the endpoint is an email address.</p> </li> <li> <p>For the <code>email-json</code> protocol, the endpoint is an email address.</p> </li> <li> <p>For the <code>sms</code> protocol, the endpoint is a phone number of an SMS-enabled device.</p> </li> <li> <p>For the <code>sqs</code> protocol, the endpoint is the ARN of an Amazon SQS queue.</p> </li> <li> <p>For the <code>application</code> protocol, the endpoint is the EndpointArn of a mobile app and device.</p> </li> <li> <p>For the <code>lambda</code> protocol, the endpoint is the ARN of an Lambda function.</p> </li> <li> <p>For the <code>firehose</code> protocol, the endpoint is the ARN of an Amazon Kinesis Data Firehose delivery stream.</p> </li> </ul>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = SubscriptionAttributesMapSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>Subscribe</code> action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>FilterPolicy</code> – The simple JSON object that lets your subscriber receive only a subset of messages, rather than receiving every message published to the topic.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>RawMessageDelivery</code> – When set to <code>true</code>, enables raw message delivery to Amazon SQS or HTTP/S endpoints. This eliminates the need for the endpoints to process JSON formatting, which is otherwise created for Amazon SNS metadata.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can\'t be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ReturnSubscriptionArn: Schema.optionalKey(
    (() => {
      const M0 = BooleanSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>Sets whether the response from the <code>Subscribe</code> request includes the subscription ARN, even if the subscription is not yet confirmed.</p> <p>If you set this parameter to <code>true</code>, the response includes the ARN in all cases, even if the subscription is not yet confirmed. In addition to the ARN for confirmed subscriptions, the response also includes the <code>pending subscription</code> ARN value for subscriptions that aren't yet confirmed. A subscription becomes confirmed when the subscriber calls the <code>ConfirmSubscription</code> action with a confirmation token.</p> <p/> <p>The default value is <code>false</code>.</p>",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Input for Subscribe action.' })

export type SubscribeInput = Schema.Schema.Type<typeof SubscribeInputSchema>

export const TagKeyListSchema = Schema.Array(TagKeySchema)

export type TagKeyList = Schema.Schema.Type<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Schema.Struct({
  ResourceArn: (() => {
    const M0 = AmazonResourceNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the topic to which to add tags.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Tags: (() => {
    const M0 = TagListSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The tags to be added to the specified topic. A tag consists of a required key and an optional value.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type TagResourceRequest = Schema.Schema.Type<typeof TagResourceRequestSchema>

export const UnsubscribeInputSchema = Schema.Struct({
  SubscriptionArn: (() => {
    const M0 = SubscriptionARNSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the subscription to be deleted.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Input for Unsubscribe action.' })

export type UnsubscribeInput = Schema.Schema.Type<typeof UnsubscribeInputSchema>

export const UntagResourceRequestSchema = Schema.Struct({
  ResourceArn: (() => {
    const M0 = AmazonResourceNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the topic from which to remove tags.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  TagKeys: (() => {
    const M0 = TagKeyListSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The list of tag keys to remove from the specified topic.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type UntagResourceRequest = Schema.Schema.Type<typeof UntagResourceRequestSchema>

export const VerifySMSSandboxPhoneNumberInputSchema = Schema.Struct({
  PhoneNumber: (() => {
    const M0 = PhoneNumberStringSchema
    const M1 = Schema.Unknown.annotate({ description: 'The destination phone number to verify.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  OneTimePassword: (() => {
    const M0 = OTPCodeSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The OTP sent to the destination number from the <code>CreateSMSSandBoxPhoneNumber</code> call.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type VerifySMSSandboxPhoneNumberInput = Schema.Schema.Type<
  typeof VerifySMSSandboxPhoneNumberInputSchema
>

export const XAmzContentSha256ParamsSchema = Schema.String
export const XAmzDateParamsSchema = Schema.String
export const XAmzAlgorithmParamsSchema = Schema.String
export const XAmzCredentialParamsSchema = Schema.String
export const XAmzSecurityTokenParamsSchema = Schema.String
export const XAmzSignatureParamsSchema = Schema.String
export const XAmzSignedHeadersParamsSchema = Schema.String

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddPermissionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TopicArn: Schema.String,
      Label: Schema.String,
      AWSAccountId: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(DelegateSchema)),
      ),
      ActionName: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(ActionSchema)),
      ),
      Action: Schema.Literal('AddPermission'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionAddPermissionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('AddPermission'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionCheckIfPhoneNumberIsOptedOutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      phoneNumber: Schema.String,
      Action: Schema.Literal('CheckIfPhoneNumberIsOptedOut'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionCheckIfPhoneNumberIsOptedOutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('CheckIfPhoneNumberIsOptedOut'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionConfirmSubscriptionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TopicArn: Schema.String,
      Token: Schema.String,
      AuthenticateOnUnsubscribe: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ConfirmSubscription'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionConfirmSubscriptionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('ConfirmSubscription'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionCreatePlatformApplicationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.String,
      Platform: Schema.String,
      Attributes: Schema.Record(Schema.String, StringSchema),
      Action: Schema.Literal('CreatePlatformApplication'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionCreatePlatformApplicationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('CreatePlatformApplication'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionCreatePlatformEndpointHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PlatformApplicationArn: Schema.String,
      Token: Schema.String,
      CustomUserData: Schema.optionalKey(Schema.String),
      Attributes: Schema.optionalKey(Schema.Record(Schema.String, StringSchema)),
      Action: Schema.Literal('CreatePlatformEndpoint'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionCreatePlatformEndpointHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('CreatePlatformEndpoint'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionCreateSMSSandboxPhoneNumberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PhoneNumber: Schema.String.check(
        Schema.isPattern(/^(\+[0-9]{8,}|[0-9]{0,9})$/),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ),
      LanguageCode: Schema.optionalKey(
        Schema.Literals([
          'en-US',
          'en-GB',
          'es-419',
          'es-ES',
          'de-DE',
          'fr-CA',
          'fr-FR',
          'it-IT',
          'ja-JP',
          'pt-BR',
          'kr-KR',
          'zh-CN',
          'zh-TW',
        ]).annotate({ description: 'Supported language code for sending OTP message' }),
      ),
      Action: Schema.Literal('CreateSMSSandboxPhoneNumber'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionCreateSMSSandboxPhoneNumberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('CreateSMSSandboxPhoneNumber'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionCreateTopicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.String,
      Attributes: Schema.optionalKey(Schema.Record(Schema.String, AttributeValueSchema)),
      Tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TagSchema)),
        ),
      ),
      DataProtectionPolicy: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('CreateTopic'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionCreateTopicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('CreateTopic'), Version: Schema.Literal('2010-03-31') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDeleteEndpointHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EndpointArn: Schema.String,
      Action: Schema.Literal('DeleteEndpoint'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDeleteEndpointHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DeleteEndpoint'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDeletePlatformApplicationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PlatformApplicationArn: Schema.String,
      Action: Schema.Literal('DeletePlatformApplication'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDeletePlatformApplicationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DeletePlatformApplication'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDeleteSMSSandboxPhoneNumberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PhoneNumber: Schema.String.check(
        Schema.isPattern(/^(\+[0-9]{8,}|[0-9]{0,9})$/),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ),
      Action: Schema.Literal('DeleteSMSSandboxPhoneNumber'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDeleteSMSSandboxPhoneNumberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DeleteSMSSandboxPhoneNumber'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDeleteTopicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TopicArn: Schema.String,
      Action: Schema.Literal('DeleteTopic'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDeleteTopicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('DeleteTopic'), Version: Schema.Literal('2010-03-31') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionGetDataProtectionPolicyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ResourceArn: Schema.String,
      Action: Schema.Literal('GetDataProtectionPolicy'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionGetDataProtectionPolicyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('GetDataProtectionPolicy'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionGetEndpointAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EndpointArn: Schema.String,
      Action: Schema.Literal('GetEndpointAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionGetEndpointAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('GetEndpointAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionGetPlatformApplicationAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PlatformApplicationArn: Schema.String,
      Action: Schema.Literal('GetPlatformApplicationAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionGetPlatformApplicationAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('GetPlatformApplicationAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionGetSMSAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attributes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(StringSchema)),
        ),
      ),
      Action: Schema.Literal('GetSMSAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionGetSMSAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('GetSMSAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionGetSMSSandboxAccountStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('GetSMSSandboxAccountStatus'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionGetSMSSandboxAccountStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('GetSMSSandboxAccountStatus'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionGetSubscriptionAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SubscriptionArn: Schema.String,
      Action: Schema.Literal('GetSubscriptionAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionGetSubscriptionAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('GetSubscriptionAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionGetTopicAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TopicArn: Schema.String,
      Action: Schema.Literal('GetTopicAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionGetTopicAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('GetTopicAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionListEndpointsByPlatformApplicationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PlatformApplicationArn: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListEndpointsByPlatformApplication'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionListEndpointsByPlatformApplicationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListEndpointsByPlatformApplication'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionListOriginationNumbersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30)),
      ),
      Action: Schema.Literal('ListOriginationNumbers'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionListOriginationNumbersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MaxResults: Schema.optionalKey(Schema.String),
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListOriginationNumbers'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionListPhoneNumbersOptedOutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListPhoneNumbersOptedOut'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionListPhoneNumbersOptedOutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListPhoneNumbersOptedOut'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionListPlatformApplicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListPlatformApplications'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionListPlatformApplicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListPlatformApplications'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionListSMSSandboxPhoneNumbersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      Action: Schema.Literal('ListSMSSandboxPhoneNumbers'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionListSMSSandboxPhoneNumbersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MaxResults: Schema.optionalKey(Schema.String),
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListSMSSandboxPhoneNumbers'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionListSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListSubscriptions'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionListSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListSubscriptions'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionListSubscriptionsByTopicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TopicArn: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListSubscriptionsByTopic'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionListSubscriptionsByTopicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListSubscriptionsByTopic'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionListTagsForResourceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ResourceArn: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1011, {
          expected: 'a string of at most 1011 characters',
        }),
      ),
      Action: Schema.Literal('ListTagsForResource'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionListTagsForResourceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('ListTagsForResource'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionListTopicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListTopics'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionListTopicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('ListTopics'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionOptInPhoneNumberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      phoneNumber: Schema.String,
      Action: Schema.Literal('OptInPhoneNumber'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionOptInPhoneNumberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('OptInPhoneNumber'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionPublishHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TopicArn: Schema.optionalKey(Schema.String),
      TargetArn: Schema.optionalKey(Schema.String),
      PhoneNumber: Schema.optionalKey(Schema.String),
      Message: Schema.String,
      Subject: Schema.optionalKey(Schema.String),
      MessageStructure: Schema.optionalKey(Schema.String),
      MessageAttributes: Schema.optionalKey(
        Schema.Record(Schema.String, MessageAttributeValueSchema),
      ),
      MessageDeduplicationId: Schema.optionalKey(Schema.String),
      MessageGroupId: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('Publish'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionPublishHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('Publish'), Version: Schema.Literal('2010-03-31') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionPublishBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TopicArn: Schema.String,
      PublishBatchRequestEntries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(PublishBatchRequestEntrySchema)),
      ),
      Action: Schema.Literal('PublishBatch'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionPublishBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('PublishBatch'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionPutDataProtectionPolicyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ResourceArn: Schema.String,
      DataProtectionPolicy: Schema.String,
      Action: Schema.Literal('PutDataProtectionPolicy'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionPutDataProtectionPolicyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('PutDataProtectionPolicy'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionRemovePermissionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TopicArn: Schema.String,
      Label: Schema.String,
      Action: Schema.Literal('RemovePermission'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionRemovePermissionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('RemovePermission'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionSetEndpointAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EndpointArn: Schema.String,
      Attributes: Schema.Record(Schema.String, StringSchema),
      Action: Schema.Literal('SetEndpointAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionSetEndpointAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('SetEndpointAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionSetPlatformApplicationAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PlatformApplicationArn: Schema.String,
      Attributes: Schema.Record(Schema.String, StringSchema),
      Action: Schema.Literal('SetPlatformApplicationAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionSetPlatformApplicationAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('SetPlatformApplicationAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionSetSMSAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attributes: Schema.Record(Schema.String, StringSchema),
      Action: Schema.Literal('SetSMSAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionSetSMSAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('SetSMSAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionSetSubscriptionAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SubscriptionArn: Schema.String,
      AttributeName: Schema.String,
      AttributeValue: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('SetSubscriptionAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionSetSubscriptionAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('SetSubscriptionAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionSetTopicAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TopicArn: Schema.String,
      AttributeName: Schema.String,
      AttributeValue: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('SetTopicAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionSetTopicAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('SetTopicAttributes'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionSubscribeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TopicArn: Schema.String,
      Protocol: Schema.String,
      Endpoint: Schema.optionalKey(Schema.String),
      Attributes: Schema.optionalKey(Schema.Record(Schema.String, AttributeValueSchema)),
      ReturnSubscriptionArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      Action: Schema.Literal('Subscribe'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionSubscribeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('Subscribe'), Version: Schema.Literal('2010-03-31') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionTagResourceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ResourceArn: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1011, {
          expected: 'a string of at most 1011 characters',
        }),
      ),
      Tags: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(TagSchema)),
      ),
      Action: Schema.Literal('TagResource'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionTagResourceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('TagResource'), Version: Schema.Literal('2010-03-31') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionUnsubscribeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SubscriptionArn: Schema.String,
      Action: Schema.Literal('Unsubscribe'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionUnsubscribeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('Unsubscribe'), Version: Schema.Literal('2010-03-31') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionUntagResourceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ResourceArn: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1011, {
          expected: 'a string of at most 1011 characters',
        }),
      ),
      TagKeys: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(TagKeySchema)),
      ),
      Action: Schema.Literal('UntagResource'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionUntagResourceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('UntagResource'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionVerifySMSSandboxPhoneNumberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PhoneNumber: Schema.String.check(
        Schema.isPattern(/^(\+[0-9]{8,}|[0-9]{0,9})$/),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ),
      OneTimePassword: Schema.String.check(
        Schema.isPattern(/^[0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 5, {
          expected: 'a string of at least 5 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 8, {
          expected: 'a string of at most 8 characters',
        }),
      ).annotate({
        description:
          'String of Origination/Destination address including phone numbers and email addresses',
      }),
      Action: Schema.Literal('VerifySMSSandboxPhoneNumber'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionVerifySMSSandboxPhoneNumberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('VerifySMSSandboxPhoneNumber'),
      Version: Schema.Literal('2010-03-31'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})
