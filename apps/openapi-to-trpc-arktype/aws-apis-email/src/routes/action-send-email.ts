import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressListSchema,
  AddressSchema,
  BodySchema,
  ContentSchema,
  MessageTagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionSendEmailRouter = t.router({
  getActionSendEmail: t.procedure
    .input(
      type({
        Source: 'string',
        Destination: type({
          'ToAddresses?': type(AddressListSchema).and(
            type('unknown').describe('The recipients to place on the To: line of the message.'),
          ),
          'CcAddresses?': type(AddressListSchema).and(
            type('unknown').describe('The recipients to place on the CC: line of the message.'),
          ),
          'BccAddresses?': type(AddressListSchema).and(
            type('unknown').describe('The recipients to place on the BCC: line of the message.'),
          ),
        }).describe(
          '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
        ),
        Message: type({
          Subject: type(ContentSchema).and(
            type('unknown').describe(
              "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
            ),
          ),
          Body: type(BodySchema).and(type('unknown').describe('The message body.')),
        }).describe('Represents the message to be sent, composed of a subject and a body.'),
        'ReplyToAddresses?': type(AddressSchema).array(),
        'ReturnPath?': 'string',
        'SourceArn?': 'string',
        'ReturnPathArn?': 'string',
        'Tags?': type(MessageTagSchema).array(),
        'ConfigurationSetName?': 'string',
        Action: "'SendEmail'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendEmail: t.procedure
    .input(type({ Action: "'SendEmail'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
