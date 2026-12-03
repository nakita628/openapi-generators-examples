import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('Unique identifier of this account.'))),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#account'),
      v.description('Kind of resource this is, in this case adsensehost#account.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of this account.'))),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description('Approval status of this account. One of: PENDING, APPROVED, DISABLED.'),
      ),
    ),
  }),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountsSchema = v.pipe(
  v.object({
    etag: v.optional(
      v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
    ),
    items: v.optional(
      v.pipe(v.array(AccountSchema), v.description('The accounts returned in this list response.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#accounts'),
      v.description('Kind of list this is, in this case adsensehost#accounts.'),
    ),
  }),
  v.metadata({ ref: 'Accounts' }),
)

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const AdClientSchema = v.pipe(
  v.object({
    arcOptIn: v.optional(
      v.pipe(v.boolean(), v.description('Whether this ad client is opted in to ARC.')),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Unique identifier of this ad client.'))),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#adClient'),
      v.description('Kind of resource this is, in this case adsensehost#adClient.'),
    ),
    productCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
        ),
      ),
    ),
    supportsReporting: v.optional(
      v.pipe(v.boolean(), v.description('Whether this ad client supports being reported on.')),
    ),
  }),
  v.metadata({ ref: 'AdClient' }),
)

export type AdClient = v.InferOutput<typeof AdClientSchema>

export const AdClientsSchema = v.pipe(
  v.object({
    etag: v.optional(
      v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
    ),
    items: v.optional(
      v.pipe(
        v.array(AdClientSchema),
        v.description('The ad clients returned in this list response.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#adClients'),
      v.description('Kind of list this is, in this case adsensehost#adClients.'),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AdClients' }),
)

export type AdClients = v.InferOutput<typeof AdClientsSchema>

export const AdCodeSchema = v.pipe(
  v.object({
    adCode: v.optional(v.pipe(v.string(), v.description('The ad code snippet.'))),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#adCode'),
      v.description('Kind this is, in this case adsensehost#adCode.'),
    ),
  }),
  v.metadata({ ref: 'AdCode' }),
)

export type AdCode = v.InferOutput<typeof AdCodeSchema>

export const AdStyleSchema = v.pipe(
  v.object({
    colors: v.optional(
      v.pipe(
        v.partial(
          v.object({
            background: v.pipe(v.string(), v.description('The color of the ad background.')),
            border: v.pipe(v.string(), v.description('The color of the ad border.')),
            text: v.pipe(v.string(), v.description('The color of the ad text.')),
            title: v.pipe(v.string(), v.description('The color of the ad title.')),
            url: v.pipe(v.string(), v.description('The color of the ad url.')),
          }),
        ),
        v.description(
          'The colors included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
        ),
      ),
    ),
    corners: v.optional(
      v.pipe(
        v.string(),
        v.description('The style of the corners in the ad (deprecated: never populated, ignored).'),
      ),
    ),
    font: v.optional(
      v.pipe(
        v.partial(
          v.object({
            family: v.pipe(
              v.string(),
              v.description(
                'The family of the font. Possible values are: ACCOUNT_DEFAULT_FAMILY, ADSENSE_DEFAULT_FAMILY, ARIAL, TIMES and VERDANA.',
              ),
            ),
            size: v.pipe(
              v.string(),
              v.description(
                'The size of the font. Possible values are: ACCOUNT_DEFAULT_SIZE, ADSENSE_DEFAULT_SIZE, SMALL, MEDIUM and LARGE.',
              ),
            ),
          }),
        ),
        v.description('The font which is included in the style.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#adStyle'),
      v.description('Kind this is, in this case adsensehost#adStyle.'),
    ),
  }),
  v.metadata({ ref: 'AdStyle' }),
)

export type AdStyle = v.InferOutput<typeof AdStyleSchema>

export const AdUnitSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('Identity code of this ad unit, not necessarily unique across ad clients.'),
      ),
    ),
    contentAdsSettings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            backupOption: v.pipe(
              v.partial(
                v.object({
                  color: v.pipe(
                    v.string(),
                    v.description(
                      'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                    ),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                    ),
                  ),
                  url: v.pipe(v.string(), v.description('URL to use when type is set to URL.')),
                }),
              ),
              v.description('The backup option to be used in instances where no ad is available.'),
            ),
            size: v.pipe(
              v.string(),
              v.description(
                'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
              ),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
              ),
            ),
          }),
        ),
        v.description(
          'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
        ),
      ),
    ),
    customStyle: v.optional(
      v.pipe(AdStyleSchema, v.description('Custom style information specific to this ad unit.')),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#adUnit'),
      v.description('Kind of resource this is, in this case adsensehost#adUnit.'),
    ),
    mobileContentAdsSettings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            markupLanguage: v.pipe(
              v.string(),
              v.description('The markup language to use for this ad unit.'),
            ),
            scriptingLanguage: v.pipe(
              v.string(),
              v.description('The scripting language to use for this ad unit.'),
            ),
            size: v.pipe(v.string(), v.description('Size of this ad unit.')),
            type: v.pipe(v.string(), v.description('Type of this ad unit.')),
          }),
        ),
        v.description('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of this ad unit.'))),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AdUnit' }),
)

