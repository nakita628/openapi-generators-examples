import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SendBulkTemplatedEmailResponseSchema)),
            },
          },
        },
        '480': {
          description: 'MessageRejected',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(MessageRejectedSchema)) },
          },
        },
        '481': {
          description: 'MailFromDomainNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MailFromDomainNotVerifiedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConfigurationSetDoesNotExistExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'TemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateDoesNotExistExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConfigurationSetSendingPausedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConfigurationSetSendingPausedExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'AccountSendingPausedException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSendingPausedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Source: Schema.String,
          SourceArn: Schema.optionalKey(Schema.String),
          ReplyToAddresses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AddressSchema)),
            ),
          ),
          ReturnPath: Schema.optionalKey(Schema.String),
          ReturnPathArn: Schema.optionalKey(Schema.String),
          ConfigurationSetName: Schema.optionalKey(Schema.String),
          DefaultTags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(MessageTagSchema)),
            ),
          ),
          Template: Schema.String,
          TemplateArn: Schema.optionalKey(Schema.String),
          DefaultTemplateData: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 262144, {
                expected: 'a string of at most 262144 characters',
              }),
            ),
          ),
          Destinations: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  Destination: Schema.Struct({
                    ToAddresses: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(AddressSchema)),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'The recipients to place on the To: line of the message.',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                    CcAddresses: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(AddressSchema)),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'The recipients to place on the CC: line of the message.',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                    BccAddresses: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(AddressSchema)),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'The recipients to place on the BCC: line of the message.',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                  }).annotate({
                    description:
                      '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
                  }),
                  ReplacementTags: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(MessageTagSchema)),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                  ReplacementTemplateData: Schema.optionalKey(
                    (() => {
                      const M0 = TemplateDataSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
                      })
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
                  ),
                }).annotate({
                  description:
                    'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
                }),
              ),
            ),
          ),
          Action: Schema.Literal('SendBulkTemplatedEmail'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(SendBulkTemplatedEmailResponseSchema)),
            },
          },
        },
        '480': {
          description: 'MessageRejected',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(MessageRejectedSchema)) },
          },
        },
        '481': {
          description: 'MailFromDomainNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MailFromDomainNotVerifiedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConfigurationSetDoesNotExistExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'TemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateDoesNotExistExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConfigurationSetSendingPausedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConfigurationSetSendingPausedExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'AccountSendingPausedException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSendingPausedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SendBulkTemplatedEmail'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
