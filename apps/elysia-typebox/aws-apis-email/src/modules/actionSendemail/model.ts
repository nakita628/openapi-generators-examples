import { t, type UnwrapSchema } from 'elysia'
import {
  AddressListSchema,
  BodySchema,
  ContentSchema,
  MessageTagSchema,
} from '../../components/schemas'

export const ActionSendemailModel = {
  GET_SendEmailQuery: t.Object({
    Source: t.String(),
    Destination: t.ObjectString(
      {
        ToAddresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
        CcAddresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
        BccAddresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
      },
      {
        description:
          '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      },
    ),
    Message: t.ObjectString(
      {
        Subject: t.Intersect([ContentSchema, t.Unknown()]),
        Body: t.Intersect([BodySchema, t.Unknown()]),
      },
      { description: 'Represents the message to be sent, composed of a subject and a body.' },
    ),
    ReplyToAddresses: t.Optional(t.Array(t.String())),
    ReturnPath: t.Optional(t.String()),
    SourceArn: t.Optional(t.String()),
    ReturnPathArn: t.Optional(t.String()),
    Tags: t.Optional(t.Array(MessageTagSchema)),
    ConfigurationSetName: t.Optional(t.String()),
    Action: t.Literal('SendEmail'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SendEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SendEmailQuery: t.Object({
    Action: t.Literal('SendEmail'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SendEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSendemailModel = {
  [k in keyof typeof ActionSendemailModel]: UnwrapSchema<(typeof ActionSendemailModel)[k]>
}
