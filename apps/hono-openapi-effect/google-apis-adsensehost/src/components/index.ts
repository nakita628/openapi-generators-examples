import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of this account.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#account')),
  ).annotate({ description: 'Kind of resource this is, in this case adsensehost#account.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this account.' })),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Approval status of this account. One of: PENDING, APPROVED, DISABLED.',
    }),
  ),
}).annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(AccountSchema).annotate({
      description: 'The accounts returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#accounts')),
  ).annotate({ description: 'Kind of list this is, in this case adsensehost#accounts.' }),
}).annotate({ identifier: 'Accounts' })

export type Accounts = Schema.Schema.Type<typeof AccountsSchema>

export const AdClientSchema = Schema.Struct({
  arcOptIn: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this ad client is opted in to ARC.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of this ad client.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#adClient')),
  ).annotate({ description: 'Kind of resource this is, in this case adsensehost#adClient.' }),
  productCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
    }),
  ),
  supportsReporting: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this ad client supports being reported on.' }),
  ),
}).annotate({ identifier: 'AdClient' })

export type AdClient = Schema.Schema.Type<typeof AdClientSchema>

export const AdClientsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(AdClientSchema).annotate({
      description: 'The ad clients returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#adClients')),
  ).annotate({ description: 'Kind of list this is, in this case adsensehost#adClients.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
}).annotate({ identifier: 'AdClients' })

export type AdClients = Schema.Schema.Type<typeof AdClientsSchema>

export const AdCodeSchema = Schema.Struct({
  adCode: Schema.optionalKey(Schema.String.annotate({ description: 'The ad code snippet.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#adCode')),
  ).annotate({ description: 'Kind this is, in this case adsensehost#adCode.' }),
}).annotate({ identifier: 'AdCode' })

export type AdCode = Schema.Schema.Type<typeof AdCodeSchema>

export const AdStyleSchema = Schema.Struct({
  colors: Schema.optionalKey(
    Schema.Struct({
      background: Schema.optionalKey(
        Schema.String.annotate({ description: 'The color of the ad background.' }),
      ),
      border: Schema.optionalKey(
        Schema.String.annotate({ description: 'The color of the ad border.' }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({ description: 'The color of the ad text.' }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'The color of the ad title.' }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ description: 'The color of the ad url.' })),
    }).annotate({
      description:
        'The colors included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
    }),
  ),
  corners: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The style of the corners in the ad (deprecated: never populated, ignored).',
    }),
  ),
  font: Schema.optionalKey(
    Schema.Struct({
      family: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The family of the font. Possible values are: ACCOUNT_DEFAULT_FAMILY, ADSENSE_DEFAULT_FAMILY, ARIAL, TIMES and VERDANA.',
        }),
      ),
      size: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The size of the font. Possible values are: ACCOUNT_DEFAULT_SIZE, ADSENSE_DEFAULT_SIZE, SMALL, MEDIUM and LARGE.',
        }),
      ),
    }).annotate({ description: 'The font which is included in the style.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#adStyle')),
  ).annotate({ description: 'Kind this is, in this case adsensehost#adStyle.' }),
}).annotate({ identifier: 'AdStyle' })

export type AdStyle = Schema.Schema.Type<typeof AdStyleSchema>

export const AdUnitSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
    }),
  ),
  contentAdsSettings: Schema.optionalKey(
    Schema.Struct({
      backupOption: Schema.optionalKey(
        Schema.Struct({
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the backup option. Possible values are BLANK, COLOR and URL.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL to use when type is set to URL.' }),
          ),
        }).annotate({
          description: 'The backup option to be used in instances where no ad is available.',
        }),
      ),
      size: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
        }),
      ),
    }).annotate({
      description:
        'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
    }),
  ),
  customStyle: Schema.optionalKey(
    AdStyleSchema.annotate({ description: 'Custom style information specific to this ad unit.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#adUnit')),
  ).annotate({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' }),
  mobileContentAdsSettings: Schema.optionalKey(
    Schema.Struct({
      markupLanguage: Schema.optionalKey(
        Schema.String.annotate({ description: 'The markup language to use for this ad unit.' }),
      ),
      scriptingLanguage: Schema.optionalKey(
        Schema.String.annotate({ description: 'The scripting language to use for this ad unit.' }),
      ),
      size: Schema.optionalKey(Schema.String.annotate({ description: 'Size of this ad unit.' })),
      type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of this ad unit.' })),
    }).annotate({
      description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this ad unit.' })),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
    }),
  ),
}).annotate({ identifier: 'AdUnit' })

