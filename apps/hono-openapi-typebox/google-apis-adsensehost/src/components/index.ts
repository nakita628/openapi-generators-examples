import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const AccountSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of this account.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsensehost#account.',
        default: 'adsensehost#account',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this account.' })),
    status: Type.Optional(
      Type.String({
        description: 'Approval status of this account. One of: PENDING, APPROVED, DISABLED.',
      }),
    ),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(AccountSchema, { description: 'The accounts returned in this list response.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsensehost#accounts.',
        default: 'adsensehost#accounts',
      }),
    ),
  },
  { ref: 'Accounts' },
)

export type Accounts = Static<typeof AccountsSchema>

export const AdClientSchema = Type.Object(
  {
    arcOptIn: Type.Optional(
      Type.Boolean({ description: 'Whether this ad client is opted in to ARC.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier of this ad client.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsensehost#adClient.',
        default: 'adsensehost#adClient',
      }),
    ),
    productCode: Type.Optional(
      Type.String({
        description:
          "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
      }),
    ),
    supportsReporting: Type.Optional(
      Type.Boolean({ description: 'Whether this ad client supports being reported on.' }),
    ),
  },
  { ref: 'AdClient' },
)

export type AdClient = Static<typeof AdClientSchema>

export const AdClientsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(AdClientSchema, { description: 'The ad clients returned in this list response.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsensehost#adClients.',
        default: 'adsensehost#adClients',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'AdClients' },
)

export type AdClients = Static<typeof AdClientsSchema>

export const AdCodeSchema = Type.Object(
  {
    adCode: Type.Optional(Type.String({ description: 'The ad code snippet.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind this is, in this case adsensehost#adCode.',
        default: 'adsensehost#adCode',
      }),
    ),
  },
  { ref: 'AdCode' },
)

export type AdCode = Static<typeof AdCodeSchema>

export const AdStyleSchema = Type.Object(
  {
    colors: Type.Optional(
      Type.Object(
        {
          background: Type.Optional(
            Type.String({ description: 'The color of the ad background.' }),
          ),
          border: Type.Optional(Type.String({ description: 'The color of the ad border.' })),
          text: Type.Optional(Type.String({ description: 'The color of the ad text.' })),
          title: Type.Optional(Type.String({ description: 'The color of the ad title.' })),
          url: Type.Optional(Type.String({ description: 'The color of the ad url.' })),
        },
        {
          description:
            'The colors included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
        },
      ),
    ),
    corners: Type.Optional(
      Type.String({
        description: 'The style of the corners in the ad (deprecated: never populated, ignored).',
      }),
    ),
    font: Type.Optional(
      Type.Object(
        {
          family: Type.Optional(
            Type.String({
              description:
                'The family of the font. Possible values are: ACCOUNT_DEFAULT_FAMILY, ADSENSE_DEFAULT_FAMILY, ARIAL, TIMES and VERDANA.',
            }),
          ),
          size: Type.Optional(
            Type.String({
              description:
                'The size of the font. Possible values are: ACCOUNT_DEFAULT_SIZE, ADSENSE_DEFAULT_SIZE, SMALL, MEDIUM and LARGE.',
            }),
          ),
        },
        { description: 'The font which is included in the style.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind this is, in this case adsensehost#adStyle.',
        default: 'adsensehost#adStyle',
      }),
    ),
  },
  { ref: 'AdStyle' },
)

export type AdStyle = Static<typeof AdStyleSchema>