export type AdUnit = v.InferOutput<typeof AdUnitSchema>

export const AdUnitsSchema = v.pipe(
  v.object({
    etag: v.optional(
      v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
    ),
    items: v.optional(
      v.pipe(v.array(AdUnitSchema), v.description('The ad units returned in this list response.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#adUnits'),
      v.description('Kind of list this is, in this case adsensehost#adUnits.'),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AdUnits' }),
)

export type AdUnits = v.InferOutput<typeof AdUnitsSchema>

export const AssociationSessionSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Hosted account id of the associated publisher after association. Present if status is ACCEPTED.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('Unique identifier of this association session.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#associationSession'),
      v.description('Kind of resource this is, in this case adsensehost#associationSession.'),
    ),
    productCodes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The products to associate with the user. Options: AFC, AFG, AFV, AFS (deprecated), AFMC (deprecated)',
        ),
      ),
    ),
    redirectUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Redirect URL of this association session. Used to redirect users into the AdSense association flow.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Status of the completed association, available once the association callback token has been verified. One of ACCEPTED, REJECTED, or ERROR.',
        ),
      ),
    ),
    userLocale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The preferred locale of the user themselves when going through the AdSense association flow.',
        ),
      ),
    ),
    websiteLocale: v.optional(
      v.pipe(v.string(), v.description("The locale of the user's hosted website.")),
    ),
    websiteUrl: v.optional(
      v.pipe(v.string(), v.description("The URL of the user's hosted website.")),
    ),
  }),
  v.metadata({ ref: 'AssociationSession' }),
)

export type AssociationSession = v.InferOutput<typeof AssociationSessionSchema>

export const CustomChannelSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('Code of this custom channel, not necessarily unique across ad clients.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#customChannel'),
      v.description('Kind of resource this is, in this case adsensehost#customChannel.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of this custom channel.'))),
  }),
  v.metadata({ ref: 'CustomChannel' }),
)

export type CustomChannel = v.InferOutput<typeof CustomChannelSchema>

export const CustomChannelsSchema = v.pipe(
  v.object({
    etag: v.optional(
      v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
    ),
    items: v.optional(
      v.pipe(
        v.array(CustomChannelSchema),
        v.description('The custom channels returned in this list response.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#customChannels'),
      v.description('Kind of list this is, in this case adsensehost#customChannels.'),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CustomChannels' }),
)

export type CustomChannels = v.InferOutput<typeof CustomChannelsSchema>

export const ReportSchema = v.pipe(
  v.object({
    averages: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
        ),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              currency: v.pipe(
                v.string(),
                v.description(
                  'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
                ),
              ),
              name: v.pipe(v.string(), v.description('The name of the header.')),
              type: v.pipe(
                v.string(),
                v.description(
                  'The type of the header; one of DIMENSION, METRIC_TALLY, METRIC_RATIO, or METRIC_CURRENCY.',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'The header information of the columns requested in the report. This is a list of headers; one for each dimension in the request, followed by one for each metric in the request.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#report'),
      v.description('Kind this is, in this case adsensehost#report.'),
    ),
    rows: v.optional(
      v.pipe(
        v.array(v.array(v.string())),
        v.description(
          'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
        ),
      ),
    ),
    totalMatchedRows: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
        ),
      ),
    ),
    totals: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
        ),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Any warnings associated with generation of the report.'),
      ),
    ),
  }),
  v.metadata({ ref: 'Report' }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const UrlChannelSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#urlChannel'),
      v.description('Kind of resource this is, in this case adsensehost#urlChannel.'),
    ),
    urlPattern: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UrlChannel' }),
)

export type UrlChannel = v.InferOutput<typeof UrlChannelSchema>

export const UrlChannelsSchema = v.pipe(
  v.object({
    etag: v.optional(
      v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
    ),
    items: v.optional(
      v.pipe(
        v.array(UrlChannelSchema),
        v.description('The URL channels returned in this list response.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adsensehost#urlChannels'),
      v.description('Kind of list this is, in this case adsensehost#urlChannels.'),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UrlChannels' }),
)

export type UrlChannels = v.InferOutput<typeof UrlChannelsSchema>

export const AltParamsSchema = resolver(v.picklist(['csv', 'json']))
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UserIpParamsSchema = resolver(v.string())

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
