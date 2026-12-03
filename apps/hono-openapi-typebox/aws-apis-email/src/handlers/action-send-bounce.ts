import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SendBounceResponseSchema,
  ReportingMtaSchema,
  ArrivalDateSchema,
  ExtensionFieldListSchema,
  BouncedRecipientInfoSchema,
  MessageRejectedSchema,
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

export const actionSendBounceHandler = new Hono()
  .get(
    '/#Action=SendBounce',
    describeRoute({
      operationId: 'GET_SendBounce',
      description:
        '<p>Generates and sends a bounce message to the sender of an email you received through Amazon SES. You can only use this API on an email up to 24 hours after you receive it.</p> <note> <p>You cannot use this API to send generic bounces for mail that was not received by Amazon SES.</p> </note> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SendBounceResponseSchema)) },
          },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(MessageRejectedSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          OriginalMessageId: Type.String(),
          BounceSender: Type.String(),
          Explanation: Type.Optional(Type.String()),
          MessageDsn: Type.Optional(
            Type.Object(
              {
                ReportingMta: Type.Intersect([
                  ReportingMtaSchema,
                  Type.Any({
                    description:
                      'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
                  }),
                ]),
                ArrivalDate: Type.Optional(
                  Type.Intersect([
                    ArrivalDateSchema,
                    Type.Any({
                      description:
                        'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
                    }),
                  ]),
                ),
                ExtensionFields: Type.Optional(
                  Type.Intersect([
                    ExtensionFieldListSchema,
                    Type.Any({ description: 'Additional X-headers to include in the DSN.' }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
              },
            ),
          ),
          BouncedRecipientInfoList: Type.Array(BouncedRecipientInfoSchema),
          BounceSenderArn: Type.Optional(Type.String()),
          Action: Type.Literal('SendBounce'),
          Version: Type.Literal('2010-12-01'),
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
    '/#Action=SendBounce',
    describeRoute({
      operationId: 'POST_SendBounce',
      description:
        '<p>Generates and sends a bounce message to the sender of an email you received through Amazon SES. You can only use this API on an email up to 24 hours after you receive it.</p> <note> <p>You cannot use this API to send generic bounces for mail that was not received by Amazon SES.</p> </note> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SendBounceResponseSchema)) },
          },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(MessageRejectedSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('SendBounce'), Version: Type.Literal('2010-12-01') }),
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
