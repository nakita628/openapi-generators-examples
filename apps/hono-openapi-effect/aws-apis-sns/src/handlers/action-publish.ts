import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(PublishResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'EndpointDisabledException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointDisabledExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PlatformApplicationDisabledException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(PlatformApplicationDisabledExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationErrorExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'KMSDisabledException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(KMSDisabledExceptionSchema)) },
          },
        },
        '488': {
          description: 'KMSInvalidStateException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSInvalidStateExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'KMSNotFoundException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(KMSNotFoundExceptionSchema)) },
          },
        },
        '490': {
          description: 'KMSOptInRequired',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(KMSOptInRequiredSchema)) },
          },
        },
        '491': {
          description: 'KMSThrottlingException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSThrottlingExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'KMSAccessDeniedException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSAccessDeniedExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSecurityExceptionSchema)),
            },
          },
        },
        '494': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(PublishResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'EndpointDisabledException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointDisabledExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PlatformApplicationDisabledException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(PlatformApplicationDisabledExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationErrorExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'KMSDisabledException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(KMSDisabledExceptionSchema)) },
          },
        },
        '488': {
          description: 'KMSInvalidStateException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSInvalidStateExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'KMSNotFoundException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(KMSNotFoundExceptionSchema)) },
          },
        },
        '490': {
          description: 'KMSOptInRequired',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(KMSOptInRequiredSchema)) },
          },
        },
        '491': {
          description: 'KMSThrottlingException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSThrottlingExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'KMSAccessDeniedException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSAccessDeniedExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSecurityExceptionSchema)),
            },
          },
        },
        '494': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Action: Schema.Literal('Publish'), Version: Schema.Literal('2010-03-31') }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
