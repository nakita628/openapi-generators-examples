import { t } from 'elysia'

export const AccountSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier of this account.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsensehost#account.',
      default: 'adsensehost#account',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of this account.' })),
  status: t.Optional(
    t.String({
      description: 'Approval status of this account. One of: PENDING, APPROVED, DISABLED.',
    }),
  ),
})

export const AccountsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(AccountSchema, { description: 'The accounts returned in this list response.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsensehost#accounts.',
      default: 'adsensehost#accounts',
    }),
  ),
})

export const AdClientSchema = t.Object({
  arcOptIn: t.Optional(t.Boolean({ description: 'Whether this ad client is opted in to ARC.' })),
  id: t.Optional(t.String({ description: 'Unique identifier of this ad client.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsensehost#adClient.',
      default: 'adsensehost#adClient',
    }),
  ),
  productCode: t.Optional(
    t.String({
      description:
        "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
    }),
  ),
  supportsReporting: t.Optional(
    t.Boolean({ description: 'Whether this ad client supports being reported on.' }),
  ),
})

export const AdClientsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(AdClientSchema, { description: 'The ad clients returned in this list response.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsensehost#adClients.',
      default: 'adsensehost#adClients',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export const AdCodeSchema = t.Object({
  adCode: t.Optional(t.String({ description: 'The ad code snippet.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind this is, in this case adsensehost#adCode.',
      default: 'adsensehost#adCode',
    }),
  ),
})

export const AdStyleSchema = t.Object({
  colors: t.Optional(
    t.Object(
      {
        background: t.Optional(t.String({ description: 'The color of the ad background.' })),
        border: t.Optional(t.String({ description: 'The color of the ad border.' })),
        text: t.Optional(t.String({ description: 'The color of the ad text.' })),
        title: t.Optional(t.String({ description: 'The color of the ad title.' })),
        url: t.Optional(t.String({ description: 'The color of the ad url.' })),
      },
      {
        description:
          'The colors included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
      },
    ),
  ),
  corners: t.Optional(
    t.String({
      description: 'The style of the corners in the ad (deprecated: never populated, ignored).',
    }),
  ),
  font: t.Optional(
    t.Object(
      {
        family: t.Optional(
          t.String({
            description:
              'The family of the font. Possible values are: ACCOUNT_DEFAULT_FAMILY, ADSENSE_DEFAULT_FAMILY, ARIAL, TIMES and VERDANA.',
          }),
        ),
        size: t.Optional(
          t.String({
            description:
              'The size of the font. Possible values are: ACCOUNT_DEFAULT_SIZE, ADSENSE_DEFAULT_SIZE, SMALL, MEDIUM and LARGE.',
          }),
        ),
      },
      { description: 'The font which is included in the style.' },
    ),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind this is, in this case adsensehost#adStyle.',
      default: 'adsensehost#adStyle',
    }),
  ),
})

