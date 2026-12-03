import { t, type UnwrapSchema } from 'elysia'
import {
  AbTestVersionClicksSchema,
  AbTestVersionStatsSchema,
  GetCampaignRecipientsSchema,
  GetExtendedCampaignOverviewSchema,
  GetExtendedCampaignStatsSchema,
} from '../../components/schemas'

export const EmailcampaignsModel = {
  getEmailCampaignsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['classic', 'trigger'], { default: undefined })),
    status: t.Optional(
      t.UnionEnum(
        [
          'suspended',
          'archive',
          'sent',
          'queued',
          'draft',
          'inProcess',
          'inReview',
          'cancelling',
          'cancelled',
        ],
        { default: undefined },
      ),
    ),
    statistics: t.Optional(
      t.UnionEnum(['globalStats', 'linksStats', 'statsByDomain'], { default: undefined }),
    ),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100, default: 50 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    excludeHtmlContent: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    excludePdfAttachment: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getEmailCampaignsResponse200: t.Object({
    campaigns: t.Optional(
      t.Array(
        t.Intersect([
          GetExtendedCampaignOverviewSchema,
          t.Object({
            recipients: GetCampaignRecipientsSchema,
            shareLink: t.Optional(
              t.String({
                format: 'url',
                example: 'http://dhh.brevo.com/fhsgccc.html?t=9865448900',
                description: 'Link to share the campaign on social medias',
              }),
            ),
            statistics: GetExtendedCampaignStatsSchema,
          }),
        ]),
      ),
    ),
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 24,
        description: 'Number of Email campaigns retrieved',
      }),
    ),
  }),
  getEmailCampaignsResponse400: t.Object({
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
  createEmailCampaignBody: t.Object({
    abTesting: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
        default: false,
      }),
    ),
    attachmentUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://attachment.domain.com',
        description:
          'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
      }),
    ),
    emailExpirationDate: t.Optional(
      t.Object(
        {
          duration: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 3600,
              example: 30,
              description:
                'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
            }),
          ),
          unit: t.Optional(
            t.UnionEnum(['days', 'weeks', 'months'], {
              example: 'weeks',
              description: 'unit of the duration',
              default: undefined,
            }),
          ),
        },
        {
          description:
            'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
        },
      ),
    ),
    footer: t.Optional(
      t.String({ example: '[DEFAULT_FOOTER]', description: 'Footer of the email campaign' }),
    ),
    header: t.Optional(
      t.String({ example: '[DEFAULT_HEADER]', description: 'Header of the email campaign' }),
    ),
    htmlContent: t.Optional(
      t.String({
        example:
          '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
        description:
          '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
      }),
    ),
    htmlUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://html.domain.com',
        description:
          '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
      }),
    ),
    increaseRate: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 100,
        example: 70,
        description:
          '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
      }),
    ),
    initialQuota: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3000,
        description:
          '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
      }),
    ),
    inlineImageActivation: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
        default: false,
      }),
    ),
    ipWarmupEnable: t.Optional(
      t.Boolean({
        example: true,
        description:
          '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
        default: false,
      }),
    ),
    mirrorActive: t.Optional(
      t.Boolean({ example: true, description: 'Use true to enable the mirror link' }),
    ),
    name: t.String({ example: 'Newsletter - May 2017', description: 'Name of the campaign' }),
    params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        example: { FNAME: 'Joe', LNAME: 'Doe' },
        description:
          'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
      }),
    ),
    previewText: t.Optional(
      t.String({
        example: 'Thanks for your order!',
        description: 'Preview text or preheader of the email campaign',
      }),
    ),
    recipients: t.Optional(
      t.Object(
        {
          exclusionListIds: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 8 }), {
              description: 'List ids to exclude from the campaign',
            }),
          ),
          exclusionSegmentIds: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 13 }), {
              description: 'Segment ids which have to be excluded from a campaign.\n',
            }),
          ),
          listIds: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 32 }), {
              description:
                '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
            }),
          ),
          segmentIds: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 23 }), {
              description:
                '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
            }),
          ),
        },
        { description: 'Segment ids and List ids to include/exclude from campaign' },
      ),
    ),
    replyTo: t.Optional(
      t.String({
        format: 'email',
        example: 'support@myshop.com',
        description: 'Email on which the campaign recipients will be able to reply to',
      }),
    ),
    scheduledAt: t.Optional(
      t.String({
        example: '2017-06-01T12:30:00+02:00',
        description:
          'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
      }),
    ),
    sendAtBestTime: t.Optional(
      t.Boolean({
        example: true,
        description: 'Set this to true if you want to send your campaign at best time.',
        default: false,
      }),
    ),
    sender: t.Object(
      {
        email: t.Optional(
          t.String({
            format: 'email',
            example: 'newsletter@myshop.com',
            description:
              'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
          }),
        ),
        id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description:
              'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
          }),
        ),
        name: t.Optional(t.String({ example: 'Mary from MyShop', description: 'Sender Name' })),
      },
      {
        description:
          'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
      },
    ),
    splitRule: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 50,
        example: 50,
        description:
          "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
      }),
    ),
    subject: t.Optional(
      t.String({
        example: 'Discover the New Collection !',
        description:
          'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
      }),
    ),
    subjectA: t.Optional(
      t.String({
        example: 'Discover the New Collection!',
        description:
          'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      }),
    ),
    subjectB: t.Optional(
      t.String({
        example: 'Want to discover the New Collection?',
        description:
          'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      }),
    ),
    tag: t.Optional(t.String({ example: 'Newsletter', description: 'Tag of the campaign' })),
    templateId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
      }),
    ),
    toField: t.Optional(
      t.String({
        example: '{FNAME} {LNAME}',
        description:
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
      }),
    ),
    unsubscriptionPageId: t.Optional(
      t.String({
        example: '62cbb7fabbe85021021aac52',
        description:
          'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
      }),
    ),
    updateFormId: t.Optional(
      t.String({
        example: '6313436b9ad40e23b371d095',
        description:
          '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
      }),
    ),
    utmCampaign: t.Optional(
      t.String({
        example: 'NL_05_2017',
        description:
          'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
      }),
    ),
    utmContent: t.Optional(
      t.String({
        example: 'hero_button',
        description:
          'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      }),
    ),
    utmId: t.Optional(
      t.String({
        example: 'promo_042',
        description:
          "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
      }),
    ),
    utmMedium: t.Optional(
      t.String({
        example: 'email',
        description:
          "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
      }),
    ),
    utmSource: t.Optional(
      t.String({
        example: 'brevo',
        description:
          "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
      }),
    ),
    utmTerm: t.Optional(
      t.String({
        example: 'summer_sale',
        description:
          'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      }),
    ),
    winnerCriteria: t.Optional(
      t.UnionEnum(['open', 'click'], {
        example: 'open',
        description:
          'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
        default: undefined,
      }),
    ),
    winnerDelay: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 168,
        example: 50,
        description:
          'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
      }),
    ),
  }),
  createEmailCampaignResponse201: t.Object({
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 5,
      description: 'ID of the object created',
    }),
  }),
  createEmailCampaignResponse400: t.Object({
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
  uploadImageToGalleryBody: t.Object({
    imageUrl: t.String({
      example: 'https://somedomain.com/image1.jpg',
      description:
        'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
    }),
    name: t.Optional(
      t.String({
        example: 'product-banner.png',
        description:
          'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
      }),
    ),
  }),
  uploadImageToGalleryResponse201: t.Object({
    url: t.Optional(
      t.String({
        example:
          'https://img.mailinblue.com/100000/images/rnb/original/62casdase8wewq9df1c2f27c.jpeg',
        description: 'URL of the image uploaded',
      }),
    ),
  }),
  uploadImageToGalleryResponse400: t.Object({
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
  getEmailCampaignParams: t.Object({
    campaignId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getEmailCampaignQuery: t.Object({
    statistics: t.Optional(
      t.UnionEnum(
        ['globalStats', 'linksStats', 'statsByDomain', 'statsByDevice', 'statsByBrowser'],
        { default: undefined },
      ),
    ),
    excludeHtmlContent: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getEmailCampaignResponse200: t.Intersect([
    GetExtendedCampaignOverviewSchema,
    t.Object({
      recipients: GetCampaignRecipientsSchema,
      statistics: GetExtendedCampaignStatsSchema,
    }),
  ]),
  getEmailCampaignResponse400: t.Object({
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
  getEmailCampaignResponse404: t.Object({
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
  updateEmailCampaignParams: t.Object({
    campaignId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateEmailCampaignBody: t.Object({
    abTesting: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
        default: false,
      }),
    ),
    attachmentUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://attachment.domain.com',
        description:
          "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
      }),
    ),
    emailExpirationDate: t.Optional(
      t.Object(
        {
          duration: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 3600,
              example: 30,
              description:
                'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
            }),
          ),
          unit: t.Optional(
            t.UnionEnum(['days', 'weeks', 'months'], {
              example: 'weeks',
              description: 'unit of the duration',
              default: undefined,
            }),
          ),
        },
        {
          description:
            'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
        },
      ),
    ),
    footer: t.Optional(
      t.String({ example: '[DEFAULT_FOOTER]', description: 'Footer of the email campaign' }),
    ),
    header: t.Optional(
      t.String({ example: '[DEFAULT_HEADER]', description: 'Header of the email campaign' }),
    ),
    htmlContent: t.Optional(
      t.String({
        example:
          '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
        description:
          'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
      }),
    ),
    htmlUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://html.domain.com',
        description:
          'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
      }),
    ),
    increaseRate: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 100,
        example: 70,
        description:
          'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
      }),
    ),
    initialQuota: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3000,
        description:
          'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
      }),
    ),
    inlineImageActivation: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
        default: false,
      }),
    ),
    ipWarmupEnable: t.Optional(
      t.Boolean({
        example: true,
        description:
          '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
        default: false,
      }),
    ),
    mirrorActive: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Newsletter - May 2017', description: 'Name of the campaign' }),
    ),
    params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        example: { FNAME: 'Joe', LNAME: 'Doe' },
        description:
          'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
      }),
    ),
    previewText: t.Optional(
      t.String({
        example: 'Thanks for your order!',
        description: 'Preview text or preheader of the email campaign',
      }),
    ),
    recipients: t.Optional(
      t.Object(
        {
          exclusionListIds: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 8 }), {
              description: 'List ids which have to be excluded from a campaign',
            }),
          ),
          exclusionSegmentIds: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 13 }), {
              description: 'Segment ids which have to be excluded from a campaign.\n',
            }),
          ),
          listIds: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 32 }), {
              description:
                'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
            }),
          ),
          segmentIds: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 23 }), {
              description:
                '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
            }),
          ),
        },
        { description: 'Segment ids and List ids to include/exclude from campaign' },
      ),
    ),
    recurring: t.Optional(
      t.Boolean({
        example: false,
        description:
          '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
        default: false,
      }),
    ),
    replyTo: t.Optional(
      t.String({
        format: 'email',
        example: 'support@myshop.com',
        description: 'Email on which campaign recipients will be able to reply to',
      }),
    ),
    scheduledAt: t.Optional(
      t.String({
        example: '2017-06-01T12:30:00+02:00',
        description:
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
      }),
    ),
    sendAtBestTime: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
      }),
    ),
    sender: t.Optional(
      t.Object(
        {
          email: t.Optional(
            t.String({
              format: 'email',
              example: 'newsletter@myshop.com',
              description: 'Sender email from which the campaign emails are sent',
            }),
          ),
          id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3,
              description:
                'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
            }),
          ),
          name: t.Optional(
            t.String({
              example: 'Mary from MyShop',
              description: 'Sender Name from which the campaign emails are sent',
            }),
          ),
        },
        {
          description:
            'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
        },
      ),
    ),
    splitRule: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 50,
        example: 50,
        description:
          "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
      }),
    ),
    subject: t.Optional(
      t.String({
        example: 'Discover the New Collection !',
        description: 'Subject of the campaign',
      }),
    ),
    subjectA: t.Optional(
      t.String({
        example: 'Discover the New Collection!',
        description:
          'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      }),
    ),
    subjectB: t.Optional(
      t.String({
        example: 'Want to discover the New Collection?',
        description:
          'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      }),
    ),
    tag: t.Optional(t.String({ example: 'Newsletter', description: 'Tag of the campaign' })),
    toField: t.Optional(
      t.String({
        example: '{FNAME} {LNAME}',
        description:
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
      }),
    ),
    unsubscriptionPageId: t.Optional(
      t.String({
        example: '62cbb7fabbe85021021aac52',
        description:
          'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
      }),
    ),
    updateFormId: t.Optional(
      t.String({
        example: '6313436b9ad40e23b371d095',
        description:
          '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
      }),
    ),
    utmCampaign: t.Optional(
      t.String({
        example: 'NL_05_2017',
        description:
          'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
      }),
    ),
    utmContent: t.Optional(
      t.String({
        example: 'hero_button',
        description:
          'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      }),
    ),
    utmId: t.Optional(
      t.String({
        example: 'promo_042',
        description:
          "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
      }),
    ),
    utmMedium: t.Optional(
      t.String({
        example: 'email',
        description:
          "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
      }),
    ),
    utmSource: t.Optional(
      t.String({
        example: 'brevo',
        description:
          "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
      }),
    ),
    utmTerm: t.Optional(
      t.String({
        example: 'summer_sale',
        description:
          'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      }),
    ),
    winnerCriteria: t.Optional(
      t.UnionEnum(['open', 'click'], {
        example: 'open',
        description:
          'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
        default: undefined,
      }),
    ),
    winnerDelay: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 168,
        example: 50,
        description:
          'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
      }),
    ),
  }),
  updateEmailCampaignResponse400: t.Object({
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
  updateEmailCampaignResponse404: t.Object({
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
  deleteEmailCampaignParams: t.Object({
    campaignId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteEmailCampaignResponse400: t.Object({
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
  deleteEmailCampaignResponse404: t.Object({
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
  getAbTestCampaignResultParams: t.Object({
    campaignId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAbTestCampaignResultResponse200: t.Object({
    clickRate: t.Optional(
      t.String({ example: '70%', description: 'Click rate for current winning version' }),
    ),
    clickedLinks: t.Optional(
      t.Object({ 'Version A': AbTestVersionClicksSchema, 'Version B': AbTestVersionClicksSchema }),
    ),
    openRate: t.Optional(
      t.String({ example: '70%', description: 'Open rate for current winning version' }),
    ),
    statistics: t.Optional(
      t.Object({
        clicks: AbTestVersionStatsSchema,
        complaints: AbTestVersionStatsSchema,
        hardBounces: AbTestVersionStatsSchema,
        openers: AbTestVersionStatsSchema,
        softBounces: AbTestVersionStatsSchema,
        unsubscribed: AbTestVersionStatsSchema,
      }),
    ),
    winningCriteria: t.Optional(
      t.UnionEnum(['Open', 'Click'], {
        example: 'Open',
        description: 'Criteria chosen for winning version (Open/Click)',
        default: undefined,
      }),
    ),
    winningSubjectLine: t.Optional(
      t.String({
        example: 'Subject Line A',
        description: 'Subject Line of current winning version',
      }),
    ),
    winningVersion: t.Optional(
      t.UnionEnum(['notAvailable', 'pending', 'tie', 'A', 'B'], {
        example: 'A',
        description:
          'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
        default: undefined,
      }),
    ),
    winningVersionRate: t.Optional(
      t.String({ example: '70%', description: 'Open/Click rate for the winner version' }),
    ),
  }),
  getAbTestCampaignResultResponse400: t.Object({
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
  emailExportRecipientsParams: t.Object({
    campaignId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  emailExportRecipientsBody: t.Object({
    notifyURL: t.Optional(
      t.String({
        format: 'url',
        example: 'http://requestb.in/173lyyx1',
        description:
          'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      }),
    ),
    recipientsType: t.UnionEnum(
      [
        'all',
        'nonClickers',
        'nonOpeners',
        'clickers',
        'openers',
        'softBounces',
        'hardBounces',
        'unsubscribed',
      ],
      {
        example: 'openers',
        description: 'Type of recipients to export for a campaign',
        default: undefined,
      },
    ),
  }),
  emailExportRecipientsResponse202: t.Object({
    processId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 78,
      description: 'Id of the process created',
    }),
  }),
  emailExportRecipientsResponse400: t.Object({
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
  emailExportRecipientsResponse404: t.Object({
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
  sendEmailCampaignNowParams: t.Object({
    campaignId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  sendEmailCampaignNowResponse404: t.Object({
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
  sendReportParams: t.Object({
    campaignId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  sendReportResponse400: t.Object({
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
  sendReportResponse404: t.Object({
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
  sendTestEmailParams: t.Object({
    campaignId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSharedTemplateUrlParams: t.Object({
    campaignId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSharedTemplateUrlResponse200: t.Object({
    sharedUrl: t.String({
      format: 'url',
      example: 'https://my.brevo.com/pt2YU7R5W_guXlowgumy_VX4pFsKu._zd0Gjj96x1_GMmzc1Qps5ZIpj6nx-',
      description:
        'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
    }),
  }),
  getSharedTemplateUrlResponse400: t.Object({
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
  updateCampaignStatusParams: t.Object({
    campaignId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateCampaignStatusResponse400: t.Object({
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
  updateCampaignStatusResponse404: t.Object({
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
} as const

export type EmailcampaignsModel = {
  [k in keyof typeof EmailcampaignsModel]: UnwrapSchema<(typeof EmailcampaignsModel)[k]>
}
