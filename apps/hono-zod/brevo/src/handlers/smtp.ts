import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SendTestEmailSchema } from '../components'

export const smtpHandler = new Hono()
  .get(
    '/smtp/blockedContacts',
    sValidator(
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
    sValidator('param', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/smtp/blockedDomains', (c) => { throw new Error('Not implemented') })
  .post(
    '/smtp/blockedDomains',
    sValidator(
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
    sValidator('param', z.object({ domain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/deleteHardbounces',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/emailStatus/:identifier',
    sValidator('param', z.object({ identifier: z.string() })),
    sValidator(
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
    sValidator(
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
  .get('/smtp/emails/:uuid', sValidator('param', z.object({ uuid: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/smtp/log/:identifier',
    sValidator('param', z.object({ identifier: z.string() })),
    sValidator(
      'query',
      z.object({ from_date: z.string().exactOptional(), to_date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/statistics/aggregatedReport',
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .post('/smtp/template/preview', sValidator('json', z.union([z.any(), z.any()])), (c) => { throw new Error('Not implemented') })
  .get(
    '/smtp/templates',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ templateId: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smtp/templates/:templateId',
    sValidator(
      'param',
      z.object({ templateId: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
    ),
    sValidator(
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
    sValidator('param', z.object({ templateId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/templates/:templateId/sendTest',
    sValidator('param', z.object({ templateId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SendTestEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