export const AdUnitSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
      }),
    ),
    contentAdsSettings: Type.Optional(
      Type.Object(
        {
          backupOption: Type.Optional(
            Type.Object(
              {
                color: Type.Optional(
                  Type.String({
                    description:
                      'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                  }),
                ),
                type: Type.Optional(
                  Type.String({
                    description:
                      'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                  }),
                ),
                url: Type.Optional(
                  Type.String({ description: 'URL to use when type is set to URL.' }),
                ),
              },
              {
                description: 'The backup option to be used in instances where no ad is available.',
              },
            ),
          ),
          size: Type.Optional(
            Type.String({
              description:
                'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description:
                'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
            }),
          ),
        },
        {
          description:
            'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
        },
      ),
    ),
    customStyle: Type.Optional(AdStyleSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsensehost#adUnit.',
        default: 'adsensehost#adUnit',
      }),
    ),
    mobileContentAdsSettings: Type.Optional(
      Type.Object(
        {
          markupLanguage: Type.Optional(
            Type.String({ description: 'The markup language to use for this ad unit.' }),
          ),
          scriptingLanguage: Type.Optional(
            Type.String({ description: 'The scripting language to use for this ad unit.' }),
          ),
          size: Type.Optional(Type.String({ description: 'Size of this ad unit.' })),
          type: Type.Optional(Type.String({ description: 'Type of this ad unit.' })),
        },
        { description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this ad unit.' })),
    status: Type.Optional(
      Type.String({
        description:
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
      }),
    ),
  },
  { ref: 'AdUnit' },
)

export type AdUnit = Static<typeof AdUnitSchema>

export const AdUnitsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(AdUnitSchema, { description: 'The ad units returned in this list response.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsensehost#adUnits.',
        default: 'adsensehost#adUnits',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'AdUnits' },
)

export type AdUnits = Static<typeof AdUnitsSchema>

export const AssociationSessionSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Hosted account id of the associated publisher after association. Present if status is ACCEPTED.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Unique identifier of this association session.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsensehost#associationSession.',
        default: 'adsensehost#associationSession',
      }),
    ),
    productCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The products to associate with the user. Options: AFC, AFG, AFV, AFS (deprecated), AFMC (deprecated)',
      }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'Redirect URL of this association session. Used to redirect users into the AdSense association flow.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Status of the completed association, available once the association callback token has been verified. One of ACCEPTED, REJECTED, or ERROR.',
      }),
    ),
    userLocale: Type.Optional(
      Type.String({
        description:
          'The preferred locale of the user themselves when going through the AdSense association flow.',
      }),
    ),
    websiteLocale: Type.Optional(
      Type.String({ description: "The locale of the user's hosted website." }),
    ),
    websiteUrl: Type.Optional(
      Type.String({ description: "The URL of the user's hosted website." }),
    ),
  },
  { ref: 'AssociationSession' },
)

export type AssociationSession = Static<typeof AssociationSessionSchema>

export const CustomChannelSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'Code of this custom channel, not necessarily unique across ad clients.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsensehost#customChannel.',
        default: 'adsensehost#customChannel',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this custom channel.' })),
  },
  { ref: 'CustomChannel' },
)

export type CustomChannel = Static<typeof CustomChannelSchema>

export const CustomChannelsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(CustomChannelSchema, {
        description: 'The custom channels returned in this list response.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsensehost#customChannels.',
        default: 'adsensehost#customChannels',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'CustomChannels' },
)

export type CustomChannels = Static<typeof CustomChannelsSchema>

export const ReportSchema = Type.Object(
  {
    averages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
      }),
    ),
    headers: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(
            Type.String({
              description:
                'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the header.' })),
          type: Type.Optional(
            Type.String({
              description:
                'The type of the header; one of DIMENSION, METRIC_TALLY, METRIC_RATIO, or METRIC_CURRENCY.',
            }),
          ),
        }),
        {
          description:
            'The header information of the columns requested in the report. This is a list of headers; one for each dimension in the request, followed by one for each metric in the request.',
        },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind this is, in this case adsensehost#report.',
        default: 'adsensehost#report',
      }),
    ),
    rows: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description:
          'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
      }),
    ),
    totalMatchedRows: Type.Optional(
      Type.String({
        description:
          'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
      }),
    ),
    totals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Any warnings associated with generation of the report.',
      }),
    ),
  },
  { ref: 'Report' },
)

export type Report = Static<typeof ReportSchema>

export const UrlChannelSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsensehost#urlChannel.',
        default: 'adsensehost#urlChannel',
      }),
    ),
    urlPattern: Type.Optional(
      Type.String({
        description:
          'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
      }),
    ),
  },
  { ref: 'UrlChannel' },
)

export type UrlChannel = Static<typeof UrlChannelSchema>

export const UrlChannelsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(UrlChannelSchema, {
        description: 'The URL channels returned in this list response.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsensehost#urlChannels.',
        default: 'adsensehost#urlChannels',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'UrlChannels' },
)

export type UrlChannels = Static<typeof UrlChannelsSchema>

export const AltParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
)
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
