import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(PublishResponseSchema)) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'EndpointDisabledException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EndpointDisabledExceptionSchema)) },
          },
        },
        '485': {
          description: 'PlatformApplicationDisabledException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PlatformApplicationDisabledExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '487': {
          description: 'KMSDisabledException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSDisabledExceptionSchema)) },
          },
        },
        '488': {
          description: 'KMSInvalidStateException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSInvalidStateExceptionSchema)) },
          },
        },
        '489': {
          description: 'KMSNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSNotFoundExceptionSchema)) },
          },
        },
        '490': {
          description: 'KMSOptInRequired',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(KMSOptInRequiredSchema)) } },
        },
        '491': {
          description: 'KMSThrottlingException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSThrottlingExceptionSchema)) },
          },
        },
        '492': {
          description: 'KMSAccessDeniedException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSAccessDeniedExceptionSchema)) },
          },
        },
        '493': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSecurityExceptionSchema)) },
          },
        },
        '494': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          TopicArn: Type.Optional(Type.String()),
          TargetArn: Type.Optional(Type.String()),
          PhoneNumber: Type.Optional(Type.String()),
          Message: Type.String(),
          Subject: Type.Optional(Type.String()),
          MessageStructure: Type.Optional(Type.String()),
          MessageAttributes: Type.Optional(Type.Record(Type.String(), MessageAttributeValueSchema)),
          MessageDeduplicationId: Type.Optional(Type.String()),
          MessageGroupId: Type.Optional(Type.String()),
          Action: Type.Literal('Publish'),
          Version: Type.Literal('2010-03-31'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(PublishResponseSchema)) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'EndpointDisabledException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EndpointDisabledExceptionSchema)) },
          },
        },
        '485': {
          description: 'PlatformApplicationDisabledException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PlatformApplicationDisabledExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '487': {
          description: 'KMSDisabledException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSDisabledExceptionSchema)) },
          },
        },
        '488': {
          description: 'KMSInvalidStateException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSInvalidStateExceptionSchema)) },
          },
        },
        '489': {
          description: 'KMSNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSNotFoundExceptionSchema)) },
          },
        },
        '490': {
          description: 'KMSOptInRequired',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(KMSOptInRequiredSchema)) } },
        },
        '491': {
          description: 'KMSThrottlingException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSThrottlingExceptionSchema)) },
          },
        },
        '492': {
          description: 'KMSAccessDeniedException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSAccessDeniedExceptionSchema)) },
          },
        },
        '493': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSecurityExceptionSchema)) },
          },
        },
        '494': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('Publish'), Version: Type.Literal('2010-03-31') }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
