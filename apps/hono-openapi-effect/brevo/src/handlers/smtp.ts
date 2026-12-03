import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorModelSchema,
  SendTestEmailSchema,
  PostSendFailedSchema,
  GetSmtpTemplateOverviewSchema,
  ErrorModelResponse,
  CreateModelResponse,
} from '../components'

export const smtpHandler = new Hono()
  .get(
    '/smtp/blockedContacts',
    describeRoute({
      operationId: 'getTransacBlockedContacts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    contacts: [
                      {
                        blockedAt: '2017-05-01T12:30:00Z',
                        email: 'abc@xyz.com',
                        reason: { code: 'adminBlocked', message: 'Admin blocked' },
                        senderEmail: 'ez312@gmal.com',
                      },
                    ],
                    count: 1,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contacts: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          blockedAt: Schema.String.annotate({
                            description: 'Date when the contact was blocked or unsubscribed on',
                            jsonSchemaExamples: ['2017-05-01T12:30:00Z'],
                          }),
                          email: Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description: 'Email address of the blocked or unsubscribed contact',
                            jsonSchemaExamples: ['john.smith@example.com'],
                          }),
                          reason: Schema.Struct({
                            code: Schema.optionalKey(
                              Schema.Literals([
                                'unsubscribedViaMA',
                                'unsubscribedViaEmail',
                                'adminBlocked',
                                'unsubscribedViaApi',
                                'hardBounce',
                                'contactFlaggedAsSpam',
                              ]).annotate({
                                description:
                                  'Reason code for blocking / unsubscribing (This code is safe for comparison)',
                                jsonSchemaExamples: ['AdminBlocked'],
                              }),
                            ),
                            message: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Reason for blocking / unsubscribing (This string is not safe for comparison)',
                                jsonSchemaExamples: ['Admin blocked'],
                              }),
                            ),
                          }).annotate({
                            description: 'Reason for blocking / unsubscribing',
                            jsonSchemaExamples: ['Admin blocked'],
                          }),
                          senderEmail: Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description:
                              'Sender email address of the blocked or unsubscribed contact',
                            jsonSchemaExamples: ['john.smith@example.com'],
                          }),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Count of blocked or unsubscribed contact',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'List of blocked or unsubscribed transactional contacts',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get the list of blocked or unsubscribed transactional contacts',
      description:
        'Retrieve a paginated list of transactional contacts that have been blocked or unsubscribed, along with the reason for blocking (e.g. hard bounce, admin blocked, spam complaint, or unsubscription via email/API/Marketing Automation). Both `startDate` and `endDate` must be provided together when filtering by date range, and neither date can be in the future. Results default to 50 per page (max 100) and are sorted in descending order of record creation unless overridden with the `sort` parameter.',
      tags: ['Transactional emails'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(100n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          senders: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/blockedContacts/:email',
    describeRoute({
      responses: {
        '204': { content: {}, description: 'Contact unblocked' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Unblock or resubscribe a transactional contact',
      description:
        'Unblock or resubscribe a transactional contact by removing their email address from the blacklist. The email address must be URL-encoded in the path parameter and must be a valid email format. If the contact is not found in the blocklist, a 404 error is returned.',
      tags: ['Transactional emails'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/blockedDomains',
    describeRoute({
      description: 'Get the list of blocked domains',
      operationId: 'getBlockedDomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { domains: ['example.com', 'testdomain.com'] } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    domains: Schema.Array(
                      Schema.String.annotate({
                        description: 'name of blocked domain',
                        jsonSchemaExamples: ['contact.com'],
                      }),
                    ).annotate({ description: 'List of all blocked domains' }),
                  }),
                ),
              ),
            },
          },
          description: 'List of blocked domains',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get the list of blocked domains',
      tags: ['Transactional emails'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/blockedDomains',
    describeRoute({
      description: 'Blocks a new domain in order to avoid messages being sent to the same',
      operationId: 'blockNewDomain',
      responses: {
        '201': { content: {}, description: 'Domain is successfully blocked' },
        '400': ErrorModelResponse,
      },
      summary: 'Add a new domain to the list of blocked domains',
      tags: ['Transactional emails'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description: 'name of the domain to be blocked',
            jsonSchemaExamples: ['example.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/blockedDomains/:domain',
    describeRoute({
      description: 'Unblocks an existing domain from the list of blocked domains',
      operationId: 'deleteBlockedDomain',
      responses: {
        '204': {
          content: {},
          description: 'Domain is successfully deleted from the list of blocked domains',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Domain not found',
        },
      },
      summary: 'Unblock an existing domain from the list of blocked domains',
      tags: ['Transactional emails'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/deleteHardbounces',
    describeRoute({
      description: 'Delete hardbounces. To use carefully (e.g. in case of temporary ISP failures)',
      operationId: 'deleteHardbounces',
      responses: {
        '200': {
          content: {},
          description:
            'No matching hardbounces found for the given filters. The request was processed successfully but no records were deleted.',
        },
        '204': { content: {}, description: 'Hardbounces deleted successfully' },
        '400': ErrorModelResponse,
      },
      summary: 'Delete hardbounces',
      tags: ['Transactional emails'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactEmail: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Target a specific email address',
              jsonSchemaExamples: ['alex76@example.com'],
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
              jsonSchemaExamples: ['2017-01-31'],
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
              jsonSchemaExamples: ['2016-12-31'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/email',
    describeRoute({
      operationId: 'sendTransacEmail',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: { value: { messageId: '<201798300811.5787683@relay.domain.com>' } },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messageId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Message ID of the transactional email sent',
                        jsonSchemaExamples: ['<201798300811.5787683@relay.domain.com>'],
                      }),
                    ),
                    messageIds: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Message ID for each version of the transactional email sent',
                          jsonSchemaExamples: [
                            [
                              '<201798300811.5787683@relay.domain.com>',
                              '<201798300811.5787683@relay.domain.com>',
                            ],
                          ],
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Transactional email sent successfully',
        },
        '202': {
          content: {
            'application/json': {
              examples: {
                response: { value: { messageId: '<201798300811.5787683@relay.domain.com>' } },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    batchId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Batch identifier for the scheduled transactional email',
                        jsonSchemaExamples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'],
                      }),
                    ),
                    messageId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Message ID of the transactional email scheduled',
                        jsonSchemaExamples: ['<201798300811.5787683@relay.domain.com>'],
                      }),
                    ),
                    messageIds: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Message ID for each version of the transactional email scheduled',
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Transactional email scheduled successfully',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Send a transactional email',
      description:
        "Send a transactional email to one or more recipients, either using inline HTML content or a pre-built template via `templateId`. You can schedule emails for future delivery using `scheduledAt` (UTC, up to 5-minute delay), send multiple personalized versions with `messageVersions` (max 2000 total recipients, 99 per version), and attach files via URL or base64-encoded content. A `sender` and `subject` are required when no `templateId` is provided; when a `templateId` is used, the template''s sender and subject are applied unless overridden.",
      tags: ['Transactional emails'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                content: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/,
                    ),
                  ).annotate({
                    description: 'Base64-encoded attachment data',
                    jsonSchemaExamples: ['b3JkZXIucGRm'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Attachment filename. Required when `content` is provided.\n',
                    jsonSchemaExamples: ['myAttachment.png'],
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description:
                      'Absolute URL of the attachment. Local file paths are not supported.\n',
                    jsonSchemaExamples: ['https://attachment.domain.com/myAttachmentFromUrl.jpg'],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
            }),
          ),
          batchId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
              jsonSchemaExamples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'],
            }),
          ),
          bcc: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                contactPixelTrackingConsent: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    jsonSchemaExamples: [true],
                  }),
                ),
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'BCC recipient email address',
                  jsonSchemaExamples: ['helen9766@example.com'],
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                    jsonSchemaExamples: ['Helen'],
                  }),
                ),
                removeTrackingPixel: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    jsonSchemaExamples: [false],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
            }),
          ),
          cc: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                contactPixelTrackingConsent: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    jsonSchemaExamples: [true],
                  }),
                ),
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'CC recipient email address',
                  jsonSchemaExamples: ['ann6533@example.com'],
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Display name of the CC recipient. Maximum length is 70 characters.\n',
                    jsonSchemaExamples: ['Ann'],
                  }),
                ),
                removeTrackingPixel: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    jsonSchemaExamples: [false],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
              jsonSchemaExamples: [
                {
                  'X-Mailin-custom': 'some_custom_header',
                  idempotencyKey: 'abc-123',
                  'sender.ip': '1.2.3.4',
                },
              ],
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
              jsonSchemaExamples: [
                '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
              ],
            }),
          ),
          messageVersions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                bcc: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      contactPixelTrackingConsent: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                          jsonSchemaExamples: [true],
                        }),
                      ),
                      email: Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({
                        description: 'BCC recipient email address',
                        jsonSchemaExamples: ['helen9766@example.com'],
                      }),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                          jsonSchemaExamples: ['Helen'],
                        }),
                      ),
                      removeTrackingPixel: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                          jsonSchemaExamples: [false],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
                  }),
                ),
                cc: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      contactPixelTrackingConsent: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                          jsonSchemaExamples: [true],
                        }),
                      ),
                      email: Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({
                        description: 'CC recipient email address',
                        jsonSchemaExamples: ['ann6533@example.com'],
                      }),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Display name of the CC recipient. Maximum length is 70 characters.\n',
                          jsonSchemaExamples: ['Ann'],
                        }),
                      ),
                      removeTrackingPixel: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                          jsonSchemaExamples: [false],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
                  }),
                ),
                htmlContent: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
                    jsonSchemaExamples: [
                      '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
                    ],
                  }),
                ),
                params: Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
                    description:
                      'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
                    jsonSchemaExamples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
                  }),
                ),
                replyTo: Schema.optionalKey(
                  Schema.Struct({
                    email: Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({
                      description: 'Email address in reply to',
                      jsonSchemaExamples: ['ann6533@example.com'],
                    }),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Display name for the reply-to address. Maximum length is 70 characters.\n',
                        jsonSchemaExamples: ['Ann'],
                      }),
                    ),
                  }).annotate({
                    description:
                      'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
                  }),
                ),
                subject: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Email subject line for this message version\n',
                    jsonSchemaExamples: ['Login Email confirmation'],
                  }),
                ),
                textContent: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Plain text body content of the email. Ignored when `templateId` is provided.\n',
                    jsonSchemaExamples: [
                      'Please confirm your email address by clicking on the link https://text.domain.com',
                    ],
                  }),
                ),
                to: Schema.Array(
                  Schema.Struct({
                    contactPixelTrackingConsent: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                    email: Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({
                      description: 'Email address of the recipient',
                      jsonSchemaExamples: ['jimmy98@example.com'],
                    }),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Display name of the recipient. Maximum length is 70 characters.\n',
                        jsonSchemaExamples: ['Jimmy'],
                      }),
                    ),
                    removeTrackingPixel: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Array of recipient objects. Each object contains an email address and an optional display name.\n',
                }),
              }),
            ).annotate({
              description:
                'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
              jsonSchemaExamples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
            }),
          ),
          replyTo: Schema.optionalKey(
            Schema.Struct({
              email: Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({
                description: 'Email address in reply to',
                jsonSchemaExamples: ['ann6533@example.com'],
              }),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Display name for the reply-to address. Maximum length is 70 characters.\n',
                  jsonSchemaExamples: ['Ann'],
                }),
              ),
            }).annotate({
              description:
                'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
            }),
          ),
          scheduledAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
              jsonSchemaExamples: ['2022-04-05T12:30:00+02:00'],
            }),
          ),
          sender: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Sender email address. Required when `id` is not provided.',
                  jsonSchemaExamples: ['no-reply@myshop.com'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
                    jsonSchemaExamples: [2],
                  }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
                  jsonSchemaExamples: ['Mary from MyShop'],
                }),
              ),
            }).annotate({
              description:
                'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email subject line. Required when `templateId` is not provided.\n',
              jsonSchemaExamples: ['Login Email confirmation'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['tag1'] })).annotate({
              description: 'Array of tags for categorizing and filtering emails',
            }),
          ),
          templateId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Template identifier', jsonSchemaExamples: [2] }),
          ),
          textContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Plain text body content of the email. Ignored when `templateId` is provided.\n',
              jsonSchemaExamples: [
                'Please confirm your email address by clicking on the link https://text.domain.com',
              ],
            }),
          ),
          to: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                contactPixelTrackingConsent: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    jsonSchemaExamples: [true],
                  }),
                ),
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email address of the recipient',
                  jsonSchemaExamples: ['jimmy98@example.com'],
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Display name of the recipient. Maximum length is 70 characters.\n',
                    jsonSchemaExamples: ['Jimmy'],
                  }),
                ),
                removeTrackingPixel: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    jsonSchemaExamples: [false],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/email/:identifier',
    describeRoute({
      description:
        'Delete scheduled batch of emails by batchId or single scheduled email by messageId',
      operationId: 'deleteScheduledEmailById',
      responses: {
        '204': { content: {}, description: 'Scheduled email(s) deleted' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Delete scheduled emails by batchId or messageId',
      tags: ['Transactional emails'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/emailStatus/:identifier',
    describeRoute({
      description:
        'Fetch scheduled batch of emails by batchId or single scheduled email by messageId (Can retrieve data upto 30 days old)',
      operationId: 'getScheduledEmailById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                batchId: {
                  value: {
                    batches: [
                      {
                        createdAt: '2022-02-26T11:36:43.576000000Z',
                        scheduledAt: '2022-02-28T11:36:43.576000000Z',
                        status: 'queued',
                      },
                      {
                        createdAt: '2022-02-24T11:36:43.576000000Z',
                        scheduledAt: '2022-02-25T11:36:43.576000000Z',
                        status: 'processed',
                      },
                      {
                        createdAt: '2022-02-25T11:36:43.576000000Z',
                        scheduledAt: '2022-02-26T11:36:43.576000000Z',
                        status: 'inProgress',
                      },
                    ],
                    count: 3,
                  },
                },
                messageId: {
                  value: {
                    createdAt: '2022-02-26T11:36:43.576000000Z',
                    scheduledAt: '2022-02-28T11:36:43.576000000Z',
                    status: 'queued',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      batches: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            createdAt: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Datetime on which the batch was scheduled',
                            }),
                            scheduledAt: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Datetime for which the batch was scheduled',
                            }),
                            status: Schema.Literals([
                              'inProgress',
                              'queued',
                              'processed',
                              'error',
                            ]).annotate({ description: 'Current status of the scheduled batch' }),
                          }),
                        ),
                      ),
                      count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Total number of batches',
                        }),
                      ),
                    }),
                    Schema.Struct({
                      createdAt: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Datetime on which the email was scheduled' }),
                      scheduledAt: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Datetime for which the email was scheduled' }),
                      status: Schema.Literals([
                        'inProgress',
                        'queued',
                        'processed',
                        'error',
                      ]).annotate({ description: 'Current status of the scheduled email' }),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'Scheduled email batches',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Fetch scheduled emails by batchId or messageId',
      tags: ['Transactional emails'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          status: Schema.optionalKey(Schema.Literals(['processed', 'inProgress', 'queued'])),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(500n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/emails',
    describeRoute({
      description:
        'This endpoint will show the list of emails for past 30 days by default. To retrieve emails before that time, please pass startDate and endDate in query filters.',
      operationId: 'getTransacEmailsList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    count: 120,
                    transactionalEmails: [
                      {
                        date: '2019-05-25T11:53:26Z',
                        email: 'abc@xyz.com',
                        messageId: '<201798300811.5787683@relay.domain.com>',
                        subject: 'summer camp',
                        templateId: 15,
                        uuid: '5a78c-209ok98262910-std2341',
                      },
                      {
                        date: '2019-05-25T07:28:11Z',
                        email: 'test@test.com',
                        messageId: '<201798300811.5700093@relay.domain.com>',
                        subject: 'details verification',
                        templateId: 15,
                        uuid: '5a78c-209ok98262910-s99a341',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            'Total number of transactional emails available on your account according to the passed filter',
                          jsonSchemaExamples: [5],
                        }),
                    ),
                    transactionalEmails: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          date: Schema.String.annotate({
                            description: 'Date on which transactional email was sent',
                            jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
                          }),
                          email: Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description: 'Email address to which transactional email has been sent',
                            jsonSchemaExamples: ['john.smith@example.com'],
                          }),
                          from: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                            ).annotate({
                              description:
                                'Email address of the sender from which the email was sent',
                              jsonSchemaExamples: ['diana.doe@example.com'],
                            }),
                          ),
                          messageId: Schema.String.annotate({
                            description: 'Message Id of the sent email',
                            jsonSchemaExamples: ['<201798300811.5700093@relay.domain.com>'],
                          }),
                          subject: Schema.String.annotate({
                            description: 'Subject of the sent email',
                            jsonSchemaExamples: ['Summer Camp'],
                          }),
                          tags: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ jsonSchemaExamples: ['tag1'] }),
                            ).annotate({ description: 'Tags used for your email' }),
                          ),
                          templateId: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Id of the template',
                                jsonSchemaExamples: [2],
                              }),
                          ),
                          uuid: Schema.String.annotate({
                            description: 'Unique id of the email sent to a particular contact',
                            jsonSchemaExamples: ['5a78c-209ok98262910-s99a341'],
                          }),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'List of transactional emails',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get the list of transactional emails on the basis of allowed filters',
      tags: ['Transactional emails'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          templateId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          messageId: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(500n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/emails/:uuid',
    describeRoute({
      description:
        '<Note title="How to get uuid">You can get the uuid using either of the following methods:\nSend a GET request to https://api.brevo.com/v3/smtp/emails and pass the message_id in the url. Use your api-key to authenticate the request and you will get your uuid as a response.\nThe uuid can also be fetched from the transactional logs page in your Brevo account, from the address URL.</Note>',
      operationId: 'getTransacEmailContent',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    body: '<!DOCTYPE html> <html> <body> <h1>Greetings from the team</h1> <p>This is the actual html content sent</p> </body> </html>',
                    date: '2016-02-25T11:53:26Z',
                    email: 'abc@example.com',
                    events: [
                      { name: 'sent', time: '2016-02-25T11:53:26Z' },
                      { name: 'delivered', time: '2016-02-25T11:55:26Z' },
                      { name: 'opened', time: '2016-02-26T09:53:26Z' },
                    ],
                    subject: 'Summer Camps',
                    templateId: 12,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attachmentCount: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Count of the attachments that were sent in the email',
                          jsonSchemaExamples: [2],
                        }),
                    ),
                    body: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Actual content of the transactional email that has been sent',
                        jsonSchemaExamples: [
                          '<!DOCTYPE html> <html> <body> <h1>Greetings from the team</h1> <p>This is the actual html content sent</p> </body> </html>',
                        ],
                      }),
                    ),
                    date: Schema.String.annotate({
                      description: 'Date on which transactional email was sent',
                      jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
                    }),
                    email: Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({
                      description: 'Email address to which transactional email has been sent',
                      jsonSchemaExamples: ['abc@example.com'],
                    }),
                    events: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.annotate({
                          description: 'Name of the event that occurred on the sent email',
                          jsonSchemaExamples: ['delivered'],
                        }),
                        time: Schema.String.annotate({
                          description: 'Time at which the event occurred',
                          jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
                        }),
                      }),
                    ).annotate({
                      description: 'Series of events which occurred on the transactional email',
                    }),
                    subject: Schema.String.annotate({
                      description: 'Subject of the sent email',
                      jsonSchemaExamples: ['Summer Camp'],
                    }),
                    templateId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Id of the template', jsonSchemaExamples: [2] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Transactional email content',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Get the personalized content of a sent transactional email',
      tags: ['Transactional emails'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/log/:identifier',
    describeRoute({
      responses: {
        '204': { content: {}, description: 'Transactional Logs deleted' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Message ID not found',
        },
      },
      summary: 'Delete an SMTP transactional log',
      description:
        'Delete SMTP transactional log entries identified by a message ID (enclosed in angle brackets with an @ sign) or a valid email address. Optionally narrow the deletion to a specific date range using `from_date` and `to_date` query parameters (YYYY-MM-DD format). The operation also removes any associated stored email preview content.',
      tags: ['Transactional emails'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/statistics/aggregatedReport',
    describeRoute({
      description:
        'This endpoint will show the aggregated stats for past 90 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 90 days',
      operationId: 'getAggregatedSmtpReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    blocked: 2,
                    clicks: 9987,
                    delivered: 18996,
                    hardBounces: 234,
                    invalid: 0,
                    opens: 17654,
                    range: '2016-09-08|2017-04-28',
                    requests: 19887,
                    softBounces: 1533,
                    spamReports: 1,
                    uniqueClicks: 8766,
                    uniqueOpens: 13688,
                    unsubscribed: 2,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    blocked: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of blocked contact emails for the timeframe',
                          jsonSchemaExamples: [2],
                        }),
                    ),
                    clicks: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of clicks for the timeframe',
                          jsonSchemaExamples: [12],
                        }),
                    ),
                    delivered: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of delivered emails for the timeframe',
                          jsonSchemaExamples: [249],
                        }),
                    ),
                    hardBounces: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of hardbounces for the timeframe',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                    invalid: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of invalid emails for the timeframe',
                          jsonSchemaExamples: [0],
                        }),
                    ),
                    opens: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of openings for the timeframe',
                          jsonSchemaExamples: [47],
                        }),
                    ),
                    range: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Time frame of the report',
                        jsonSchemaExamples: ['2016-09-08|2017-04-06'],
                      }),
                    ),
                    requests: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of requests for the timeframe',
                          jsonSchemaExamples: [263],
                        }),
                    ),
                    softBounces: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of softbounces for the timeframe',
                          jsonSchemaExamples: [4],
                        }),
                    ),
                    spamReports: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of complaint (spam report) for the timeframe',
                          jsonSchemaExamples: [0],
                        }),
                    ),
                    uniqueClicks: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of unique clicks for the timeframe',
                          jsonSchemaExamples: [8],
                        }),
                    ),
                    uniqueOpens: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of unique openings for the timeframe',
                          jsonSchemaExamples: [37],
                        }),
                    ),
                    unsubscribed: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of unsubscribed emails for the timeframe',
                          jsonSchemaExamples: [0],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Aggregated report informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get your transactional email activity aggregated over a period of time',
      tags: ['Transactional emails'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(90n),
            ),
          ),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/statistics/events',
    describeRoute({
      description:
        'This endpoint will show the aggregated stats for past 30 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 90 days',
      operationId: 'getEmailEventReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    events: [
                      {
                        date: '2017-03-12T12:30:00Z',
                        email: 'john.smith@example.com',
                        event: 'deferred',
                        from: 'john@example.com',
                        messageId: '<201798300811.5787683@example.domain.com>',
                        reason: 'Error connection timeout',
                        tag: 'OrderConfirmation',
                        templateId: 4,
                      },
                      {
                        date: '2017-03-13T16:30:00Z',
                        email: 'john.smith@example.com',
                        event: 'delivered',
                        from: 'john@example.com',
                        messageId: '<201798300811.5787683@example.domain.com>',
                        tag: 'OrderConfirmation',
                        templateId: 5,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    events: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          date: Schema.String.annotate({
                            description: 'UTC date-time on which the event has been generated',
                            jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
                          }),
                          email: Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description: 'Email address which generates the event',
                            jsonSchemaExamples: ['john.smith@example.com'],
                          }),
                          event: Schema.Literals([
                            'bounces',
                            'hardBounces',
                            'softBounces',
                            'delivered',
                            'spam',
                            'requests',
                            'opened',
                            'clicks',
                            'invalid',
                            'deferred',
                            'blocked',
                            'unsubscribed',
                            'error',
                            'loadedByProxy',
                          ]).annotate({
                            description: 'Event which occurred',
                            jsonSchemaExamples: ['delivered'],
                          }),
                          from: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                            ).annotate({
                              description: 'Sender email from which the emails are sent',
                              jsonSchemaExamples: ['john@example.com'],
                            }),
                          ),
                          ip: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP from which the user has opened the email or clicked on the link (only available if the event is opened or clicks)',
                              jsonSchemaExamples: ['165.87.3.15'],
                            }),
                          ),
                          link: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The link which is sent to the user (only available if the event is requests or opened or clicks)',
                              jsonSchemaExamples: ['https://www.someexamplelink.com'],
                            }),
                          ),
                          messageId: Schema.String.annotate({
                            description: 'Message ID which generated the event',
                            jsonSchemaExamples: ['<201798300811.5787683@relay.domain.com>'],
                          }),
                          reason: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Reason of bounce (only available if the event is hardbounce or softbounce)',
                              jsonSchemaExamples: ['Error connection timeout'],
                            }),
                          ),
                          subject: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Subject of the event',
                              jsonSchemaExamples: ['Sib client test'],
                            }),
                          ),
                          tag: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Tag of the email which generated the event',
                              jsonSchemaExamples: ['OrderConfirmation'],
                            }),
                          ),
                          templateId: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description:
                                  'ID of the template (only available if the email is template based)',
                                jsonSchemaExamples: [4],
                              }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Email events report informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all your transactional email activity (unaggregated events)',
      tags: ['Transactional emails'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(5000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(2500n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(90n),
            ),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          event: Schema.optionalKey(
            Schema.Literals([
              'bounces',
              'hardBounces',
              'softBounces',
              'delivered',
              'spam',
              'requests',
              'opened',
              'clicks',
              'invalid',
              'deferred',
              'blocked',
              'unsubscribed',
              'error',
              'loadedByProxy',
            ]),
          ),
          tags: Schema.optionalKey(Schema.String),
          messageId: Schema.optionalKey(Schema.String),
          templateId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/statistics/reports',
    describeRoute({
      description:
        'This endpoint will show the aggregated stats per day for the past 10 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 30 days.',
      operationId: 'getSmtpReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    reports: [
                      {
                        blocked: 519,
                        clicks: 1026,
                        date: '2017-04-30',
                        delivered: 10103,
                        hardBounces: 21,
                        invalid: 1,
                        opens: 5091,
                        requests: 10756,
                        softBounces: 137,
                        spamReports: 0,
                        uniqueClicks: 720,
                        uniqueOpens: 2318,
                        unsubscribed: 0,
                      },
                      {
                        blocked: 920,
                        clicks: 1514,
                        date: '2017-05-01',
                        delivered: 17499,
                        hardBounces: 34,
                        invalid: 2,
                        opens: 10089,
                        requests: 18812,
                        softBounces: 254,
                        spamReports: 0,
                        uniqueClicks: 1090,
                        uniqueOpens: 4393,
                        unsubscribed: 3,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reports: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          blocked: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of blocked emails for the date',
                              jsonSchemaExamples: [0],
                            }),
                          clicks: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of clicks for the date',
                              jsonSchemaExamples: [6],
                            }),
                          date: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: 'Date of the statistics',
                            jsonSchemaExamples: ['2017-04-06'],
                          }),
                          delivered: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of delivered emails for the date',
                              jsonSchemaExamples: [63],
                            }),
                          hardBounces: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of hardbounces for the date',
                              jsonSchemaExamples: [1],
                            }),
                          invalid: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of invalid emails for the date',
                              jsonSchemaExamples: [0],
                            }),
                          opens: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of openings for the date',
                              jsonSchemaExamples: [58],
                            }),
                          requests: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of requests for the date',
                              jsonSchemaExamples: [65],
                            }),
                          softBounces: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of softbounces for the date',
                              jsonSchemaExamples: [1],
                            }),
                          spamReports: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of complaints (spam reports) for the date',
                              jsonSchemaExamples: [0],
                            }),
                          uniqueClicks: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of unique clicks for the date',
                              jsonSchemaExamples: [5],
                            }),
                          uniqueOpens: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of unique openings for the date',
                              jsonSchemaExamples: [52],
                            }),
                          unsubscribed: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of unsubscribed emails for the date',
                              jsonSchemaExamples: [0],
                            }),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Aggregated report informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get your transactional email activity aggregated per day',
      tags: ['Transactional emails'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(30n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(30n),
            ),
          ),
          tag: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/template/preview',
    describeRoute({
      operationId: 'postPreviewSmtpEmailTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    fromEmail: 'nikon.doe@example.com',
                    fromName: 'Nikon Doe',
                    html: '<!DOCTYPE html><html><head><title>Preview html content</title></head><body><p>html content</p></body></html>',
                    previewText: 'Preview text',
                    subject: 'Template preview subject',
                    usedFeedNames: '["feed_1","feed_2"]',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    fromEmail: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Sender email address',
                        jsonSchemaExamples: ['nikon.doe@example.com'],
                      }),
                    ),
                    fromName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Sender Name',
                        jsonSchemaExamples: ['Nikon doe'],
                      }),
                    ),
                    html: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Html content of the template',
                        jsonSchemaExamples: [
                          '<!DOCTYPE html><html><head><title>Preview html content</title></head><body><p>html content,feed_1_value, feed_2_value </p></body></html>',
                        ],
                      }),
                    ),
                    previewText: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Preview text of the template',
                        jsonSchemaExamples: ['Preview text'],
                      }),
                    ),
                    subject: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'subject of the template',
                        jsonSchemaExamples: ['Template preview subject'],
                      }),
                    ),
                    usedFeedNames: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'feeds alias used in the template' }),
                      ).annotate({ jsonSchemaExamples: [['feed_1', 'feed_2']] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: "successfully fetched template's preview fields",
        },
        '400': ErrorModelResponse,
      },
      summary: 'Generate the rendered preview of transactional template',
      description:
        "Generate a fully rendered preview of a transactional email template by resolving dynamic variables. Provide either an `email` address (to populate variables from the contact''s attributes) or a `params` object with key-value pairs for manual substitution; at least one of these is required alongside the mandatory `templateId`. The response includes the rendered HTML, subject, sender details, preview text, and any feed names used in the template.",
      tags: ['Transactional emails'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown]))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/templates',
    describeRoute({
      operationId: 'getSmtpTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    count: 2,
                    templates: [
                      {
                        createdAt: '2016-02-24T14:44:24Z',
                        htmlContent: 'HTML CONTENT 1',
                        id: 5,
                        isActive: false,
                        modifiedAt: '2016-02-24T15:37:11Z',
                        name: 'ChristomasTimeTemplate',
                        replyTo: 'replyto@domain.com',
                        sender: { email: 'john.smith@example.com', id: 23, name: 'John' },
                        subject: 'Merry Christmas',
                        tag: 'Festival',
                        testSent: false,
                        toField: '',
                      },
                      {
                        createdAt: '2016-02-25T11:53:26Z',
                        htmlContent: 'HTML CONTENT 2',
                        id: 12,
                        isActive: true,
                        modifiedAt: '2016-02-25T11:53:26Z',
                        name: 'SummerSales2017Template',
                        replyTo: 'replyto@domain.com',
                        sender: { email: 'john.smith@example.com', id: 23, name: 'John' },
                        subject: 'Enjoy our summer Sales !',
                        tag: 'Summer',
                        testSent: false,
                        toField: '',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Count of transactional email templates',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                    templates: Schema.optionalKey(Schema.Array(GetSmtpTemplateOverviewSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'transactional email templates informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get the list of email templates',
      description:
        'Retrieve a paginated list of all transactional email templates (including automation templates) with their details such as name, subject, sender, status, HTML content, and timestamps. Results default to 50 per page (max 1000) and are sorted in descending creation order unless overridden. You can filter by active/inactive status using `templateStatus` and by editor type using `editorType` (currently only `richTextEditor` is supported).',
      tags: ['Transactional emails'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateStatus: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          editorType: Schema.optionalKey(Schema.Literal('richTextEditor')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/templates',
    describeRoute({
      operationId: 'createSmtpTemplate',
      responses: { '201': CreateModelResponse, '400': ErrorModelResponse },
      summary: 'Create an email template',
      description:
        'Create a new transactional email template with the specified sender, subject, and content. The `sender`, `subject`, and `templateName` fields are required. Template content can be provided via `htmlContent` (minimum 10 characters) or `htmlUrl`; at least one must be supplied. Templates are created as inactive by default unless `isActive` is explicitly set to `true`.',
      tags: ['Transactional emails'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachmentUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
              jsonSchemaExamples: ['https://attachment.domain.com'],
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
              jsonSchemaExamples: [
                'The order n°xxxxx has been confirmed. Thanks for your purchase',
              ],
            }),
          ),
          htmlUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
              jsonSchemaExamples: ['https://html.domain.com'],
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Status of template. isActive = true means template is active and isActive = false means template is inactive',
              jsonSchemaExamples: [true],
            }),
          ),
          replyTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Email on which campaign recipients will be able to reply to',
              jsonSchemaExamples: ['support@myshop.com'],
            }),
          ),
          sender: Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({
                description: 'Email of the sender',
                jsonSchemaExamples: ['contact@myshop.com'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                  jsonSchemaExamples: [3],
                }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Name of the sender. **If not passed, will be set to default**\n',
                jsonSchemaExamples: ['Mary from MyShop'],
              }),
            ),
          }).annotate({
            description:
              'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          }),
          subject: Schema.String.annotate({
            description: 'Subject of the template',
            jsonSchemaExamples: ['Thanks for your purchase !'],
          }),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tag of the template',
              jsonSchemaExamples: ['OrderConfirmation'],
            }),
          ),
          templateName: Schema.String.annotate({
            description: 'Name of the template',
            jsonSchemaExamples: ['Order Confirmation - EN'],
          }),
          toField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
              jsonSchemaExamples: ['{FNAME} {LNAME}'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/templates/:templateId',
    describeRoute({
      operationId: 'getSmtpTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    createdAt: '2016-02-25T11:53:26Z',
                    doiTemplate: false,
                    htmlContent: 'HTML CONTENT 4',
                    id: 33,
                    isActive: true,
                    modifiedAt: '2016-02-25T11:53:26Z',
                    name: 'OrderConfirmation',
                    replyTo: 'replyto@domain.com',
                    sender: { email: 'john.smith@example.com', id: 26, name: 'John' },
                    subject: 'Order Confirmation : Thanks for your Purchase !',
                    tag: '',
                    testSent: false,
                    toField: '',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetSmtpTemplateOverviewSchema)),
            },
          },
          description: 'Email template informations',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Template ID not found',
        },
      },
      summary: 'Returns the template information',
      description:
        'Retrieve the full details of a specific transactional email template by its numeric ID or custom template identifier string. The response includes the template name, subject, sender information, HTML content, active status, creation and modification timestamps, reply-to address, tag, and a `doiTemplate` flag indicating whether the template is a double opt-in template (detected by the presence of optin-related tags or variables in the content).',
      tags: ['Transactional emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smtp/templates/:templateId',
    describeRoute({
      operationId: 'updateSmtpTemplate',
      responses: {
        '204': { content: {}, description: 'transactional email template updated' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Template ID not found',
        },
      },
      summary: 'Update an email template',
      description:
        'Update an existing transactional email template by its numeric ID or custom template identifier string. All fields in the request body are optional; only the provided fields will be updated. You can update the template name, subject, sender, reply-to address, HTML content (via `htmlContent` or `htmlUrl`), active status, tag, attachment URL, and the personalized `toField`. Only one of sender email or sender ID should be provided per request.',
      tags: ['Transactional emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Union([
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
            Schema.String,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachmentUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
              jsonSchemaExamples: ['https://attachment.domain.com'],
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
              jsonSchemaExamples: [
                'The order n°xxxxx has been confirmed. Thanks for your purchase',
              ],
            }),
          ),
          htmlUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
              jsonSchemaExamples: ['https://html.domain.com'],
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
              jsonSchemaExamples: [true],
            }),
          ),
          replyTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Email on which campaign recipients will be able to reply to',
              jsonSchemaExamples: ['support@myshop.com'],
            }),
          ),
          sender: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email of the sender',
                  jsonSchemaExamples: ['contact@myshop.com'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                    jsonSchemaExamples: [3],
                  }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the sender',
                  jsonSchemaExamples: ['Mary from MyShop'],
                }),
              ),
            }).annotate({
              description:
                'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subject of the email',
              jsonSchemaExamples: ['Thanks for your purchase !'],
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tag of the template',
              jsonSchemaExamples: ['OrderConfirmation'],
            }),
          ),
          templateName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the template',
              jsonSchemaExamples: ['Order Confirmation - EN'],
            }),
          ),
          toField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
              jsonSchemaExamples: ['{FNAME} {LNAME}'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/templates/:templateId',
    describeRoute({
      operationId: 'deleteSmtpTemplate',
      responses: {
        '204': {
          content: {},
          description: 'Inactive transactional email template has been deleted',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Template ID not found',
        },
      },
      summary: 'Delete an inactive email template',
      description:
        'Permanently delete a transactional email template by its numeric ID. Only inactive templates can be deleted; attempting to delete an active template returns a 405 error. To deactivate a template before deletion, use `PUT /smtp/templates/{templateId}` with `isActive` set to `false`. Deletion also removes associated newsletter template data and triggers asynchronous cleanup of shared assets.',
      tags: ['Transactional emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/templates/:templateId/sendTest',
    describeRoute({
      operationId: 'sendTestTemplate',
      responses: {
        '204': {
          content: {},
          description: 'Test email has been sent successfully to all recipients',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PostSendFailedSchema)),
            },
          },
          description: 'Test email could not be sent to the following email addresses',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Template ID not found',
        },
      },
      summary: 'Send a template to your test list',
      description:
        'Send a test email of the specified transactional template to one or more recipients. Provide an array of email addresses in the `emailTo` field; if left empty, the test mail is sent to your entire test list. You can send a maximum of 50 test emails per day, and all provided email addresses must be valid.',
      tags: ['Transactional emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendTestEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
