import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccountSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of this account.' }).exactOptional(),
    kind: z
      .string()
      .default('adsensehost#account')
      .meta({ description: 'Kind of resource this is, in this case adsensehost#account.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this account.' }).exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Approval status of this account. One of: PENDING, APPROVED, DISABLED.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AccountsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(AccountSchema)
      .meta({ description: 'The accounts returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#accounts')
      .meta({ description: 'Kind of list this is, in this case adsensehost#accounts.' })
      .exactOptional(),
  })
  .meta({ ref: 'Accounts' })

export type Accounts = z.infer<typeof AccountsSchema>

export const AdClientSchema = z
  .object({
    arcOptIn: z
      .boolean()
      .meta({ description: 'Whether this ad client is opted in to ARC.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier of this ad client.' }).exactOptional(),
    kind: z
      .string()
      .default('adsensehost#adClient')
      .meta({ description: 'Kind of resource this is, in this case adsensehost#adClient.' })
      .exactOptional(),
    productCode: z
      .string()
      .meta({
        description:
          "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
      })
      .exactOptional(),
    supportsReporting: z
      .boolean()
      .meta({ description: 'Whether this ad client supports being reported on.' })
      .exactOptional(),
  })
  .meta({ ref: 'AdClient' })

export type AdClient = z.infer<typeof AdClientSchema>

