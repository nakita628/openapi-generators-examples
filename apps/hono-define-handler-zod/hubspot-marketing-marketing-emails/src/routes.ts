import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbTestCreateRequestVNextSchema = z
  .object({
    contentId: z.string().meta({ description: 'ID of the object to test.', examples: [null] }),
    variationName: z
      .string()
      .meta({ description: 'Name of the variation to be created.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type AbTestCreateRequestVNext = z.infer<typeof AbTestCreateRequestVNextSchema>

export const EmailStatisticsDataSchema = z
  .object({
    counters: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description: 'Counters like number of `sent`, `open` or `delivered`.',
        examples: [null],
      }),
    deviceBreakdown: z
      .record(
        z.string(),
        z
          .record(
            z.string(),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
      )
      .meta({ description: 'Statistics by device.', examples: [null] }),
    qualifierStats: z
      .record(
        z.string(),
        z
          .record(
            z.string(),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
      )
      .meta({ description: 'Number of emails that were dropped and bounced.', examples: [null] }),
    ratios: z
      .record(z.string(), z.number().meta({ examples: [null] }))
      .meta({ description: 'Ratios like `openratio` or `clickratio`', examples: [null] }),
  })
  .meta({ examples: [null] })

export type EmailStatisticsData = z.infer<typeof EmailStatisticsDataSchema>

export const AggregateEmailStatisticsSchema = z
  .object({
    aggregate: EmailStatisticsDataSchema,
    campaignAggregations: z
      .record(z.string(), EmailStatisticsDataSchema)
      .meta({ description: 'The aggregated statistics per campaign.', examples: [null] }),
    emails: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description: 'List of email IDs that were sent during the time span.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type AggregateEmailStatistics = z.infer<typeof AggregateEmailStatisticsSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'The cursor token value to get the next set of results. Use this value as query parameter (&after=...) to obtain the next page.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({ description: 'The link to the next page.', examples: [null] })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description:
          'The cursor token value to get the previous set of results. Use this value as query parameter (&before=...) to obtain the previous page.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({ description: 'The link to the previous page.', examples: [null] })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const IntervalSchema = z
  .object({
    end: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end timestamp of the interval, in ISO8601 format.',
        examples: [null],
      }),
    start: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start timestamp of the interval, in ISO8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type Interval = z.infer<typeof IntervalSchema>

export const EmailStatisticIntervalSchema = z
  .object({ aggregations: EmailStatisticsDataSchema, interval: IntervalSchema })
  .meta({ examples: [null] })

export type EmailStatisticInterval = z.infer<typeof EmailStatisticIntervalSchema>

export const CollectionResponseWithTotalEmailStatisticIntervalSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(EmailStatisticIntervalSchema)
      .meta({
        description:
          'An array of EmailStatisticInterval objects, each representing statistics for a specific time interval.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description:
          'An integer representing the total number of email statistic intervals available.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalEmailStatisticInterval = z.infer<
  typeof CollectionResponseWithTotalEmailStatisticIntervalSchema
>

export const SmartEmailFieldSchema = z.object({}).meta({ examples: [null] })

export type SmartEmailField = z.infer<typeof SmartEmailFieldSchema>

export const PublicFontStyleSchema = z
  .object({
    bold: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the text should be bold.',
        examples: [null],
      })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'The color of the font, represented as a string.', examples: [null] })
      .exactOptional(),
    font: z
      .string()
      .meta({
        description: 'The type of font to be used, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    italic: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the text should be italicized.',
        examples: [null],
      })
      .exactOptional(),
    size: z
      .int32()
      .meta({ description: 'The size of the font, represented as an integer.', examples: [null] })
      .exactOptional(),
    underline: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the text should be underlined.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicFontStyle = z.infer<typeof PublicFontStyleSchema>

export const PublicButtonStyleSettingsSchema = z
  .object({
    backgroundColor: z
      .object({})
      .meta({
        description: 'An object representing the background color of the button.',
        examples: [null],
      })
      .exactOptional(),
    cornerRadius: z
      .int32()
      .meta({
        description: "An integer specifying the radius of the button's corners.",
        examples: [null],
      })
      .exactOptional(),
    fontStyle: PublicFontStyleSchema.exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicButtonStyleSettings = z.infer<typeof PublicButtonStyleSettingsSchema>

export const PublicDividerStyleSettingsSchema = z
  .object({
    color: z
      .object({})
      .meta({
        description: 'An object representing the color settings of the divider.',
        examples: [null],
      })
      .exactOptional(),
    height: z
      .int32()
      .meta({ description: 'An integer representing the height of the divider.', examples: [null] })
      .exactOptional(),
    lineType: z
      .string()
      .meta({
        description: 'A string indicating the type of line used for the divider.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicDividerStyleSettings = z.infer<typeof PublicDividerStyleSettingsSchema>

export const PublicEmailStyleSettingsSchema = z
  .object({
    backgroundColor: z
      .string()
      .meta({
        description: 'The background color of the email, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    backgroundImage: z
      .string()
      .meta({ description: 'The URL of the background image used in the email.', examples: [null] })
      .exactOptional(),
    backgroundImageType: z
      .enum(['REPEAT', 'SINGLE', 'STRETCH'])
      .meta({
        description:
          "The type of background image display, with valid values including 'SINGLE', 'STRETCH', and 'REPEAT'.",
        examples: [null],
      })
      .exactOptional(),
    bodyBorderColor: z
      .string()
      .meta({ description: 'The color of the border around the email body.', examples: [null] })
      .exactOptional(),
    bodyBorderColorChoice: z
      .string()
      .meta({
        description: 'A string representing the choice of border color for the email body.',
        examples: [null],
      })
      .exactOptional(),
    bodyBorderWidth: z
      .number()
      .meta({
        description: 'The width of the border around the email body, represented as a number.',
        examples: [null],
      })
      .exactOptional(),
    bodyColor: z
      .string()
      .meta({
        description: 'The color of the email body, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    buttonStyleSettings: PublicButtonStyleSettingsSchema.exactOptional(),
    colorPickerFavorite1: z
      .string()
      .meta({
        description:
          'A favorite color option available in the color picker, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    colorPickerFavorite2: z
      .string()
      .meta({
        description:
          'A favorite color option available in the color picker, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    colorPickerFavorite3: z
      .string()
      .meta({
        description:
          'A favorite color option available in the color picker, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    colorPickerFavorite4: z
      .string()
      .meta({
        description:
          'A favorite color option available in the color picker, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    colorPickerFavorite5: z
      .string()
      .meta({
        description:
          'A favorite color option available in the color picker, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    colorPickerFavorite6: z
      .string()
      .meta({
        description:
          'A favorite color option available in the color picker, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    dividerStyleSettings: PublicDividerStyleSettingsSchema.exactOptional(),
    emailBodyPadding: z
      .string()
      .meta({
        description: 'The padding applied to the email body, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    emailBodyWidth: z
      .string()
      .meta({
        description: 'The width of the email body, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    headingOneFont: PublicFontStyleSchema.exactOptional(),
    headingTwoFont: PublicFontStyleSchema.exactOptional(),
    linksFont: PublicFontStyleSchema.exactOptional(),
    primaryAccentColor: z
      .string()
      .meta({ description: 'The primary accent color used in the email.', examples: [null] })
      .exactOptional(),
    primaryFont: z
      .string()
      .meta({
        description: 'The primary font used in the email, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    primaryFontColor: z
      .string()
      .meta({ description: 'The color of the primary font.', examples: [null] })
      .exactOptional(),
    primaryFontLineHeight: z
      .string()
      .meta({
        description: 'The line height of the primary font, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    primaryFontSize: z
      .number()
      .meta({
        description: 'The size of the primary font, represented as a number.',
        examples: [null],
      })
      .exactOptional(),
    secondaryAccentColor: z
      .string()
      .meta({ description: 'The secondary accent color used in the email.', examples: [null] })
      .exactOptional(),
    secondaryFont: z
      .string()
      .meta({
        description: 'The secondary font used in the email, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    secondaryFontColor: z
      .string()
      .meta({ description: 'The color of the secondary font.', examples: [null] })
      .exactOptional(),
    secondaryFontLineHeight: z
      .string()
      .meta({
        description: 'The line height of the secondary font, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    secondaryFontSize: z
      .number()
      .meta({
        description: 'The size of the secondary font, represented as a number.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicEmailStyleSettings = z.infer<typeof PublicEmailStyleSettingsSchema>

export const PublicEmailContentSchema = z
  .object({
    flexAreas: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing flexible area configurations, where each key is an area identifier and the value is an object with area properties.',
        examples: [null],
      })
      .exactOptional(),
    plainTextVersion: z
      .string()
      .meta({
        description: 'A string containing the plain text version of the email content.',
        examples: [null],
      })
      .exactOptional(),
    smartFields: z
      .record(z.string(), SmartEmailFieldSchema)
      .meta({
        description:
          'An object containing smart field configurations, where each key is a field identifier and the value is a SmartEmailField object.',
        examples: [null],
      })
      .exactOptional(),
    styleSettings: PublicEmailStyleSettingsSchema.exactOptional(),
    templatePath: z
      .string()
      .meta({
        description: 'A string representing the path to the email template used for this email.',
        examples: [null],
      })
      .exactOptional(),
    themeSettingsValues: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing theme settings values, where each key is a setting identifier and the value is an object with setting properties.',
        examples: [null],
      })
      .exactOptional(),
    widgetContainers: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing widget container configurations, where each key is a container identifier and the value is an object with container properties.',
        examples: [null],
      })
      .exactOptional(),
    widgets: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing widget configurations, where each key is a widget identifier and the value is an object with widget properties.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicEmailContent = z.infer<typeof PublicEmailContentSchema>

export const PublicEmailFromDetailsSchema = z
  .object({
    customReplyTo: z
      .string()
      .meta({ description: 'The reply to recipients will see.', examples: [null] })
      .exactOptional(),
    fromName: z
      .string()
      .meta({ description: 'The name recipients will see.', examples: [null] })
      .exactOptional(),
    replyTo: z
      .string()
      .meta({
        description:
          'The from address and reply to email address (if no customReplyTo defined) recipients will see.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicEmailFromDetails = z.infer<typeof PublicEmailFromDetailsSchema>

export const PublicRssEmailDetailsSchema = z
  .object({
    blogEmailType: z
      .string()
      .meta({ description: 'A string representing the type of blog email.', examples: [null] })
      .exactOptional(),
    blogImageMaxWidth: z
      .int32()
      .meta({
        description: 'The maximum width for images in the blog, specified as an integer.',
        examples: [null],
      })
      .exactOptional(),
    blogLayout: z
      .enum(['FULL_POST', 'SUMMARY_NO_FEATURED_IMAGE', 'SUMMARY_WITH_FEATURED_IMAGE'])
      .meta({
        description:
          "The layout of the blog in the email. Valid values include 'SUMMARY_NO_FEATURED_IMAGE', 'SUMMARY_WITH_FEATURED_IMAGE', and 'FULL_POST'.",
        examples: [null],
      })
      .exactOptional(),
    hubspotBlogId: z
      .string()
      .meta({
        description:
          'The unique identifier of the HubSpot blog associated with the RSS email. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    maxEntries: z
      .int32()
      .meta({
        description:
          'The maximum number of entries to include from the RSS feed. It is an integer value.',
        examples: [null],
      })
      .exactOptional(),
    rssEntryTemplate: z
      .string()
      .meta({
        description: 'A string representing the template used for each RSS entry in the email.',
        examples: [null],
      })
      .exactOptional(),
    timing: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'An object representing the timing configuration for the RSS email. The specific properties of this object are not detailed in the specification.',
        examples: [null],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL of the RSS feed to be used in the email. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    useHeadlineAsSubject: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to use the headline of the RSS entry as the subject of the email.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicRssEmailDetails = z.infer<typeof PublicRssEmailDetailsSchema>

export const PublicEmailSubscriptionDetailsSchema = z
  .object({
    officeLocationId: z
      .string()
      .meta({ description: 'ID of the selected office location.', examples: [null] })
      .exactOptional(),
    preferencesGroupId: z
      .string()
      .meta({
        description:
          'The identifier for the preferences group associated with the subscription. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
    subscriptionId: z
      .string()
      .meta({ description: 'ID of the subscription.', examples: [null] })
      .exactOptional(),
    subscriptionName: z
      .string()
      .meta({
        description: 'The name of the email subscription. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicEmailSubscriptionDetails = z.infer<typeof PublicEmailSubscriptionDetailsSchema>

export const PublicEmailTestingDetailsSchema = z
  .object({
    abSampleSizeDefault: z
      .enum([
        'automated_loser_variant',
        'automated_master',
        'automated_variant',
        'loser_variant',
        'mab_master',
        'mab_variant',
        'master',
        'variant',
      ])
      .meta({
        description:
          'Version of the email that should be sent if there are too few recipients to conduct an AB test.',
        examples: [null],
      })
      .exactOptional(),
    abSamplingDefault: z
      .enum([
        'automated_loser_variant',
        'automated_master',
        'automated_variant',
        'loser_variant',
        'mab_master',
        'mab_variant',
        'master',
        'variant',
      ])
      .meta({
        description:
          'Version of the email that should be sent if the results are inconclusive after the test period, master or variant.',
        examples: [null],
      })
      .exactOptional(),
    abStatus: z
      .enum([
        'automated_loser_variant',
        'automated_master',
        'automated_variant',
        'loser_variant',
        'mab_master',
        'mab_variant',
        'master',
        'variant',
      ])
      .meta({ description: 'Status of the AB test.', examples: [null] })
      .exactOptional(),
    abSuccessMetric: z
      .enum(['CLICKS_BY_DELIVERED', 'CLICKS_BY_OPENS', 'OPENS_BY_DELIVERED'])
      .meta({
        description: 'Metric to determine the version that will be sent to the remaining contacts.',
        examples: [null],
      })
      .exactOptional(),
    abTestPercentage: z
      .int32()
      .meta({ description: 'The size of your test group.', examples: [null] })
      .exactOptional(),
    hoursToWait: z
      .int32()
      .meta({
        description:
          'Time limit on gathering test results. After this time is up, the winning version will be sent to the remaining contacts.',
        examples: [null],
      })
      .exactOptional(),
    isAbVariation: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the email is an A/B test variation.',
        examples: [null],
      }),
    testId: z
      .string()
      .meta({ description: 'The ID of the AB test.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicEmailTestingDetails = z.infer<typeof PublicEmailTestingDetailsSchema>

export const PublicEmailRecipientsSchema = z
  .object({
    exclude: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'Excluded IDs.', examples: [null] })
      .exactOptional(),
    include: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'Included IDs.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicEmailRecipients = z.infer<typeof PublicEmailRecipientsSchema>

export const PublicEmailToDetailsSchema = z
  .object({
    contactIds: PublicEmailRecipientsSchema.exactOptional(),
    contactIlsLists: PublicEmailRecipientsSchema.exactOptional(),
    contactLists: PublicEmailRecipientsSchema.exactOptional(),
    limitSendFrequency: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the frequency of sending emails to the recipients should be limited.',
        examples: [null],
      })
      .exactOptional(),
    suppressGraymail: z
      .boolean()
      .meta({
        description: 'Whether to send to unengaged contacts (false) or not (true).',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicEmailToDetails = z.infer<typeof PublicEmailToDetailsSchema>

export const PublicWebversionDetailsSchema = z
  .object({
    domain: z
      .string()
      .meta({
        description: 'A string specifying the domain where the web version of the email is hosted.',
        examples: [null],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the web version of the email is enabled.',
        examples: [null],
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A string in date-time format specifying when the web version page will expire.',
        examples: [null],
      })
      .exactOptional(),
    isPageRedirected: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the web version page is redirected to another URL.',
        examples: [null],
      })
      .exactOptional(),
    metaDescription: z
      .string()
      .meta({
        description: 'A string providing the meta description for the web version of the email.',
        examples: [null],
      })
      .exactOptional(),
    pageExpiryEnabled: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the web version page has an expiry set.',
        examples: [null],
      })
      .exactOptional(),
    redirectToPageId: z
      .string()
      .meta({
        description:
          'A string representing the ID of the page to which the web version is redirected.',
        examples: [null],
      })
      .exactOptional(),
    redirectToUrl: z
      .string()
      .meta({
        description: 'A string containing the URL to which the web version page is redirected.',
        examples: [null],
      })
      .exactOptional(),
    slug: z
      .string()
      .meta({
        description: 'A string representing the unique slug for the web version of the email.',
        examples: [null],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'A string representing the title of the web version of the email.',
        examples: [null],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'A string containing the full URL of the web version of the email.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicWebversionDetails = z.infer<typeof PublicWebversionDetailsSchema>

export const PublicEmailSchema = z
  .object({
    activeDomain: z
      .string()
      .meta({ description: 'The active domain of the email.', examples: [null] })
      .exactOptional(),
    allEmailCampaignIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'List of emailCampaignIds.', examples: [null] })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Determines if the email is archived or not.', examples: [null] })
      .exactOptional(),
    businessUnitId: z
      .string()
      .meta({
        description: 'The ID of the business unit associated with the email.',
        examples: [null],
      })
      .exactOptional(),
    campaign: z
      .string()
      .meta({
        description: 'The ID of the campaign this email is associated to.',
        examples: [null],
      })
      .exactOptional(),
    campaignName: z
      .string()
      .meta({ description: 'The name of the campaign.', examples: [null] })
      .exactOptional(),
    campaignUtm: z
      .string()
      .meta({
        description: "The UTM parameters associated with the email's campaign.",
        examples: [null],
      })
      .exactOptional(),
    clonedFrom: z
      .string()
      .meta({ description: 'The ID of the email this email was cloned from.', examples: [null] })
      .exactOptional(),
    content: PublicEmailContentSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: "The date and time of the email's creation, in ISO8601 representation.",
        examples: [null],
      })
      .exactOptional(),
    createdById: z
      .string()
      .meta({ description: 'The id of the user who created the email.', examples: [null] })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time the email was deleted at, in ISO8601 representation.',
        examples: [null],
      })
      .exactOptional(),
    emailCampaignGroupId: z
      .string()
      .meta({
        description: 'The ID of the email campaign group associated with the email.',
        examples: [null],
      })
      .exactOptional(),
    emailTemplateMode: z
      .enum(['DESIGN_MANAGER', 'DRAG_AND_DROP'])
      .meta({
        description: "The mode of the email template, such as 'DESIGN_MANAGER' or 'DRAG_AND_DROP'.",
        examples: [null],
      })
      .exactOptional(),
    feedbackSurveyId: z
      .string()
      .meta({ description: 'The ID of the feedback survey linked to the email.', examples: [null] })
      .exactOptional(),
    folderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Deprecated — this field is no longer functional. Use folderIdV2 instead.',
        examples: [null],
      })
      .exactOptional(),
    folderIdV2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The version 2 ID of the folder where the email is stored, as a 64-bit integer.',
        examples: [null],
      })
      .exactOptional(),
    from: PublicEmailFromDetailsSchema.exactOptional(),
    id: z
      .string()
      .meta({ description: 'The email ID.', examples: [null] })
      .exactOptional(),
    isAb: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the email is part of an A/B test.',
        examples: [null],
      }),
    isPublished: z
      .boolean()
      .meta({
        description: 'Returns the published status of the email. This is read only.',
        examples: [null],
      })
      .exactOptional(),
    isTransactional: z
      .boolean()
      .meta({
        description:
          'Returns whether the email is a transactional email or not. This is read only.',
        examples: [null],
      })
      .exactOptional(),
    jitterSendTime: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether to apply a jitter to the send time.',
        examples: [null],
      })
      .exactOptional(),
    language: z
      .enum([
        'aa',
        'ab',
        'ae',
        'af',
        'af-na',
        'af-za',
        'agq',
        'agq-cm',
        'ak',
        'ak-gh',
        'am',
        'am-et',
        'an',
        'ann',
        'ann-ng',
        'ar',
        'ar-001',
        'ar-ae',
        'ar-bh',
        'ar-dj',
        'ar-dz',
        'ar-eg',
        'ar-eh',
        'ar-er',
        'ar-il',
        'ar-iq',
        'ar-jo',
        'ar-km',
        'ar-kw',
        'ar-lb',
        'ar-ly',
        'ar-ma',
        'ar-mr',
        'ar-om',
        'ar-ps',
        'ar-qa',
        'ar-sa',
        'ar-sd',
        'ar-so',
        'ar-ss',
        'ar-sy',
        'ar-td',
        'ar-tn',
        'ar-ye',
        'as',
        'as-in',
        'asa',
        'asa-tz',
        'ast',
        'ast-es',
        'av',
        'ay',
        'az',
        'az-az',
        'ba',
        'bal',
        'bal-pk',
        'bas',
        'bas-cm',
        'be',
        'be-by',
        'bem',
        'bem-zm',
        'bez',
        'bez-tz',
        'bg',
        'bg-bg',
        'bgc',
        'bgc-in',
        'bho',
        'bho-in',
        'bi',
        'blo',
        'blo-bj',
        'bm',
        'bm-ml',
        'bn',
        'bn-bd',
        'bn-in',
        'bo',
        'bo-cn',
        'bo-in',
        'br',
        'br-fr',
        'brx',
        'brx-in',
        'bs',
        'bs-ba',
        'ca',
        'ca-ad',
        'ca-es',
        'ca-fr',
        'ca-it',
        'ccp',
        'ccp-bd',
        'ccp-in',
        'ce',
        'ce-ru',
        'ceb',
        'ceb-ph',
        'cgg',
        'cgg-ug',
        'ch',
        'chr',
        'chr-us',
        'ckb',
        'ckb-iq',
        'ckb-ir',
        'co',
        'cr',
        'cs',
        'cs-cz',
        'csw',
        'csw-ca',
        'cu',
        'cu-ru',
        'cv',
        'cv-ru',
        'cy',
        'cy-gb',
        'da',
        'da-dk',
        'da-gl',
        'dav',
        'dav-ke',
        'de',
        'de-at',
        'de-be',
        'de-ch',
        'de-de',
        'de-gr',
        'de-it',
        'de-li',
        'de-lu',
        'dje',
        'dje-ne',
        'doi',
        'doi-in',
        'dsb',
        'dsb-de',
        'dua',
        'dua-cm',
        'dv',
        'dyo',
        'dyo-sn',
        'dz',
        'dz-bt',
        'ebu',
        'ebu-ke',
        'ee',
        'ee-gh',
        'ee-tg',
        'el',
        'el-cy',
        'el-gr',
        'en',
        'en-001',
        'en-150',
        'en-ae',
        'en-ag',
        'en-ai',
        'en-as',
        'en-at',
        'en-au',
        'en-bb',
        'en-be',
        'en-bi',
        'en-bm',
        'en-bs',
        'en-bw',
        'en-bz',
        'en-ca',
        'en-cc',
        'en-ch',
        'en-ck',
        'en-cm',
        'en-cn',
        'en-cx',
        'en-cy',
        'en-cz',
        'en-de',
        'en-dg',
        'en-dk',
        'en-dm',
        'en-ee',
        'en-eg',
        'en-er',
        'en-es',
        'en-fi',
        'en-fj',
        'en-fk',
        'en-fm',
        'en-fr',
        'en-gb',
        'en-gd',
        'en-gg',
        'en-gh',
        'en-gi',
        'en-gm',
        'en-gs',
        'en-gu',
        'en-gy',
        'en-hk',
        'en-hu',
        'en-id',
        'en-ie',
        'en-il',
        'en-im',
        'en-in',
        'en-io',
        'en-it',
        'en-je',
        'en-jm',
        'en-ke',
        'en-ki',
        'en-kn',
        'en-ky',
        'en-lc',
        'en-lr',
        'en-ls',
        'en-lu',
        'en-mg',
        'en-mh',
        'en-mo',
        'en-mp',
        'en-ms',
        'en-mt',
        'en-mu',
        'en-mv',
        'en-mw',
        'en-mx',
        'en-my',
        'en-na',
        'en-nf',
        'en-ng',
        'en-nl',
        'en-no',
        'en-nr',
        'en-nu',
        'en-nz',
        'en-pg',
        'en-ph',
        'en-pk',
        'en-pl',
        'en-pn',
        'en-pr',
        'en-pt',
        'en-pw',
        'en-ro',
        'en-rw',
        'en-sb',
        'en-sc',
        'en-sd',
        'en-se',
        'en-sg',
        'en-sh',
        'en-si',
        'en-sk',
        'en-sl',
        'en-ss',
        'en-sx',
        'en-sz',
        'en-tc',
        'en-th',
        'en-tk',
        'en-tn',
        'en-to',
        'en-tt',
        'en-tv',
        'en-tz',
        'en-ug',
        'en-um',
        'en-us',
        'en-vc',
        'en-vg',
        'en-vi',
        'en-vn',
        'en-vu',
        'en-ws',
        'en-za',
        'en-zm',
        'en-zw',
        'eo',
        'eo-001',
        'es',
        'es-419',
        'es-ar',
        'es-bo',
        'es-br',
        'es-bz',
        'es-cl',
        'es-co',
        'es-cr',
        'es-cu',
        'es-do',
        'es-ea',
        'es-ec',
        'es-es',
        'es-gq',
        'es-gt',
        'es-hn',
        'es-ic',
        'es-mx',
        'es-ni',
        'es-pa',
        'es-pe',
        'es-ph',
        'es-pr',
        'es-py',
        'es-sv',
        'es-us',
        'es-uy',
        'es-ve',
        'et',
        'et-ee',
        'eu',
        'eu-es',
        'ewo',
        'ewo-cm',
        'fa',
        'fa-af',
        'fa-ir',
        'ff',
        'ff-bf',
        'ff-cm',
        'ff-gh',
        'ff-gm',
        'ff-gn',
        'ff-gw',
        'ff-lr',
        'ff-mr',
        'ff-ne',
        'ff-ng',
        'ff-sl',
        'ff-sn',
        'fi',
        'fi-fi',
        'fil',
        'fil-ph',
        'fj',
        'fo',
        'fo-dk',
        'fo-fo',
        'fr',
        'fr-be',
        'fr-bf',
        'fr-bi',
        'fr-bj',
        'fr-bl',
        'fr-ca',
        'fr-cd',
        'fr-cf',
        'fr-cg',
        'fr-ch',
        'fr-ci',
        'fr-cm',
        'fr-dj',
        'fr-dz',
        'fr-fr',
        'fr-ga',
        'fr-gf',
        'fr-gn',
        'fr-gp',
        'fr-gq',
        'fr-ht',
        'fr-km',
        'fr-lu',
        'fr-ma',
        'fr-mc',
        'fr-mf',
        'fr-mg',
        'fr-ml',
        'fr-mq',
        'fr-mr',
        'fr-mu',
        'fr-nc',
        'fr-ne',
        'fr-pf',
        'fr-pm',
        'fr-re',
        'fr-rw',
        'fr-sc',
        'fr-sn',
        'fr-sy',
        'fr-td',
        'fr-tg',
        'fr-tn',
        'fr-vu',
        'fr-wf',
        'fr-yt',
        'frr',
        'frr-de',
        'fur',
        'fur-it',
        'fy',
        'fy-nl',
        'ga',
        'ga-gb',
        'ga-ie',
        'gaa',
        'gaa-gh',
        'gd',
        'gd-gb',
        'gl',
        'gl-es',
        'gn',
        'gsw',
        'gsw-ch',
        'gsw-fr',
        'gsw-li',
        'gu',
        'gu-in',
        'guz',
        'guz-ke',
        'gv',
        'gv-im',
        'ha',
        'ha-gh',
        'ha-ne',
        'ha-ng',
        'haw',
        'haw-us',
        'he',
        'he-il',
        'hi',
        'hi-in',
        'hmn',
        'ho',
        'hr',
        'hr-ba',
        'hr-hr',
        'hsb',
        'hsb-de',
        'ht',
        'ht-ht',
        'hu',
        'hu-hu',
        'hy',
        'hy-am',
        'hz',
        'ia',
        'ia-001',
        'id',
        'id-id',
        'ie',
        'ie-ee',
        'ig',
        'ig-ng',
        'ii',
        'ii-cn',
        'ik',
        'io',
        'is',
        'is-is',
        'it',
        'it-ch',
        'it-it',
        'it-sm',
        'it-va',
        'iu',
        'ja',
        'ja-jp',
        'jgo',
        'jgo-cm',
        'jmc',
        'jmc-tz',
        'jv',
        'jv-id',
        'ka',
        'ka-ge',
        'kab',
        'kab-dz',
        'kam',
        'kam-ke',
        'kar',
        'kde',
        'kde-tz',
        'kea',
        'kea-cv',
        'kg',
        'kgp',
        'kgp-br',
        'kh',
        'khq',
        'khq-ml',
        'ki',
        'ki-ke',
        'kj',
        'kk',
        'kk-kz',
        'kkj',
        'kkj-cm',
        'kl',
        'kl-gl',
        'kln',
        'kln-ke',
        'km',
        'km-kh',
        'kn',
        'kn-in',
        'ko',
        'ko-cn',
        'ko-kp',
        'ko-kr',
        'kok',
        'kok-in',
        'kr',
        'ks',
        'ks-in',
        'ksb',
        'ksb-tz',
        'ksf',
        'ksf-cm',
        'ksh',
        'ksh-de',
        'ku',
        'ku-tr',
        'kv',
        'kw',
        'kw-gb',
        'kxv',
        'kxv-in',
        'ky',
        'ky-kg',
        'la',
        'lag',
        'lag-tz',
        'lb',
        'lb-lu',
        'lg',
        'lg-ug',
        'li',
        'lij',
        'lij-it',
        'lkt',
        'lkt-us',
        'lmo',
        'lmo-it',
        'ln',
        'ln-ao',
        'ln-cd',
        'ln-cf',
        'ln-cg',
        'lo',
        'lo-la',
        'lrc',
        'lrc-iq',
        'lrc-ir',
        'lt',
        'lt-lt',
        'lu',
        'lu-cd',
        'luo',
        'luo-ke',
        'luy',
        'luy-ke',
        'lv',
        'lv-lv',
        'mai',
        'mai-in',
        'mas',
        'mas-ke',
        'mas-tz',
        'mdf',
        'mdf-ru',
        'mer',
        'mer-ke',
        'mfe',
        'mfe-mu',
        'mg',
        'mg-mg',
        'mgh',
        'mgh-mz',
        'mgo',
        'mgo-cm',
        'mh',
        'mi',
        'mi-nz',
        'mk',
        'mk-mk',
        'ml',
        'ml-in',
        'mn',
        'mn-mn',
        'mni',
        'mni-in',
        'mr',
        'mr-in',
        'ms',
        'ms-bn',
        'ms-id',
        'ms-my',
        'ms-sg',
        'mt',
        'mt-mt',
        'mua',
        'mua-cm',
        'my',
        'my-mm',
        'mzn',
        'mzn-ir',
        'na',
        'naq',
        'naq-na',
        'nb',
        'nb-no',
        'nb-sj',
        'nd',
        'nd-zw',
        'nds',
        'nds-de',
        'nds-nl',
        'ne',
        'ne-in',
        'ne-np',
        'ng',
        'nl',
        'nl-aw',
        'nl-be',
        'nl-bq',
        'nl-ch',
        'nl-cw',
        'nl-lu',
        'nl-nl',
        'nl-sr',
        'nl-sx',
        'nmg',
        'nmg-cm',
        'nn',
        'nn-no',
        'nnh',
        'nnh-cm',
        'no',
        'no-no',
        'nqo',
        'nqo-gn',
        'nr',
        'nso',
        'nso-za',
        'nus',
        'nus-ss',
        'nv',
        'ny',
        'nyn',
        'nyn-ug',
        'oc',
        'oc-es',
        'oc-fr',
        'oj',
        'om',
        'om-et',
        'om-ke',
        'or',
        'or-in',
        'os',
        'os-ge',
        'os-ru',
        'pa',
        'pa-in',
        'pa-pk',
        'pcm',
        'pcm-ng',
        'pi',
        'pis',
        'pis-sb',
        'pl',
        'pl-pl',
        'prg',
        'prg-001',
        'ps',
        'ps-af',
        'ps-pk',
        'pt',
        'pt-ao',
        'pt-br',
        'pt-ch',
        'pt-cv',
        'pt-gq',
        'pt-gw',
        'pt-lu',
        'pt-mo',
        'pt-mz',
        'pt-pt',
        'pt-st',
        'pt-tl',
        'qu',
        'qu-bo',
        'qu-ec',
        'qu-pe',
        'raj',
        'raj-in',
        'rm',
        'rm-ch',
        'rn',
        'rn-bi',
        'ro',
        'ro-md',
        'ro-ro',
        'rof',
        'rof-tz',
        'ru',
        'ru-by',
        'ru-kg',
        'ru-kz',
        'ru-md',
        'ru-ru',
        'ru-ua',
        'rw',
        'rw-rw',
        'rwk',
        'rwk-tz',
        'sa',
        'sa-in',
        'sah',
        'sah-ru',
        'saq',
        'saq-ke',
        'sat',
        'sat-in',
        'sbp',
        'sbp-tz',
        'sc',
        'sc-it',
        'sd',
        'sd-in',
        'sd-pk',
        'se',
        'se-fi',
        'se-no',
        'se-se',
        'seh',
        'seh-mz',
        'ses',
        'ses-ml',
        'sg',
        'sg-cf',
        'shi',
        'shi-ma',
        'si',
        'si-lk',
        'sk',
        'sk-sk',
        'sl',
        'sl-si',
        'sm',
        'smn',
        'smn-fi',
        'sms',
        'sms-fi',
        'sn',
        'sn-zw',
        'so',
        'so-dj',
        'so-et',
        'so-ke',
        'so-so',
        'sq',
        'sq-al',
        'sq-mk',
        'sq-xk',
        'sr',
        'sr-ba',
        'sr-cs',
        'sr-me',
        'sr-rs',
        'sr-xk',
        'ss',
        'st',
        'st-ls',
        'st-za',
        'su',
        'su-id',
        'sv',
        'sv-ax',
        'sv-fi',
        'sv-se',
        'sw',
        'sw-cd',
        'sw-ke',
        'sw-tz',
        'sw-ug',
        'sy',
        'syr',
        'syr-iq',
        'syr-sy',
        'szl',
        'szl-pl',
        'ta',
        'ta-in',
        'ta-lk',
        'ta-my',
        'ta-sg',
        'te',
        'te-in',
        'teo',
        'teo-ke',
        'teo-ug',
        'tg',
        'tg-tj',
        'th',
        'th-th',
        'ti',
        'ti-er',
        'ti-et',
        'tk',
        'tk-tm',
        'tl',
        'tn',
        'tn-bw',
        'tn-za',
        'to',
        'to-to',
        'tok',
        'tok-001',
        'tr',
        'tr-cy',
        'tr-tr',
        'ts',
        'tt',
        'tt-ru',
        'tw',
        'twq',
        'twq-ne',
        'ty',
        'tzm',
        'tzm-ma',
        'ug',
        'ug-cn',
        'uk',
        'uk-ua',
        'ur',
        'ur-in',
        'ur-pk',
        'uz',
        'uz-af',
        'uz-uz',
        'vai',
        'vai-lr',
        've',
        'vec',
        'vec-it',
        'vi',
        'vi-vn',
        'vmw',
        'vmw-mz',
        'vo',
        'vo-001',
        'vun',
        'vun-tz',
        'wa',
        'wae',
        'wae-ch',
        'wo',
        'wo-sn',
        'xh',
        'xh-za',
        'xnr',
        'xnr-in',
        'xog',
        'xog-ug',
        'yav',
        'yav-cm',
        'yi',
        'yi-001',
        'yi-ua',
        'yo',
        'yo-bj',
        'yo-ng',
        'yrl',
        'yrl-br',
        'yrl-co',
        'yrl-ve',
        'yue',
        'yue-cn',
        'yue-hk',
        'yue-mo',
        'za',
        'za-cn',
        'zgh',
        'zgh-ma',
        'zh',
        'zh-cn',
        'zh-hans',
        'zh-hant',
        'zh-hk',
        'zh-mo',
        'zh-my',
        'zh-sg',
        'zh-tw',
        'zu',
        'zu-za',
      ])
      .meta({
        description:
          'The language code of the email, following ISO 639-1 and ISO 3166-1 standards.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the email, as displayed on the email dashboard.',
        examples: [null],
      })
      .exactOptional(),
    previewKey: z
      .string()
      .meta({ description: 'The preview key for the email.', examples: [null] })
      .exactOptional(),
    primaryEmailCampaignId: z
      .string()
      .meta({
        description: 'The primary email campaign ID associated with the email.',
        examples: [null],
      })
      .exactOptional(),
    publishDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the email is scheduled for, in ISO8601 representation. This is only used in local time or scheduled emails.',
        examples: [null],
      })
      .exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time the email was published at, in ISO8601 representation.',
        examples: [null],
      })
      .exactOptional(),
    publishedByEmail: z
      .string()
      .meta({ description: 'Email of the user who published/sent the email.', examples: [null] })
      .exactOptional(),
    publishedById: z
      .string()
      .meta({ description: 'The ID of the user who published the email.', examples: [null] })
      .exactOptional(),
    publishedByName: z
      .string()
      .meta({ description: 'Name of the user who published the email.', examples: [null] })
      .exactOptional(),
    rssData: PublicRssEmailDetailsSchema.exactOptional(),
    sendOnPublish: z
      .boolean()
      .meta({
        description: 'Determines whether the email will be sent immediately on publish.',
        examples: [null],
      })
      .exactOptional(),
    state: z
      .enum([
        'AGENT_GENERATED',
        'AUTOMATED',
        'AUTOMATED_AB',
        'AUTOMATED_AB_VARIANT',
        'AUTOMATED_DRAFT',
        'AUTOMATED_DRAFT_AB',
        'AUTOMATED_DRAFT_ABVARIANT',
        'AUTOMATED_FOR_FORM',
        'AUTOMATED_FOR_FORM_BUFFER',
        'AUTOMATED_FOR_FORM_DRAFT',
        'AUTOMATED_FOR_FORM_LEGACY',
        'AUTOMATED_LOSER_ABVARIANT',
        'AUTOMATED_SENDING',
        'BLOG_EMAIL_DRAFT',
        'BLOG_EMAIL_PUBLISHED',
        'DRAFT',
        'DRAFT_AB',
        'DRAFT_AB_VARIANT',
        'ERROR',
        'LOSER_AB_VARIANT',
        'PAGE_STUB',
        'PRE_PROCESSING',
        'PROCESSING',
        'PUBLISHED',
        'PUBLISHED_AB',
        'PUBLISHED_AB_VARIANT',
        'PUBLISHED_OR_SCHEDULED',
        'RSS_TO_EMAIL_DRAFT',
        'RSS_TO_EMAIL_PUBLISHED',
        'SCHEDULED',
        'SCHEDULED_AB',
        'SCHEDULED_OR_PUBLISHED',
      ])
      .meta({ description: 'The email state.', examples: [null] })
      .exactOptional(),
    stats: EmailStatisticsDataSchema.exactOptional(),
    subcategory: z
      .string()
      .meta({ description: 'The email subcategory.', examples: [null] })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'The subject of the email.', examples: [null] })
      .exactOptional(),
    subscriptionDetails: PublicEmailSubscriptionDetailsSchema.exactOptional(),
    teamsWithAccess: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'An array of team IDs who have access to the email.', examples: [null] })
      .exactOptional(),
    testing: PublicEmailTestingDetailsSchema.exactOptional(),
    to: PublicEmailToDetailsSchema.exactOptional(),
    type: z
      .enum([
        'AB_EMAIL',
        'AUTOMATED_AB_EMAIL',
        'AUTOMATED_EMAIL',
        'BATCH_EMAIL',
        'BLOG_EMAIL',
        'BLOG_EMAIL_CHILD',
        'FEEDBACK_CES_EMAIL',
        'FEEDBACK_CUSTOM_EMAIL',
        'FEEDBACK_CUSTOM_SURVEY_EMAIL',
        'FEEDBACK_NPS_EMAIL',
        'FOLLOWUP_EMAIL',
        'LEADFLOW_EMAIL',
        'LOCALTIME_EMAIL',
        'MANAGE_PREFERENCES_EMAIL',
        'MARKETING_SINGLE_SEND_API',
        'MEMBERSHIP_EMAIL_VERIFICATION_EMAIL',
        'MEMBERSHIP_FOLLOW_UP_EMAIL',
        'MEMBERSHIP_OTP_LOGIN_EMAIL',
        'MEMBERSHIP_PASSWORD_RESET_EMAIL',
        'MEMBERSHIP_PASSWORD_SAVED_EMAIL',
        'MEMBERSHIP_PASSWORDLESS_AUTH_EMAIL',
        'MEMBERSHIP_REGISTRATION_EMAIL',
        'MEMBERSHIP_REGISTRATION_FOLLOW_UP_EMAIL',
        'MEMBERSHIP_VERIFICATION_EMAIL',
        'OPTIN_EMAIL',
        'OPTIN_FOLLOWUP_EMAIL',
        'RESUBSCRIBE_EMAIL',
        'RSS_EMAIL',
        'RSS_EMAIL_CHILD',
        'SINGLE_SEND_API',
        'SMTP_TOKEN',
        'TICKET_EMAIL',
      ])
      .meta({
        description:
          'The email type, this is derived from other properties on the email such as subcategory.',
        examples: [null],
      })
      .exactOptional(),
    unpublishedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the email was unpublished, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time of the last update to the email, in ISO8601 representation.',
        examples: [null],
      })
      .exactOptional(),
    updatedById: z
      .string()
      .meta({ description: 'The id of the user who last updated the email.', examples: [null] })
      .exactOptional(),
    usersWithAccess: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'An array of user IDs who have access to the email.', examples: [null] })
      .exactOptional(),
    webversion: PublicWebversionDetailsSchema.exactOptional(),
    workflowNames: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'Names of workflows in which the email is used within a "send email" action.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicEmail = z.infer<typeof PublicEmailSchema>

export const CollectionResponseWithTotalPublicEmailSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicEmailSchema)
      .meta({
        description:
          'An array containing the public email objects retrieved in the current page of results.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'An integer representing the total number of public emails available.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPublicEmail = z.infer<
  typeof CollectionResponseWithTotalPublicEmailSchema
>

export const VersionUserSchema = z
  .object({
    email: z.string().meta({ description: 'Email address of the user.', examples: [null] }),
    fullName: z
      .string()
      .meta({ description: 'First and last name of the user.', examples: [null] }),
    id: z.string().meta({ description: 'ID of the user.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type VersionUser = z.infer<typeof VersionUserSchema>

export const VersionPublicEmailSchema = z
  .object({
    id: z.string().meta({ description: 'ID of this marketing email version.', examples: [null] }),
    object: PublicEmailSchema,
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time of the last update to the email, in ISO8601 representation.',
        examples: [null],
      }),
    user: VersionUserSchema,
  })
  .meta({ examples: [null] })

export type VersionPublicEmail = z.infer<typeof VersionPublicEmailSchema>

export const CollectionResponseWithTotalPublicEmailVersionSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(VersionPublicEmailSchema)
      .meta({
        description:
          'An array of email version objects, each conforming to the VersionPublicEmail schema.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'An integer representing the total number of email version results available.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPublicEmailVersion = z.infer<
  typeof CollectionResponseWithTotalPublicEmailVersionSchema
>

export const EmailCloneRequestVNextSchema = z
  .object({
    cloneName: z
      .string()
      .meta({ description: 'The name to assign to the cloned email.', examples: [null] })
      .exactOptional(),
    id: z.string().meta({ description: 'The email ID.', examples: [null] }),
    language: z
      .string()
      .meta({
        description: "The language code for the cloned email, such as 'en' for English.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type EmailCloneRequestVNext = z.infer<typeof EmailCloneRequestVNextSchema>

export const EmailCreateRequestSchema = z
  .object({
    activeDomain: z
      .string()
      .meta({ description: 'The active domain of the email.', examples: [null] })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Determines if the email is archived or not.', examples: [null] })
      .exactOptional(),
    businessUnitId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the business unit associated with the email.',
        examples: [null],
      })
      .exactOptional(),
    campaign: z
      .string()
      .meta({
        description: 'The ID of the campaign this email is associated to.',
        examples: [null],
      })
      .exactOptional(),
    content: PublicEmailContentSchema.exactOptional(),
    feedbackSurveyId: z
      .string()
      .meta({ description: 'The ID of the feedback survey linked to the email.', examples: [null] })
      .exactOptional(),
    folderIdV2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the folder where the email will be stored.',
        examples: [null],
      })
      .exactOptional(),
    from: PublicEmailFromDetailsSchema.exactOptional(),
    jitterSendTime: z
      .boolean()
      .meta({
        description:
          'Determines whether the email send time should be randomized to avoid sending all emails at the exact same time.',
        examples: [null],
      })
      .exactOptional(),
    language: z
      .enum([
        'aa',
        'ab',
        'ae',
        'af',
        'af-na',
        'af-za',
        'agq',
        'agq-cm',
        'ak',
        'ak-gh',
        'am',
        'am-et',
        'an',
        'ann',
        'ann-ng',
        'ar',
        'ar-001',
        'ar-ae',
        'ar-bh',
        'ar-dj',
        'ar-dz',
        'ar-eg',
        'ar-eh',
        'ar-er',
        'ar-il',
        'ar-iq',
        'ar-jo',
        'ar-km',
        'ar-kw',
        'ar-lb',
        'ar-ly',
        'ar-ma',
        'ar-mr',
        'ar-om',
        'ar-ps',
        'ar-qa',
        'ar-sa',
        'ar-sd',
        'ar-so',
        'ar-ss',
        'ar-sy',
        'ar-td',
        'ar-tn',
        'ar-ye',
        'as',
        'as-in',
        'asa',
        'asa-tz',
        'ast',
        'ast-es',
        'av',
        'ay',
        'az',
        'az-az',
        'ba',
        'bal',
        'bal-pk',
        'bas',
        'bas-cm',
        'be',
        'be-by',
        'bem',
        'bem-zm',
        'bez',
        'bez-tz',
        'bg',
        'bg-bg',
        'bgc',
        'bgc-in',
        'bho',
        'bho-in',
        'bi',
        'blo',
        'blo-bj',
        'bm',
        'bm-ml',
        'bn',
        'bn-bd',
        'bn-in',
        'bo',
        'bo-cn',
        'bo-in',
        'br',
        'br-fr',
        'brx',
        'brx-in',
        'bs',
        'bs-ba',
        'ca',
        'ca-ad',
        'ca-es',
        'ca-fr',
        'ca-it',
        'ccp',
        'ccp-bd',
        'ccp-in',
        'ce',
        'ce-ru',
        'ceb',
        'ceb-ph',
        'cgg',
        'cgg-ug',
        'ch',
        'chr',
        'chr-us',
        'ckb',
        'ckb-iq',
        'ckb-ir',
        'co',
        'cr',
        'cs',
        'cs-cz',
        'csw',
        'csw-ca',
        'cu',
        'cu-ru',
        'cv',
        'cv-ru',
        'cy',
        'cy-gb',
        'da',
        'da-dk',
        'da-gl',
        'dav',
        'dav-ke',
        'de',
        'de-at',
        'de-be',
        'de-ch',
        'de-de',
        'de-gr',
        'de-it',
        'de-li',
        'de-lu',
        'dje',
        'dje-ne',
        'doi',
        'doi-in',
        'dsb',
        'dsb-de',
        'dua',
        'dua-cm',
        'dv',
        'dyo',
        'dyo-sn',
        'dz',
        'dz-bt',
        'ebu',
        'ebu-ke',
        'ee',
        'ee-gh',
        'ee-tg',
        'el',
        'el-cy',
        'el-gr',
        'en',
        'en-001',
        'en-150',
        'en-ae',
        'en-ag',
        'en-ai',
        'en-as',
        'en-at',
        'en-au',
        'en-bb',
        'en-be',
        'en-bi',
        'en-bm',
        'en-bs',
        'en-bw',
        'en-bz',
        'en-ca',
        'en-cc',
        'en-ch',
        'en-ck',
        'en-cm',
        'en-cn',
        'en-cx',
        'en-cy',
        'en-cz',
        'en-de',
        'en-dg',
        'en-dk',
        'en-dm',
        'en-ee',
        'en-eg',
        'en-er',
        'en-es',
        'en-fi',
        'en-fj',
        'en-fk',
        'en-fm',
        'en-fr',
        'en-gb',
        'en-gd',
        'en-gg',
        'en-gh',
        'en-gi',
        'en-gm',
        'en-gs',
        'en-gu',
        'en-gy',
        'en-hk',
        'en-hu',
        'en-id',
        'en-ie',
        'en-il',
        'en-im',
        'en-in',
        'en-io',
        'en-it',
        'en-je',
        'en-jm',
        'en-ke',
        'en-ki',
        'en-kn',
        'en-ky',
        'en-lc',
        'en-lr',
        'en-ls',
        'en-lu',
        'en-mg',
        'en-mh',
        'en-mo',
        'en-mp',
        'en-ms',
        'en-mt',
        'en-mu',
        'en-mv',
        'en-mw',
        'en-mx',
        'en-my',
        'en-na',
        'en-nf',
        'en-ng',
        'en-nl',
        'en-no',
        'en-nr',
        'en-nu',
        'en-nz',
        'en-pg',
        'en-ph',
        'en-pk',
        'en-pl',
        'en-pn',
        'en-pr',
        'en-pt',
        'en-pw',
        'en-ro',
        'en-rw',
        'en-sb',
        'en-sc',
        'en-sd',
        'en-se',
        'en-sg',
        'en-sh',
        'en-si',
        'en-sk',
        'en-sl',
        'en-ss',
        'en-sx',
        'en-sz',
        'en-tc',
        'en-th',
        'en-tk',
        'en-tn',
        'en-to',
        'en-tt',
        'en-tv',
        'en-tz',
        'en-ug',
        'en-um',
        'en-us',
        'en-vc',
        'en-vg',
        'en-vi',
        'en-vn',
        'en-vu',
        'en-ws',
        'en-za',
        'en-zm',
        'en-zw',
        'eo',
        'eo-001',
        'es',
        'es-419',
        'es-ar',
        'es-bo',
        'es-br',
        'es-bz',
        'es-cl',
        'es-co',
        'es-cr',
        'es-cu',
        'es-do',
        'es-ea',
        'es-ec',
        'es-es',
        'es-gq',
        'es-gt',
        'es-hn',
        'es-ic',
        'es-mx',
        'es-ni',
        'es-pa',
        'es-pe',
        'es-ph',
        'es-pr',
        'es-py',
        'es-sv',
        'es-us',
        'es-uy',
        'es-ve',
        'et',
        'et-ee',
        'eu',
        'eu-es',
        'ewo',
        'ewo-cm',
        'fa',
        'fa-af',
        'fa-ir',
        'ff',
        'ff-bf',
        'ff-cm',
        'ff-gh',
        'ff-gm',
        'ff-gn',
        'ff-gw',
        'ff-lr',
        'ff-mr',
        'ff-ne',
        'ff-ng',
        'ff-sl',
        'ff-sn',
        'fi',
        'fi-fi',
        'fil',
        'fil-ph',
        'fj',
        'fo',
        'fo-dk',
        'fo-fo',
        'fr',
        'fr-be',
        'fr-bf',
        'fr-bi',
        'fr-bj',
        'fr-bl',
        'fr-ca',
        'fr-cd',
        'fr-cf',
        'fr-cg',
        'fr-ch',
        'fr-ci',
        'fr-cm',
        'fr-dj',
        'fr-dz',
        'fr-fr',
        'fr-ga',
        'fr-gf',
        'fr-gn',
        'fr-gp',
        'fr-gq',
        'fr-ht',
        'fr-km',
        'fr-lu',
        'fr-ma',
        'fr-mc',
        'fr-mf',
        'fr-mg',
        'fr-ml',
        'fr-mq',
        'fr-mr',
        'fr-mu',
        'fr-nc',
        'fr-ne',
        'fr-pf',
        'fr-pm',
        'fr-re',
        'fr-rw',
        'fr-sc',
        'fr-sn',
        'fr-sy',
        'fr-td',
        'fr-tg',
        'fr-tn',
        'fr-vu',
        'fr-wf',
        'fr-yt',
        'frr',
        'frr-de',
        'fur',
        'fur-it',
        'fy',
        'fy-nl',
        'ga',
        'ga-gb',
        'ga-ie',
        'gaa',
        'gaa-gh',
        'gd',
        'gd-gb',
        'gl',
        'gl-es',
        'gn',
        'gsw',
        'gsw-ch',
        'gsw-fr',
        'gsw-li',
        'gu',
        'gu-in',
        'guz',
        'guz-ke',
        'gv',
        'gv-im',
        'ha',
        'ha-gh',
        'ha-ne',
        'ha-ng',
        'haw',
        'haw-us',
        'he',
        'he-il',
        'hi',
        'hi-in',
        'hmn',
        'ho',
        'hr',
        'hr-ba',
        'hr-hr',
        'hsb',
        'hsb-de',
        'ht',
        'ht-ht',
        'hu',
        'hu-hu',
        'hy',
        'hy-am',
        'hz',
        'ia',
        'ia-001',
        'id',
        'id-id',
        'ie',
        'ie-ee',
        'ig',
        'ig-ng',
        'ii',
        'ii-cn',
        'ik',
        'io',
        'is',
        'is-is',
        'it',
        'it-ch',
        'it-it',
        'it-sm',
        'it-va',
        'iu',
        'ja',
        'ja-jp',
        'jgo',
        'jgo-cm',
        'jmc',
        'jmc-tz',
        'jv',
        'jv-id',
        'ka',
        'ka-ge',
        'kab',
        'kab-dz',
        'kam',
        'kam-ke',
        'kar',
        'kde',
        'kde-tz',
        'kea',
        'kea-cv',
        'kg',
        'kgp',
        'kgp-br',
        'kh',
        'khq',
        'khq-ml',
        'ki',
        'ki-ke',
        'kj',
        'kk',
        'kk-kz',
        'kkj',
        'kkj-cm',
        'kl',
        'kl-gl',
        'kln',
        'kln-ke',
        'km',
        'km-kh',
        'kn',
        'kn-in',
        'ko',
        'ko-cn',
        'ko-kp',
        'ko-kr',
        'kok',
        'kok-in',
        'kr',
        'ks',
        'ks-in',
        'ksb',
        'ksb-tz',
        'ksf',
        'ksf-cm',
        'ksh',
        'ksh-de',
        'ku',
        'ku-tr',
        'kv',
        'kw',
        'kw-gb',
        'kxv',
        'kxv-in',
        'ky',
        'ky-kg',
        'la',
        'lag',
        'lag-tz',
        'lb',
        'lb-lu',
        'lg',
        'lg-ug',
        'li',
        'lij',
        'lij-it',
        'lkt',
        'lkt-us',
        'lmo',
        'lmo-it',
        'ln',
        'ln-ao',
        'ln-cd',
        'ln-cf',
        'ln-cg',
        'lo',
        'lo-la',
        'lrc',
        'lrc-iq',
        'lrc-ir',
        'lt',
        'lt-lt',
        'lu',
        'lu-cd',
        'luo',
        'luo-ke',
        'luy',
        'luy-ke',
        'lv',
        'lv-lv',
        'mai',
        'mai-in',
        'mas',
        'mas-ke',
        'mas-tz',
        'mdf',
        'mdf-ru',
        'mer',
        'mer-ke',
        'mfe',
        'mfe-mu',
        'mg',
        'mg-mg',
        'mgh',
        'mgh-mz',
        'mgo',
        'mgo-cm',
        'mh',
        'mi',
        'mi-nz',
        'mk',
        'mk-mk',
        'ml',
        'ml-in',
        'mn',
        'mn-mn',
        'mni',
        'mni-in',
        'mr',
        'mr-in',
        'ms',
        'ms-bn',
        'ms-id',
        'ms-my',
        'ms-sg',
        'mt',
        'mt-mt',
        'mua',
        'mua-cm',
        'my',
        'my-mm',
        'mzn',
        'mzn-ir',
        'na',
        'naq',
        'naq-na',
        'nb',
        'nb-no',
        'nb-sj',
        'nd',
        'nd-zw',
        'nds',
        'nds-de',
        'nds-nl',
        'ne',
        'ne-in',
        'ne-np',
        'ng',
        'nl',
        'nl-aw',
        'nl-be',
        'nl-bq',
        'nl-ch',
        'nl-cw',
        'nl-lu',
        'nl-nl',
        'nl-sr',
        'nl-sx',
        'nmg',
        'nmg-cm',
        'nn',
        'nn-no',
        'nnh',
        'nnh-cm',
        'no',
        'no-no',
        'nqo',
        'nqo-gn',
        'nr',
        'nso',
        'nso-za',
        'nus',
        'nus-ss',
        'nv',
        'ny',
        'nyn',
        'nyn-ug',
        'oc',
        'oc-es',
        'oc-fr',
        'oj',
        'om',
        'om-et',
        'om-ke',
        'or',
        'or-in',
        'os',
        'os-ge',
        'os-ru',
        'pa',
        'pa-in',
        'pa-pk',
        'pcm',
        'pcm-ng',
        'pi',
        'pis',
        'pis-sb',
        'pl',
        'pl-pl',
        'prg',
        'prg-001',
        'ps',
        'ps-af',
        'ps-pk',
        'pt',
        'pt-ao',
        'pt-br',
        'pt-ch',
        'pt-cv',
        'pt-gq',
        'pt-gw',
        'pt-lu',
        'pt-mo',
        'pt-mz',
        'pt-pt',
        'pt-st',
        'pt-tl',
        'qu',
        'qu-bo',
        'qu-ec',
        'qu-pe',
        'raj',
        'raj-in',
        'rm',
        'rm-ch',
        'rn',
        'rn-bi',
        'ro',
        'ro-md',
        'ro-ro',
        'rof',
        'rof-tz',
        'ru',
        'ru-by',
        'ru-kg',
        'ru-kz',
        'ru-md',
        'ru-ru',
        'ru-ua',
        'rw',
        'rw-rw',
        'rwk',
        'rwk-tz',
        'sa',
        'sa-in',
        'sah',
        'sah-ru',
        'saq',
        'saq-ke',
        'sat',
        'sat-in',
        'sbp',
        'sbp-tz',
        'sc',
        'sc-it',
        'sd',
        'sd-in',
        'sd-pk',
        'se',
        'se-fi',
        'se-no',
        'se-se',
        'seh',
        'seh-mz',
        'ses',
        'ses-ml',
        'sg',
        'sg-cf',
        'shi',
        'shi-ma',
        'si',
        'si-lk',
        'sk',
        'sk-sk',
        'sl',
        'sl-si',
        'sm',
        'smn',
        'smn-fi',
        'sms',
        'sms-fi',
        'sn',
        'sn-zw',
        'so',
        'so-dj',
        'so-et',
        'so-ke',
        'so-so',
        'sq',
        'sq-al',
        'sq-mk',
        'sq-xk',
        'sr',
        'sr-ba',
        'sr-cs',
        'sr-me',
        'sr-rs',
        'sr-xk',
        'ss',
        'st',
        'st-ls',
        'st-za',
        'su',
        'su-id',
        'sv',
        'sv-ax',
        'sv-fi',
        'sv-se',
        'sw',
        'sw-cd',
        'sw-ke',
        'sw-tz',
        'sw-ug',
        'sy',
        'syr',
        'syr-iq',
        'syr-sy',
        'szl',
        'szl-pl',
        'ta',
        'ta-in',
        'ta-lk',
        'ta-my',
        'ta-sg',
        'te',
        'te-in',
        'teo',
        'teo-ke',
        'teo-ug',
        'tg',
        'tg-tj',
        'th',
        'th-th',
        'ti',
        'ti-er',
        'ti-et',
        'tk',
        'tk-tm',
        'tl',
        'tn',
        'tn-bw',
        'tn-za',
        'to',
        'to-to',
        'tok',
        'tok-001',
        'tr',
        'tr-cy',
        'tr-tr',
        'ts',
        'tt',
        'tt-ru',
        'tw',
        'twq',
        'twq-ne',
        'ty',
        'tzm',
        'tzm-ma',
        'ug',
        'ug-cn',
        'uk',
        'uk-ua',
        'ur',
        'ur-in',
        'ur-pk',
        'uz',
        'uz-af',
        'uz-uz',
        'vai',
        'vai-lr',
        've',
        'vec',
        'vec-it',
        'vi',
        'vi-vn',
        'vmw',
        'vmw-mz',
        'vo',
        'vo-001',
        'vun',
        'vun-tz',
        'wa',
        'wae',
        'wae-ch',
        'wo',
        'wo-sn',
        'xh',
        'xh-za',
        'xnr',
        'xnr-in',
        'xog',
        'xog-ug',
        'yav',
        'yav-cm',
        'yi',
        'yi-001',
        'yi-ua',
        'yo',
        'yo-bj',
        'yo-ng',
        'yrl',
        'yrl-br',
        'yrl-co',
        'yrl-ve',
        'yue',
        'yue-cn',
        'yue-hk',
        'yue-mo',
        'za',
        'za-cn',
        'zgh',
        'zgh-ma',
        'zh',
        'zh-cn',
        'zh-hans',
        'zh-hant',
        'zh-hk',
        'zh-mo',
        'zh-my',
        'zh-sg',
        'zh-tw',
        'zu',
        'zu-za',
      ])
      .meta({
        description: "The language code for the email, such as 'en' for English.",
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the email, as displayed on the email dashboard.',
        examples: [null],
      })
      .exactOptional(),
    publishDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the email is scheduled for, in ISO8601 representation. This is only used in local time or scheduled emails.',
        examples: [null],
      })
      .exactOptional(),
    rssData: PublicRssEmailDetailsSchema.exactOptional(),
    sendOnPublish: z
      .boolean()
      .meta({
        description: 'Determines whether the email will be sent immediately on publish.',
        examples: [null],
      })
      .exactOptional(),
    state: z
      .enum([
        'AGENT_GENERATED',
        'AUTOMATED',
        'AUTOMATED_AB',
        'AUTOMATED_AB_VARIANT',
        'AUTOMATED_DRAFT',
        'AUTOMATED_DRAFT_AB',
        'AUTOMATED_DRAFT_ABVARIANT',
        'AUTOMATED_FOR_FORM',
        'AUTOMATED_FOR_FORM_BUFFER',
        'AUTOMATED_FOR_FORM_DRAFT',
        'AUTOMATED_FOR_FORM_LEGACY',
        'AUTOMATED_LOSER_ABVARIANT',
        'AUTOMATED_SENDING',
        'BLOG_EMAIL_DRAFT',
        'BLOG_EMAIL_PUBLISHED',
        'DRAFT',
        'DRAFT_AB',
        'DRAFT_AB_VARIANT',
        'ERROR',
        'LOSER_AB_VARIANT',
        'PAGE_STUB',
        'PRE_PROCESSING',
        'PROCESSING',
        'PUBLISHED',
        'PUBLISHED_AB',
        'PUBLISHED_AB_VARIANT',
        'PUBLISHED_OR_SCHEDULED',
        'RSS_TO_EMAIL_DRAFT',
        'RSS_TO_EMAIL_PUBLISHED',
        'SCHEDULED',
        'SCHEDULED_AB',
        'SCHEDULED_OR_PUBLISHED',
      ])
      .meta({ description: 'The email state.', examples: [null] })
      .exactOptional(),
    subcategory: z
      .enum([
        'ab_loser_variant',
        'ab_loser_variant_site_page',
        'ab_master',
        'ab_master_site_page',
        'ab_variant',
        'ab_variant_site_page',
        'automated',
        'automated_ab_master',
        'automated_ab_variant',
        'automated_for_crm',
        'automated_for_custom_survey',
        'automated_for_deal',
        'automated_for_feedback_ces',
        'automated_for_feedback_custom',
        'automated_for_feedback_nps',
        'automated_for_form',
        'automated_for_form_buffer',
        'automated_for_form_draft',
        'automated_for_form_legacy',
        'automated_for_leadflow',
        'automated_for_ticket',
        'batch',
        'blog_article_instance_layout',
        'blog_article_listing',
        'blog_author_detail',
        'blog_email',
        'blog_email_child',
        'case_study',
        'case_study_instance_layout',
        'case_study_listing',
        'discardable_stub',
        'imported_blog_post',
        'kb_404_page',
        'kb_article_instance_layout',
        'kb_listing',
        'kb_search_results',
        'kb_support_form',
        'landing_page',
        'legacy_blog_post',
        'legacy_page',
        'localtime',
        'manage_preferences_email',
        'marketing_single_send_api',
        'membership_email_verification',
        'membership_follow_up',
        'membership_otp_login',
        'membership_password_reset',
        'membership_password_saved',
        'membership_passwordless_auth',
        'membership_registration',
        'membership_registration_follow_up',
        'membership_verification',
        'normal_blog_post',
        'optin_email',
        'optin_followup_email',
        'page_instance_layout',
        'page_stub',
        'performable_landing_page',
        'performable_landing_page_cutover',
        'podcast_instance_layout',
        'podcast_listing',
        'portal_content',
        'resubscribe_confirmation_email',
        'resubscribe_email',
        'rss_to_email',
        'rss_to_email_child',
        'scp_instance_layout_page',
        'scp_static_page',
        'single_send_api',
        'site_page',
        'smtp_token',
        'staged_page',
        'ticket_closed_kickback_email',
        'ticket_opened_kickback_email',
        'ticket_pipeline_automated',
        'UNKNOWN',
        'unsubscribe_confirmation_email',
        'web_interactive',
      ])
      .meta({ description: 'The email subcategory.', examples: [null] })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'The subject of the email.', examples: [null] })
      .exactOptional(),
    subscriptionDetails: PublicEmailSubscriptionDetailsSchema.exactOptional(),
    testing: PublicEmailTestingDetailsSchema.exactOptional(),
    to: PublicEmailToDetailsSchema.exactOptional(),
    webversion: PublicWebversionDetailsSchema.exactOptional(),
  })
  .meta({ examples: [null] })

export type EmailCreateRequest = z.infer<typeof EmailCreateRequestSchema>

export const EmailUpdateRequestSchema = z
  .object({
    activeDomain: z
      .string()
      .meta({ description: 'The active domain of the email.', examples: [null] })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Determines if the email is archived or not.', examples: [null] })
      .exactOptional(),
    businessUnitId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the business unit associated with the email.',
        examples: [null],
      })
      .exactOptional(),
    campaign: z
      .string()
      .meta({
        description: 'The ID of the campaign this email is associated to.',
        examples: [null],
      })
      .exactOptional(),
    content: PublicEmailContentSchema.exactOptional(),
    folderIdV2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the folder where the email will be stored.',
        examples: [null],
      })
      .exactOptional(),
    from: PublicEmailFromDetailsSchema.exactOptional(),
    jitterSendTime: z
      .boolean()
      .meta({
        description:
          'Determines whether the email send time should be randomized to avoid sending all emails at the exact same time.',
        examples: [null],
      })
      .exactOptional(),
    language: z
      .enum([
        'aa',
        'ab',
        'ae',
        'af',
        'af-na',
        'af-za',
        'agq',
        'agq-cm',
        'ak',
        'ak-gh',
        'am',
        'am-et',
        'an',
        'ann',
        'ann-ng',
        'ar',
        'ar-001',
        'ar-ae',
        'ar-bh',
        'ar-dj',
        'ar-dz',
        'ar-eg',
        'ar-eh',
        'ar-er',
        'ar-il',
        'ar-iq',
        'ar-jo',
        'ar-km',
        'ar-kw',
        'ar-lb',
        'ar-ly',
        'ar-ma',
        'ar-mr',
        'ar-om',
        'ar-ps',
        'ar-qa',
        'ar-sa',
        'ar-sd',
        'ar-so',
        'ar-ss',
        'ar-sy',
        'ar-td',
        'ar-tn',
        'ar-ye',
        'as',
        'as-in',
        'asa',
        'asa-tz',
        'ast',
        'ast-es',
        'av',
        'ay',
        'az',
        'az-az',
        'ba',
        'bal',
        'bal-pk',
        'bas',
        'bas-cm',
        'be',
        'be-by',
        'bem',
        'bem-zm',
        'bez',
        'bez-tz',
        'bg',
        'bg-bg',
        'bgc',
        'bgc-in',
        'bho',
        'bho-in',
        'bi',
        'blo',
        'blo-bj',
        'bm',
        'bm-ml',
        'bn',
        'bn-bd',
        'bn-in',
        'bo',
        'bo-cn',
        'bo-in',
        'br',
        'br-fr',
        'brx',
        'brx-in',
        'bs',
        'bs-ba',
        'ca',
        'ca-ad',
        'ca-es',
        'ca-fr',
        'ca-it',
        'ccp',
        'ccp-bd',
        'ccp-in',
        'ce',
        'ce-ru',
        'ceb',
        'ceb-ph',
        'cgg',
        'cgg-ug',
        'ch',
        'chr',
        'chr-us',
        'ckb',
        'ckb-iq',
        'ckb-ir',
        'co',
        'cr',
        'cs',
        'cs-cz',
        'csw',
        'csw-ca',
        'cu',
        'cu-ru',
        'cv',
        'cv-ru',
        'cy',
        'cy-gb',
        'da',
        'da-dk',
        'da-gl',
        'dav',
        'dav-ke',
        'de',
        'de-at',
        'de-be',
        'de-ch',
        'de-de',
        'de-gr',
        'de-it',
        'de-li',
        'de-lu',
        'dje',
        'dje-ne',
        'doi',
        'doi-in',
        'dsb',
        'dsb-de',
        'dua',
        'dua-cm',
        'dv',
        'dyo',
        'dyo-sn',
        'dz',
        'dz-bt',
        'ebu',
        'ebu-ke',
        'ee',
        'ee-gh',
        'ee-tg',
        'el',
        'el-cy',
        'el-gr',
        'en',
        'en-001',
        'en-150',
        'en-ae',
        'en-ag',
        'en-ai',
        'en-as',
        'en-at',
        'en-au',
        'en-bb',
        'en-be',
        'en-bi',
        'en-bm',
        'en-bs',
        'en-bw',
        'en-bz',
        'en-ca',
        'en-cc',
        'en-ch',
        'en-ck',
        'en-cm',
        'en-cn',
        'en-cx',
        'en-cy',
        'en-cz',
        'en-de',
        'en-dg',
        'en-dk',
        'en-dm',
        'en-ee',
        'en-eg',
        'en-er',
        'en-es',
        'en-fi',
        'en-fj',
        'en-fk',
        'en-fm',
        'en-fr',
        'en-gb',
        'en-gd',
        'en-gg',
        'en-gh',
        'en-gi',
        'en-gm',
        'en-gs',
        'en-gu',
        'en-gy',
        'en-hk',
        'en-hu',
        'en-id',
        'en-ie',
        'en-il',
        'en-im',
        'en-in',
        'en-io',
        'en-it',
        'en-je',
        'en-jm',
        'en-ke',
        'en-ki',
        'en-kn',
        'en-ky',
        'en-lc',
        'en-lr',
        'en-ls',
        'en-lu',
        'en-mg',
        'en-mh',
        'en-mo',
        'en-mp',
        'en-ms',
        'en-mt',
        'en-mu',
        'en-mv',
        'en-mw',
        'en-mx',
        'en-my',
        'en-na',
        'en-nf',
        'en-ng',
        'en-nl',
        'en-no',
        'en-nr',
        'en-nu',
        'en-nz',
        'en-pg',
        'en-ph',
        'en-pk',
        'en-pl',
        'en-pn',
        'en-pr',
        'en-pt',
        'en-pw',
        'en-ro',
        'en-rw',
        'en-sb',
        'en-sc',
        'en-sd',
        'en-se',
        'en-sg',
        'en-sh',
        'en-si',
        'en-sk',
        'en-sl',
        'en-ss',
        'en-sx',
        'en-sz',
        'en-tc',
        'en-th',
        'en-tk',
        'en-tn',
        'en-to',
        'en-tt',
        'en-tv',
        'en-tz',
        'en-ug',
        'en-um',
        'en-us',
        'en-vc',
        'en-vg',
        'en-vi',
        'en-vn',
        'en-vu',
        'en-ws',
        'en-za',
        'en-zm',
        'en-zw',
        'eo',
        'eo-001',
        'es',
        'es-419',
        'es-ar',
        'es-bo',
        'es-br',
        'es-bz',
        'es-cl',
        'es-co',
        'es-cr',
        'es-cu',
        'es-do',
        'es-ea',
        'es-ec',
        'es-es',
        'es-gq',
        'es-gt',
        'es-hn',
        'es-ic',
        'es-mx',
        'es-ni',
        'es-pa',
        'es-pe',
        'es-ph',
        'es-pr',
        'es-py',
        'es-sv',
        'es-us',
        'es-uy',
        'es-ve',
        'et',
        'et-ee',
        'eu',
        'eu-es',
        'ewo',
        'ewo-cm',
        'fa',
        'fa-af',
        'fa-ir',
        'ff',
        'ff-bf',
        'ff-cm',
        'ff-gh',
        'ff-gm',
        'ff-gn',
        'ff-gw',
        'ff-lr',
        'ff-mr',
        'ff-ne',
        'ff-ng',
        'ff-sl',
        'ff-sn',
        'fi',
        'fi-fi',
        'fil',
        'fil-ph',
        'fj',
        'fo',
        'fo-dk',
        'fo-fo',
        'fr',
        'fr-be',
        'fr-bf',
        'fr-bi',
        'fr-bj',
        'fr-bl',
        'fr-ca',
        'fr-cd',
        'fr-cf',
        'fr-cg',
        'fr-ch',
        'fr-ci',
        'fr-cm',
        'fr-dj',
        'fr-dz',
        'fr-fr',
        'fr-ga',
        'fr-gf',
        'fr-gn',
        'fr-gp',
        'fr-gq',
        'fr-ht',
        'fr-km',
        'fr-lu',
        'fr-ma',
        'fr-mc',
        'fr-mf',
        'fr-mg',
        'fr-ml',
        'fr-mq',
        'fr-mr',
        'fr-mu',
        'fr-nc',
        'fr-ne',
        'fr-pf',
        'fr-pm',
        'fr-re',
        'fr-rw',
        'fr-sc',
        'fr-sn',
        'fr-sy',
        'fr-td',
        'fr-tg',
        'fr-tn',
        'fr-vu',
        'fr-wf',
        'fr-yt',
        'frr',
        'frr-de',
        'fur',
        'fur-it',
        'fy',
        'fy-nl',
        'ga',
        'ga-gb',
        'ga-ie',
        'gaa',
        'gaa-gh',
        'gd',
        'gd-gb',
        'gl',
        'gl-es',
        'gn',
        'gsw',
        'gsw-ch',
        'gsw-fr',
        'gsw-li',
        'gu',
        'gu-in',
        'guz',
        'guz-ke',
        'gv',
        'gv-im',
        'ha',
        'ha-gh',
        'ha-ne',
        'ha-ng',
        'haw',
        'haw-us',
        'he',
        'he-il',
        'hi',
        'hi-in',
        'hmn',
        'ho',
        'hr',
        'hr-ba',
        'hr-hr',
        'hsb',
        'hsb-de',
        'ht',
        'ht-ht',
        'hu',
        'hu-hu',
        'hy',
        'hy-am',
        'hz',
        'ia',
        'ia-001',
        'id',
        'id-id',
        'ie',
        'ie-ee',
        'ig',
        'ig-ng',
        'ii',
        'ii-cn',
        'ik',
        'io',
        'is',
        'is-is',
        'it',
        'it-ch',
        'it-it',
        'it-sm',
        'it-va',
        'iu',
        'ja',
        'ja-jp',
        'jgo',
        'jgo-cm',
        'jmc',
        'jmc-tz',
        'jv',
        'jv-id',
        'ka',
        'ka-ge',
        'kab',
        'kab-dz',
        'kam',
        'kam-ke',
        'kar',
        'kde',
        'kde-tz',
        'kea',
        'kea-cv',
        'kg',
        'kgp',
        'kgp-br',
        'kh',
        'khq',
        'khq-ml',
        'ki',
        'ki-ke',
        'kj',
        'kk',
        'kk-kz',
        'kkj',
        'kkj-cm',
        'kl',
        'kl-gl',
        'kln',
        'kln-ke',
        'km',
        'km-kh',
        'kn',
        'kn-in',
        'ko',
        'ko-cn',
        'ko-kp',
        'ko-kr',
        'kok',
        'kok-in',
        'kr',
        'ks',
        'ks-in',
        'ksb',
        'ksb-tz',
        'ksf',
        'ksf-cm',
        'ksh',
        'ksh-de',
        'ku',
        'ku-tr',
        'kv',
        'kw',
        'kw-gb',
        'kxv',
        'kxv-in',
        'ky',
        'ky-kg',
        'la',
        'lag',
        'lag-tz',
        'lb',
        'lb-lu',
        'lg',
        'lg-ug',
        'li',
        'lij',
        'lij-it',
        'lkt',
        'lkt-us',
        'lmo',
        'lmo-it',
        'ln',
        'ln-ao',
        'ln-cd',
        'ln-cf',
        'ln-cg',
        'lo',
        'lo-la',
        'lrc',
        'lrc-iq',
        'lrc-ir',
        'lt',
        'lt-lt',
        'lu',
        'lu-cd',
        'luo',
        'luo-ke',
        'luy',
        'luy-ke',
        'lv',
        'lv-lv',
        'mai',
        'mai-in',
        'mas',
        'mas-ke',
        'mas-tz',
        'mdf',
        'mdf-ru',
        'mer',
        'mer-ke',
        'mfe',
        'mfe-mu',
        'mg',
        'mg-mg',
        'mgh',
        'mgh-mz',
        'mgo',
        'mgo-cm',
        'mh',
        'mi',
        'mi-nz',
        'mk',
        'mk-mk',
        'ml',
        'ml-in',
        'mn',
        'mn-mn',
        'mni',
        'mni-in',
        'mr',
        'mr-in',
        'ms',
        'ms-bn',
        'ms-id',
        'ms-my',
        'ms-sg',
        'mt',
        'mt-mt',
        'mua',
        'mua-cm',
        'my',
        'my-mm',
        'mzn',
        'mzn-ir',
        'na',
        'naq',
        'naq-na',
        'nb',
        'nb-no',
        'nb-sj',
        'nd',
        'nd-zw',
        'nds',
        'nds-de',
        'nds-nl',
        'ne',
        'ne-in',
        'ne-np',
        'ng',
        'nl',
        'nl-aw',
        'nl-be',
        'nl-bq',
        'nl-ch',
        'nl-cw',
        'nl-lu',
        'nl-nl',
        'nl-sr',
        'nl-sx',
        'nmg',
        'nmg-cm',
        'nn',
        'nn-no',
        'nnh',
        'nnh-cm',
        'no',
        'no-no',
        'nqo',
        'nqo-gn',
        'nr',
        'nso',
        'nso-za',
        'nus',
        'nus-ss',
        'nv',
        'ny',
        'nyn',
        'nyn-ug',
        'oc',
        'oc-es',
        'oc-fr',
        'oj',
        'om',
        'om-et',
        'om-ke',
        'or',
        'or-in',
        'os',
        'os-ge',
        'os-ru',
        'pa',
        'pa-in',
        'pa-pk',
        'pcm',
        'pcm-ng',
        'pi',
        'pis',
        'pis-sb',
        'pl',
        'pl-pl',
        'prg',
        'prg-001',
        'ps',
        'ps-af',
        'ps-pk',
        'pt',
        'pt-ao',
        'pt-br',
        'pt-ch',
        'pt-cv',
        'pt-gq',
        'pt-gw',
        'pt-lu',
        'pt-mo',
        'pt-mz',
        'pt-pt',
        'pt-st',
        'pt-tl',
        'qu',
        'qu-bo',
        'qu-ec',
        'qu-pe',
        'raj',
        'raj-in',
        'rm',
        'rm-ch',
        'rn',
        'rn-bi',
        'ro',
        'ro-md',
        'ro-ro',
        'rof',
        'rof-tz',
        'ru',
        'ru-by',
        'ru-kg',
        'ru-kz',
        'ru-md',
        'ru-ru',
        'ru-ua',
        'rw',
        'rw-rw',
        'rwk',
        'rwk-tz',
        'sa',
        'sa-in',
        'sah',
        'sah-ru',
        'saq',
        'saq-ke',
        'sat',
        'sat-in',
        'sbp',
        'sbp-tz',
        'sc',
        'sc-it',
        'sd',
        'sd-in',
        'sd-pk',
        'se',
        'se-fi',
        'se-no',
        'se-se',
        'seh',
        'seh-mz',
        'ses',
        'ses-ml',
        'sg',
        'sg-cf',
        'shi',
        'shi-ma',
        'si',
        'si-lk',
        'sk',
        'sk-sk',
        'sl',
        'sl-si',
        'sm',
        'smn',
        'smn-fi',
        'sms',
        'sms-fi',
        'sn',
        'sn-zw',
        'so',
        'so-dj',
        'so-et',
        'so-ke',
        'so-so',
        'sq',
        'sq-al',
        'sq-mk',
        'sq-xk',
        'sr',
        'sr-ba',
        'sr-cs',
        'sr-me',
        'sr-rs',
        'sr-xk',
        'ss',
        'st',
        'st-ls',
        'st-za',
        'su',
        'su-id',
        'sv',
        'sv-ax',
        'sv-fi',
        'sv-se',
        'sw',
        'sw-cd',
        'sw-ke',
        'sw-tz',
        'sw-ug',
        'sy',
        'syr',
        'syr-iq',
        'syr-sy',
        'szl',
        'szl-pl',
        'ta',
        'ta-in',
        'ta-lk',
        'ta-my',
        'ta-sg',
        'te',
        'te-in',
        'teo',
        'teo-ke',
        'teo-ug',
        'tg',
        'tg-tj',
        'th',
        'th-th',
        'ti',
        'ti-er',
        'ti-et',
        'tk',
        'tk-tm',
        'tl',
        'tn',
        'tn-bw',
        'tn-za',
        'to',
        'to-to',
        'tok',
        'tok-001',
        'tr',
        'tr-cy',
        'tr-tr',
        'ts',
        'tt',
        'tt-ru',
        'tw',
        'twq',
        'twq-ne',
        'ty',
        'tzm',
        'tzm-ma',
        'ug',
        'ug-cn',
        'uk',
        'uk-ua',
        'ur',
        'ur-in',
        'ur-pk',
        'uz',
        'uz-af',
        'uz-uz',
        'vai',
        'vai-lr',
        've',
        'vec',
        'vec-it',
        'vi',
        'vi-vn',
        'vmw',
        'vmw-mz',
        'vo',
        'vo-001',
        'vun',
        'vun-tz',
        'wa',
        'wae',
        'wae-ch',
        'wo',
        'wo-sn',
        'xh',
        'xh-za',
        'xnr',
        'xnr-in',
        'xog',
        'xog-ug',
        'yav',
        'yav-cm',
        'yi',
        'yi-001',
        'yi-ua',
        'yo',
        'yo-bj',
        'yo-ng',
        'yrl',
        'yrl-br',
        'yrl-co',
        'yrl-ve',
        'yue',
        'yue-cn',
        'yue-hk',
        'yue-mo',
        'za',
        'za-cn',
        'zgh',
        'zgh-ma',
        'zh',
        'zh-cn',
        'zh-hans',
        'zh-hant',
        'zh-hk',
        'zh-mo',
        'zh-my',
        'zh-sg',
        'zh-tw',
        'zu',
        'zu-za',
      ])
      .meta({
        description: "The language code for the email, such as 'en' for English.",
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the email, as displayed on the email dashboard.',
        examples: [null],
      })
      .exactOptional(),
    publishDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the email is scheduled for, in ISO8601 representation. This is only used in local time or scheduled emails.',
        examples: [null],
      })
      .exactOptional(),
    rssData: PublicRssEmailDetailsSchema.exactOptional(),
    sendOnPublish: z
      .boolean()
      .meta({
        description: 'Determines whether the email will be sent immediately on publish.',
        examples: [null],
      })
      .exactOptional(),
    state: z
      .enum([
        'AGENT_GENERATED',
        'AUTOMATED',
        'AUTOMATED_AB',
        'AUTOMATED_AB_VARIANT',
        'AUTOMATED_DRAFT',
        'AUTOMATED_DRAFT_AB',
        'AUTOMATED_DRAFT_ABVARIANT',
        'AUTOMATED_FOR_FORM',
        'AUTOMATED_FOR_FORM_BUFFER',
        'AUTOMATED_FOR_FORM_DRAFT',
        'AUTOMATED_FOR_FORM_LEGACY',
        'AUTOMATED_LOSER_ABVARIANT',
        'AUTOMATED_SENDING',
        'BLOG_EMAIL_DRAFT',
        'BLOG_EMAIL_PUBLISHED',
        'DRAFT',
        'DRAFT_AB',
        'DRAFT_AB_VARIANT',
        'ERROR',
        'LOSER_AB_VARIANT',
        'PAGE_STUB',
        'PRE_PROCESSING',
        'PROCESSING',
        'PUBLISHED',
        'PUBLISHED_AB',
        'PUBLISHED_AB_VARIANT',
        'PUBLISHED_OR_SCHEDULED',
        'RSS_TO_EMAIL_DRAFT',
        'RSS_TO_EMAIL_PUBLISHED',
        'SCHEDULED',
        'SCHEDULED_AB',
        'SCHEDULED_OR_PUBLISHED',
      ])
      .meta({ description: 'The email state.', examples: [null] })
      .exactOptional(),
    subcategory: z
      .enum([
        'ab_loser_variant',
        'ab_loser_variant_site_page',
        'ab_master',
        'ab_master_site_page',
        'ab_variant',
        'ab_variant_site_page',
        'automated',
        'automated_ab_master',
        'automated_ab_variant',
        'automated_for_crm',
        'automated_for_custom_survey',
        'automated_for_deal',
        'automated_for_feedback_ces',
        'automated_for_feedback_custom',
        'automated_for_feedback_nps',
        'automated_for_form',
        'automated_for_form_buffer',
        'automated_for_form_draft',
        'automated_for_form_legacy',
        'automated_for_leadflow',
        'automated_for_ticket',
        'batch',
        'blog_article_instance_layout',
        'blog_article_listing',
        'blog_author_detail',
        'blog_email',
        'blog_email_child',
        'case_study',
        'case_study_instance_layout',
        'case_study_listing',
        'discardable_stub',
        'imported_blog_post',
        'kb_404_page',
        'kb_article_instance_layout',
        'kb_listing',
        'kb_search_results',
        'kb_support_form',
        'landing_page',
        'legacy_blog_post',
        'legacy_page',
        'localtime',
        'manage_preferences_email',
        'marketing_single_send_api',
        'membership_email_verification',
        'membership_follow_up',
        'membership_otp_login',
        'membership_password_reset',
        'membership_password_saved',
        'membership_passwordless_auth',
        'membership_registration',
        'membership_registration_follow_up',
        'membership_verification',
        'normal_blog_post',
        'optin_email',
        'optin_followup_email',
        'page_instance_layout',
        'page_stub',
        'performable_landing_page',
        'performable_landing_page_cutover',
        'podcast_instance_layout',
        'podcast_listing',
        'portal_content',
        'resubscribe_confirmation_email',
        'resubscribe_email',
        'rss_to_email',
        'rss_to_email_child',
        'scp_instance_layout_page',
        'scp_static_page',
        'single_send_api',
        'site_page',
        'smtp_token',
        'staged_page',
        'ticket_closed_kickback_email',
        'ticket_opened_kickback_email',
        'ticket_pipeline_automated',
        'UNKNOWN',
        'unsubscribe_confirmation_email',
        'web_interactive',
      ])
      .meta({ description: 'The email subcategory.', examples: [null] })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'The subject of the email.', examples: [null] })
      .exactOptional(),
    subscriptionDetails: PublicEmailSubscriptionDetailsSchema.exactOptional(),
    testing: PublicEmailTestingDetailsSchema.exactOptional(),
    to: PublicEmailToDetailsSchema.exactOptional(),
    webversion: PublicWebversionDetailsSchema.exactOptional(),
  })
  .meta({ examples: [null] })

export type EmailUpdateRequest = z.infer<typeof EmailUpdateRequestSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const PublicEmailVersionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this version of the public email.',
        examples: [null],
      }),
    object: PublicEmailSchema,
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this version of the email was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    user: VersionUserSchema,
  })
  .meta({ examples: [null] })

export type PublicEmailVersion = z.infer<typeof PublicEmailVersionSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        content: '',
        'marketing-email': '',
        'marketing.email.read': '',
        'marketing.email.write': '',
        marketplace_validation: '',
        'transactional-email': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    content: { portal: ['public', 'private'], developer: false },
    'marketing-email': { portal: ['public', 'private'], developer: false },
    'marketing.email.read': { user: ['public', 'private'], developer: false },
    'marketing.email.write': { user: ['public'], developer: false },
    marketplace_validation: { developer: true },
    'transactional-email': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getMarketingEmails202609Handler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    campaign: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    includedProperties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    includeStats: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    isPublished: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    marketingCampaignNames: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    publishedAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    publishedBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    type: z
      .enum([
        'AB_EMAIL',
        'AUTOMATED_AB_EMAIL',
        'AUTOMATED_EMAIL',
        'BATCH_EMAIL',
        'BLOG_EMAIL',
        'BLOG_EMAIL_CHILD',
        'FEEDBACK_CES_EMAIL',
        'FEEDBACK_CUSTOM_EMAIL',
        'FEEDBACK_CUSTOM_SURVEY_EMAIL',
        'FEEDBACK_NPS_EMAIL',
        'FOLLOWUP_EMAIL',
        'LEADFLOW_EMAIL',
        'LOCALTIME_EMAIL',
        'MANAGE_PREFERENCES_EMAIL',
        'MARKETING_SINGLE_SEND_API',
        'MEMBERSHIP_EMAIL_VERIFICATION_EMAIL',
        'MEMBERSHIP_FOLLOW_UP_EMAIL',
        'MEMBERSHIP_OTP_LOGIN_EMAIL',
        'MEMBERSHIP_PASSWORD_RESET_EMAIL',
        'MEMBERSHIP_PASSWORD_SAVED_EMAIL',
        'MEMBERSHIP_PASSWORDLESS_AUTH_EMAIL',
        'MEMBERSHIP_REGISTRATION_EMAIL',
        'MEMBERSHIP_REGISTRATION_FOLLOW_UP_EMAIL',
        'MEMBERSHIP_VERIFICATION_EMAIL',
        'OPTIN_EMAIL',
        'OPTIN_FOLLOWUP_EMAIL',
        'RESUBSCRIBE_EMAIL',
        'RSS_EMAIL',
        'RSS_EMAIL_CHILD',
        'SINGLE_SEND_API',
        'SMTP_TOKEN',
        'TICKET_EMAIL',
      ])
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    variantStats: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    workflowNames: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPublicEmailSchema,
})

export const postMarketingEmails202609Handler = defineHandler({
  json: EmailCreateRequestSchema,
  response: PublicEmailSchema,
})

export const postMarketingEmails202609AbTestCreateVariationHandler = defineHandler({
  json: AbTestCreateRequestVNextSchema,
  response: PublicEmailSchema,
})

export const postMarketingEmails202609CloneHandler = defineHandler({
  json: EmailCloneRequestVNextSchema,
  response: PublicEmailSchema,
})

export const getMarketingEmails202609StatisticsHistogramHandler = defineHandler({
  query: z.object({
    emailIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    endTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    interval: z
      .enum(['DAY', 'HOUR', 'MINUTE', 'MONTH', 'QUARTER', 'QUARTER_HOUR', 'SECOND', 'WEEK', 'YEAR'])
      .meta({ examples: [null] })
      .exactOptional(),
    startTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalEmailStatisticIntervalSchema,
})

export const getMarketingEmails202609StatisticsListHandler = defineHandler({
  query: z.object({
    emailIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    endTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    startTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: AggregateEmailStatisticsSchema,
})

export const getMarketingEmails202609EmailIdHandler = defineHandler({
  param: z.object({ emailId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    includedProperties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    includeStats: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    marketingCampaignNames: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    variantStats: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    workflowNames: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PublicEmailSchema,
})

export const deleteMarketingEmails202609EmailIdHandler = defineHandler({
  param: z.object({ emailId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})

export const patchMarketingEmails202609EmailIdHandler = defineHandler({
  param: z.object({ emailId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: EmailUpdateRequestSchema,
  response: PublicEmailSchema,
})

export const getMarketingEmails202609EmailIdAbTestGetVariationHandler = defineHandler({
  param: z.object({ emailId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    includedProperties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    includeStats: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    marketingCampaignNames: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    variantStats: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    workflowNames: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PublicEmailSchema,
})

export const getMarketingEmails202609EmailIdDraftHandler = defineHandler({
  param: z.object({ emailId: z.string().meta({ examples: [null] }) }),
  response: PublicEmailSchema,
})

export const patchMarketingEmails202609EmailIdDraftHandler = defineHandler({
  param: z.object({ emailId: z.string().meta({ examples: [null] }) }),
  json: EmailUpdateRequestSchema,
  response: PublicEmailSchema,
})

export const postMarketingEmails202609EmailIdDraftResetHandler = defineHandler({
  param: z.object({ emailId: z.string().meta({ examples: [null] }) }),
})

export const postMarketingEmails202609EmailIdPublishHandler = defineHandler({
  param: z.object({ emailId: z.string().meta({ examples: [null] }) }),
})

export const getMarketingEmails202609EmailIdRevisionsHandler = defineHandler({
  param: z.object({ emailId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    before: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPublicEmailVersionSchema,
})

export const getMarketingEmails202609EmailIdRevisionsRevisionIdHandler = defineHandler({
  param: z.object({
    emailId: z.string().meta({ examples: [null] }),
    revisionId: z.string().meta({ examples: [null] }),
  }),
  response: PublicEmailVersionSchema,
})

export const postMarketingEmails202609EmailIdRevisionsRevisionIdRestoreHandler = defineHandler({
  param: z.object({
    emailId: z.string().meta({ examples: [null] }),
    revisionId: z.string().meta({ examples: [null] }),
  }),
})

export const postMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftHandler =
  defineHandler({
    param: z.object({
      emailId: z.string().meta({ examples: [null] }),
      revisionId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    response: PublicEmailSchema,
  })

export const postMarketingEmails202609EmailIdUnpublishHandler = defineHandler({
  param: z.object({ emailId: z.string().meta({ examples: [null] }) }),
})
