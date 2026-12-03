import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddressSchema, MessageTagSchema, TemplateDataSchema } from '../components'

export const actionSendBulkTemplatedEmailHandler = new Hono()
  .get(
    '/#Action=SendBulkTemplatedEmail',
    sValidator(
      'query',
      v.object({
        Source: v.string(),
        SourceArn: v.optional(v.string()),
        ReplyToAddresses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AddressSchema),
          ),
        ),
        ReturnPath: v.optional(v.string()),
        ReturnPathArn: v.optional(v.string()),
        ConfigurationSetName: v.optional(v.string()),
        DefaultTags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MessageTagSchema),
          ),
        ),
        Template: v.string(),
        TemplateArn: v.optional(v.string()),
        DefaultTemplateData: v.optional(v.pipe(v.string(), v.maxCodePoints(262144))),
        Destinations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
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
                ReplacementTags: v.optional(
                  v.intersect([
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(MessageTagSchema),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
                      ),
                    ),
                  ]),
                ),
                ReplacementTemplateData: v.optional(
                  v.intersect([
                    TemplateDataSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
                      ),
                    ),
                  ]),
                ),
              }),
              v.description(
                'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
              ),
            ),
          ),
        ),
        Action: v.literal('SendBulkTemplatedEmail'),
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
    '/#Action=SendBulkTemplatedEmail',
    sValidator(
      'query',
      v.object({ Action: v.literal('SendBulkTemplatedEmail'), Version: v.literal('2010-12-01') }),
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
