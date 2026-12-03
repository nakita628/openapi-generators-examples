import { t, type UnwrapSchema } from 'elysia'

export const AddressesModel = {
  AddressesQuery: t.Object({
    api_key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
    query: t.Optional(t.String()),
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
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 0,
        title: 'Page',
        description:
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        default: 0,
      }),
    ),
    filter: t.Optional(
      t.String({
        example: 'line_1,line_2,line_3',
        title: 'Filter',
        description:
          'Comma separated whitelist of address elements to return. \n\nE.g. `filter=line_1,line_2,line_3` returns only `line_1`, `line_2` and `line_3` address elements in your response\n',
      }),
    ),
    lon: t.Optional(
      t.Number({
        format: 'float',
        minimum: -90,
        maximum: 90,
        example: -0.12767,
        title: 'Longitude',
        description:
          'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
      }),
    ),
    lat: t.Optional(
      t.Number({
        format: 'float',
        minimum: -90,
        maximum: 90,
        example: 51.503541,
        title: 'Latitude',
        description:
          'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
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
  }),
} as const

export type AddressesModel = {
  [k in keyof typeof AddressesModel]: UnwrapSchema<(typeof AddressesModel)[k]>
}
