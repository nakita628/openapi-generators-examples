import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SendTestEmailSchema } from '../components'

export const smtpHandler = new Hono()
  .get(
    '/smtp/blockedContacts',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        senders: Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/blockedContacts/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/smtp/blockedDomains', (c) => { throw new Error('Not implemented') })
  .post(
    '/smtp/blockedDomains',
    tbValidator(
      'json',
      Type.Object({
        domain: Type.String({
          description: 'name of the domain to be blocked',
          examples: ['example.com'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/blockedDomains/:domain',
    tbValidator('param', Type.Object({ domain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/deleteHardbounces',
    tbValidator(
      'json',
      Type.Object({
        contactEmail: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Target a specific email address',
            examples: ['alex76@example.com'],
          }),
        ),
        endDate: Type.Optional(
          Type.String({
            description:
              'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
            examples: ['2017-01-31'],
          }),
        ),
        startDate: Type.Optional(
          Type.String({
            description:
              'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
            examples: ['2016-12-31'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/email',
    tbValidator(
      'json',
      Type.Object({
        attachment: Type.Optional(
          Type.Array(
            Type.Object({
              content: Type.Optional(
                Type.String({
                  pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
                  description: 'Base64-encoded attachment data',
                  examples: ['b3JkZXIucGRm'],
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description: 'Attachment filename. Required when `content` is provided.\n',
                  examples: ['myAttachment.png'],
                }),
              ),
              url: Type.Optional(
                Type.String({
                  description:
                    'Absolute URL of the attachment. Local file paths are not supported.\n',
                  examples: ['https://attachment.domain.com/myAttachmentFromUrl.jpg'],
                }),
              ),
            }),
            {
              description:
                'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
            },
          ),
        ),
        batchId: Type.Optional(
          Type.String({
            description:
              'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
            examples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'],
          }),
        ),
        bcc: Type.Optional(
          Type.Array(
            Type.Object({
              contactPixelTrackingConsent: Type.Optional(
                Type.Boolean({
                  description:
                    'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  examples: [true],
                }),
              ),
              email: Type.String({
                format: 'email',
                description: 'BCC recipient email address',
                examples: ['helen9766@example.com'],
              }),
              name: Type.Optional(
                Type.String({
                  description:
                    'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                  examples: ['Helen'],
                }),
              ),
              removeTrackingPixel: Type.Optional(
                Type.Boolean({
                  description:
                    'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  examples: [false],
                }),
              ),
            }),
            {
              description:
                'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
            },
          ),
        ),
        cc: Type.Optional(
          Type.Array(
            Type.Object({
              contactPixelTrackingConsent: Type.Optional(
                Type.Boolean({
                  description:
                    'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  examples: [true],
                }),
              ),
              email: Type.String({
                format: 'email',
                description: 'CC recipient email address',
                examples: ['ann6533@example.com'],
              }),
              name: Type.Optional(
                Type.String({
                  description:
                    'Display name of the CC recipient. Maximum length is 70 characters.\n',
                  examples: ['Ann'],
                }),
              ),
              removeTrackingPixel: Type.Optional(
                Type.Boolean({
                  description:
                    'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  examples: [false],
                }),
              ),
            }),
            {
              description:
                'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
            },
          ),
        ),
        headers: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description:
              'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
            examples: [
              {
                'X-Mailin-custom': 'some_custom_header',
                idempotencyKey: 'abc-123',
                'sender.ip': '1.2.3.4',
              },
            ],
          }),
        ),
        htmlContent: Type.Optional(
          Type.String({
            description:
              'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
            examples: [
              '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
            ],
          }),
        ),
        messageVersions: Type.Optional(
          Type.Array(
            Type.Object({
              bcc: Type.Optional(
                Type.Array(
                  Type.Object({
                    contactPixelTrackingConsent: Type.Optional(
                      Type.Boolean({
                        description:
                          'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        examples: [true],
                      }),
                    ),
                    email: Type.String({
                      format: 'email',
                      description: 'BCC recipient email address',
                      examples: ['helen9766@example.com'],
                    }),
                    name: Type.Optional(
                      Type.String({
                        description:
                          'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                        examples: ['Helen'],
                      }),
                    ),
                    removeTrackingPixel: Type.Optional(
                      Type.Boolean({
                        description:
                          'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        examples: [false],
                      }),
                    ),
                  }),
                  {
                    description:
                      'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
                  },
                ),
              ),
              cc: Type.Optional(
                Type.Array(
                  Type.Object({
                    contactPixelTrackingConsent: Type.Optional(
                      Type.Boolean({
                        description:
                          'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        examples: [true],
                      }),
                    ),
                    email: Type.String({
                      format: 'email',
                      description: 'CC recipient email address',
                      examples: ['ann6533@example.com'],
                    }),
                    name: Type.Optional(
                      Type.String({
                        description:
                          'Display name of the CC recipient. Maximum length is 70 characters.\n',
                        examples: ['Ann'],
                      }),
                    ),
                    removeTrackingPixel: Type.Optional(
                      Type.Boolean({
                        description:
                          'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        examples: [false],
                      }),
                    ),
                  }),
                  {
                    description:
                      'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
                  },
                ),
              ),
              htmlContent: Type.Optional(
                Type.String({
                  description:
                    'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
                  examples: [
                    '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
                  ],
                }),
              ),
              params: Type.Optional(
                Type.Record(Type.String(), Type.Any(), {
                  description:
                    'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
                  examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
                }),
              ),
              replyTo: Type.Optional(
                Type.Object(
                  {
                    email: Type.String({
                      format: 'email',
                      description: 'Email address in reply to',
                      examples: ['ann6533@example.com'],
                    }),
                    name: Type.Optional(
                      Type.String({
                        description:
                          'Display name for the reply-to address. Maximum length is 70 characters.\n',
                        examples: ['Ann'],
                      }),
                    ),
                  },
                  {
                    description:
                      'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
                  },
                ),
              ),
              subject: Type.Optional(
                Type.String({
                  description: 'Email subject line for this message version\n',
                  examples: ['Login Email confirmation'],
                }),
              ),
              textContent: Type.Optional(
                Type.String({
                  description:
                    'Plain text body content of the email. Ignored when `templateId` is provided.\n',
                  examples: [
                    'Please confirm your email address by clicking on the link https://text.domain.com',
                  ],
                }),
              ),
              to: Type.Array(
                Type.Object({
                  contactPixelTrackingConsent: Type.Optional(
                    Type.Boolean({
                      description:
                        'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                      examples: [true],
                    }),
                  ),
                  email: Type.String({
                    format: 'email',
                    description: 'Email address of the recipient',
                    examples: ['jimmy98@example.com'],
                  }),
                  name: Type.Optional(
                    Type.String({
                      description:
                        'Display name of the recipient. Maximum length is 70 characters.\n',
                      examples: ['Jimmy'],
                    }),
                  ),
                  removeTrackingPixel: Type.Optional(
                    Type.Boolean({
                      description:
                        'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                      examples: [false],
                    }),
                  ),
                }),
                {
                  description:
                    'Array of recipient objects. Each object contains an email address and an optional display name.\n',
                },
              ),
            }),
            {
              description:
                'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
            },
          ),
        ),
        params: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description:
              'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
            examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
          }),
        ),
        replyTo: Type.Optional(
          Type.Object(
            {
              email: Type.String({
                format: 'email',
                description: 'Email address in reply to',
                examples: ['ann6533@example.com'],
              }),
              name: Type.Optional(
                Type.String({
                  description:
                    'Display name for the reply-to address. Maximum length is 70 characters.\n',
                  examples: ['Ann'],
                }),
              ),
            },
            {
              description:
                'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
            },
          ),
        ),
        scheduledAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
            examples: ['2022-04-05T12:30:00+02:00'],
          }),
        ),
        sender: Type.Optional(
          Type.Object(
            {
              email: Type.Optional(
                Type.String({
                  format: 'email',
                  description: 'Sender email address. Required when `id` is not provided.',
                  examples: ['no-reply@myshop.com'],
                }),
              ),
              id: Type.Optional(
                Type.Integer({
                  description:
                    'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
                  examples: [2],
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description:
                    'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
                  examples: ['Mary from MyShop'],
                }),
              ),
            },
            {
              description:
                'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
            },
          ),
        ),
        subject: Type.Optional(
          Type.String({
            description: 'Email subject line. Required when `templateId` is not provided.\n',
            examples: ['Login Email confirmation'],
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String({ examples: ['tag1'] }), {
            description: 'Array of tags for categorizing and filtering emails',
          }),
        ),
        templateId: Type.Optional(
          Type.Integer({ description: 'Template identifier', examples: [2] }),
        ),
        textContent: Type.Optional(
          Type.String({
            description:
              'Plain text body content of the email. Ignored when `templateId` is provided.\n',
            examples: [
              'Please confirm your email address by clicking on the link https://text.domain.com',
            ],
          }),
        ),
        to: Type.Optional(
          Type.Array(
            Type.Object({
              contactPixelTrackingConsent: Type.Optional(
                Type.Boolean({
                  description:
                    'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  examples: [true],
                }),
              ),
              email: Type.String({
                format: 'email',
                description: 'Email address of the recipient',
                examples: ['jimmy98@example.com'],
              }),
              name: Type.Optional(
                Type.String({
                  description: 'Display name of the recipient. Maximum length is 70 characters.\n',
                  examples: ['Jimmy'],
                }),
              ),
              removeTrackingPixel: Type.Optional(
                Type.Boolean({
                  description:
                    'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  examples: [false],
                }),
              ),
            }),
            {
              description:
                'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/email/:identifier',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/emailStatus/:identifier',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ format: 'date' })),
        endDate: Type.Optional(Type.String({ format: 'date' })),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('processed'),
            Type.Literal('inProgress'),
            Type.Literal('queued'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/emails',
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String()),
        templateId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        messageId: Type.Optional(Type.String()),
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/smtp/emails/:uuid', tbValidator('param', Type.Object({ uuid: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/smtp/log/:identifier',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/statistics/aggregatedReport',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        days: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 90,
              () => 'must be <= 90',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/statistics/events',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 5000,
              () => 'must be <= 5000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        days: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 90,
              () => 'must be <= 90',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        email: Type.Optional(Type.String({ format: 'email' })),
        event: Type.Optional(
          Type.Union([
            Type.Literal('bounces'),
            Type.Literal('hardBounces'),
            Type.Literal('softBounces'),
            Type.Literal('delivered'),
            Type.Literal('spam'),
            Type.Literal('requests'),
            Type.Literal('opened'),
            Type.Literal('clicks'),
            Type.Literal('invalid'),
            Type.Literal('deferred'),
            Type.Literal('blocked'),
            Type.Literal('unsubscribed'),
            Type.Literal('error'),
            Type.Literal('loadedByProxy'),
          ]),
        ),
        tags: Type.Optional(Type.String()),
        messageId: Type.Optional(Type.String()),
        templateId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/statistics/reports',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 30,
              () => 'must be <= 30',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        days: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 30,
              () => 'must be <= 30',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tag: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/template/preview',
    tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/templates',
    tbValidator(
      'query',
      Type.Object({
        templateStatus: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        editorType: Type.Optional(Type.Literal('richTextEditor')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/templates',
    tbValidator(
      'json',
      Type.Object({
        attachmentUrl: Type.Optional(
          Type.String({
            description:
              "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
            examples: ['https://attachment.domain.com'],
          }),
        ),
        htmlContent: Type.Optional(
          Type.String({
            description:
              'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
            examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
          }),
        ),
        htmlUrl: Type.Optional(
          Type.String({
            description:
              'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
            examples: ['https://html.domain.com'],
          }),
        ),
        isActive: Type.Optional(
          Type.Boolean({
            description:
              'Status of template. isActive = true means template is active and isActive = false means template is inactive',
            examples: [true],
          }),
        ),
        replyTo: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Email on which campaign recipients will be able to reply to',
            examples: ['support@myshop.com'],
          }),
        ),
        sender: Type.Object(
          {
            email: Type.Optional(
              Type.String({
                format: 'email',
                description: 'Email of the sender',
                examples: ['contact@myshop.com'],
              }),
            ),
            id: Type.Optional(
              Type.Integer({
                description:
                  'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                examples: [3],
              }),
            ),
            name: Type.Optional(
              Type.String({
                description: 'Name of the sender. **If not passed, will be set to default**\n',
                examples: ['Mary from MyShop'],
              }),
            ),
          },
          {
            description:
              'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          },
        ),
        subject: Type.String({
          description: 'Subject of the template',
          examples: ['Thanks for your purchase !'],
        }),
        tag: Type.Optional(
          Type.String({ description: 'Tag of the template', examples: ['OrderConfirmation'] }),
        ),
        templateName: Type.String({
          description: 'Name of the template',
          examples: ['Order Confirmation - EN'],
        }),
        toField: Type.Optional(
          Type.String({
            description:
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            examples: ['{FNAME} {LNAME}'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/templates/:templateId',
    tbValidator(
      'param',
      Type.Object({
        templateId: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smtp/templates/:templateId',
    tbValidator(
      'param',
      Type.Object({
        templateId: Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ]),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        attachmentUrl: Type.Optional(
          Type.String({
            description:
              'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
            examples: ['https://attachment.domain.com'],
          }),
        ),
        htmlContent: Type.Optional(
          Type.String({
            description:
              '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
            examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
          }),
        ),
        htmlUrl: Type.Optional(
          Type.String({
            description:
              '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
            examples: ['https://html.domain.com'],
          }),
        ),
        isActive: Type.Optional(
          Type.Boolean({
            description:
              'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
            examples: [true],
          }),
        ),
        replyTo: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Email on which campaign recipients will be able to reply to',
            examples: ['support@myshop.com'],
          }),
        ),
        sender: Type.Optional(
          Type.Object(
            {
              email: Type.Optional(
                Type.String({
                  format: 'email',
                  description: 'Email of the sender',
                  examples: ['contact@myshop.com'],
                }),
              ),
              id: Type.Optional(
                Type.Integer({
                  description:
                    'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                  examples: [3],
                }),
              ),
              name: Type.Optional(
                Type.String({ description: 'Name of the sender', examples: ['Mary from MyShop'] }),
              ),
            },
            {
              description:
                'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
            },
          ),
        ),
        subject: Type.Optional(
          Type.String({
            description: 'Subject of the email',
            examples: ['Thanks for your purchase !'],
          }),
        ),
        tag: Type.Optional(
          Type.String({ description: 'Tag of the template', examples: ['OrderConfirmation'] }),
        ),
        templateName: Type.Optional(
          Type.String({
            description: 'Name of the template',
            examples: ['Order Confirmation - EN'],
          }),
        ),
        toField: Type.Optional(
          Type.String({
            description:
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            examples: ['{FNAME} {LNAME}'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/templates/:templateId',
    tbValidator(
      'param',
      Type.Object({
        templateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/templates/:templateId/sendTest',
    tbValidator(
      'param',
      Type.Object({
        templateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SendTestEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
