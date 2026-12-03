import { t, type UnwrapSchema } from 'elysia'
import { GetSmtpTemplateOverviewSchema } from '../../components/schemas'

export const SmtpModel = {
  getTransacBlockedContactsQuery: t.Object({
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 100, default: 50 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    senders: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getTransacBlockedContactsResponse200: t.Object({
    contacts: t.Optional(
      t.Array(
        t.Object({
          blockedAt: t.String({
            example: '2017-05-01T12:30:00Z',
            description: 'Date when the contact was blocked or unsubscribed on',
          }),
          email: t.String({
            format: 'email',
            example: 'john.smith@example.com',
            description: 'Email address of the blocked or unsubscribed contact',
          }),
          reason: t.Object(
            {
              code: t.Optional(
                t.UnionEnum(
                  [
                    'unsubscribedViaMA',
                    'unsubscribedViaEmail',
                    'adminBlocked',
                    'unsubscribedViaApi',
                    'hardBounce',
                    'contactFlaggedAsSpam',
                  ],
                  {
                    example: 'AdminBlocked',
                    description:
                      'Reason code for blocking / unsubscribing (This code is safe for comparison)',
                    default: undefined,
                  },
                ),
              ),
              message: t.Optional(
                t.String({
                  example: 'Admin blocked',
                  description:
                    'Reason for blocking / unsubscribing (This string is not safe for comparison)',
                }),
              ),
            },
            { example: 'Admin blocked', description: 'Reason for blocking / unsubscribing' },
          ),
          senderEmail: t.String({
            format: 'email',
            example: 'john.smith@example.com',
            description: 'Sender email address of the blocked or unsubscribed contact',
          }),
        }),
      ),
    ),
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Count of blocked or unsubscribed contact',
      }),
    ),
  }),
  getTransacBlockedContactsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteSmtpBlockedContactsByEmailParams: t.Object({ email: t.String() }),
  deleteSmtpBlockedContactsByEmailResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteSmtpBlockedContactsByEmailResponse404: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getBlockedDomainsResponse200: t.Object({
    domains: t.Array(t.String({ example: 'contact.com', description: 'name of blocked domain' }), {
      description: 'List of all blocked domains',
    }),
  }),
  getBlockedDomainsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  blockNewDomainBody: t.Object({
    domain: t.String({ example: 'example.com', description: 'name of the domain to be blocked' }),
  }),
  blockNewDomainResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteBlockedDomainParams: t.Object({ domain: t.String() }),
  deleteBlockedDomainResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteHardbouncesBody: t.Object({
    contactEmail: t.Optional(
      t.String({
        format: 'email',
        example: 'alex76@example.com',
        description: 'Target a specific email address',
      }),
    ),
    endDate: t.Optional(
      t.String({
        example: '2017-01-31',
        description:
          'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
      }),
    ),
    startDate: t.Optional(
      t.String({
        example: '2016-12-31',
        description:
          'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
      }),
    ),
  }),
  deleteHardbouncesResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  sendTransacEmailBody: t.Object({
    attachment: t.Optional(
      t.Array(
        t.Object({
          content: t.Optional(
            t.String({
              format: 'byte',
              pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
              example: 'b3JkZXIucGRm',
              description: 'Base64-encoded attachment data',
            }),
          ),
          name: t.Optional(
            t.String({
              example: 'myAttachment.png',
              description: 'Attachment filename. Required when `content` is provided.\n',
            }),
          ),
          url: t.Optional(
            t.String({
              format: 'url',
              example: 'https://attachment.domain.com/myAttachmentFromUrl.jpg',
              description: 'Absolute URL of the attachment. Local file paths are not supported.\n',
            }),
          ),
        }),
        {
          description:
            'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
        },
      ),
    ),
    batchId: t.Optional(
      t.String({
        example: '5c6cfa04-eed9-42c2-8b5c-6d470d978e9d',
        description:
          'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
      }),
    ),
    bcc: t.Optional(
      t.Array(
        t.Object({
          contactPixelTrackingConsent: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
            }),
          ),
          email: t.String({
            format: 'email',
            example: 'helen9766@example.com',
            description: 'BCC recipient email address',
          }),
          name: t.Optional(
            t.String({
              example: 'Helen',
              description: 'Display name of the BCC recipient. Maximum length is 70 characters.\n',
            }),
          ),
          removeTrackingPixel: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
            }),
          ),
        }),
        {
          description:
            'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
        },
      ),
    ),
    cc: t.Optional(
      t.Array(
        t.Object({
          contactPixelTrackingConsent: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
            }),
          ),
          email: t.String({
            format: 'email',
            example: 'ann6533@example.com',
            description: 'CC recipient email address',
          }),
          name: t.Optional(
            t.String({
              example: 'Ann',
              description: 'Display name of the CC recipient. Maximum length is 70 characters.\n',
            }),
          ),
          removeTrackingPixel: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
            }),
          ),
        }),
        {
          description:
            'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
        },
      ),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        example: {
          'X-Mailin-custom': 'some_custom_header',
          idempotencyKey: 'abc-123',
          'sender.ip': '1.2.3.4',
        },
        description:
          'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
      }),
    ),
    htmlContent: t.Optional(
      t.String({
        example:
          '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
        description:
          'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
      }),
    ),
    messageVersions: t.Optional(
      t.Array(
        t.Object({
          bcc: t.Optional(
            t.Array(
              t.Object({
                contactPixelTrackingConsent: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  }),
                ),
                email: t.String({
                  format: 'email',
                  example: 'helen9766@example.com',
                  description: 'BCC recipient email address',
                }),
                name: t.Optional(
                  t.String({
                    example: 'Helen',
                    description:
                      'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                  }),
                ),
                removeTrackingPixel: t.Optional(
                  t.Boolean({
                    example: false,
                    description:
                      'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  }),
                ),
              }),
              {
                description:
                  'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
              },
            ),
          ),
          cc: t.Optional(
            t.Array(
              t.Object({
                contactPixelTrackingConsent: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                  }),
                ),
                email: t.String({
                  format: 'email',
                  example: 'ann6533@example.com',
                  description: 'CC recipient email address',
                }),
                name: t.Optional(
                  t.String({
                    example: 'Ann',
                    description:
                      'Display name of the CC recipient. Maximum length is 70 characters.\n',
                  }),
                ),
                removeTrackingPixel: t.Optional(
                  t.Boolean({
                    example: false,
                    description:
                      'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                  }),
                ),
              }),
              {
                description:
                  'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
              },
            ),
          ),
          htmlContent: t.Optional(
            t.String({
              example:
                '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
              description:
                'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
            }),
          ),
          params: t.Optional(
            t.Record(t.String(), t.Unknown(), {
              example: { FNAME: 'Joe', LNAME: 'Doe' },
              description:
                'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
            }),
          ),
          replyTo: t.Optional(
            t.Object(
              {
                email: t.String({
                  format: 'email',
                  example: 'ann6533@example.com',
                  description: 'Email address in reply to',
                }),
                name: t.Optional(
                  t.String({
                    example: 'Ann',
                    description:
                      'Display name for the reply-to address. Maximum length is 70 characters.\n',
                  }),
                ),
              },
              {
                description:
                  'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
              },
            ),
          ),
          subject: t.Optional(
            t.String({
              example: 'Login Email confirmation',
              description: 'Email subject line for this message version\n',
            }),
          ),
          textContent: t.Optional(
            t.String({
              example:
                'Please confirm your email address by clicking on the link https://text.domain.com',
              description:
                'Plain text body content of the email. Ignored when `templateId` is provided.\n',
            }),
          ),
          to: t.Array(
            t.Object({
              contactPixelTrackingConsent: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                }),
              ),
              email: t.String({
                format: 'email',
                example: 'jimmy98@example.com',
                description: 'Email address of the recipient',
              }),
              name: t.Optional(
                t.String({
                  example: 'Jimmy',
                  description: 'Display name of the recipient. Maximum length is 70 characters.\n',
                }),
              ),
              removeTrackingPixel: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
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
    params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        example: { FNAME: 'Joe', LNAME: 'Doe' },
        description:
          'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
      }),
    ),
    replyTo: t.Optional(
      t.Object(
        {
          email: t.String({
            format: 'email',
            example: 'ann6533@example.com',
            description: 'Email address in reply to',
          }),
          name: t.Optional(
            t.String({
              example: 'Ann',
              description:
                'Display name for the reply-to address. Maximum length is 70 characters.\n',
            }),
          ),
        },
        {
          description:
            'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
        },
      ),
    ),
    scheduledAt: t.Optional(
      t.Date({
        example: '2022-04-05T12:30:00+02:00',
        description:
          'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
      }),
    ),
    sender: t.Optional(
      t.Object(
        {
          email: t.Optional(
            t.String({
              format: 'email',
              example: 'no-reply@myshop.com',
              description: 'Sender email address. Required when `id` is not provided.',
            }),
          ),
          id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 2,
              description:
                'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
            }),
          ),
          name: t.Optional(
            t.String({
              example: 'Mary from MyShop',
              description:
                'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
            }),
          ),
        },
        {
          description:
            'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
        },
      ),
    ),
    subject: t.Optional(
      t.String({
        example: 'Login Email confirmation',
        description: 'Email subject line. Required when `templateId` is not provided.\n',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String({ example: 'tag1' }), {
        description: 'Array of tags for categorizing and filtering emails',
      }),
    ),
    templateId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'Template identifier',
      }),
    ),
    textContent: t.Optional(
      t.String({
        example:
          'Please confirm your email address by clicking on the link https://text.domain.com',
        description:
          'Plain text body content of the email. Ignored when `templateId` is provided.\n',
      }),
    ),
    to: t.Optional(
      t.Array(
        t.Object({
          contactPixelTrackingConsent: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
            }),
          ),
          email: t.String({
            format: 'email',
            example: 'jimmy98@example.com',
            description: 'Email address of the recipient',
          }),
          name: t.Optional(
            t.String({
              example: 'Jimmy',
              description: 'Display name of the recipient. Maximum length is 70 characters.\n',
            }),
          ),
          removeTrackingPixel: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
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
  sendTransacEmailResponse201: t.Object({
    messageId: t.Optional(
      t.String({
        example: '<201798300811.5787683@relay.domain.com>',
        description: 'Message ID of the transactional email sent',
      }),
    ),
    messageIds: t.Optional(
      t.Array(
        t.String({
          example: [
            '<201798300811.5787683@relay.domain.com>',
            '<201798300811.5787683@relay.domain.com>',
          ],
          description: 'Message ID for each version of the transactional email sent',
        }),
      ),
    ),
  }),
  sendTransacEmailResponse202: t.Object({
    batchId: t.Optional(
      t.String({
        example: '5c6cfa04-eed9-42c2-8b5c-6d470d978e9d',
        description: 'Batch identifier for the scheduled transactional email',
      }),
    ),
    messageId: t.Optional(
      t.String({
        example: '<201798300811.5787683@relay.domain.com>',
        description: 'Message ID of the transactional email scheduled',
      }),
    ),
    messageIds: t.Optional(
      t.Array(
        t.String({
          description: 'Message ID for each version of the transactional email scheduled',
        }),
      ),
    ),
  }),
  sendTransacEmailResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteScheduledEmailByIdParams: t.Object({ identifier: t.String() }),
  deleteScheduledEmailByIdResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteScheduledEmailByIdResponse404: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getScheduledEmailByIdParams: t.Object({ identifier: t.String() }),
  getScheduledEmailByIdQuery: t.Object({
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    status: t.Optional(t.UnionEnum(['processed', 'inProgress', 'queued'], { default: undefined })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 500, default: 100 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  getScheduledEmailByIdResponse200: t.Union([
    t.Object({
      batches: t.Optional(
        t.Array(
          t.Object({
            createdAt: t.Date({ description: 'Datetime on which the batch was scheduled' }),
            scheduledAt: t.Date({ description: 'Datetime for which the batch was scheduled' }),
            status: t.UnionEnum(['inProgress', 'queued', 'processed', 'error'], {
              description: 'Current status of the scheduled batch',
              default: undefined,
            }),
          }),
        ),
      ),
      count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total number of batches' }),
      ),
    }),
    t.Object({
      createdAt: t.Date({ description: 'Datetime on which the email was scheduled' }),
      scheduledAt: t.Date({ description: 'Datetime for which the email was scheduled' }),
      status: t.UnionEnum(['inProgress', 'queued', 'processed', 'error'], {
        description: 'Current status of the scheduled email',
        default: undefined,
      }),
    }),
  ]),
  getScheduledEmailByIdResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getScheduledEmailByIdResponse404: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getTransacEmailsListQuery: t.Object({
    email: t.Optional(t.String()),
    templateId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    messageId: t.Optional(t.String()),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 1000, default: 500 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  getTransacEmailsListResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5,
        description:
          'Total number of transactional emails available on your account according to the passed filter',
      }),
    ),
    transactionalEmails: t.Optional(
      t.Array(
        t.Object({
          date: t.String({
            example: '2017-03-12T12:30:00Z',
            description: 'Date on which transactional email was sent',
          }),
          email: t.String({
            format: 'email',
            example: 'john.smith@example.com',
            description: 'Email address to which transactional email has been sent',
          }),
          from: t.Optional(
            t.String({
              format: 'email',
              example: 'diana.doe@example.com',
              description: 'Email address of the sender from which the email was sent',
            }),
          ),
          messageId: t.String({
            example: '<201798300811.5700093@relay.domain.com>',
            description: 'Message Id of the sent email',
          }),
          subject: t.String({ example: 'Summer Camp', description: 'Subject of the sent email' }),
          tags: t.Optional(
            t.Array(t.String({ example: 'tag1' }), { description: 'Tags used for your email' }),
          ),
          templateId: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 2,
              description: 'Id of the template',
            }),
          ),
          uuid: t.String({
            example: '5a78c-209ok98262910-s99a341',
            description: 'Unique id of the email sent to a particular contact',
          }),
        }),
      ),
    ),
  }),
  getTransacEmailsListResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getTransacEmailContentParams: t.Object({ uuid: t.String() }),
  getTransacEmailContentResponse200: t.Object({
    attachmentCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'Count of the attachments that were sent in the email',
      }),
    ),
    body: t.Optional(
      t.String({
        example:
          '<!DOCTYPE html> <html> <body> <h1>Greetings from the team</h1> <p>This is the actual html content sent</p> </body> </html>',
        description: 'Actual content of the transactional email that has been sent',
      }),
    ),
    date: t.String({
      example: '2017-03-12T12:30:00Z',
      description: 'Date on which transactional email was sent',
    }),
    email: t.String({
      format: 'email',
      example: 'abc@example.com',
      description: 'Email address to which transactional email has been sent',
    }),
    events: t.Array(
      t.Object({
        name: t.String({
          example: 'delivered',
          description: 'Name of the event that occurred on the sent email',
        }),
        time: t.String({
          example: '2017-03-12T12:30:00Z',
          description: 'Time at which the event occurred',
        }),
      }),
      { description: 'Series of events which occurred on the transactional email' },
    ),
    subject: t.String({ example: 'Summer Camp', description: 'Subject of the sent email' }),
    templateId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'Id of the template',
      }),
    ),
  }),
  getTransacEmailContentResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getTransacEmailContentResponse404: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteSmtpLogByIdentifierParams: t.Object({ identifier: t.String() }),
  deleteSmtpLogByIdentifierQuery: t.Object({
    from_date: t.Optional(t.String()),
    to_date: t.Optional(t.String()),
  }),
  deleteSmtpLogByIdentifierResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getAggregatedSmtpReportQuery: t.Object({
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    days: t.Optional(t.Integer({ format: 'int64', maximum: 90 })),
    tag: t.Optional(t.String()),
  }),
  getAggregatedSmtpReportResponse200: t.Object({
    blocked: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'Number of blocked contact emails for the timeframe',
      }),
    ),
    clicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 12,
        description: 'Number of clicks for the timeframe',
      }),
    ),
    delivered: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 249,
        description: 'Number of delivered emails for the timeframe',
      }),
    ),
    hardBounces: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Number of hardbounces for the timeframe',
      }),
    ),
    invalid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'Number of invalid emails for the timeframe',
      }),
    ),
    opens: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 47,
        description: 'Number of openings for the timeframe',
      }),
    ),
    range: t.Optional(
      t.String({ example: '2016-09-08|2017-04-06', description: 'Time frame of the report' }),
    ),
    requests: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 263,
        description: 'Number of requests for the timeframe',
      }),
    ),
    softBounces: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 4,
        description: 'Number of softbounces for the timeframe',
      }),
    ),
    spamReports: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'Number of complaint (spam report) for the timeframe',
      }),
    ),
    uniqueClicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 8,
        description: 'Number of unique clicks for the timeframe',
      }),
    ),
    uniqueOpens: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 37,
        description: 'Number of unique openings for the timeframe',
      }),
    ),
    unsubscribed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'Number of unsubscribed emails for the timeframe',
      }),
    ),
  }),
  getAggregatedSmtpReportResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getEmailEventReportQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000, default: 2500 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    days: t.Optional(t.Integer({ format: 'int64', maximum: 90 })),
    email: t.Optional(t.String({ format: 'email' })),
    event: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    tags: t.Optional(t.String()),
    messageId: t.Optional(t.String()),
    templateId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getEmailEventReportResponse200: t.Object({
    events: t.Optional(
      t.Array(
        t.Object({
          date: t.String({
            example: '2017-03-12T12:30:00Z',
            description: 'UTC date-time on which the event has been generated',
          }),
          email: t.String({
            format: 'email',
            example: 'john.smith@example.com',
            description: 'Email address which generates the event',
          }),
          event: t.UnionEnum(
            [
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
            ],
            { example: 'delivered', description: 'Event which occurred', default: undefined },
          ),
          from: t.Optional(
            t.String({
              format: 'email',
              example: 'john@example.com',
              description: 'Sender email from which the emails are sent',
            }),
          ),
          ip: t.Optional(
            t.String({
              example: '165.87.3.15',
              description:
                'IP from which the user has opened the email or clicked on the link (only available if the event is opened or clicks)',
            }),
          ),
          link: t.Optional(
            t.String({
              example: 'https://www.someexamplelink.com',
              description:
                'The link which is sent to the user (only available if the event is requests or opened or clicks)',
            }),
          ),
          messageId: t.String({
            example: '<201798300811.5787683@relay.domain.com>',
            description: 'Message ID which generated the event',
          }),
          reason: t.Optional(
            t.String({
              example: 'Error connection timeout',
              description:
                'Reason of bounce (only available if the event is hardbounce or softbounce)',
            }),
          ),
          subject: t.Optional(
            t.String({ example: 'Sib client test', description: 'Subject of the event' }),
          ),
          tag: t.Optional(
            t.String({
              example: 'OrderConfirmation',
              description: 'Tag of the email which generated the event',
            }),
          ),
          templateId: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 4,
              description: 'ID of the template (only available if the email is template based)',
            }),
          ),
        }),
      ),
    ),
  }),
  getEmailEventReportResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getSmtpReportQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 30, default: 10 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    days: t.Optional(t.Integer({ format: 'int64', maximum: 30 })),
    tag: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getSmtpReportResponse200: t.Object({
    reports: t.Optional(
      t.Array(
        t.Object({
          blocked: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: 'Number of blocked emails for the date',
          }),
          clicks: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 6,
            description: 'Number of clicks for the date',
          }),
          date: t.Date({ example: '2017-04-06', description: 'Date of the statistics' }),
          delivered: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 63,
            description: 'Number of delivered emails for the date',
          }),
          hardBounces: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'Number of hardbounces for the date',
          }),
          invalid: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: 'Number of invalid emails for the date',
          }),
          opens: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 58,
            description: 'Number of openings for the date',
          }),
          requests: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 65,
            description: 'Number of requests for the date',
          }),
          softBounces: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'Number of softbounces for the date',
          }),
          spamReports: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: 'Number of complaints (spam reports) for the date',
          }),
          uniqueClicks: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5,
            description: 'Number of unique clicks for the date',
          }),
          uniqueOpens: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 52,
            description: 'Number of unique openings for the date',
          }),
          unsubscribed: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: 'Number of unsubscribed emails for the date',
          }),
        }),
      ),
    ),
  }),
  getSmtpReportResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  postPreviewSmtpEmailTemplatesBody: t.Union([t.Unknown(), t.Unknown()]),
  postPreviewSmtpEmailTemplatesResponse200: t.Object({
    fromEmail: t.Optional(
      t.String({ example: 'nikon.doe@example.com', description: 'Sender email address' }),
    ),
    fromName: t.Optional(t.String({ example: 'Nikon doe', description: 'Sender Name' })),
    html: t.Optional(
      t.String({
        example:
          '<!DOCTYPE html><html><head><title>Preview html content</title></head><body><p>html content,feed_1_value, feed_2_value </p></body></html>',
        description: 'Html content of the template',
      }),
    ),
    previewText: t.Optional(
      t.String({ example: 'Preview text', description: 'Preview text of the template' }),
    ),
    subject: t.Optional(
      t.String({ example: 'Template preview subject', description: 'subject of the template' }),
    ),
    usedFeedNames: t.Optional(
      t.Array(t.String({ description: 'feeds alias used in the template' }), {
        example: ['feed_1', 'feed_2'],
      }),
    ),
  }),
  postPreviewSmtpEmailTemplatesResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getSmtpTemplatesQuery: t.Object({
    templateStatus: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 1000, default: 50 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    editorType: t.Optional(t.Literal('richTextEditor')),
  }),
  getSmtpTemplatesResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Count of transactional email templates',
      }),
    ),
    templates: t.Optional(t.Array(GetSmtpTemplateOverviewSchema)),
  }),
  getSmtpTemplatesResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createSmtpTemplateBody: t.Object({
    attachmentUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://attachment.domain.com',
        description:
          "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
      }),
    ),
    htmlContent: t.Optional(
      t.String({
        example: 'The order n°xxxxx has been confirmed. Thanks for your purchase',
        description:
          'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
      }),
    ),
    htmlUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://html.domain.com',
        description:
          'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
      }),
    ),
    isActive: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Status of template. isActive = true means template is active and isActive = false means template is inactive',
      }),
    ),
    replyTo: t.Optional(
      t.String({
        format: 'email',
        example: 'support@myshop.com',
        description: 'Email on which campaign recipients will be able to reply to',
      }),
    ),
    sender: t.Object(
      {
        email: t.Optional(
          t.String({
            format: 'email',
            example: 'contact@myshop.com',
            description: 'Email of the sender',
          }),
        ),
        id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description:
              'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
          }),
        ),
        name: t.Optional(
          t.String({
            example: 'Mary from MyShop',
            description: 'Name of the sender. **If not passed, will be set to default**\n',
          }),
        ),
      },
      {
        description:
          'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
      },
    ),
    subject: t.String({
      example: 'Thanks for your purchase !',
      description: 'Subject of the template',
    }),
    tag: t.Optional(t.String({ example: 'OrderConfirmation', description: 'Tag of the template' })),
    templateName: t.String({
      example: 'Order Confirmation - EN',
      description: 'Name of the template',
    }),
    toField: t.Optional(
      t.String({
        example: '{FNAME} {LNAME}',
        description:
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
      }),
    ),
  }),
  createSmtpTemplateResponse201: t.Object({
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 5,
      description: 'ID of the object created',
    }),
  }),
  createSmtpTemplateResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getSmtpTemplateParams: t.Object({
    templateId: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
  }),
  getSmtpTemplateResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  updateSmtpTemplateParams: t.Object({
    templateId: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
  }),
  updateSmtpTemplateBody: t.Object({
    attachmentUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://attachment.domain.com',
        description:
          'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
      }),
    ),
    htmlContent: t.Optional(
      t.String({
        example: 'The order n°xxxxx has been confirmed. Thanks for your purchase',
        description:
          '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
      }),
    ),
    htmlUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://html.domain.com',
        description: '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
      }),
    ),
    isActive: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
      }),
    ),
    replyTo: t.Optional(
      t.String({
        format: 'email',
        example: 'support@myshop.com',
        description: 'Email on which campaign recipients will be able to reply to',
      }),
    ),
    sender: t.Optional(
      t.Object(
        {
          email: t.Optional(
            t.String({
              format: 'email',
              example: 'contact@myshop.com',
              description: 'Email of the sender',
            }),
          ),
          id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3,
              description:
                'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
            }),
          ),
          name: t.Optional(
            t.String({ example: 'Mary from MyShop', description: 'Name of the sender' }),
          ),
        },
        {
          description:
            'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
        },
      ),
    ),
    subject: t.Optional(
      t.String({ example: 'Thanks for your purchase !', description: 'Subject of the email' }),
    ),
    tag: t.Optional(t.String({ example: 'OrderConfirmation', description: 'Tag of the template' })),
    templateName: t.Optional(
      t.String({ example: 'Order Confirmation - EN', description: 'Name of the template' }),
    ),
    toField: t.Optional(
      t.String({
        example: '{FNAME} {LNAME}',
        description:
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
      }),
    ),
  }),
  updateSmtpTemplateResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteSmtpTemplateParams: t.Object({
    templateId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteSmtpTemplateResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  sendTestTemplateParams: t.Object({
    templateId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type SmtpModel = { [k in keyof typeof SmtpModel]: UnwrapSchema<(typeof SmtpModel)[k]> }