export const AdUnitSchema = t.Object({
  code: t.Optional(
    t.String({
      description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
    }),
  ),
  contentAdsSettings: t.Optional(
    t.Object(
      {
        backupOption: t.Optional(
          t.Object(
            {
              color: t.Optional(
                t.String({
                  description:
                    'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                }),
              ),
              type: t.Optional(
                t.String({
                  description:
                    'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                }),
              ),
              url: t.Optional(t.String({ description: 'URL to use when type is set to URL.' })),
            },
            { description: 'The backup option to be used in instances where no ad is available.' },
          ),
        ),
        size: t.Optional(
          t.String({
            description: 'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
          }),
        ),
        type: t.Optional(
          t.String({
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
  customStyle: t.Optional(AdStyleSchema),
  id: t.Optional(
    t.String({
      description:
        'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsensehost#adUnit.',
      default: 'adsensehost#adUnit',
    }),
  ),
  mobileContentAdsSettings: t.Optional(
    t.Object(
      {
        markupLanguage: t.Optional(
          t.String({ description: 'The markup language to use for this ad unit.' }),
        ),
        scriptingLanguage: t.Optional(
          t.String({ description: 'The scripting language to use for this ad unit.' }),
        ),
        size: t.Optional(t.String({ description: 'Size of this ad unit.' })),
        type: t.Optional(t.String({ description: 'Type of this ad unit.' })),
      },
      { description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).' },
    ),
  ),
  name: t.Optional(t.String({ description: 'Name of this ad unit.' })),
  status: t.Optional(
    t.String({
      description:
        'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
    }),
  ),
})

export const AdUnitsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(AdUnitSchema, { description: 'The ad units returned in this list response.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsensehost#adUnits.',
      default: 'adsensehost#adUnits',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export const AssociationSessionSchema = t.Object({
  accountId: t.Optional(
    t.String({
      description:
        'Hosted account id of the associated publisher after association. Present if status is ACCEPTED.',
    }),
  ),
  id: t.Optional(t.String({ description: 'Unique identifier of this association session.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsensehost#associationSession.',
      default: 'adsensehost#associationSession',
    }),
  ),
  productCodes: t.Optional(
    t.Array(t.String(), {
      description:
        'The products to associate with the user. Options: AFC, AFG, AFV, AFS (deprecated), AFMC (deprecated)',
    }),
  ),
  redirectUrl: t.Optional(
    t.String({
      description:
        'Redirect URL of this association session. Used to redirect users into the AdSense association flow.',
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'Status of the completed association, available once the association callback token has been verified. One of ACCEPTED, REJECTED, or ERROR.',
    }),
  ),
  userLocale: t.Optional(
    t.String({
      description:
        'The preferred locale of the user themselves when going through the AdSense association flow.',
    }),
  ),
  websiteLocale: t.Optional(t.String({ description: "The locale of the user's hosted website." })),
  websiteUrl: t.Optional(t.String({ description: "The URL of the user's hosted website." })),
})

export const CustomChannelSchema = t.Object({
  code: t.Optional(
    t.String({
      description: 'Code of this custom channel, not necessarily unique across ad clients.',
    }),
  ),
  id: t.Optional(
    t.String({
      description:
        'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsensehost#customChannel.',
      default: 'adsensehost#customChannel',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of this custom channel.' })),
})

export const CustomChannelsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(CustomChannelSchema, {
      description: 'The custom channels returned in this list response.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsensehost#customChannels.',
      default: 'adsensehost#customChannels',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export const ReportSchema = t.Object({
  averages: t.Optional(
    t.Array(t.String(), {
      description:
        'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
    }),
  ),
  headers: t.Optional(
    t.Array(
      t.Object({
        currency: t.Optional(
          t.String({
            description:
              'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
          }),
        ),
        name: t.Optional(t.String({ description: 'The name of the header.' })),
        type: t.Optional(
          t.String({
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
  kind: t.Optional(
    t.String({
      description: 'Kind this is, in this case adsensehost#report.',
      default: 'adsensehost#report',
    }),
  ),
  rows: t.Optional(
    t.Array(t.Array(t.String()), {
      description:
        'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
    }),
  ),
  totalMatchedRows: t.Optional(
    t.String({
      description:
        'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
    }),
  ),
  totals: t.Optional(
    t.Array(t.String(), {
      description:
        'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
    }),
  ),
  warnings: t.Optional(
    t.Array(t.String(), { description: 'Any warnings associated with generation of the report.' }),
  ),
})

export const UrlChannelSchema = t.Object({
  id: t.Optional(
    t.String({
      description:
        'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsensehost#urlChannel.',
      default: 'adsensehost#urlChannel',
    }),
  ),
  urlPattern: t.Optional(
    t.String({
      description:
        'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
    }),
  ),
})

export const UrlChannelsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(UrlChannelSchema, { description: 'The URL channels returned in this list response.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsensehost#urlChannels.',
      default: 'adsensehost#urlChannels',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})