export const AdClientsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(AdClientSchema)
      .meta({ description: 'The ad clients returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#adClients')
      .meta({ description: 'Kind of list this is, in this case adsensehost#adClients.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdClients' })

export type AdClients = z.infer<typeof AdClientsSchema>

export const AdCodeSchema = z
  .object({
    adCode: z.string().meta({ description: 'The ad code snippet.' }).exactOptional(),
    kind: z
      .string()
      .default('adsensehost#adCode')
      .meta({ description: 'Kind this is, in this case adsensehost#adCode.' })
      .exactOptional(),
  })
  .meta({ ref: 'AdCode' })

export type AdCode = z.infer<typeof AdCodeSchema>

export const AdStyleSchema = z
  .object({
    colors: z
      .object({
        background: z
          .string()
          .meta({ description: 'The color of the ad background.' })
          .exactOptional(),
        border: z.string().meta({ description: 'The color of the ad border.' }).exactOptional(),
        text: z.string().meta({ description: 'The color of the ad text.' }).exactOptional(),
        title: z.string().meta({ description: 'The color of the ad title.' }).exactOptional(),
        url: z.string().meta({ description: 'The color of the ad url.' }).exactOptional(),
      })
      .meta({
        description:
          'The colors included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
      })
      .exactOptional(),
    corners: z
      .string()
      .meta({
        description: 'The style of the corners in the ad (deprecated: never populated, ignored).',
      })
      .exactOptional(),
    font: z
      .object({
        family: z
          .string()
          .meta({
            description:
              'The family of the font. Possible values are: ACCOUNT_DEFAULT_FAMILY, ADSENSE_DEFAULT_FAMILY, ARIAL, TIMES and VERDANA.',
          })
          .exactOptional(),
        size: z
          .string()
          .meta({
            description:
              'The size of the font. Possible values are: ACCOUNT_DEFAULT_SIZE, ADSENSE_DEFAULT_SIZE, SMALL, MEDIUM and LARGE.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The font which is included in the style.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#adStyle')
      .meta({ description: 'Kind this is, in this case adsensehost#adStyle.' })
      .exactOptional(),
  })
  .meta({ ref: 'AdStyle' })

export type AdStyle = z.infer<typeof AdStyleSchema>

export const AdUnitSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
      })
      .exactOptional(),
    contentAdsSettings: z
      .object({
        backupOption: z
          .object({
            color: z
              .string()
              .meta({
                description:
                  'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description: 'Type of the backup option. Possible values are BLANK, COLOR and URL.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({ description: 'URL to use when type is set to URL.' })
              .exactOptional(),
          })
          .meta({
            description: 'The backup option to be used in instances where no ad is available.',
          })
          .exactOptional(),
        size: z
          .string()
          .meta({
            description: 'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
      })
      .exactOptional(),
    customStyle: AdStyleSchema.meta({
      description: 'Custom style information specific to this ad unit.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#adUnit')
      .meta({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' })
      .exactOptional(),
    mobileContentAdsSettings: z
      .object({
        markupLanguage: z
          .string()
          .meta({ description: 'The markup language to use for this ad unit.' })
          .exactOptional(),
        scriptingLanguage: z
          .string()
          .meta({ description: 'The scripting language to use for this ad unit.' })
          .exactOptional(),
        size: z.string().meta({ description: 'Size of this ad unit.' }).exactOptional(),
        type: z.string().meta({ description: 'Type of this ad unit.' }).exactOptional(),
      })
      .meta({ description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this ad unit.' }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdUnit' })

export type AdUnit = z.infer<typeof AdUnitSchema>

export const AdUnitsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(AdUnitSchema)
      .meta({ description: 'The ad units returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#adUnits')
      .meta({ description: 'Kind of list this is, in this case adsensehost#adUnits.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdUnits' })

export type AdUnits = z.infer<typeof AdUnitsSchema>

export const AssociationSessionSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Hosted account id of the associated publisher after association. Present if status is ACCEPTED.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Unique identifier of this association session.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#associationSession')
      .meta({
        description: 'Kind of resource this is, in this case adsensehost#associationSession.',
      })
      .exactOptional(),
    productCodes: z
      .array(z.string())
      .meta({
        description:
          'The products to associate with the user. Options: AFC, AFG, AFV, AFS (deprecated), AFMC (deprecated)',
      })
      .exactOptional(),
    redirectUrl: z
      .string()
      .meta({
        description:
          'Redirect URL of this association session. Used to redirect users into the AdSense association flow.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Status of the completed association, available once the association callback token has been verified. One of ACCEPTED, REJECTED, or ERROR.',
      })
      .exactOptional(),
    userLocale: z
      .string()
      .meta({
        description:
          'The preferred locale of the user themselves when going through the AdSense association flow.',
      })
      .exactOptional(),
    websiteLocale: z
      .string()
      .meta({ description: "The locale of the user's hosted website." })
      .exactOptional(),
    websiteUrl: z
      .string()
      .meta({ description: "The URL of the user's hosted website." })
      .exactOptional(),
  })
  .meta({ ref: 'AssociationSession' })

export type AssociationSession = z.infer<typeof AssociationSessionSchema>

export const CustomChannelSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'Code of this custom channel, not necessarily unique across ad clients.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#customChannel')
      .meta({ description: 'Kind of resource this is, in this case adsensehost#customChannel.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
  })
  .meta({ ref: 'CustomChannel' })

export type CustomChannel = z.infer<typeof CustomChannelSchema>

export const CustomChannelsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(CustomChannelSchema)
      .meta({ description: 'The custom channels returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#customChannels')
      .meta({ description: 'Kind of list this is, in this case adsensehost#customChannels.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CustomChannels' })

export type CustomChannels = z.infer<typeof CustomChannelsSchema>

export const ReportSchema = z
  .object({
    averages: z
      .array(z.string())
      .meta({
        description:
          'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
      })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          currency: z
            .string()
            .meta({
              description:
                'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'The type of the header; one of DIMENSION, METRIC_TALLY, METRIC_RATIO, or METRIC_CURRENCY.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The header information of the columns requested in the report. This is a list of headers; one for each dimension in the request, followed by one for each metric in the request.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#report')
      .meta({ description: 'Kind this is, in this case adsensehost#report.' })
      .exactOptional(),
    rows: z
      .array(z.array(z.string()))
      .meta({
        description:
          'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
      })
      .exactOptional(),
    totalMatchedRows: z
      .string()
      .meta({
        description:
          'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
      })
      .exactOptional(),
    totals: z
      .array(z.string())
      .meta({
        description:
          'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
      })
      .exactOptional(),
    warnings: z
      .array(z.string())
      .meta({ description: 'Any warnings associated with generation of the report.' })
      .exactOptional(),
  })
  .meta({ ref: 'Report' })

export type Report = z.infer<typeof ReportSchema>

export const UrlChannelSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#urlChannel')
      .meta({ description: 'Kind of resource this is, in this case adsensehost#urlChannel.' })
      .exactOptional(),
    urlPattern: z
      .string()
      .meta({
        description:
          'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UrlChannel' })

export type UrlChannel = z.infer<typeof UrlChannelSchema>

export const UrlChannelsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(UrlChannelSchema)
      .meta({ description: 'The URL channels returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsensehost#urlChannels')
      .meta({ description: 'Kind of list this is, in this case adsensehost#urlChannels.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UrlChannels' })

export type UrlChannels = z.infer<typeof UrlChannelsSchema>

export const AltParamsSchema = resolver(z.enum(['csv', 'json']))
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UserIpParamsSchema = resolver(z.string())

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/adsensehost':
          'View and manage your AdSense host data and associated accounts',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/adsensehost':
          'View and manage your AdSense host data and associated accounts',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
