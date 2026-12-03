import { t, type UnwrapSchema } from 'elysia'

export const AutocompleteModel = {
  AddressAutocompleteQuery: t.Object({
    api_key: t.Optional(
      t.String({
        example: 'ak_test',
        title: 'API Key',
        description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
      }),
    ),
    query: t.Optional(t.String()),
    context: t.Optional(
      t.String({
        title: 'Context',
        description: 'Limits search results within a geographical boundary or country.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 100,
        example: 5,
        title: 'Limit',
        description:
          'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
        default: 10,
      }),
    ),
    postcode_outward: t.Optional(
      t.String({
        example: '1AA',
        title: 'Postcode Outward',
        description: 'Filter by outward code.',
      }),
    ),
    postcode: t.Optional(
      t.String({
        example: 'SW1A 2AA',
        title: 'Postcode',
        description:
          'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
      }),
    ),
    postcode_area: t.Optional(
      t.String({
        example: 'SW',
        title: 'Postcode Area',
        description:
          'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
      }),
    ),
    postcode_sector: t.Optional(
      t.String({
        example: 'SW1A 2',
        title: 'Postcode Sector',
        description:
          'Filter by postcode sector, the outward code plus first numeric of the inward code. ',
      }),
    ),
    post_town: t.Optional(
      t.String({ example: 'London', title: 'Post Town', description: 'Filter by town. ' }),
    ),
    uprn: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: '100023336956',
        title: 'UPRN',
        description:
          'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
      }),
    ),
    country: t.Optional(
      t.String({
        example: 'England',
        title: 'Country',
        description:
          'Filter by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
      }),
    ),
    postcode_type: t.Optional(
      t.String({
        example: 'L',
        title: 'Country',
        description:
          'Filter by Postcode Type. Useful for separating organisational and residential addresses',
      }),
    ),
    su_organisation_indicator: t.Optional(
      t.String({
        example: 'Y',
        title: 'SU Organisation Indicator',
        description:
          'Filter by Organisation Indicator. Useful for separating organisational and residential addresses',
      }),
    ),
    box: t.Optional(
      t.String({
        example: '2.095,57.15,-2.096,57.14',
        title: 'Box',
        description:
          'Restrict search to a geospatial box determined by the "top-left" and "bottom-right" gelocations.   Only one geospatial box can be provided.',
      }),
    ),
    bias_postcode_outward: t.Optional(
      t.String({ title: 'Bias Postcode Outward', description: 'Bias by outward code' }),
    ),
    bias_postcode: t.Optional(
      t.String({
        example: '/addresses?postcode=SW1A2AA&q=10',
        title: 'Bias Postcode',
        description:
          'Bias by postcode. Can be combined with query to perform a postcode + building number/name search.',
      }),
    ),
    bias_postcode_area: t.Optional(
      t.String({
        example: 'The postcode area of SW1A 2AA and N1 6RT are SW and N respectively',
        title: 'Bias Postcode Area',
        description:
          'Bias by postcode area, the first one or two non-numeric characters of a postcode.',
      }),
    ),
    bias_postcode_sector: t.Optional(
      t.String({
        example: 'SW1A 2AA is SW1A 2',
        title: 'Bias Postcode Sector',
        description:
          'Bias by postcode sector, the outward code plus first numeric of the inward code.',
      }),
    ),
    bias_post_town: t.Optional(t.String({ title: 'Bias Post Town', description: 'Bias by town.' })),
    bias_thoroughfare: t.Optional(
      t.String({ title: 'Bias Thoroughfare', description: 'Bias by street name.' }),
    ),
    bias_country: t.Optional(
      t.String({
        title: 'Bias Country',
        description:
          'Bias by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
      }),
    ),
    bias_lonlat: t.Optional(
      t.String({
        example: '-2.095,57.15,100',
        title: 'Bias Lon/Lat',
        description:
          'Bias search to a geospatial circle determined by an origin and radius in meters. Max radius is `50000`.  Uses the format bias_lonlat=[longitude],[latitude],[radius in metres] Only one geospatial bias may be provided',
      }),
    ),
    bias_ip: t.Optional(
      t.Literal('true', {
        example: 'true',
        title: 'Bias query by Geolocation of IP',
        description:
          'Biases search based on approximate geolocation of IP address.\nSet `bias_ip=true` to enable.',
      }),
    ),
  }),
  ResolveParams: t.Object({ address: t.String() }),
  ResolveQuery: t.Object({
    api_key: t.Optional(
      t.String({
        example: 'ak_test',
        title: 'API Key',
        description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
      }),
    ),
  }),
  ResolveUsaParams: t.Object({ address: t.String() }),
  ResolveUsaQuery: t.Object({
    api_key: t.Optional(
      t.String({
        example: 'ak_test',
        title: 'API Key',
        description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
      }),
    ),
  }),
} as const

export type AutocompleteModel = {
  [k in keyof typeof AutocompleteModel]: UnwrapSchema<(typeof AutocompleteModel)[k]>
}