export type AdUnit = Schema.Schema.Type<typeof AdUnitSchema>

export const AdUnitsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(AdUnitSchema).annotate({
      description: 'The ad units returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#adUnits')),
  ).annotate({ description: 'Kind of list this is, in this case adsensehost#adUnits.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
}).annotate({ identifier: 'AdUnits' })

export type AdUnits = Schema.Schema.Type<typeof AdUnitsSchema>

export const AssociationSessionSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Hosted account id of the associated publisher after association. Present if status is ACCEPTED.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of this association session.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#associationSession')),
  ).annotate({
    description: 'Kind of resource this is, in this case adsensehost#associationSession.',
  }),
  productCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The products to associate with the user. Options: AFC, AFG, AFV, AFS (deprecated), AFMC (deprecated)',
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Redirect URL of this association session. Used to redirect users into the AdSense association flow.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the completed association, available once the association callback token has been verified. One of ACCEPTED, REJECTED, or ERROR.',
    }),
  ),
  userLocale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The preferred locale of the user themselves when going through the AdSense association flow.',
    }),
  ),
  websiteLocale: Schema.optionalKey(
    Schema.String.annotate({ description: "The locale of the user's hosted website." }),
  ),
  websiteUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL of the user's hosted website." }),
  ),
}).annotate({ identifier: 'AssociationSession' })

export type AssociationSession = Schema.Schema.Type<typeof AssociationSessionSchema>

export const CustomChannelSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code of this custom channel, not necessarily unique across ad clients.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#customChannel')),
  ).annotate({ description: 'Kind of resource this is, in this case adsensehost#customChannel.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this custom channel.' })),
}).annotate({ identifier: 'CustomChannel' })

export type CustomChannel = Schema.Schema.Type<typeof CustomChannelSchema>

export const CustomChannelsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(CustomChannelSchema).annotate({
      description: 'The custom channels returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#customChannels')),
  ).annotate({ description: 'Kind of list this is, in this case adsensehost#customChannels.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
}).annotate({ identifier: 'CustomChannels' })

export type CustomChannels = Schema.Schema.Type<typeof CustomChannelsSchema>

export const ReportSchema = Schema.Struct({
  averages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the header.' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The type of the header; one of DIMENSION, METRIC_TALLY, METRIC_RATIO, or METRIC_CURRENCY.',
          }),
        ),
      }),
    ).annotate({
      description:
        'The header information of the columns requested in the report. This is a list of headers; one for each dimension in the request, followed by one for each metric in the request.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#report')),
  ).annotate({ description: 'Kind this is, in this case adsensehost#report.' }),
  rows: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.String)).annotate({
      description:
        'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
    }),
  ),
  totalMatchedRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
    }),
  ),
  totals: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Any warnings associated with generation of the report.',
    }),
  ),
}).annotate({ identifier: 'Report' })

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const UrlChannelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#urlChannel')),
  ).annotate({ description: 'Kind of resource this is, in this case adsensehost#urlChannel.' }),
  urlPattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
    }),
  ),
}).annotate({ identifier: 'UrlChannel' })

export type UrlChannel = Schema.Schema.Type<typeof UrlChannelSchema>

export const UrlChannelsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(UrlChannelSchema).annotate({
      description: 'The URL channels returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsensehost#urlChannels')),
  ).annotate({ description: 'Kind of list this is, in this case adsensehost#urlChannels.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
}).annotate({ identifier: 'UrlChannels' })

export type UrlChannels = Schema.Schema.Type<typeof UrlChannelsSchema>

export const AltParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['csv', 'json'])))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserIpParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
