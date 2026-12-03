import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SendTestEmailSchema } from '../components'

export const smtpHandler = new Hono()
  .get(
    '/smtp/blockedContacts',
    sValidator(
      'query',
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          '50',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        senders: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/blockedContacts/:email',
    sValidator('param', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/smtp/blockedDomains', (c) => { throw new Error('Not implemented') })
  .post(
    '/smtp/blockedDomains',
    sValidator(
      'json',
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('name of the domain to be blocked'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/blockedDomains/:domain',
    sValidator('param', v.object({ domain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/deleteHardbounces',
    sValidator(
      'json',
      v.partial(
        v.object({
          contactEmail: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Target a specific email address'),
            v.metadata({ examples: ['alex76@example.com'] }),
          ),
          endDate: v.pipe(
            v.string(),
            v.description(
              'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
            ),
            v.metadata({ examples: ['2017-01-31'] }),
          ),
          startDate: v.pipe(
            v.string(),
            v.description(
              'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
            ),
            v.metadata({ examples: ['2016-12-31'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/email',
    sValidator(
      'json',
      v.partial(
        v.object({
          attachment: v.pipe(
            v.array(
              v.partial(
                v.object({
                  content: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/,
                      ),
                    ),
                    v.description('Base64-encoded attachment data'),
                    v.metadata({ examples: ['b3JkZXIucGRm'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Attachment filename. Required when `content` is provided.\n'),
                    v.metadata({ examples: ['myAttachment.png'] }),
                  ),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'Absolute URL of the attachment. Local file paths are not supported.\n',
                    ),
                    v.metadata({
                      examples: ['https://attachment.domain.com/myAttachmentFromUrl.jpg'],
                    }),
                  ),
                }),
              ),
            ),
            v.description(
              'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
            ),
          ),
          batchId: v.pipe(
            v.string(),
            v.description(
              'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
            ),
            v.metadata({ examples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'] }),
          ),
          bcc: v.pipe(
            v.array(
              v.object({
                contactPixelTrackingConsent: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('BCC recipient email address'),
                  v.metadata({ examples: ['helen9766@example.com'] }),
                ),
                name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                    ),
                    v.metadata({ examples: ['Helen'] }),
                  ),
                ),
                removeTrackingPixel: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
              }),
            ),
            v.description(
              'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
            ),
          ),
          cc: v.pipe(
            v.array(
              v.object({
                contactPixelTrackingConsent: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('CC recipient email address'),
                  v.metadata({ examples: ['ann6533@example.com'] }),
                ),
                name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Display name of the CC recipient. Maximum length is 70 characters.\n',
                    ),
                    v.metadata({ examples: ['Ann'] }),
                  ),
                ),
                removeTrackingPixel: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
              }),
            ),
            v.description(
              'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
            ),
          ),
          headers: v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
            ),
            v.metadata({
              examples: [
                {
                  'X-Mailin-custom': 'some_custom_header',
                  idempotencyKey: 'abc-123',
                  'sender.ip': '1.2.3.4',
                },
              ],
            }),
          ),
          htmlContent: v.pipe(
            v.string(),
            v.description(
              'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
            ),
            v.metadata({
              examples: [
                '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
              ],
            }),
          ),
          messageVersions: v.pipe(
            v.array(
              v.object({
                bcc: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        contactPixelTrackingConsent: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        email: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description('BCC recipient email address'),
                          v.metadata({ examples: ['helen9766@example.com'] }),
                        ),
                        name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                            ),
                            v.metadata({ examples: ['Helen'] }),
                          ),
                        ),
                        removeTrackingPixel: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
                    ),
                  ),
                ),
                cc: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        contactPixelTrackingConsent: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        email: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description('CC recipient email address'),
                          v.metadata({ examples: ['ann6533@example.com'] }),
                        ),
                        name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Display name of the CC recipient. Maximum length is 70 characters.\n',
                            ),
                            v.metadata({ examples: ['Ann'] }),
                          ),
                        ),
                        removeTrackingPixel: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
                    ),
                  ),
                ),
                htmlContent: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
                    ),
                    v.metadata({
                      examples: [
                        '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
                      ],
                    }),
                  ),
                ),
                params: v.optional(
                  v.pipe(
                    v.record(v.string(), v.any()),
                    v.description(
                      'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
                    ),
                    v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
                  ),
                ),
                replyTo: v.optional(
                  v.pipe(
                    v.object({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address in reply to'),
                        v.metadata({ examples: ['ann6533@example.com'] }),
                      ),
                      name: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Display name for the reply-to address. Maximum length is 70 characters.\n',
                          ),
                          v.metadata({ examples: ['Ann'] }),
                        ),
                      ),
                    }),
                    v.description(
                      'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
                    ),
                  ),
                ),
                subject: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Email subject line for this message version\n'),
                    v.metadata({ examples: ['Login Email confirmation'] }),
                  ),
                ),
                textContent: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Plain text body content of the email. Ignored when `templateId` is provided.\n',
                    ),
                    v.metadata({
                      examples: [
                        'Please confirm your email address by clicking on the link https://text.domain.com',
                      ],
                    }),
                  ),
                ),
                to: v.pipe(
                  v.array(
                    v.object({
                      contactPixelTrackingConsent: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                      ),
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the recipient'),
                        v.metadata({ examples: ['jimmy98@example.com'] }),
                      ),
                      name: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Display name of the recipient. Maximum length is 70 characters.\n',
                          ),
                          v.metadata({ examples: ['Jimmy'] }),
                        ),
                      ),
                      removeTrackingPixel: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Array of recipient objects. Each object contains an email address and an optional display name.\n',
                  ),
                ),
              }),
            ),
            v.description(
              'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
            ),
          ),
          params: v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
            ),
            v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
          ),
          replyTo: v.pipe(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address in reply to'),
                v.metadata({ examples: ['ann6533@example.com'] }),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Display name for the reply-to address. Maximum length is 70 characters.\n',
                  ),
                  v.metadata({ examples: ['Ann'] }),
                ),
              ),
            }),
            v.description(
              'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
            ),
          ),
          scheduledAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
            ),
            v.metadata({ examples: ['2022-04-05T12:30:00+02:00'] }),
          ),
          sender: v.pipe(
            v.partial(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Sender email address. Required when `id` is not provided.'),
                  v.metadata({ examples: ['no-reply@myshop.com'] }),
                ),
                id: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
                  ),
                  v.metadata({ examples: [2] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
                  ),
                  v.metadata({ examples: ['Mary from MyShop'] }),
                ),
              }),
            ),
            v.description(
              'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
            ),
          ),
          subject: v.pipe(
            v.string(),
            v.description('Email subject line. Required when `templateId` is not provided.\n'),
            v.metadata({ examples: ['Login Email confirmation'] }),
          ),
          tags: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['tag1'] }))),
            v.description('Array of tags for categorizing and filtering emails'),
          ),
          templateId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Template identifier'),
            v.metadata({ examples: [2] }),
          ),
          textContent: v.pipe(
            v.string(),
            v.description(
              'Plain text body content of the email. Ignored when `templateId` is provided.\n',
            ),
            v.metadata({
              examples: [
                'Please confirm your email address by clicking on the link https://text.domain.com',
              ],
            }),
          ),
          to: v.pipe(
            v.array(
              v.object({
                contactPixelTrackingConsent: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the recipient'),
                  v.metadata({ examples: ['jimmy98@example.com'] }),
                ),
                name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Display name of the recipient. Maximum length is 70 characters.\n',
                    ),
                    v.metadata({ examples: ['Jimmy'] }),
                  ),
                ),
                removeTrackingPixel: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
              }),
            ),
            v.description(
              'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/email/:identifier',
    sValidator('param', v.object({ identifier: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/emailStatus/:identifier',
    sValidator('param', v.object({ identifier: v.string() })),
    sValidator(
      'query',
      v.object({
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        status: v.optional(v.picklist(['processed', 'inProgress', 'queued'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(500n),
          ),
          '100',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/emails',
    sValidator(
      'query',
      v.object({
        email: v.optional(v.string()),
        templateId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        messageId: v.optional(v.string()),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(1000n),
          ),
          '500',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/smtp/emails/:uuid', sValidator('param', v.object({ uuid: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/smtp/log/:identifier',
    sValidator('param', v.object({ identifier: v.string() })),
    sValidator('query', v.partial(v.object({ from_date: v.string(), to_date: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/statistics/aggregatedReport',
    sValidator(
      'query',
      v.partial(
        v.object({
          startDate: v.string(),
          endDate: v.string(),
          days: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(90n),
          ),
          tag: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/statistics/events',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(5000n),
          ),
          '2500',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(90n),
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.email())),
        event: v.optional(
          v.picklist([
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
        tags: v.optional(v.string()),
        messageId: v.optional(v.string()),
        templateId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/statistics/reports',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(30n),
          ),
          '10',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(30n),
          ),
        ),
        tag: v.optional(v.string()),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/smtp/template/preview', sValidator('json', v.union([v.any(), v.any()])), (c) => { throw new Error('Not implemented') })
  .get(
    '/smtp/templates',
    sValidator(
      'query',
      v.object({
        templateStatus: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(1000n),
          ),
          '50',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        editorType: v.optional(v.literal('richTextEditor')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/templates',
    sValidator(
      'json',
      v.object({
        attachmentUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
            ),
            v.metadata({ examples: ['https://attachment.domain.com'] }),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
            ),
            v.metadata({
              examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
            }),
          ),
        ),
        htmlUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
            ),
            v.metadata({ examples: ['https://html.domain.com'] }),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Status of template. isActive = true means template is active and isActive = false means template is inactive',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        replyTo: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email on which campaign recipients will be able to reply to'),
            v.metadata({ examples: ['support@myshop.com'] }),
          ),
        ),
        sender: v.pipe(
          v.partial(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email of the sender'),
                v.metadata({ examples: ['contact@myshop.com'] }),
              ),
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                ),
                v.metadata({ examples: [3] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the sender. **If not passed, will be set to default**\n'),
                v.metadata({ examples: ['Mary from MyShop'] }),
              ),
            }),
          ),
          v.description(
            'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          ),
        ),
        subject: v.pipe(
          v.string(),
          v.description('Subject of the template'),
          v.metadata({ examples: ['Thanks for your purchase !'] }),
        ),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description('Tag of the template'),
            v.metadata({ examples: ['OrderConfirmation'] }),
          ),
        ),
        templateName: v.pipe(
          v.string(),
          v.description('Name of the template'),
          v.metadata({ examples: ['Order Confirmation - EN'] }),
        ),
        toField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            ),
            v.metadata({ examples: ['{FNAME} {LNAME}'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smtp/templates/:templateId',
    sValidator(
      'param',
      v.object({
        templateId: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smtp/templates/:templateId',
    sValidator(
      'param',
      v.object({
        templateId: v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          attachmentUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
            ),
            v.metadata({ examples: ['https://attachment.domain.com'] }),
          ),
          htmlContent: v.pipe(
            v.string(),
            v.description(
              '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
            ),
            v.metadata({
              examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
            }),
          ),
          htmlUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
            ),
            v.metadata({ examples: ['https://html.domain.com'] }),
          ),
          isActive: v.pipe(
            v.boolean(),
            v.description(
              'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
            ),
            v.metadata({ examples: [true] }),
          ),
          replyTo: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email on which campaign recipients will be able to reply to'),
            v.metadata({ examples: ['support@myshop.com'] }),
          ),
          sender: v.pipe(
            v.partial(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email of the sender'),
                  v.metadata({ examples: ['contact@myshop.com'] }),
                ),
                id: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                  ),
                  v.metadata({ examples: [3] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Name of the sender'),
                  v.metadata({ examples: ['Mary from MyShop'] }),
                ),
              }),
            ),
            v.description(
              'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
            ),
          ),
          subject: v.pipe(
            v.string(),
            v.description('Subject of the email'),
            v.metadata({ examples: ['Thanks for your purchase !'] }),
          ),
          tag: v.pipe(
            v.string(),
            v.description('Tag of the template'),
            v.metadata({ examples: ['OrderConfirmation'] }),
          ),
          templateName: v.pipe(
            v.string(),
            v.description('Name of the template'),
            v.metadata({ examples: ['Order Confirmation - EN'] }),
          ),
          toField: v.pipe(
            v.string(),
            v.description(
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            ),
            v.metadata({ examples: ['{FNAME} {LNAME}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smtp/templates/:templateId',
    sValidator(
      'param',
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smtp/templates/:templateId/sendTest',
    sValidator(
      'param',
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SendTestEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
