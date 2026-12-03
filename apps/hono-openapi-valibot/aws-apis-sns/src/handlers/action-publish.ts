import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  NotFoundExceptionSchema,
  InvalidSecurityExceptionSchema,
  ValidationExceptionSchema,
  PublishResponseSchema,
  MessageAttributeValueSchema,
  InvalidParameterValueExceptionSchema,
  EndpointDisabledExceptionSchema,
  PlatformApplicationDisabledExceptionSchema,
  KMSDisabledExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KMSNotFoundExceptionSchema,
  KMSOptInRequiredSchema,
  KMSThrottlingExceptionSchema,
  KMSAccessDeniedExceptionSchema,
} from '../components'

export const actionPublishHandler = new Hono()
  .get(
    '/#Action=Publish',
    describeRoute({
      operationId: 'GET_Publish',
      description:
        '<p>Sends a message to an Amazon SNS topic, a text message (SMS message) directly to a phone number, or a message to a mobile platform endpoint (when you specify the <code>TargetArn</code>).</p> <p>If you send a message to a topic, Amazon SNS delivers the message to each endpoint that is subscribed to the topic. The format of the message depends on the notification protocol for each subscribed endpoint.</p> <p>When a <code>messageId</code> is returned, the message is saved and Amazon SNS immediately delivers it to subscribers.</p> <p>To use the <code>Publish</code> action for publishing a message to a mobile endpoint, such as an app on a Kindle device or mobile phone, you must specify the EndpointArn for the TargetArn parameter. The EndpointArn is returned when making a call with the <code>CreatePlatformEndpoint</code> action. </p> <p>For more information about formatting messages, see <a href="https://docs.aws.amazon.com/sns/latest/dg/mobile-push-send-custommessage.html">Send Custom Platform-Specific Payloads in Messages to Mobile Devices</a>. </p> <important> <p>You can publish messages only to topics and endpoints in the same Amazon Web Services Region.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PublishResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '482': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'text/xml': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'EndpointDisabledException',
          content: { 'text/xml': { schema: resolver(EndpointDisabledExceptionSchema) } },
        },
        '485': {
          description: 'PlatformApplicationDisabledException',
          content: { 'text/xml': { schema: resolver(PlatformApplicationDisabledExceptionSchema) } },
        },
        '486': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '487': {
          description: 'KMSDisabledException',
          content: { 'text/xml': { schema: resolver(KMSDisabledExceptionSchema) } },
        },
        '488': {
          description: 'KMSInvalidStateException',
          content: { 'text/xml': { schema: resolver(KMSInvalidStateExceptionSchema) } },
        },
        '489': {
          description: 'KMSNotFoundException',
          content: { 'text/xml': { schema: resolver(KMSNotFoundExceptionSchema) } },
        },
        '490': {
          description: 'KMSOptInRequired',
          content: { 'text/xml': { schema: resolver(KMSOptInRequiredSchema) } },
        },
        '491': {
          description: 'KMSThrottlingException',
          content: { 'text/xml': { schema: resolver(KMSThrottlingExceptionSchema) } },
        },
        '492': {
          description: 'KMSAccessDeniedException',
          content: { 'text/xml': { schema: resolver(KMSAccessDeniedExceptionSchema) } },
        },
        '493': {
          description: 'InvalidSecurityException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityExceptionSchema) } },
        },
        '494': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TopicArn: v.optional(v.string()),
        TargetArn: v.optional(v.string()),
        PhoneNumber: v.optional(v.string()),
        Message: v.string(),
        Subject: v.optional(v.string()),
        MessageStructure: v.optional(v.string()),
        MessageAttributes: v.optional(v.record(v.string(), MessageAttributeValueSchema)),
        MessageDeduplicationId: v.optional(v.string()),
        MessageGroupId: v.optional(v.string()),
        Action: v.literal('Publish'),
        Version: v.literal('2010-03-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=Publish',
    describeRoute({
      operationId: 'POST_Publish',
      description:
        '<p>Sends a message to an Amazon SNS topic, a text message (SMS message) directly to a phone number, or a message to a mobile platform endpoint (when you specify the <code>TargetArn</code>).</p> <p>If you send a message to a topic, Amazon SNS delivers the message to each endpoint that is subscribed to the topic. The format of the message depends on the notification protocol for each subscribed endpoint.</p> <p>When a <code>messageId</code> is returned, the message is saved and Amazon SNS immediately delivers it to subscribers.</p> <p>To use the <code>Publish</code> action for publishing a message to a mobile endpoint, such as an app on a Kindle device or mobile phone, you must specify the EndpointArn for the TargetArn parameter. The EndpointArn is returned when making a call with the <code>CreatePlatformEndpoint</code> action. </p> <p>For more information about formatting messages, see <a href="https://docs.aws.amazon.com/sns/latest/dg/mobile-push-send-custommessage.html">Send Custom Platform-Specific Payloads in Messages to Mobile Devices</a>. </p> <important> <p>You can publish messages only to topics and endpoints in the same Amazon Web Services Region.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PublishResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '482': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'text/xml': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'EndpointDisabledException',
          content: { 'text/xml': { schema: resolver(EndpointDisabledExceptionSchema) } },
        },
        '485': {
          description: 'PlatformApplicationDisabledException',
          content: { 'text/xml': { schema: resolver(PlatformApplicationDisabledExceptionSchema) } },
        },
        '486': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '487': {
          description: 'KMSDisabledException',
          content: { 'text/xml': { schema: resolver(KMSDisabledExceptionSchema) } },
        },
        '488': {
          description: 'KMSInvalidStateException',
          content: { 'text/xml': { schema: resolver(KMSInvalidStateExceptionSchema) } },
        },
        '489': {
          description: 'KMSNotFoundException',
          content: { 'text/xml': { schema: resolver(KMSNotFoundExceptionSchema) } },
        },
        '490': {
          description: 'KMSOptInRequired',
          content: { 'text/xml': { schema: resolver(KMSOptInRequiredSchema) } },
        },
        '491': {
          description: 'KMSThrottlingException',
          content: { 'text/xml': { schema: resolver(KMSThrottlingExceptionSchema) } },
        },
        '492': {
          description: 'KMSAccessDeniedException',
          content: { 'text/xml': { schema: resolver(KMSAccessDeniedExceptionSchema) } },
        },
        '493': {
          description: 'InvalidSecurityException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityExceptionSchema) } },
        },
        '494': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('Publish'), Version: v.literal('2010-03-31') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
