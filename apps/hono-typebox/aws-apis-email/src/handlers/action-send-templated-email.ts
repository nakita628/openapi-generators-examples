import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AddressSchema, MessageTagSchema, AddressListSchema } from '../components'

export const actionSendTemplatedEmailHandler = new Hono()
  .get(
    '/#Action=SendTemplatedEmail',
    tbValidator(
      'query',
      Type.Object({
        Source: Type.String(),
        Destination: Type.Object(
          {
            ToAddresses: Type.Optional(
              Type.Intersect([
                AddressListSchema,
                Type.Any({
                  description: 'The recipients to place on the To: line of the message.',
                }),
              ]),
            ),
            CcAddresses: Type.Optional(
              Type.Intersect([
                AddressListSchema,
                Type.Any({
                  description: 'The recipients to place on the CC: line of the message.',
                }),
              ]),
            ),
            BccAddresses: Type.Optional(
              Type.Intersect([
                AddressListSchema,
                Type.Any({
                  description: 'The recipients to place on the BCC: line of the message.',
                }),
              ]),
            ),
          },
          {
            description:
              '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
          },
        ),
        ReplyToAddresses: Type.Optional(Type.Array(AddressSchema)),
        ReturnPath: Type.Optional(Type.String()),
        SourceArn: Type.Optional(Type.String()),
        ReturnPathArn: Type.Optional(Type.String()),
        Tags: Type.Optional(Type.Array(MessageTagSchema)),
        ConfigurationSetName: Type.Optional(Type.String()),
        Template: Type.String(),
        TemplateArn: Type.Optional(Type.String()),
        TemplateData: Type.String({ maxLength: 262144 }),
        Action: Type.Literal('SendTemplatedEmail'),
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
    '/#Action=SendTemplatedEmail',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('SendTemplatedEmail'),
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
