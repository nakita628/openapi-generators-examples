import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  contacts: z
                    .array(
                      z.object({
                        blockedAt: z
                          .string()
                          .meta({
                            description: 'Date when the contact was blocked or unsubscribed on',
                            examples: ['2017-05-01T12:30:00Z'],
                          }),
                        email: z
                          .email()
                          .meta({
                            description: 'Email address of the blocked or unsubscribed contact',
                            examples: ['john.smith@example.com'],
                          }),
                        reason: z
                          .object({
                            code: z
                              .enum([
                                'unsubscribedViaMA',
                                'unsubscribedViaEmail',
                                'adminBlocked',
                                'unsubscribedViaApi',
                                'hardBounce',
                                'contactFlaggedAsSpam',
                              ])
                              .meta({
                                description:
                                  'Reason code for blocking / unsubscribing (This code is safe for comparison)',
                                examples: ['AdminBlocked'],
                              })
                              .exactOptional(),
                            message: z
                              .string()
                              .meta({
                                description:
                                  'Reason for blocking / unsubscribing (This string is not safe for comparison)',
                                examples: ['Admin blocked'],
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description: 'Reason for blocking / unsubscribing',
                            examples: ['Admin blocked'],
                          }),
                        senderEmail: z
                          .email()
                          .meta({
                            description:
                              'Sender email address of the blocked or unsubscribed contact',
                            examples: ['john.smith@example.com'],
                          }),
                      }),
                    )
                    .exactOptional(),
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Count of blocked or unsubscribed contact',
                      examples: [1],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        senders: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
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
    validator('param', z.object({ email: z.string() })),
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
                z.object({
                  domains: z
                    .array(
                      z
                        .string()
                        .meta({ description: 'name of blocked domain', examples: ['contact.com'] }),
                    )
                    .meta({ description: 'List of all blocked domains' }),
                }),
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
      z.object({
        domain: z
          .string()
          .meta({ description: 'name of the domain to be blocked', examples: ['example.com'] }),
      }),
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
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Domain not found',
        },
      },
      summary: 'Unblock an existing domain from the list of blocked domains',
      tags: ['Transactional emails'],
    }),
    validator('param', z.object({ domain: z.string() })),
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
      z.object({
        contactEmail: z
          .email()
          .meta({
            description: 'Target a specific email address',
            examples: ['alex76@example.com'],
          })
          .exactOptional(),
        endDate: z
          .string()
          .meta({
            description:
              'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
            examples: ['2017-01-31'],
          })
          .exactOptional(),
        startDate: z
          .string()
          .meta({
            description:
              'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
            examples: ['2016-12-31'],
          })
          .exactOptional(),
      }),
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
                z.object({
                  messageId: z
                    .string()
                    .meta({
                      description: 'Message ID of the transactional email sent',
                      examples: ['<201798300811.5787683@relay.domain.com>'],
                    })
                    .exactOptional(),
                  messageIds: z
                    .array(
                      z
                        .string()
                        .meta({
                          description:
                            'Message ID for each version of the transactional email sent',
                          examples: [
                            [
                              '<201798300811.5787683@relay.domain.com>',
                              '<201798300811.5787683@relay.domain.com>',
                            ],
                          ],
                        }),
                    )
                    .exactOptional(),
                }),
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
                z.object({
                  batchId: z
                    .string()
                    .meta({
                      description: 'Batch identifier for the scheduled transactional email',
                      examples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'],
                    })
                    .exactOptional(),
                  messageId: z
                    .string()
                    .meta({
                      description: 'Message ID of the transactional email scheduled',
                      examples: ['<201798300811.5787683@relay.domain.com>'],
                    })
                    .exactOptional(),
                  messageIds: z
                    .array(
                      z
                        .string()
                        .meta({
                          description:
                            'Message ID for each version of the transactional email scheduled',
                        }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        attachment: z
          .array(
            z.object({
              content: z
                .string()
                .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
                .meta({ description: 'Base64-encoded attachment data', examples: ['b3JkZXIucGRm'] })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description: 'Attachment filename. Required when `content` is provided.\n',
                  examples: ['myAttachment.png'],
                })
                .exactOptional(),
              url: z
                .url()
                .meta({
                  description:
                    'Absolute URL of the attachment. Local file paths are not supported.\n',
                  examples: ['https://attachment.domain.com/myAttachmentFromUrl.jpg'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
          })
          .exactOptional(),
        batchId: z
          .string()
          .meta({
            description:
              'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
            examples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'],
          })
          .exactOptional(),
        bcc: z
          .array(
            z.object({
              contactPixelTrackingConsent: z
                .boolean()
                .meta({
                  description:
                    'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  examples: [true],
                })
                .exactOptional(),
              email: z
                .email()
                .meta({
                  description: 'BCC recipient email address',
                  examples: ['helen9766@example.com'],
                }),
              name: z
                .string()
                .meta({
                  description:
                    'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                  examples: ['Helen'],
                })
                .exactOptional(),
              removeTrackingPixel: z
                .boolean()
                .meta({
                  description:
                    'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  examples: [false],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
          })
          .exactOptional(),
        cc: z
          .array(
            z.object({
              contactPixelTrackingConsent: z
                .boolean()
                .meta({
                  description:
                    'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  examples: [true],
                })
                .exactOptional(),
              email: z
                .email()
                .meta({
                  description: 'CC recipient email address',
                  examples: ['ann6533@example.com'],
                }),
              name: z
                .string()
                .meta({
                  description:
                    'Display name of the CC recipient. Maximum length is 70 characters.\n',
                  examples: ['Ann'],
                })
                .exactOptional(),
              removeTrackingPixel: z
                .boolean()
                .meta({
                  description:
                    'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  examples: [false],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
          })
          .exactOptional(),
        headers: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
            examples: [
              {
                'X-Mailin-custom': 'some_custom_header',
                idempotencyKey: 'abc-123',
                'sender.ip': '1.2.3.4',
              },
            ],
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({
            description:
              'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
            examples: [
              '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
            ],
          })
          .exactOptional(),
        messageVersions: z
          .array(
            z.object({
              bcc: z
                .array(
                  z.object({
                    contactPixelTrackingConsent: z
                      .boolean()
                      .meta({
                        description:
                          'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        examples: [true],
                      })
                      .exactOptional(),
                    email: z
                      .email()
                      .meta({
                        description: 'BCC recipient email address',
                        examples: ['helen9766@example.com'],
                      }),
                    name: z
                      .string()
                      .meta({
                        description:
                          'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                        examples: ['Helen'],
                      })
                      .exactOptional(),
                    removeTrackingPixel: z
                      .boolean()
                      .meta({
                        description:
                          'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        examples: [false],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
                })
                .exactOptional(),
              cc: z
                .array(
                  z.object({
                    contactPixelTrackingConsent: z
                      .boolean()
                      .meta({
                        description:
                          'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        examples: [true],
                      })
                      .exactOptional(),
                    email: z
                      .email()
                      .meta({
                        description: 'CC recipient email address',
                        examples: ['ann6533@example.com'],
                      }),
                    name: z
                      .string()
                      .meta({
                        description:
                          'Display name of the CC recipient. Maximum length is 70 characters.\n',
                        examples: ['Ann'],
                      })
                      .exactOptional(),
                    removeTrackingPixel: z
                      .boolean()
                      .meta({
                        description:
                          'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        examples: [false],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
                })
                .exactOptional(),
              htmlContent: z
                .string()
                .meta({
                  description:
                    'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
                  examples: [
                    '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
                  ],
                })
                .exactOptional(),
              params: z
                .record(z.string(), z.any())
                .meta({
                  description:
                    'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
                  examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
                })
                .exactOptional(),
              replyTo: z
                .object({
                  email: z
                    .email()
                    .meta({
                      description: 'Email address in reply to',
                      examples: ['ann6533@example.com'],
                    }),
                  name: z
                    .string()
                    .meta({
                      description:
                        'Display name for the reply-to address. Maximum length is 70 characters.\n',
                      examples: ['Ann'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
                })
                .exactOptional(),
              subject: z
                .string()
                .meta({
                  description: 'Email subject line for this message version\n',
                  examples: ['Login Email confirmation'],
                })
                .exactOptional(),
              textContent: z
                .string()
                .meta({
                  description:
                    'Plain text body content of the email. Ignored when `templateId` is provided.\n',
                  examples: [
                    'Please confirm your email address by clicking on the link https://text.domain.com',
                  ],
                })
                .exactOptional(),
              to: z
                .array(
                  z.object({
                    contactPixelTrackingConsent: z
                      .boolean()
                      .meta({
                        description:
                          'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        examples: [true],
                      })
                      .exactOptional(),
                    email: z
                      .email()
                      .meta({
                        description: 'Email address of the recipient',
                        examples: ['jimmy98@example.com'],
                      }),
                    name: z
                      .string()
                      .meta({
                        description:
                          'Display name of the recipient. Maximum length is 70 characters.\n',
                        examples: ['Jimmy'],
                      })
                      .exactOptional(),
                    removeTrackingPixel: z
                      .boolean()
                      .meta({
                        description:
                          'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        examples: [false],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Array of recipient objects. Each object contains an email address and an optional display name.\n',
                }),
            }),
          )
          .meta({
            description:
              'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
            examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
          })
          .exactOptional(),
        replyTo: z
          .object({
            email: z
              .email()
              .meta({
                description: 'Email address in reply to',
                examples: ['ann6533@example.com'],
              }),
            name: z
              .string()
              .meta({
                description:
                  'Display name for the reply-to address. Maximum length is 70 characters.\n',
                examples: ['Ann'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
          })
          .exactOptional(),
        scheduledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
            examples: ['2022-04-05T12:30:00+02:00'],
          })
          .exactOptional(),
        sender: z
          .object({
            email: z
              .email()
              .meta({
                description: 'Sender email address. Required when `id` is not provided.',
                examples: ['no-reply@myshop.com'],
              })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
                examples: [2],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
                examples: ['Mary from MyShop'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({
            description: 'Email subject line. Required when `templateId` is not provided.\n',
            examples: ['Login Email confirmation'],
          })
          .exactOptional(),
        tags: z
          .array(z.string().meta({ examples: ['tag1'] }))
          .meta({ description: 'Array of tags for categorizing and filtering emails' })
          .exactOptional(),
        templateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Template identifier', examples: [2] })
          .exactOptional(),
        textContent: z
          .string()
          .meta({
            description:
              'Plain text body content of the email. Ignored when `templateId` is provided.\n',
            examples: [
              'Please confirm your email address by clicking on the link https://text.domain.com',
            ],
          })
          .exactOptional(),
        to: z
          .array(
            z.object({
              contactPixelTrackingConsent: z
                .boolean()
                .meta({
                  description:
                    'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  examples: [true],
                })
                .exactOptional(),
              email: z
                .email()
                .meta({
                  description: 'Email address of the recipient',
                  examples: ['jimmy98@example.com'],
                }),
              name: z
                .string()
                .meta({
                  description: 'Display name of the recipient. Maximum length is 70 characters.\n',
                  examples: ['Jimmy'],
                })
                .exactOptional(),
              removeTrackingPixel: z
                .boolean()
                .meta({
                  description:
                    'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  examples: [false],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ identifier: z.string() })),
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
                z.xor([
                  z.object({
                    batches: z
                      .array(
                        z.object({
                          createdAt: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Datetime on which the batch was scheduled' }),
                          scheduledAt: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Datetime for which the batch was scheduled' }),
                          status: z
                            .enum(['inProgress', 'queued', 'processed', 'error'])
                            .meta({ description: 'Current status of the scheduled batch' }),
                        }),
                      )
                      .exactOptional(),
                    count: z.int().meta({ description: 'Total number of batches' }).exactOptional(),
                  }),
                  z.object({
                    createdAt: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Datetime on which the email was scheduled' }),
                    scheduledAt: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Datetime for which the email was scheduled' }),
                    status: z
                      .enum(['inProgress', 'queued', 'processed', 'error'])
                      .meta({ description: 'Current status of the scheduled email' }),
                  }),
                ]),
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
    validator('param', z.object({ identifier: z.string() })),
    validator(
      'query',
      z.object({
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        status: z.enum(['processed', 'inProgress', 'queued']).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(500n)).default(100n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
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
                z.object({
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'Total number of transactional emails available on your account according to the passed filter',
                      examples: [5],
                    })
                    .exactOptional(),
                  transactionalEmails: z
                    .array(
                      z.object({
                        date: z
                          .string()
                          .meta({
                            description: 'Date on which transactional email was sent',
                            examples: ['2017-03-12T12:30:00Z'],
                          }),
                        email: z
                          .email()
                          .meta({
                            description: 'Email address to which transactional email has been sent',
                            examples: ['john.smith@example.com'],
                          }),
                        from: z
                          .email()
                          .meta({
                            description:
                              'Email address of the sender from which the email was sent',
                            examples: ['diana.doe@example.com'],
                          })
                          .exactOptional(),
                        messageId: z
                          .string()
                          .meta({
                            description: 'Message Id of the sent email',
                            examples: ['<201798300811.5700093@relay.domain.com>'],
                          }),
                        subject: z
                          .string()
                          .meta({
                            description: 'Subject of the sent email',
                            examples: ['Summer Camp'],
                          }),
                        tags: z
                          .array(z.string().meta({ examples: ['tag1'] }))
                          .meta({ description: 'Tags used for your email' })
                          .exactOptional(),
                        templateId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Id of the template', examples: [2] })
                          .exactOptional(),
                        uuid: z
                          .string()
                          .meta({
                            description: 'Unique id of the email sent to a particular contact',
                            examples: ['5a78c-209ok98262910-s99a341'],
                          }),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        email: z.string().exactOptional(),
        templateId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        messageId: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(1000n)).default(500n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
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
                z.object({
                  attachmentCount: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Count of the attachments that were sent in the email',
                      examples: [2],
                    })
                    .exactOptional(),
                  body: z
                    .string()
                    .meta({
                      description: 'Actual content of the transactional email that has been sent',
                      examples: [
                        '<!DOCTYPE html> <html> <body> <h1>Greetings from the team</h1> <p>This is the actual html content sent</p> </body> </html>',
                      ],
                    })
                    .exactOptional(),
                  date: z
                    .string()
                    .meta({
                      description: 'Date on which transactional email was sent',
                      examples: ['2017-03-12T12:30:00Z'],
                    }),
                  email: z
                    .email()
                    .meta({
                      description: 'Email address to which transactional email has been sent',
                      examples: ['abc@example.com'],
                    }),
                  events: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({
                            description: 'Name of the event that occurred on the sent email',
                            examples: ['delivered'],
                          }),
                        time: z
                          .string()
                          .meta({
                            description: 'Time at which the event occurred',
                            examples: ['2017-03-12T12:30:00Z'],
                          }),
                      }),
                    )
                    .meta({
                      description: 'Series of events which occurred on the transactional email',
                    }),
                  subject: z
                    .string()
                    .meta({ description: 'Subject of the sent email', examples: ['Summer Camp'] }),
                  templateId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Id of the template', examples: [2] })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/log/:identifier',
    describeRoute({
      responses: {
        '204': { content: {}, description: 'Transactional Logs deleted' },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Message ID not found',
        },
      },
      summary: 'Delete an SMTP transactional log',
      description:
        'Delete SMTP transactional log entries identified by a message ID (enclosed in angle brackets with an @ sign) or a valid email address. Optionally narrow the deletion to a specific date range using `from_date` and `to_date` query parameters (YYYY-MM-DD format). The operation also removes any associated stored email preview content.',
      tags: ['Transactional emails'],
    }),
    validator('param', z.object({ identifier: z.string() })),
    validator(
      'query',
      z.object({ from_date: z.string().exactOptional(), to_date: z.string().exactOptional() }),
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
                z.object({
                  blocked: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of blocked contact emails for the timeframe',
                      examples: [2],
                    })
                    .exactOptional(),
                  clicks: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of clicks for the timeframe', examples: [12] })
                    .exactOptional(),
                  delivered: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of delivered emails for the timeframe',
                      examples: [249],
                    })
                    .exactOptional(),
                  hardBounces: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of hardbounces for the timeframe', examples: [1] })
                    .exactOptional(),
                  invalid: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of invalid emails for the timeframe',
                      examples: [0],
                    })
                    .exactOptional(),
                  opens: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of openings for the timeframe', examples: [47] })
                    .exactOptional(),
                  range: z
                    .string()
                    .meta({
                      description: 'Time frame of the report',
                      examples: ['2016-09-08|2017-04-06'],
                    })
                    .exactOptional(),
                  requests: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of requests for the timeframe', examples: [263] })
                    .exactOptional(),
                  softBounces: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of softbounces for the timeframe', examples: [4] })
                    .exactOptional(),
                  spamReports: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of complaint (spam report) for the timeframe',
                      examples: [0],
                    })
                    .exactOptional(),
                  uniqueClicks: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of unique clicks for the timeframe',
                      examples: [8],
                    })
                    .exactOptional(),
                  uniqueOpens: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of unique openings for the timeframe',
                      examples: [37],
                    })
                    .exactOptional(),
                  unsubscribed: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of unsubscribed emails for the timeframe',
                      examples: [0],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64().max(90n)).exactOptional(),
        tag: z.string().exactOptional(),
      }),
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
                z.object({
                  events: z
                    .array(
                      z.object({
                        date: z
                          .string()
                          .meta({
                            description: 'UTC date-time on which the event has been generated',
                            examples: ['2017-03-12T12:30:00Z'],
                          }),
                        email: z
                          .email()
                          .meta({
                            description: 'Email address which generates the event',
                            examples: ['john.smith@example.com'],
                          }),
                        event: z
                          .enum([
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
                          ])
                          .meta({ description: 'Event which occurred', examples: ['delivered'] }),
                        from: z
                          .email()
                          .meta({
                            description: 'Sender email from which the emails are sent',
                            examples: ['john@example.com'],
                          })
                          .exactOptional(),
                        ip: z
                          .string()
                          .meta({
                            description:
                              'IP from which the user has opened the email or clicked on the link (only available if the event is opened or clicks)',
                            examples: ['165.87.3.15'],
                          })
                          .exactOptional(),
                        link: z
                          .string()
                          .meta({
                            description:
                              'The link which is sent to the user (only available if the event is requests or opened or clicks)',
                            examples: ['https://www.someexamplelink.com'],
                          })
                          .exactOptional(),
                        messageId: z
                          .string()
                          .meta({
                            description: 'Message ID which generated the event',
                            examples: ['<201798300811.5787683@relay.domain.com>'],
                          }),
                        reason: z
                          .string()
                          .meta({
                            description:
                              'Reason of bounce (only available if the event is hardbounce or softbounce)',
                            examples: ['Error connection timeout'],
                          })
                          .exactOptional(),
                        subject: z
                          .string()
                          .meta({
                            description: 'Subject of the event',
                            examples: ['Sib client test'],
                          })
                          .exactOptional(),
                        tag: z
                          .string()
                          .meta({
                            description: 'Tag of the email which generated the event',
                            examples: ['OrderConfirmation'],
                          })
                          .exactOptional(),
                        templateId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'ID of the template (only available if the email is template based)',
                            examples: [4],
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).default(2500n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64().max(90n)).exactOptional(),
        email: z.email().exactOptional(),
        event: z
          .enum([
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
          ])
          .exactOptional(),
        tags: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        templateId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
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
                z.object({
                  reports: z
                    .array(
                      z.object({
                        blocked: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of blocked emails for the date',
                            examples: [0],
                          }),
                        clicks: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Number of clicks for the date', examples: [6] }),
                        date: z.iso
                          .date()
                          .meta({
                            description: 'Date of the statistics',
                            examples: ['2017-04-06'],
                          }),
                        delivered: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of delivered emails for the date',
                            examples: [63],
                          }),
                        hardBounces: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of hardbounces for the date',
                            examples: [1],
                          }),
                        invalid: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of invalid emails for the date',
                            examples: [0],
                          }),
                        opens: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Number of openings for the date', examples: [58] }),
                        requests: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Number of requests for the date', examples: [65] }),
                        softBounces: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of softbounces for the date',
                            examples: [1],
                          }),
                        spamReports: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of complaints (spam reports) for the date',
                            examples: [0],
                          }),
                        uniqueClicks: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of unique clicks for the date',
                            examples: [5],
                          }),
                        uniqueOpens: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of unique openings for the date',
                            examples: [52],
                          }),
                        unsubscribed: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of unsubscribed emails for the date',
                            examples: [0],
                          }),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(30n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64().max(30n)).exactOptional(),
        tag: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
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
                z.object({
                  fromEmail: z
                    .string()
                    .meta({
                      description: 'Sender email address',
                      examples: ['nikon.doe@example.com'],
                    })
                    .exactOptional(),
                  fromName: z
                    .string()
                    .meta({ description: 'Sender Name', examples: ['Nikon doe'] })
                    .exactOptional(),
                  html: z
                    .string()
                    .meta({
                      description: 'Html content of the template',
                      examples: [
                        '<!DOCTYPE html><html><head><title>Preview html content</title></head><body><p>html content,feed_1_value, feed_2_value </p></body></html>',
                      ],
                    })
                    .exactOptional(),
                  previewText: z
                    .string()
                    .meta({
                      description: 'Preview text of the template',
                      examples: ['Preview text'],
                    })
                    .exactOptional(),
                  subject: z
                    .string()
                    .meta({
                      description: 'subject of the template',
                      examples: ['Template preview subject'],
                    })
                    .exactOptional(),
                  usedFeedNames: z
                    .array(z.string().meta({ description: 'feeds alias used in the template' }))
                    .meta({ examples: [['feed_1', 'feed_2']] })
                    .exactOptional(),
                }),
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
    validator('json', z.union([z.any(), z.any()])),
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
                z.object({
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Count of transactional email templates', examples: [1] })
                    .exactOptional(),
                  templates: z.array(GetSmtpTemplateOverviewSchema).exactOptional(),
                }),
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
      z.object({
        templateStatus: z.stringbool().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(1000n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        editorType: z.literal('richTextEditor').exactOptional(),
      }),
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
      z.object({
        attachmentUrl: z
          .url()
          .meta({
            description:
              "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
            examples: ['https://attachment.domain.com'],
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({
            description:
              'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
            examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
          })
          .exactOptional(),
        htmlUrl: z
          .url()
          .meta({
            description:
              'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
            examples: ['https://html.domain.com'],
          })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description:
              'Status of template. isActive = true means template is active and isActive = false means template is inactive',
            examples: [true],
          })
          .exactOptional(),
        replyTo: z
          .email()
          .meta({
            description: 'Email on which campaign recipients will be able to reply to',
            examples: ['support@myshop.com'],
          })
          .exactOptional(),
        sender: z
          .object({
            email: z
              .email()
              .meta({ description: 'Email of the sender', examples: ['contact@myshop.com'] })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                examples: [3],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description: 'Name of the sender. **If not passed, will be set to default**\n',
                examples: ['Mary from MyShop'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          }),
        subject: z
          .string()
          .meta({
            description: 'Subject of the template',
            examples: ['Thanks for your purchase !'],
          }),
        tag: z
          .string()
          .meta({ description: 'Tag of the template', examples: ['OrderConfirmation'] })
          .exactOptional(),
        templateName: z
          .string()
          .meta({ description: 'Name of the template', examples: ['Order Confirmation - EN'] }),
        toField: z
          .string()
          .meta({
            description:
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            examples: ['{FNAME} {LNAME}'],
          })
          .exactOptional(),
      }),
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
              schema: resolver(GetSmtpTemplateOverviewSchema),
            },
          },
          description: 'Email template informations',
        },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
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
      z.object({ templateId: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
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
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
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
      z.object({ templateId: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    validator(
      'json',
      z.object({
        attachmentUrl: z
          .url()
          .meta({
            description:
              'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
            examples: ['https://attachment.domain.com'],
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({
            description:
              '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
            examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
          })
          .exactOptional(),
        htmlUrl: z
          .url()
          .meta({
            description:
              '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
            examples: ['https://html.domain.com'],
          })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description:
              'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
            examples: [true],
          })
          .exactOptional(),
        replyTo: z
          .email()
          .meta({
            description: 'Email on which campaign recipients will be able to reply to',
            examples: ['support@myshop.com'],
          })
          .exactOptional(),
        sender: z
          .object({
            email: z
              .email()
              .meta({ description: 'Email of the sender', examples: ['contact@myshop.com'] })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                examples: [3],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the sender', examples: ['Mary from MyShop'] })
              .exactOptional(),
          })
          .meta({
            description:
              'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'Subject of the email', examples: ['Thanks for your purchase !'] })
          .exactOptional(),
        tag: z
          .string()
          .meta({ description: 'Tag of the template', examples: ['OrderConfirmation'] })
          .exactOptional(),
        templateName: z
          .string()
          .meta({ description: 'Name of the template', examples: ['Order Confirmation - EN'] })
          .exactOptional(),
        toField: z
          .string()
          .meta({
            description:
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            examples: ['{FNAME} {LNAME}'],
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Template ID not found',
        },
      },
      summary: 'Delete an inactive email template',
      description:
        'Permanently delete a transactional email template by its numeric ID. Only inactive templates can be deleted; attempting to delete an active template returns a 405 error. To deactivate a template before deletion, use `PUT /smtp/templates/{templateId}` with `isActive` set to `false`. Deletion also removes associated newsletter template data and triggers asynchronous cleanup of shared assets.',
      tags: ['Transactional emails'],
    }),
    validator('param', z.object({ templateId: z.coerce.bigint().pipe(z.int64()) })),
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
          content: { 'application/json': { schema: resolver(PostSendFailedSchema) } },
          description: 'Test email could not be sent to the following email addresses',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Template ID not found',
        },
      },
      summary: 'Send a template to your test list',
      description:
        'Send a test email of the specified transactional template to one or more recipients. Provide an array of email addresses in the `emailTo` field; if left empty, the test mail is sent to your entire test list. You can send a maximum of 50 test emails per day, and all provided email addresses must be valid.',
      tags: ['Transactional emails'],
    }),
    validator('param', z.object({ templateId: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', SendTestEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
