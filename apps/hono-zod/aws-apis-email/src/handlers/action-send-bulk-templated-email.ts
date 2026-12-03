import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AddressSchema, MessageTagSchema, TemplateDataSchema } from '../components'

export const actionSendBulkTemplatedEmailHandler = new Hono()
  .get(
    '/#Action=SendBulkTemplatedEmail',
    sValidator(
      'query',
      z.object({
        Source: z.string(),
        SourceArn: z.string().exactOptional(),
        ReplyToAddresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AddressSchema),
          )
          .exactOptional(),
        ReturnPath: z.string().exactOptional(),
        ReturnPathArn: z.string().exactOptional(),
        ConfigurationSetName: z.string().exactOptional(),
        DefaultTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MessageTagSchema),
          )
          .exactOptional(),
        Template: z.string(),
        TemplateArn: z.string().exactOptional(),
        DefaultTemplateData: z.string().max(262144).exactOptional(),
        Destinations: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                Destination: z
                  .object({
                    ToAddresses: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(AddressSchema),
                        ),
                        z
                          .any()
                          .meta({
                            description: 'The recipients to place on the To: line of the message.',
                          }),
                      )
                      .exactOptional(),
                    CcAddresses: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(AddressSchema),
                        ),
                        z
                          .any()
                          .meta({
                            description: 'The recipients to place on the CC: line of the message.',
                          }),
                      )
                      .exactOptional(),
                    BccAddresses: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(AddressSchema),
                        ),
                        z
                          .any()
                          .meta({
                            description: 'The recipients to place on the BCC: line of the message.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
                  }),
                ReplacementTags: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(MessageTagSchema),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
                      }),
                  )
                  .exactOptional(),
                ReplacementTemplateData: z
                  .intersection(
                    TemplateDataSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
              }),
          ),
        ),
        Action: z.literal('SendBulkTemplatedEmail'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SendBulkTemplatedEmail',
    sValidator(
      'query',
      z.object({ Action: z.literal('SendBulkTemplatedEmail'), Version: z.literal('2010-12-01') }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
