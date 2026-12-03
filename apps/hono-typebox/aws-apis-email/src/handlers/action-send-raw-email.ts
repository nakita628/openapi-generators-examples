import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AddressSchema, MessageTagSchema, RawMessageDataSchema } from '../components'

export const actionSendRawEmailHandler = new Hono()
  .get(
    '/#Action=SendRawEmail',
    tbValidator(
      'query',
      Type.Object({
        Source: Type.Optional(Type.String()),
        Destinations: Type.Optional(Type.Array(AddressSchema)),
        RawMessage: Type.Object(
          {
            Data: Type.Intersect([
              RawMessageDataSchema,
              Type.Any({
                description:
                  '<p>The raw data of the message. This data needs to base64-encoded if you are accessing Amazon SES directly through the HTTPS interface. If you are accessing Amazon SES using an AWS SDK, the SDK takes care of the base 64-encoding for you. In all cases, the client must ensure that the message format complies with Internet email standards regarding email header fields, MIME types, and MIME encoding.</p> <p>The To:, CC:, and BCC: headers in the raw message can contain a group list.</p> <p>If you are using <code>SendRawEmail</code> with sending authorization, you can include X-headers in the raw message to specify the "Source," "From," and "Return-Path" addresses. For more information, see the documentation for <code>SendRawEmail</code>. </p> <important> <p>Do not include these X-headers in the DKIM signature, because they are removed by Amazon SES before sending the email.</p> </important> <p>For more information, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.</p>',
              }),
            ]),
          },
          { description: 'Represents the raw data of the message.' },
        ),
        FromArn: Type.Optional(Type.String()),
        SourceArn: Type.Optional(Type.String()),
        ReturnPathArn: Type.Optional(Type.String()),
        Tags: Type.Optional(Type.Array(MessageTagSchema)),
        ConfigurationSetName: Type.Optional(Type.String()),
        Action: Type.Literal('SendRawEmail'),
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
    '/#Action=SendRawEmail',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('SendRawEmail'), Version: Type.Literal('2010-12-01') }),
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
