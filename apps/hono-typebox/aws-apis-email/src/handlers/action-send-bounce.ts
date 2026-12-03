import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ReportingMtaSchema,
  ArrivalDateSchema,
  ExtensionFieldListSchema,
  BouncedRecipientInfoSchema,
} from '../components'

export const actionSendBounceHandler = new Hono()
  .get(
    '/#Action=SendBounce',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SendBounce',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('SendBounce'), Version: Type.Literal('2010-12-01') }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
