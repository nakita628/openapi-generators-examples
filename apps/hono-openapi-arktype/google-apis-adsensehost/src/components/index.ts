import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountSchema = type({
  'id?': type('string').describe('Unique identifier of this account.'),
  'kind?': type('string').describe('Kind of resource this is, in this case adsensehost#account.'),
  'name?': type('string').describe('Name of this account.'),
  'status?': type('string').describe(
    'Approval status of this account. One of: PENDING, APPROVED, DISABLED.',
  ),
}).configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const AccountsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(AccountSchema).array().describe('The accounts returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsensehost#accounts.'),
}).configure({ ref: 'Accounts' })

export type Accounts = typeof AccountsSchema.infer

export const AdClientSchema = type({
  'arcOptIn?': type('boolean').describe('Whether this ad client is opted in to ARC.'),
  'id?': type('string').describe('Unique identifier of this ad client.'),
  'kind?': type('string').describe('Kind of resource this is, in this case adsensehost#adClient.'),
  'productCode?': type('string').describe(
    "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
  ),
  'supportsReporting?': type('boolean').describe(
    'Whether this ad client supports being reported on.',
  ),
}).configure({ ref: 'AdClient' })

export type AdClient = typeof AdClientSchema.infer

export const AdClientsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(AdClientSchema).array().describe('The ad clients returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsensehost#adClients.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
}).configure({ ref: 'AdClients' })

export type AdClients = typeof AdClientsSchema.infer

export const AdCodeSchema = type({
  'adCode?': type('string').describe('The ad code snippet.'),
  'kind?': type('string').describe('Kind this is, in this case adsensehost#adCode.'),
}).configure({ ref: 'AdCode' })

export type AdCode = typeof AdCodeSchema.infer

export const AdStyleSchema = type({
  'colors?': type({
    'background?': type('string').describe('The color of the ad background.'),
    'border?': type('string').describe('The color of the ad border.'),
    'text?': type('string').describe('The color of the ad text.'),
    'title?': type('string').describe('The color of the ad title.'),
    'url?': type('string').describe('The color of the ad url.'),
  }).describe(
    'The colors included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
  ),
  'corners?': type('string').describe(
    'The style of the corners in the ad (deprecated: never populated, ignored).',
  ),
  'font?': type({
    'family?': type('string').describe(
      'The family of the font. Possible values are: ACCOUNT_DEFAULT_FAMILY, ADSENSE_DEFAULT_FAMILY, ARIAL, TIMES and VERDANA.',
    ),
    'size?': type('string').describe(
      'The size of the font. Possible values are: ACCOUNT_DEFAULT_SIZE, ADSENSE_DEFAULT_SIZE, SMALL, MEDIUM and LARGE.',
    ),
  }).describe('The font which is included in the style.'),
  'kind?': type('string').describe('Kind this is, in this case adsensehost#adStyle.'),
}).configure({ ref: 'AdStyle' })

export type AdStyle = typeof AdStyleSchema.infer

export const AdUnitSchema = type({
  'code?': type('string').describe(
    'Identity code of this ad unit, not necessarily unique across ad clients.',
  ),
  'contentAdsSettings?': type({
    'backupOption?': type({
      'color?': type('string').describe(
        'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
      ),
      'type?': type('string').describe(
        'Type of the backup option. Possible values are BLANK, COLOR and URL.',
      ),
      'url?': type('string').describe('URL to use when type is set to URL.'),
    }).describe('The backup option to be used in instances where no ad is available.'),
    'size?': type('string').describe(
      'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
    ),
    'type?': type('string').describe(
      'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
    ),
  }).describe(
    'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
  ),
  'customStyle?': AdStyleSchema.describe('Custom style information specific to this ad unit.'),
  'id?': type('string').describe(
    'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
  ),
  'kind?': type('string').describe('Kind of resource this is, in this case adsensehost#adUnit.'),
  'mobileContentAdsSettings?': type({
    'markupLanguage?': type('string').describe('The markup language to use for this ad unit.'),
    'scriptingLanguage?': type('string').describe(
      'The scripting language to use for this ad unit.',
    ),
    'size?': type('string').describe('Size of this ad unit.'),
    'type?': type('string').describe('Type of this ad unit.'),
  }).describe('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
  'name?': type('string').describe('Name of this ad unit.'),
  'status?': type('string').describe(
    'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
  ),
}).configure({ ref: 'AdUnit' })

export type AdUnit = typeof AdUnitSchema.infer

export const AdUnitsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(AdUnitSchema).array().describe('The ad units returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsensehost#adUnits.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
}).configure({ ref: 'AdUnits' })

