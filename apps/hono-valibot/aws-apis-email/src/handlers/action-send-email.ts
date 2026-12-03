import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddressSchema, MessageTagSchema, ContentSchema, BodySchema } from '../components'

export const actionSendEmailHandler = new Hono()
  .get(
    '/#Action=SendEmail',
    sValidator(
      'query',
      v.object({
        Source: v.string(),
        Destination: v.pipe(
          v.partial(
            v.object({
              ToAddresses: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AddressSchema),
                ),
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the To: line of the message.'),
                ),
              ]),
              CcAddresses: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AddressSchema),
                ),
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the CC: line of the message.'),
                ),
              ]),
              BccAddresses: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AddressSchema),
                ),
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the BCC: line of the message.'),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
          ),
        ),
        Message: v.pipe(
          v.object({
            Subject: v.intersect([
              ContentSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
                ),
              ),
            ]),
            Body: v.intersect([BodySchema, v.pipe(v.any(), v.description('The message body.'))]),
          }),
          v.description('Represents the message to be sent, composed of a subject and a body.'),
        ),
        ReplyToAddresses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AddressSchema),
          ),
        ),
        ReturnPath: v.optional(v.string()),
        SourceArn: v.optional(v.string()),
        ReturnPathArn: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MessageTagSchema),
          ),
        ),
        ConfigurationSetName: v.optional(v.string()),
        Action: v.literal('SendEmail'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SendEmail',
    sValidator(
      'query',
      v.object({ Action: v.literal('SendEmail'), Version: v.literal('2010-12-01') }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
