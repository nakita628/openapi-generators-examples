import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConfigurationSetDoesNotExistExceptionSchema,
  TemplateDoesNotExistExceptionSchema,
  MessageRejectedSchema,
  SendBulkTemplatedEmailResponseSchema,
  AddressSchema,
  MessageTagSchema,
  BulkEmailDestinationSchema,
  MailFromDomainNotVerifiedExceptionSchema,
  ConfigurationSetSendingPausedExceptionSchema,
  AccountSendingPausedExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SendBulkTemplatedEmailResponseSchema)),
            },
          },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(MessageRejectedSchema)) } },
        },
        '481': {
          description: 'MailFromDomainNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MailFromDomainNotVerifiedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConfigurationSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'TemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TemplateDoesNotExistExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConfigurationSetSendingPausedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConfigurationSetSendingPausedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccountSendingPausedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AccountSendingPausedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Source: Type.String(),
          SourceArn: Type.Optional(Type.String()),
          ReplyToAddresses: Type.Optional(Type.Array(AddressSchema)),
          ReturnPath: Type.Optional(Type.String()),
          ReturnPathArn: Type.Optional(Type.String()),
          ConfigurationSetName: Type.Optional(Type.String()),
          DefaultTags: Type.Optional(Type.Array(MessageTagSchema)),
          Template: Type.String(),
          TemplateArn: Type.Optional(Type.String()),
          DefaultTemplateData: Type.Optional(Type.String({ maxLength: 262144 })),
          Destinations: Type.Array(BulkEmailDestinationSchema),
          Action: Type.Literal('SendBulkTemplatedEmail'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SendBulkTemplatedEmailResponseSchema)),
            },
          },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(MessageRejectedSchema)) } },
        },
        '481': {
          description: 'MailFromDomainNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MailFromDomainNotVerifiedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConfigurationSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'TemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TemplateDoesNotExistExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConfigurationSetSendingPausedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConfigurationSetSendingPausedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccountSendingPausedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AccountSendingPausedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('SendBulkTemplatedEmail'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
