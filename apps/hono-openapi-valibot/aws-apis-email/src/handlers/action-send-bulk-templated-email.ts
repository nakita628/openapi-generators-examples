import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConfigurationSetDoesNotExistExceptionSchema,
  TemplateDoesNotExistExceptionSchema,
  MessageRejectedSchema,
  SendBulkTemplatedEmailResponseSchema,
  AddressSchema,
  MessageTagSchema,
  MailFromDomainNotVerifiedExceptionSchema,
  ConfigurationSetSendingPausedExceptionSchema,
  AccountSendingPausedExceptionSchema,
  TemplateDataSchema,
} from '../components'

export const actionSendBulkTemplatedEmailHandler = new Hono()
  .get(
    '/#Action=SendBulkTemplatedEmail',
    describeRoute({
      operationId: 'GET_SendBulkTemplatedEmail',
      description:
        '<p>Composes an email message to multiple destinations. The message body is created using an email template.</p> <p>In order to send email using the <code>SendBulkTemplatedEmail</code> operation, your call to the API must meet the following requirements:</p> <ul> <li> <p>The call must refer to an existing email template. You can create email templates using the <a>CreateTemplate</a> operation.</p> </li> <li> <p>The message must be sent from a verified email address or domain.</p> </li> <li> <p>If your account is still in the Amazon SES sandbox, you may only send to verified addresses or domains, or to email addresses associated with the Amazon SES Mailbox Simulator. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>The maximum message size is 10 MB.</p> </li> <li> <p>Each <code>Destination</code> parameter must include at least one recipient email address. The recipient address can be a To: address, a CC: address, or a BCC: address. If a recipient email address is invalid (that is, it is not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), the entire message will be rejected, even if the message contains other recipients that are valid.</p> </li> <li> <p>The message may not include more than 50 recipients, across the To:, CC: and BCC: fields. If you need to send an email message to a larger audience, you can divide your recipient list into groups of 50 or fewer, and then call the <code>SendBulkTemplatedEmail</code> operation several times to send the message to each group.</p> </li> <li> <p>The number of destinations you can contact in a single call to the API may be limited by your account\'s maximum sending rate.</p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SendBulkTemplatedEmailResponseSchema) } },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(MessageRejectedSchema) } },
        },
        '481': {
          description: 'MailFromDomainNotVerifiedException',
          content: { 'text/xml': { schema: resolver(MailFromDomainNotVerifiedExceptionSchema) } },
        },
        '482': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetDoesNotExistExceptionSchema) },
          },
        },
        '483': {
          description: 'TemplateDoesNotExistException',
          content: { 'text/xml': { schema: resolver(TemplateDoesNotExistExceptionSchema) } },
        },
        '484': {
          description: 'ConfigurationSetSendingPausedException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetSendingPausedExceptionSchema) },
          },
        },
        '485': {
          description: 'AccountSendingPausedException',
          content: { 'text/xml': { schema: resolver(AccountSendingPausedExceptionSchema) } },
        },
      },
    }),
    validator(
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
    '/#Action=SendBulkTemplatedEmail',
    describeRoute({
      operationId: 'POST_SendBulkTemplatedEmail',
      description:
        '<p>Composes an email message to multiple destinations. The message body is created using an email template.</p> <p>In order to send email using the <code>SendBulkTemplatedEmail</code> operation, your call to the API must meet the following requirements:</p> <ul> <li> <p>The call must refer to an existing email template. You can create email templates using the <a>CreateTemplate</a> operation.</p> </li> <li> <p>The message must be sent from a verified email address or domain.</p> </li> <li> <p>If your account is still in the Amazon SES sandbox, you may only send to verified addresses or domains, or to email addresses associated with the Amazon SES Mailbox Simulator. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>The maximum message size is 10 MB.</p> </li> <li> <p>Each <code>Destination</code> parameter must include at least one recipient email address. The recipient address can be a To: address, a CC: address, or a BCC: address. If a recipient email address is invalid (that is, it is not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), the entire message will be rejected, even if the message contains other recipients that are valid.</p> </li> <li> <p>The message may not include more than 50 recipients, across the To:, CC: and BCC: fields. If you need to send an email message to a larger audience, you can divide your recipient list into groups of 50 or fewer, and then call the <code>SendBulkTemplatedEmail</code> operation several times to send the message to each group.</p> </li> <li> <p>The number of destinations you can contact in a single call to the API may be limited by your account\'s maximum sending rate.</p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SendBulkTemplatedEmailResponseSchema) } },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(MessageRejectedSchema) } },
        },
        '481': {
          description: 'MailFromDomainNotVerifiedException',
          content: { 'text/xml': { schema: resolver(MailFromDomainNotVerifiedExceptionSchema) } },
        },
        '482': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetDoesNotExistExceptionSchema) },
          },
        },
        '483': {
          description: 'TemplateDoesNotExistException',
          content: { 'text/xml': { schema: resolver(TemplateDoesNotExistExceptionSchema) } },
        },
        '484': {
          description: 'ConfigurationSetSendingPausedException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetSendingPausedExceptionSchema) },
          },
        },
        '485': {
          description: 'AccountSendingPausedException',
          content: { 'text/xml': { schema: resolver(AccountSendingPausedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('SendBulkTemplatedEmail'), Version: v.literal('2010-12-01') }),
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
