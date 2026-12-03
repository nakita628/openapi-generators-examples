import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorModelSchema,
  GetExtendedCampaignOverviewSchema,
  GetCampaignRecipientsSchema,
  GetExtendedCampaignStatsSchema,
  AbTestVersionClicksSchema,
  AbTestVersionStatsSchema,
  SendReportSchema,
  SendTestEmailSchema,
  PostSendFailedSchema,
  UpdateCampaignStatusSchema,
  ErrorModelResponse,
  CreateModelResponse,
  CreatedProcessIdResponse,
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

export const emailCampaignsHandler = new Hono()
  .get(
    '/emailCampaigns',
    describeRoute({
      description:
        '<Note>The response payload for this endpoint has changed\nYou now need to specify which type of statistics you would like to retrieve. For more information visit [this page](https://developers.brevo.com/changelog/get-all-marketing-campaigns).</Note>',
      operationId: 'getEmailCampaigns',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    campaigns: [
                      {
                        createdAt: '2017-05-01T12:30:00Z',
                        footer: '[DEFAULT_FOOTER]',
                        header: '[DEFAULT_HEADER]',
                        htmlContent: 'This is my HTML Content',
                        id: 12,
                        inlineImageActivation: true,
                        mirrorActive: true,
                        modifiedAt: '2017-05-01T12:30:00Z',
                        name: 'EN - Sales Summer 2017',
                        previewText: "Don't miss the sale!",
                        recipients: { exclusionLists: [13], lists: [5] },
                        recurring: false,
                        replyTo: 'replyto@domain.com',
                        scheduledAt: '2017-06-01T12:30:00Z',
                        sender: { email: 'marketing@mycompany.com', id: 26, name: 'Marketing' },
                        shareLink: 'http://example.com/fhsgccc.html?t=9865448900',
                        statistics: {
                          campaignStats: [
                            {
                              clickers: 2665,
                              complaints: 1,
                              deferred: 30,
                              delivered: 19765,
                              hardBounces: 87,
                              listId: 5,
                              sent: 19887,
                              softBounces: 100,
                              trackableViews: 5661,
                              uniqueClicks: 2300,
                              uniqueViews: 7779,
                              unsubscriptions: 2,
                              viewed: 8999,
                            },
                          ],
                          globalStats: {
                            appleMppOpens: 10,
                            clickers: 2665,
                            complaints: 1,
                            delivered: 19765,
                            estimatedViews: 560,
                            hardBounces: 87,
                            opensRate: 29.54,
                            sent: 19887,
                            softBounces: 100,
                            trackableViews: 5661,
                            trackableViewsRate: 23.45,
                            uniqueClicks: 2300,
                            uniqueViews: 7779,
                            unsubscriptions: 2,
                            viewed: 8999,
                          },
                          linksStats: { 'http://myUrl1.domain.com': 80 },
                          mirrorClick: 120,
                          remaining: 1000,
                          statsByDomain: {
                            'hotmail.co.uk': {
                              clickers: 2720,
                              complaints: 5,
                              delivered: 117056,
                              hardBounces: 0,
                              sent: 117055,
                              softBounces: 111,
                              uniqueClicks: 1970,
                              uniqueViews: 21111,
                              unsubscriptions: 105,
                              viewed: 35251,
                            },
                            'yahoo.com': {
                              clickers: 533,
                              complaints: 0,
                              delivered: 25596,
                              hardBounces: 0,
                              sent: 25601,
                              softBounces: 5,
                              uniqueClicks: 298,
                              uniqueViews: 3527,
                              unsubscriptions: 17,
                              viewed: 5255,
                            },
                          },
                        },
                        status: 'sent',
                        subject: '20% OFF for 2017 Summer Sales',
                        tag: 'Newsletter',
                        testSent: true,
                        toField: '{FNAME} {LNAME}',
                        type: 'classic',
                      },
                      {
                        createdAt: '2017-05-01T12:30:00Z',
                        footer: '[DEFAULT_FOOTER]',
                        header: '[DEFAULT_HEADER]',
                        htmlContent: 'This is my HTML Content',
                        id: 22,
                        inlineImageActivation: true,
                        mirrorActive: true,
                        modifiedAt: '2017-05-01T12:30:00Z',
                        name: 'Weekly - 1',
                        previewText: 'your weekly newsletter!',
                        recipients: { exclusionLists: [45], lists: [10] },
                        recurring: false,
                        replyTo: 'replyto@domain.com',
                        scheduledAt: '',
                        sender: { email: 'newsletter@mycompany.com', id: 26, name: 'Newsletter' },
                        shareLink: 'http://example.com/fhsgccc.html?t=9865448900',
                        attachmentFile:
                          'http://img.mailinblue.com/{clientID-campaignID}/attachments/{fileName}',
                        statistics: {
                          campaignStats: [
                            {
                              clickers: 2665,
                              complaints: 1,
                              deferred: 30,
                              delivered: 19765,
                              hardBounces: 87,
                              listId: 10,
                              sent: 19887,
                              softBounces: 100,
                              trackableViews: 5661,
                              uniqueClicks: 2300,
                              uniqueViews: 7779,
                              unsubscriptions: 2,
                              viewed: 8999,
                            },
                          ],
                          globalStats: {
                            appleMppOpens: 10,
                            clickers: 2665,
                            complaints: 1,
                            delivered: 19765,
                            estimatedViews: 560,
                            hardBounces: 87,
                            opensRate: 29.42,
                            sent: 19887,
                            softBounces: 100,
                            trackableViews: 5661,
                            trackableViewsRate: 23.45,
                            uniqueClicks: 2300,
                            uniqueViews: 7779,
                            unsubscriptions: 2,
                            viewed: 8999,
                          },
                          linksStats: {
                            'http://myUrl1.domain.com': { nbClick: 80 },
                            'http://myUrl2.domain.com': { nbClick: 80 },
                            'http://myUrl3.domain.com': { nbClick: 80 },
                          },
                          mirrorClick: 120,
                          remaining: 1000,
                          statsByDomain: {
                            aol: {
                              clickers: 2665,
                              complaints: 1,
                              deferred: 30,
                              delivered: 19765,
                              hardBounces: 87,
                              sent: 19887,
                              softBounces: 100,
                              uniqueClicks: 2300,
                              uniqueViews: 7779,
                              unsubscriptions: 2,
                              viewed: 8999,
                            },
                            gmail: {
                              clickers: 2665,
                              complaints: 1,
                              deferred: 30,
                              delivered: 19765,
                              hardBounces: 87,
                              sent: 19887,
                              softBounces: 100,
                              uniqueClicks: 2300,
                              uniqueViews: 7779,
                              unsubscriptions: 2,
                              viewed: 8999,
                            },
                          },
                        },
                        status: 'draft',
                        subject: 'Week 1 - Newsletter',
                        tag: 'Newsletter',
                        tags: ['Newsletter', 'Weekly'],
                        testSent: false,
                        toField: '{FNAME} {LNAME}',
                        type: 'Classic',
                      },
                    ],
                    count: 2,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    campaigns: Type.Optional(
                      Type.Array(
                        Type.Intersect([
                          GetExtendedCampaignOverviewSchema,
                          Type.Object({
                            recipients: GetCampaignRecipientsSchema,
                            shareLink: Type.Optional(
                              Type.String({
                                description: 'Link to share the campaign on social medias',
                                examples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'],
                              }),
                            ),
                            statistics: GetExtendedCampaignStatsSchema,
                          }),
                        ]),
                      ),
                    ),
                    count: Type.Optional(
                      Type.Integer({
                        description: 'Number of Email campaigns retrieved',
                        examples: [24],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Email campaigns information',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Return all your created email campaigns',
      tags: ['Email Campaigns'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.Union([Type.Literal('classic'), Type.Literal('trigger')])),
          status: Type.Optional(
            Type.Union([
              Type.Literal('suspended'),
              Type.Literal('archive'),
              Type.Literal('sent'),
              Type.Literal('queued'),
              Type.Literal('draft'),
              Type.Literal('inProcess'),
              Type.Literal('inReview'),
              Type.Literal('cancelling'),
              Type.Literal('cancelled'),
            ]),
          ),
          statistics: Type.Optional(
            Type.Union([
              Type.Literal('globalStats'),
              Type.Literal('linksStats'),
              Type.Literal('statsByDomain'),
            ]),
          ),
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
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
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
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          excludeHtmlContent: Type.Optional(Type.Union([Type.Literal(true), Type.Literal(false)])),
          excludePdfAttachment: Type.Optional(
            Type.Union([Type.Literal(true), Type.Literal(false)]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emailCampaigns',
    describeRoute({
      operationId: 'createEmailCampaign',
      responses: {
        '201': CreateModelResponse,
        '400': ErrorModelResponse,
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Method not allowed. Returned when using sendAtBestTime or abTesting features without the required premium plan.',
        },
      },
      summary: 'Create an email campaign',
      description:
        'Create a new email campaign. The campaign requires at minimum a name and sender details, and is created in draft status by default. You must provide email content via one of three mutually exclusive options: htmlContent (inline HTML), htmlUrl (remote URL), or templateId (existing template); additionally, A/B testing can be enabled by setting abTesting to true with subjectA and subjectB, but this is incompatible with sendAtBestTime.',
      tags: ['Email Campaigns'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          abTesting: Type.Optional(
            Type.Boolean({
              description:
                'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
              examples: [true],
              default: false,
            }),
          ),
          attachmentUrl: Type.Optional(
            Type.String({
              description:
                'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
              examples: ['https://attachment.domain.com'],
            }),
          ),
          emailExpirationDate: Type.Optional(
            Type.Object(
              {
                duration: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 3600,
                    description:
                      'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
                    examples: [30],
                  }),
                ),
                unit: Type.Optional(
                  Type.Union(
                    [Type.Literal('days'), Type.Literal('weeks'), Type.Literal('months')],
                    { description: 'unit of the duration', examples: ['weeks'] },
                  ),
                ),
              },
              {
                description:
                  'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
              },
            ),
          ),
          footer: Type.Optional(
            Type.String({
              description: 'Footer of the email campaign',
              examples: ['[DEFAULT_FOOTER]'],
            }),
          ),
          header: Type.Optional(
            Type.String({
              description: 'Header of the email campaign',
              examples: ['[DEFAULT_HEADER]'],
            }),
          ),
          htmlContent: Type.Optional(
            Type.String({
              description:
                '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
              examples: [
                '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
              ],
            }),
          ),
          htmlUrl: Type.Optional(
            Type.String({
              description:
                '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
              examples: ['https://html.domain.com'],
            }),
          ),
          increaseRate: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 100,
              description:
                '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
              examples: [70],
            }),
          ),
          initialQuota: Type.Optional(
            Type.Integer({
              description:
                '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
              examples: [3000],
            }),
          ),
          inlineImageActivation: Type.Optional(
            Type.Boolean({
              description:
                'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
              examples: [true],
              default: false,
            }),
          ),
          ipWarmupEnable: Type.Optional(
            Type.Boolean({
              description:
                '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
              examples: [true],
              default: false,
            }),
          ),
          mirrorActive: Type.Optional(
            Type.Boolean({ description: 'Use true to enable the mirror link', examples: [true] }),
          ),
          name: Type.String({
            description: 'Name of the campaign',
            examples: ['Newsletter - May 2017'],
          }),
          params: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
              examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
            }),
          ),
          previewText: Type.Optional(
            Type.String({
              description: 'Preview text or preheader of the email campaign',
              examples: ['Thanks for your order!'],
            }),
          ),
          recipients: Type.Optional(
            Type.Object(
              {
                exclusionListIds: Type.Optional(
                  Type.Array(Type.Integer({ examples: [8] }), {
                    description: 'List ids to exclude from the campaign',
                  }),
                ),
                exclusionSegmentIds: Type.Optional(
                  Type.Array(Type.Integer({ examples: [13] }), {
                    description: 'Segment ids which have to be excluded from a campaign.\n',
                  }),
                ),
                listIds: Type.Optional(
                  Type.Array(Type.Integer({ examples: [32] }), {
                    description:
                      '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
                  }),
                ),
                segmentIds: Type.Optional(
                  Type.Array(Type.Integer({ examples: [23] }), {
                    description:
                      '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
                  }),
                ),
              },
              { description: 'Segment ids and List ids to include/exclude from campaign' },
            ),
          ),
          replyTo: Type.Optional(
            Type.String({
              format: 'email',
              description: 'Email on which the campaign recipients will be able to reply to',
              examples: ['support@myshop.com'],
            }),
          ),
          scheduledAt: Type.Optional(
            Type.String({
              description:
                'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
              examples: ['2017-06-01T12:30:00+02:00'],
            }),
          ),
          sendAtBestTime: Type.Optional(
            Type.Boolean({
              description: 'Set this to true if you want to send your campaign at best time.',
              examples: [true],
              default: false,
            }),
          ),
          sender: Type.Object(
            {
              email: Type.Optional(
                Type.String({
                  format: 'email',
                  description:
                    'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
                  examples: ['newsletter@myshop.com'],
                }),
              ),
              id: Type.Optional(
                Type.Integer({
                  description:
                    'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
                  examples: [3],
                }),
              ),
              name: Type.Optional(
                Type.String({ description: 'Sender Name', examples: ['Mary from MyShop'] }),
              ),
            },
            {
              description:
                'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
            },
          ),
          splitRule: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 50,
              description:
                "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
              examples: [50],
            }),
          ),
          subject: Type.Optional(
            Type.String({
              description:
                'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
              examples: ['Discover the New Collection !'],
            }),
          ),
          subjectA: Type.Optional(
            Type.String({
              description:
                'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
              examples: ['Discover the New Collection!'],
            }),
          ),
          subjectB: Type.Optional(
            Type.String({
              description:
                'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
              examples: ['Want to discover the New Collection?'],
            }),
          ),
          tag: Type.Optional(
            Type.String({ description: 'Tag of the campaign', examples: ['Newsletter'] }),
          ),
          templateId: Type.Optional(
            Type.Integer({
              description:
                '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
            }),
          ),
          toField: Type.Optional(
            Type.String({
              description:
                'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
              examples: ['{FNAME} {LNAME}'],
            }),
          ),
          unsubscriptionPageId: Type.Optional(
            Type.String({
              description:
                'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
              examples: ['62cbb7fabbe85021021aac52'],
            }),
          ),
          updateFormId: Type.Optional(
            Type.String({
              description:
                '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
              examples: ['6313436b9ad40e23b371d095'],
            }),
          ),
          utmCampaign: Type.Optional(
            Type.String({
              description:
                'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
              examples: ['NL_05_2017'],
            }),
          ),
          utmContent: Type.Optional(
            Type.String({
              description:
                'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
              examples: ['hero_button'],
            }),
          ),
          utmId: Type.Optional(
            Type.String({
              description:
                "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
              examples: ['promo_042'],
            }),
          ),
          utmMedium: Type.Optional(
            Type.String({
              description:
                "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
              examples: ['email'],
            }),
          ),
          utmSource: Type.Optional(
            Type.String({
              description:
                "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
              examples: ['brevo'],
            }),
          ),
          utmTerm: Type.Optional(
            Type.String({
              description:
                'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
              examples: ['summer_sale'],
            }),
          ),
          winnerCriteria: Type.Optional(
            Type.Union([Type.Literal('open'), Type.Literal('click')], {
              description:
                'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
              examples: ['open'],
            }),
          ),
          winnerDelay: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 168,
              description:
                'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
              examples: [50],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emailCampaigns/images',
    describeRoute({
      operationId: 'uploadImageToGallery',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    url: 'https://img.mailinblue.com/100000/images/rnb/original/62casdase8wewq9df1c2f27c.jpeg',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    url: Type.Optional(
                      Type.String({
                        description: 'URL of the image uploaded',
                        examples: [
                          'https://img.mailinblue.com/100000/images/rnb/original/62casdase8wewq9df1c2f27c.jpeg',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Image has been successfully uploaded',
        },
        '400': ErrorModelResponse,
      },
      summary: "Upload an image to your account's image gallery",
      description:
        "Upload an image to your account''s image gallery by providing an absolute URL to the image. The maximum allowed image size is 2MB and supported formats are jpeg, jpg, png, bmp, and gif; local file uploads are not supported.",
      tags: ['Email Campaigns'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          imageUrl: Type.String({
            description:
              'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
            examples: ['https://somedomain.com/image1.jpg'],
          }),
          name: Type.Optional(
            Type.String({
              description:
                'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
              examples: ['product-banner.png'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emailCampaigns/:campaignId',
    describeRoute({
      operationId: 'getEmailCampaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    createdAt: '2017-05-01T12:30:00Z',
                    footer: '[DEFAULT_FOOTER]',
                    header: '[DEFAULT_HEADER]',
                    htmlContent: 'This is my HTML Content',
                    id: 22,
                    inlineImageActivation: true,
                    mirrorActive: true,
                    modifiedAt: '2017-05-01T12:30:00Z',
                    name: 'Weekly - 1',
                    previewText: 'your weekly newsletter',
                    recipients: { exclusionLists: [45], lists: [22] },
                    recurring: false,
                    replyTo: 'replyto@domain.com',
                    scheduledAt: '2017-09-22T12:30:00Z',
                    sender: { email: 'newsletter@mycompany.com', id: 26, name: 'Newsletter' },
                    attachmentFile:
                      'http://img.mailinblue.com/{clientID-campaignID}/attachments/{fileName}',
                    shareLink: 'http://dhh.brevo.com/fhsgccc.html?t=9865448900',
                    statistics: {
                      campaignStats: [
                        {
                          clickers: 2665,
                          complaints: 1,
                          deferred: 30,
                          delivered: 19765,
                          hardBounces: 87,
                          listId: 22,
                          sent: 19887,
                          softBounces: 100,
                          trackableViews: 5661,
                          uniqueClicks: 2300,
                          uniqueViews: 7779,
                          unsubscriptions: 2,
                          viewed: 8999,
                        },
                      ],
                      globalStats: {
                        appleMppOpens: 10,
                        clickers: 2665,
                        complaints: 1,
                        delivered: 19765,
                        estimatedViews: 560,
                        hardBounces: 87,
                        opensRate: 24.59,
                        sent: 19887,
                        softBounces: 100,
                        trackableViews: 5661,
                        trackableViewsRate: 23.45,
                        uniqueClicks: 2300,
                        uniqueViews: 7779,
                        unsubscriptions: 2,
                        viewed: 8999,
                      },
                      linksStats: {
                        'http://myUrl1.domain.com': { nbClick: 80 },
                        'http://myUrl2.domain.com': { nbClick: 80 },
                        'http://myUrl3.domain.com': { nbClick: 80 },
                      },
                      mirrorClick: 120,
                      remaining: 1000,
                      statsByBrowser: {
                        internetExplorer: {
                          clickers: 0,
                          uniqueClicks: 0,
                          uniqueViews: 0,
                          viewed: 1,
                        },
                        safari: { clickers: 1, uniqueClicks: 0, uniqueViews: 0, viewed: 1 },
                        thunderbird: { clickers: 1, uniqueClicks: 0, uniqueViews: 0, viewed: 1 },
                      },
                      statsByDevice: {
                        desktop: {
                          mac: { clickers: 1, uniqueClicks: 0, uniqueViews: 1, viewed: 2 },
                        },
                        mobile: {
                          androidMobile: {
                            clickers: 1,
                            uniqueClicks: 0,
                            uniqueViews: 0,
                            viewed: 1,
                          },
                          iPhone: { clickers: 1, uniqueClicks: 0, uniqueViews: 0, viewed: 2 },
                        },
                      },
                      statsByDomain: {
                        gmail: {
                          clickers: 2665,
                          complaints: 1,
                          deferred: 30,
                          delivered: 19765,
                          hardBounces: 87,
                          sent: 19887,
                          softBounces: 100,
                          uniqueClicks: 2300,
                          uniqueViews: 7779,
                          unsubscriptions: 2,
                          viewed: 8999,
                        },
                      },
                    },
                    status: 'draft',
                    subject: 'Week 1 - Newsletter',
                    tag: 'Newsletter',
                    tags: ['Newsletter', 'Weekly'],
                    testSent: false,
                    toField: '{FNAME} {LNAME}',
                    type: 'classic',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    GetExtendedCampaignOverviewSchema,
                    Type.Object({
                      recipients: GetCampaignRecipientsSchema,
                      statistics: GetExtendedCampaignStatsSchema,
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'Email campaign information',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Get an email campaign report',
      description:
        'Retrieve detailed information about a specific email campaign by its ID, including recipients, statistics, and HTML content. Use the statistics query parameter to select which statistics to include (globalStats, linksStats, statsByDomain, statsByDevice, or statsByBrowser); statsByDevice and statsByBrowser are only available on this single-campaign endpoint. You can exclude HTML content from the response by setting excludeHtmlContent to true.',
      tags: ['Email Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          statistics: Type.Optional(
            Type.Union([
              Type.Literal('globalStats'),
              Type.Literal('linksStats'),
              Type.Literal('statsByDomain'),
              Type.Literal('statsByDevice'),
              Type.Literal('statsByBrowser'),
            ]),
          ),
          excludeHtmlContent: Type.Optional(Type.Union([Type.Literal(true), Type.Literal(false)])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/emailCampaigns/:campaignId',
    describeRoute({
      operationId: 'updateEmailCampaign',
      responses: {
        '204': { content: {}, description: 'Email campaign updated' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Method not allowed. Returned when using sendAtBestTime or abTesting features without the required premium plan.',
        },
      },
      summary: 'Update an email campaign',
      description:
        "Update an existing email campaign''s properties such as name, subject, content, sender, recipients, schedule, and A/B testing configuration. The campaign must exist and the request body must contain at least one valid field to update. Only draft or scheduled campaigns can be modified; if sendAtBestTime is enabled, IP warmup will be automatically disabled.",
      tags: ['Email Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          abTesting: Type.Optional(
            Type.Boolean({
              description:
                'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
              examples: [true],
              default: false,
            }),
          ),
          attachmentUrl: Type.Optional(
            Type.String({
              description:
                "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
              examples: ['https://attachment.domain.com'],
            }),
          ),
          emailExpirationDate: Type.Optional(
            Type.Object(
              {
                duration: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 3600,
                    description:
                      'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
                    examples: [30],
                  }),
                ),
                unit: Type.Optional(
                  Type.Union(
                    [Type.Literal('days'), Type.Literal('weeks'), Type.Literal('months')],
                    { description: 'unit of the duration', examples: ['weeks'] },
                  ),
                ),
              },
              {
                description:
                  'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
              },
            ),
          ),
          footer: Type.Optional(
            Type.String({
              description: 'Footer of the email campaign',
              examples: ['[DEFAULT_FOOTER]'],
            }),
          ),
          header: Type.Optional(
            Type.String({
              description: 'Header of the email campaign',
              examples: ['[DEFAULT_HEADER]'],
            }),
          ),
          htmlContent: Type.Optional(
            Type.String({
              description:
                'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
              examples: [
                '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
              ],
            }),
          ),
          htmlUrl: Type.Optional(
            Type.String({
              description:
                'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
              examples: ['https://html.domain.com'],
            }),
          ),
          increaseRate: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 100,
              description:
                'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
              examples: [70],
            }),
          ),
          initialQuota: Type.Optional(
            Type.Integer({
              description:
                'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
              examples: [3000],
            }),
          ),
          inlineImageActivation: Type.Optional(
            Type.Boolean({
              description:
                'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
              examples: [true],
              default: false,
            }),
          ),
          ipWarmupEnable: Type.Optional(
            Type.Boolean({
              description:
                '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
              examples: [true],
              default: false,
            }),
          ),
          mirrorActive: Type.Optional(
            Type.Boolean({
              description:
                'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
              examples: [true],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Name of the campaign',
              examples: ['Newsletter - May 2017'],
            }),
          ),
          params: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
              examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
            }),
          ),
          previewText: Type.Optional(
            Type.String({
              description: 'Preview text or preheader of the email campaign',
              examples: ['Thanks for your order!'],
            }),
          ),
          recipients: Type.Optional(
            Type.Object(
              {
                exclusionListIds: Type.Optional(
                  Type.Array(Type.Integer({ examples: [8] }), {
                    description: 'List ids which have to be excluded from a campaign',
                  }),
                ),
                exclusionSegmentIds: Type.Optional(
                  Type.Array(Type.Integer({ examples: [13] }), {
                    description: 'Segment ids which have to be excluded from a campaign.\n',
                  }),
                ),
                listIds: Type.Optional(
                  Type.Array(Type.Integer({ examples: [32] }), {
                    description:
                      'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
                  }),
                ),
                segmentIds: Type.Optional(
                  Type.Array(Type.Integer({ examples: [23] }), {
                    description:
                      '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
                  }),
                ),
              },
              { description: 'Segment ids and List ids to include/exclude from campaign' },
            ),
          ),
          recurring: Type.Optional(
            Type.Boolean({
              description:
                '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
              examples: [false],
              default: false,
            }),
          ),
          replyTo: Type.Optional(
            Type.String({
              format: 'email',
              description: 'Email on which campaign recipients will be able to reply to',
              examples: ['support@myshop.com'],
            }),
          ),
          scheduledAt: Type.Optional(
            Type.String({
              description:
                'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
              examples: ['2017-06-01T12:30:00+02:00'],
            }),
          ),
          sendAtBestTime: Type.Optional(
            Type.Boolean({
              description:
                'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
              examples: [true],
            }),
          ),
          sender: Type.Optional(
            Type.Object(
              {
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    description: 'Sender email from which the campaign emails are sent',
                    examples: ['newsletter@myshop.com'],
                  }),
                ),
                id: Type.Optional(
                  Type.Integer({
                    description:
                      'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
                    examples: [3],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'Sender Name from which the campaign emails are sent',
                    examples: ['Mary from MyShop'],
                  }),
                ),
              },
              {
                description:
                  'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
              },
            ),
          ),
          splitRule: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 50,
              description:
                "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
              examples: [50],
            }),
          ),
          subject: Type.Optional(
            Type.String({
              description: 'Subject of the campaign',
              examples: ['Discover the New Collection !'],
            }),
          ),
          subjectA: Type.Optional(
            Type.String({
              description:
                'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
              examples: ['Discover the New Collection!'],
            }),
          ),
          subjectB: Type.Optional(
            Type.String({
              description:
                'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
              examples: ['Want to discover the New Collection?'],
            }),
          ),
          tag: Type.Optional(
            Type.String({ description: 'Tag of the campaign', examples: ['Newsletter'] }),
          ),
          toField: Type.Optional(
            Type.String({
              description:
                'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
              examples: ['{FNAME} {LNAME}'],
            }),
          ),
          unsubscriptionPageId: Type.Optional(
            Type.String({
              description:
                'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
              examples: ['62cbb7fabbe85021021aac52'],
            }),
          ),
          updateFormId: Type.Optional(
            Type.String({
              description:
                '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
              examples: ['6313436b9ad40e23b371d095'],
            }),
          ),
          utmCampaign: Type.Optional(
            Type.String({
              description:
                'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
              examples: ['NL_05_2017'],
            }),
          ),
          utmContent: Type.Optional(
            Type.String({
              description:
                'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
              examples: ['hero_button'],
            }),
          ),
          utmId: Type.Optional(
            Type.String({
              description:
                "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
              examples: ['promo_042'],
            }),
          ),
          utmMedium: Type.Optional(
            Type.String({
              description:
                "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
              examples: ['email'],
            }),
          ),
          utmSource: Type.Optional(
            Type.String({
              description:
                "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
              examples: ['brevo'],
            }),
          ),
          utmTerm: Type.Optional(
            Type.String({
              description:
                'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
              examples: ['summer_sale'],
            }),
          ),
          winnerCriteria: Type.Optional(
            Type.Union([Type.Literal('open'), Type.Literal('click')], {
              description:
                'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
              examples: ['open'],
            }),
          ),
          winnerDelay: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 168,
              description:
                'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
              examples: [50],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/emailCampaigns/:campaignId',
    describeRoute({
      operationId: 'deleteEmailCampaign',
      responses: {
        '204': { content: {}, description: 'Email campaign has been deleted' },
        '400': ErrorModelResponse,
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Permission denied. A campaign that has already been scheduled cannot be deleted.',
        },
        '404': ErrorModelResponse,
      },
      summary: 'Delete an email campaign',
      description:
        'Delete an email campaign by its campaign ID. Only campaigns that have not been scheduled can be deleted; attempting to delete a campaign that has already been scheduled will return a 403 permission denied error. Related data in templates, newsletter builder, and schedule collections is also cleaned up.',
      tags: ['Email Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emailCampaigns/:campaignId/abTestCampaignResult',
    describeRoute({
      description: 'Obtain winning version of an A/B test email campaign',
      operationId: 'getAbTestCampaignResult',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    clickRate: '50%',
                    clickedLinks: {
                      'Version A': [
                        { clickRate: '0%', clicksCount: 0, link: 'https://google.com' },
                        { clickRate: '0%', clicksCount: 0, link: 'https://youtube.com' },
                      ],
                      'Version B': [
                        { clickRate: '40%', clicksCount: 2, link: 'http://www.github.com' },
                        { clickRate: '60%', clicksCount: 3, link: 'http://www.stackoverflow.com' },
                      ],
                    },
                    openRate: '100%',
                    statistics: {
                      clicks: { 'Version A': '0%', 'Version B': '50%' },
                      complaints: { 'Version A': '0%', 'Version B': '0%' },
                      hardBounces: { 'Version A': '0%', 'Version B': '0%' },
                      openers: { 'Version A': '20%', 'Version B': '100%' },
                      softBounces: { 'Version A': '0%', 'Version B': '0%' },
                      unsubscribed: { 'Version A': '20%', 'Version B': '0%' },
                    },
                    winningCriteria: 'Click',
                    winningVersion: 'B',
                    winningVersionRate: '0%',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    clickRate: Type.Optional(
                      Type.String({
                        description: 'Click rate for current winning version',
                        examples: ['70%'],
                      }),
                    ),
                    clickedLinks: Type.Optional(
                      Type.Object({
                        'Version A': AbTestVersionClicksSchema,
                        'Version B': AbTestVersionClicksSchema,
                      }),
                    ),
                    openRate: Type.Optional(
                      Type.String({
                        description: 'Open rate for current winning version',
                        examples: ['70%'],
                      }),
                    ),
                    statistics: Type.Optional(
                      Type.Object({
                        clicks: AbTestVersionStatsSchema,
                        complaints: AbTestVersionStatsSchema,
                        hardBounces: AbTestVersionStatsSchema,
                        openers: AbTestVersionStatsSchema,
                        softBounces: AbTestVersionStatsSchema,
                        unsubscribed: AbTestVersionStatsSchema,
                      }),
                    ),
                    winningCriteria: Type.Optional(
                      Type.Union([Type.Literal('Open'), Type.Literal('Click')], {
                        description: 'Criteria chosen for winning version (Open/Click)',
                        examples: ['Open'],
                      }),
                    ),
                    winningSubjectLine: Type.Optional(
                      Type.String({
                        description: 'Subject Line of current winning version',
                        examples: ['Subject Line A'],
                      }),
                    ),
                    winningVersion: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('notAvailable'),
                          Type.Literal('pending'),
                          Type.Literal('tie'),
                          Type.Literal('A'),
                          Type.Literal('B'),
                        ],
                        {
                          description:
                            'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
                          examples: ['A'],
                        },
                      ),
                    ),
                    winningVersionRate: Type.Optional(
                      Type.String({
                        description: 'Open/Click rate for the winner version',
                        examples: ['70%'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'A/B test email campaign Result',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'A/B test Email Campaign not found',
        },
      },
      summary: 'Get an A/B test email campaign results',
      tags: ['Email Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emailCampaigns/:campaignId/exportRecipients',
    describeRoute({
      operationId: 'emailExportRecipients',
      responses: {
        '202': CreatedProcessIdResponse,
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Export the recipients of an email campaign',
      description:
        'Export the recipients of a sent email campaign as an asynchronous process, filtered by recipient type (e.g. openers, clickers, hardBounces). The recipientsType field is required and determines which subset of recipients to export. An optional notifyURL webhook will be called once the export is complete, and the response returns a processId to track the export status.',
      tags: ['Email Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          notifyURL: Type.Optional(
            Type.String({
              description:
                'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
              examples: ['http://requestb.in/173lyyx1'],
            }),
          ),
          recipientsType: Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('nonClickers'),
              Type.Literal('nonOpeners'),
              Type.Literal('clickers'),
              Type.Literal('openers'),
              Type.Literal('softBounces'),
              Type.Literal('hardBounces'),
              Type.Literal('unsubscribed'),
            ],
            { description: 'Type of recipients to export for a campaign', examples: ['openers'] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emailCampaigns/:campaignId/sendNow',
    describeRoute({
      operationId: 'sendEmailCampaignNow',
      responses: {
        '204': { content: {}, description: 'Email campaign has been scheduled' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Campaign could not be sent',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            "You don't have enough credit to send your campaign. Please update your plan",
        },
        '404': ErrorModelResponse,
      },
      summary: 'Send an email campaign immediately, based on campaignId',
      description:
        "Send an existing email campaign immediately by scheduling it for the current time. The campaign must have valid recipients and content configured before sending. The system verifies your account''s send limit and credit balance before dispatching; if credits are insufficient, a 402 error is returned.",
      tags: ['Email Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emailCampaigns/:campaignId/sendReport',
    describeRoute({
      description: 'A PDF will be sent to the specified email addresses',
      operationId: 'sendReport',
      responses: {
        '204': {
          content: {},
          description: 'Report has been successfully sent to the defined recipients',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Send the report of a campaign',
      tags: ['Email Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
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
    ),
    validator('json', toStandardSchemaV1(SendReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emailCampaigns/:campaignId/sendTest',
    describeRoute({
      operationId: 'sendTestEmail',
      responses: {
        '204': {
          content: {},
          description: 'Test email has been sent successfully to all recipients',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PostSendFailedSchema)) },
          },
          description: 'Test email could not be sent to the following email addresses',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PostSendFailedSchema)) },
          },
          description: 'Campaign ID not found',
        },
      },
      summary: 'Send an email campaign to your test list',
      description:
        'Send a test version of an email campaign to specified email addresses or your entire test list. If the emailTo array is left empty, the test mail will be sent to all addresses in your test list. You can send a maximum of 50 test emails per day.',
      tags: ['Email Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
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
    ),
    validator('json', toStandardSchemaV1(SendTestEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emailCampaigns/:campaignId/sharedUrl',
    describeRoute({
      description:
        'Get a unique URL to share & import an email template from one Brevo account to another.',
      operationId: 'getSharedTemplateUrl',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    sharedUrl:
                      'https://my.brevo.com/pt2YU7R5W_guXlowgumy_VX4pFsKu._zd0Gjj96x1_GMmzc1Qps5ZIpj6nx-',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    sharedUrl: Type.String({
                      description:
                        'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
                      examples: [
                        'https://my.brevo.com/pt2YU7R5W_guXlowgumy_VX4pFsKu._zd0Gjj96x1_GMmzc1Qps5ZIpj6nx-',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Shared template URL information',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Campaign/Template ID not found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Only email campaigns or templates are allowed',
        },
      },
      summary: 'Get a shared template url',
      tags: ['Email Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/emailCampaigns/:campaignId/status',
    describeRoute({
      operationId: 'updateCampaignStatus',
      responses: {
        '204': { content: {}, description: 'The campaign status has been updated successfully' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Update an email campaign status',
      description:
        'Update the status of an email campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.',
      tags: ['Email Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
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
    ),
    validator('json', toStandardSchemaV1(UpdateCampaignStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
