import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TopicArn: z.string().exactOptional(),
        TargetArn: z.string().exactOptional(),
        PhoneNumber: z.string().exactOptional(),
        Message: z.string(),
        Subject: z.string().exactOptional(),
        MessageStructure: z.string().exactOptional(),
        MessageAttributes: z.record(z.string(), MessageAttributeValueSchema).exactOptional(),
        MessageDeduplicationId: z.string().exactOptional(),
        MessageGroupId: z.string().exactOptional(),
        Action: z.literal('Publish'),
        Version: z.literal('2010-03-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
      z.object({ Action: z.literal('Publish'), Version: z.literal('2010-03-31') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