export type AdUnits = typeof AdUnitsSchema.infer

export const AssociationSessionSchema = type({
  'accountId?': type('string').describe(
    'Hosted account id of the associated publisher after association. Present if status is ACCEPTED.',
  ),
  'id?': type('string').describe('Unique identifier of this association session.'),
  'kind?': type('string').describe(
    'Kind of resource this is, in this case adsensehost#associationSession.',
  ),
  'productCodes?': type('string[]').describe(
    'The products to associate with the user. Options: AFC, AFG, AFV, AFS (deprecated), AFMC (deprecated)',
  ),
  'redirectUrl?': type('string').describe(
    'Redirect URL of this association session. Used to redirect users into the AdSense association flow.',
  ),
  'status?': type('string').describe(
    'Status of the completed association, available once the association callback token has been verified. One of ACCEPTED, REJECTED, or ERROR.',
  ),
  'userLocale?': type('string').describe(
    'The preferred locale of the user themselves when going through the AdSense association flow.',
  ),
  'websiteLocale?': type('string').describe("The locale of the user's hosted website."),
  'websiteUrl?': type('string').describe("The URL of the user's hosted website."),
}).configure({ ref: 'AssociationSession' })

export type AssociationSession = typeof AssociationSessionSchema.infer

export const CustomChannelSchema = type({
  'code?': type('string').describe(
    'Code of this custom channel, not necessarily unique across ad clients.',
  ),
  'id?': type('string').describe(
    'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
  ),
  'kind?': type('string').describe(
    'Kind of resource this is, in this case adsensehost#customChannel.',
  ),
  'name?': type('string').describe('Name of this custom channel.'),
}).configure({ ref: 'CustomChannel' })

export type CustomChannel = typeof CustomChannelSchema.infer

export const CustomChannelsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(CustomChannelSchema)
    .array()
    .describe('The custom channels returned in this list response.'),
  'kind?': type('string').describe(
    'Kind of list this is, in this case adsensehost#customChannels.',
  ),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
}).configure({ ref: 'CustomChannels' })

export type CustomChannels = typeof CustomChannelsSchema.infer

export const ReportSchema = type({
  'averages?': type('string[]').describe(
    'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
  ),
  'headers?': type(
    type({
      'currency?': type('string').describe(
        'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
      ),
      'name?': type('string').describe('The name of the header.'),
      'type?': type('string').describe(
        'The type of the header; one of DIMENSION, METRIC_TALLY, METRIC_RATIO, or METRIC_CURRENCY.',
      ),
    }),
  )
    .array()
    .describe(
      'The header information of the columns requested in the report. This is a list of headers; one for each dimension in the request, followed by one for each metric in the request.',
    ),
  'kind?': type('string').describe('Kind this is, in this case adsensehost#report.'),
  'rows?': type('string[][]').describe(
    'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
  ),
  'totalMatchedRows?': type('string').describe(
    'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
  ),
  'totals?': type('string[]').describe(
    'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
  ),
  'warnings?': type('string[]').describe('Any warnings associated with generation of the report.'),
}).configure({ ref: 'Report' })

export type Report = typeof ReportSchema.infer

export const UrlChannelSchema = type({
  'id?': type('string').describe(
    'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
  ),
  'kind?': type('string').describe(
    'Kind of resource this is, in this case adsensehost#urlChannel.',
  ),
  'urlPattern?': type('string').describe(
    'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
  ),
}).configure({ ref: 'UrlChannel' })

export type UrlChannel = typeof UrlChannelSchema.infer

export const UrlChannelsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(UrlChannelSchema)
    .array()
    .describe('The URL channels returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsensehost#urlChannels.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
}).configure({ ref: 'UrlChannels' })

export type UrlChannels = typeof UrlChannelsSchema.infer

export const AltParamsSchema = resolver(type("'csv' | 'json'"))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UserIpParamsSchema = resolver(type('string'))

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
