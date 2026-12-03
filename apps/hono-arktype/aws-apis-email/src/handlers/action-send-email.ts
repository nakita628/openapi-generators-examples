import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddressSchema, MessageTagSchema, ContentSchema, BodySchema } from '../components'

export const actionSendEmailHandler = new Hono()
  .get(
    '/#Action=SendEmail',
    sValidator(
      'query',
      type({
        Source: 'string',
        Destination: type({
          'ToAddresses?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(AddressSchema).array(),
            ),
          ).and(
            type('unknown').describe('The recipients to place on the To: line of the message.'),
          ),
          'CcAddresses?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(AddressSchema).array(),
            ),
          ).and(
            type('unknown').describe('The recipients to place on the CC: line of the message.'),
          ),
          'BccAddresses?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(AddressSchema).array(),
            ),
          ).and(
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
        'ReplyToAddresses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AddressSchema).array(),
        ),
        'ReturnPath?': 'string',
        'SourceArn?': 'string',
        'ReturnPathArn?': 'string',
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MessageTagSchema).array(),
        ),
        'ConfigurationSetName?': 'string',
        Action: "'SendEmail'",
        Version: "'2010-12-01'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SendEmail',
    sValidator('query', type({ Action: "'SendEmail'", Version: "'2010-12-01'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
