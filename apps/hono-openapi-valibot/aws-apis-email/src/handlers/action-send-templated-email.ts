import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConfigurationSetDoesNotExistExceptionSchema,
  TemplateDoesNotExistExceptionSchema,
  MessageRejectedSchema,
  AddressSchema,
  MessageTagSchema,
  MailFromDomainNotVerifiedExceptionSchema,
  ConfigurationSetSendingPausedExceptionSchema,
  AccountSendingPausedExceptionSchema,
  SendTemplatedEmailResponseSchema,
} from '../components'

export const actionSendTemplatedEmailHandler = new Hono()
  .get(
    '/#Action=SendTemplatedEmail',
    describeRoute({
      operationId: 'GET_SendTemplatedEmail',
      description:
        '<p>Composes an email message using an email template and immediately queues it for sending.</p> <p>In order to send email using the <code>SendTemplatedEmail</code> operation, your call to the API must meet the following requirements:</p> <ul> <li> <p>The call must refer to an existing email template. You can create email templates using the <a>CreateTemplate</a> operation.</p> </li> <li> <p>The message must be sent from a verified email address or domain.</p> </li> <li> <p>If your account is still in the Amazon SES sandbox, you may only send to verified addresses or domains, or to email addresses associated with the Amazon SES Mailbox Simulator. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>The maximum message size is 10 MB.</p> </li> <li> <p>Calls to the <code>SendTemplatedEmail</code> operation may only include one <code>Destination</code> parameter. A destination is a set of recipients who will receive the same version of the email. The <code>Destination</code> parameter can include up to 50 recipients, across the To:, CC: and BCC: fields.</p> </li> <li> <p>The <code>Destination</code> parameter must include at least one recipient email address. The recipient address can be a To: address, a CC: address, or a BCC: address. If a recipient email address is invalid (that is, it is not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), the entire message will be rejected, even if the message contains other recipients that are valid.</p> </li> </ul> <important> <p>If your call to the <code>SendTemplatedEmail</code> operation includes all of the required parameters, Amazon SES accepts it and returns a Message ID. However, if Amazon SES can\'t render the email because the template contains errors, it doesn\'t send the email. Additionally, because it already accepted the message, Amazon SES doesn\'t return a message stating that it was unable to send the email.</p> <p>For these reasons, we highly recommend that you set up Amazon SES to send you notifications when Rendering Failure events occur. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Sending Personalized Email Using the Amazon SES API</a> in the <i>Amazon Simple Email Service Developer Guide</i>.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SendTemplatedEmailResponseSchema) } },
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
        Template: v.string(),
        TemplateArn: v.optional(v.string()),
        TemplateData: v.pipe(v.string(), v.maxCodePoints(262144)),
        Action: v.literal('SendTemplatedEmail'),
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
    '/#Action=SendTemplatedEmail',
    describeRoute({
      operationId: 'POST_SendTemplatedEmail',
      description:
        '<p>Composes an email message using an email template and immediately queues it for sending.</p> <p>In order to send email using the <code>SendTemplatedEmail</code> operation, your call to the API must meet the following requirements:</p> <ul> <li> <p>The call must refer to an existing email template. You can create email templates using the <a>CreateTemplate</a> operation.</p> </li> <li> <p>The message must be sent from a verified email address or domain.</p> </li> <li> <p>If your account is still in the Amazon SES sandbox, you may only send to verified addresses or domains, or to email addresses associated with the Amazon SES Mailbox Simulator. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Verifying Email Addresses and Domains</a> in the <i>Amazon SES Developer Guide.</i> </p> </li> <li> <p>The maximum message size is 10 MB.</p> </li> <li> <p>Calls to the <code>SendTemplatedEmail</code> operation may only include one <code>Destination</code> parameter. A destination is a set of recipients who will receive the same version of the email. The <code>Destination</code> parameter can include up to 50 recipients, across the To:, CC: and BCC: fields.</p> </li> <li> <p>The <code>Destination</code> parameter must include at least one recipient email address. The recipient address can be a To: address, a CC: address, or a BCC: address. If a recipient email address is invalid (that is, it is not in the format <i>UserName@[SubDomain.]Domain.TopLevelDomain</i>), the entire message will be rejected, even if the message contains other recipients that are valid.</p> </li> </ul> <important> <p>If your call to the <code>SendTemplatedEmail</code> operation includes all of the required parameters, Amazon SES accepts it and returns a Message ID. However, if Amazon SES can\'t render the email because the template contains errors, it doesn\'t send the email. Additionally, because it already accepted the message, Amazon SES doesn\'t return a message stating that it was unable to send the email.</p> <p>For these reasons, we highly recommend that you set up Amazon SES to send you notifications when Rendering Failure events occur. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Sending Personalized Email Using the Amazon SES API</a> in the <i>Amazon Simple Email Service Developer Guide</i>.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SendTemplatedEmailResponseSchema) } },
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
      v.object({ Action: v.literal('SendTemplatedEmail'), Version: v.literal('2010-12-01') }),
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
