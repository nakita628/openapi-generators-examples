import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SendBounceResponseSchema,
  ReportingMtaSchema,
  ArrivalDateSchema,
  MessageRejectedSchema,
  AddressSchema,
  AmazonResourceNameSchema,
  BounceTypeSchema,
  DiagnosticCodeSchema,
  DsnActionSchema,
  DsnStatusSchema,
  ExtensionFieldSchema,
  LastAttemptDateSchema,
  RemoteMtaSchema,
} from '../components'

export const actionSendBounceHandler = new Hono()
  .get(
    '/#Action=SendBounce',
    describeRoute({
      operationId: 'GET_SendBounce',
      description:
        '<p>Generates and sends a bounce message to the sender of an email you received through Amazon SES. You can only use this API on an email up to 24 hours after you receive it.</p> <note> <p>You cannot use this API to send generic bounces for mail that was not received by Amazon SES.</p> </note> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SendBounceResponseSchema) } },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(MessageRejectedSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        OriginalMessageId: v.string(),
        BounceSender: v.string(),
        Explanation: v.optional(v.string()),
        MessageDsn: v.optional(
          v.pipe(
            v.object({
              ReportingMta: v.intersect([
                ReportingMtaSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
                  ),
                ),
              ]),
              ArrivalDate: v.optional(
                v.intersect([
                  ArrivalDateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
                    ),
                  ),
                ]),
              ),
              ExtensionFields: v.optional(
                v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ExtensionFieldSchema),
                  ),
                  v.pipe(v.any(), v.description('Additional X-headers to include in the DSN.')),
                ]),
              ),
            }),
            v.description(
              '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
            ),
          ),
        ),
        BouncedRecipientInfoList: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                Recipient: v.intersect([
                  AddressSchema,
                  v.pipe(
                    v.any(),
                    v.description('The email address of the recipient of the bounced email.'),
                  ),
                ]),
                RecipientArn: v.optional(
                  v.intersect([
                    AmazonResourceNameSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to receive email for the recipient of the bounced email. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
                      ),
                    ),
                  ]),
                ),
                BounceType: v.optional(
                  v.intersect([
                    BounceTypeSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'The reason for the bounce. You must provide either this parameter or <code>RecipientDsnFields</code>.',
                      ),
                    ),
                  ]),
                ),
                RecipientDsnFields: v.optional(
                  v.intersect([
                    v.pipe(
                      v.object({
                        FinalRecipient: v.optional(
                          v.intersect([
                            AddressSchema,
                            v.pipe(
                              v.any(),
                              v.description(
                                '<p>The email address that the message was ultimately delivered to. This corresponds to the <code>Final-Recipient</code> in the DSN. If not specified, <code>FinalRecipient</code> will be set to the <code>Recipient</code> specified in the <code>BouncedRecipientInfo</code> structure. Either <code>FinalRecipient</code> or the recipient in <code>BouncedRecipientInfo</code> must be a recipient of the original bounced message.</p> <note> <p>Do not prepend the <code>FinalRecipient</code> email address with <code>rfc 822;</code>, as described in <a href="https://tools.ietf.org/html/rfc3798">RFC 3798</a>.</p> </note>',
                              ),
                            ),
                          ]),
                        ),
                        Action: v.intersect([
                          DsnActionSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The action performed by the reporting mail transfer agent (MTA) as a result of its attempt to deliver the message to the recipient address. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
                            ),
                          ),
                        ]),
                        RemoteMta: v.optional(
                          v.intersect([
                            RemoteMtaSchema,
                            v.pipe(
                              v.any(),
                              v.description(
                                'The MTA to which the remote MTA attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). This parameter typically applies only to propagating synchronous bounces.',
                              ),
                            ),
                          ]),
                        ),
                        Status: v.intersect([
                          DsnStatusSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The status code that indicates what went wrong. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
                            ),
                          ),
                        ]),
                        DiagnosticCode: v.optional(
                          v.intersect([
                            DiagnosticCodeSchema,
                            v.pipe(
                              v.any(),
                              v.description(
                                'An extended explanation of what went wrong; this is usually an SMTP response. See <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a> for the correct formatting of this parameter.',
                              ),
                            ),
                          ]),
                        ),
                        LastAttemptDate: v.optional(
                          v.intersect([
                            LastAttemptDateSchema,
                            v.pipe(
                              v.any(),
                              v.description(
                                'The time the final delivery attempt was made, in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
                              ),
                            ),
                          ]),
                        ),
                        ExtensionFields: v.optional(
                          v.intersect([
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(ExtensionFieldSchema),
                            ),
                            v.pipe(
                              v.any(),
                              v.description('Additional X-headers to include in the DSN.'),
                            ),
                          ]),
                        ),
                      }),
                      v.description(
                        '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
                      ),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        'Recipient-related DSN fields, most of which would normally be filled in automatically when provided with a <code>BounceType</code>. You must provide either this parameter or <code>BounceType</code>.',
                      ),
                    ),
                  ]),
                ),
              }),
              v.description(
                '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
              ),
            ),
          ),
        ),
        BounceSenderArn: v.optional(v.string()),
        Action: v.literal('SendBounce'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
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
    '/#Action=SendBounce',
    describeRoute({
      operationId: 'POST_SendBounce',
      description:
        '<p>Generates and sends a bounce message to the sender of an email you received through Amazon SES. You can only use this API on an email up to 24 hours after you receive it.</p> <note> <p>You cannot use this API to send generic bounces for mail that was not received by Amazon SES.</p> </note> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SendBounceResponseSchema) } },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(MessageRejectedSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('SendBounce'), Version: v.literal('2010-12-01') }),
    ),
    validator(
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
