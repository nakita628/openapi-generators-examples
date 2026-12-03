import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddressSchema, MessageTagSchema, TemplateDataSchema } from '../components'

export const actionSendBulkTemplatedEmailHandler = new Hono()
  .get(
    '/#Action=SendBulkTemplatedEmail',
    sValidator(
      'query',
      type({
        Source: 'string',
        'SourceArn?': 'string',
        'ReplyToAddresses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AddressSchema).array(),
        ),
        'ReturnPath?': 'string',
        'ReturnPathArn?': 'string',
        'ConfigurationSetName?': 'string',
        'DefaultTags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MessageTagSchema).array(),
        ),
        Template: 'string',
        'TemplateArn?': 'string',
        'DefaultTemplateData?': type('string').narrow(
          (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
        ),
        Destinations: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              Destination: type({
                'ToAddresses?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(AddressSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'The recipients to place on the To: line of the message.',
                  ),
                ),
                'CcAddresses?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(AddressSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'The recipients to place on the CC: line of the message.',
                  ),
                ),
                'BccAddresses?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(AddressSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'The recipients to place on the BCC: line of the message.',
                  ),
                ),
              }).describe(
                '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
              ),
              'ReplacementTags?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(MessageTagSchema).array(),
                ),
              ).and(
                type('unknown').describe(
                  'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
                ),
              ),
              'ReplacementTemplateData?': type(TemplateDataSchema).and(
                type('unknown').describe(
                  'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
                ),
              ),
            }).describe(
              'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
            ),
          ).array(),
        ),
        Action: "'SendBulkTemplatedEmail'",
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
    '/#Action=SendBulkTemplatedEmail',
    sValidator('query', type({ Action: "'SendBulkTemplatedEmail'", Version: "'2010-12-01'" })),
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
