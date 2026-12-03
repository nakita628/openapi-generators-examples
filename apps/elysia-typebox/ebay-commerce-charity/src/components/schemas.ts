import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The city of the charitable organization.' })),
    country: t.Optional(
      t.String({
        description:
          'The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html ">ISO 3166</a> standard of the country of the address. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/commerce/charity/types/bas:CountryCodeEnum\'>eBay API documentation</a>',
      }),
    ),
    postalCode: t.Optional(
      t.String({ description: 'The postal code of the charitable organization.' }),
    ),
    stateOrProvince: t.Optional(
      t.String({ description: 'The state or province of the charitable organization.' }),
    ),
  },
  { description: 'The physical location of the item.' },
)

export const GeoCoordinatesSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({ description: 'The latitude component of the geographic coordinate.' }),
    ),
    longitude: t.Optional(
      t.Number({ description: 'The longitude component of the geographic coordinate.' }),
    ),
  },
  { description: 'Defines the format of a geographic coordinate.' },
)

export const LocationSchema = t.Object({
  address: t.Optional(AddressSchema),
  geoCoordinates: t.Optional(GeoCoordinatesSchema),
})

export const ImageSchema = t.Object(
  {
    height: t.Optional(t.String({ description: 'The height of the logo image.' })),
    imageUrl: t.Optional(t.String({ description: 'The URL to the logo image location.' })),
    width: t.Optional(t.String({ description: 'The width of the logo image.' })),
  },
  { description: 'The logo of the charitable organization.' },
)

export const CharityOrgSchema = t.Object(
  {
    charityOrgId: t.Optional(t.String({ description: 'The ID of the charitable organization.' })),
    description: t.Optional(
      t.String({ description: 'The description of the charitable organization.' }),
    ),
    location: t.Optional(LocationSchema),
    logoImage: t.Optional(ImageSchema),
    missionStatement: t.Optional(
      t.String({ description: 'The mission statement of the charitable organization.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the charitable organization.' })),
    registrationId: t.Optional(
      t.String({
        description:
          'The registration ID for the charitable organization.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> For the US marketplace, this is the EIN.</span>',
      }),
    ),
    website: t.Optional(
      t.String({ description: 'The link to the website for the charitable organization.' }),
    ),
  },
  { description: 'The full location, ID, logo and other details of the charity organization.' },
)

export const CharitySearchResponseSchema = t.Object(
  {
    charityOrgs: t.Optional(
      t.Array(CharityOrgSchema, {
        description: 'The list of charitable organizations that match the search criteria.',
      }),
    ),
    href: t.Optional(t.String({ description: 'The relative path to the current set of results.' })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items, from the result set, returned in a single page.<br /><br /><b>Valid Values:</b> <code>1-100</code><br /><br /><b>Default:</b> <code>20</code>',
      }),
    ),
    next: t.Optional(t.String({ description: 'The relative path to the next set of results.' })),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items that will be skipped in the result set. This is used with the <b>limit</b> field to control the pagination of the output.<br /><br />For example, if the <b>offset</b> is set to <code>0</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 1 through 10 from the list of items returned. If the <b>offset</b> is set to <code>10</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 11 through 20 from the list of items returned.<br /><br /><b>Valid Values:</b> <code>0-10,000</code><br /><br /><b>Default:</b> <code>0</code>',
      }),
    ),
    prev: t.Optional(
      t.String({ description: 'The relative path to the previous set of results.' }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of matches for the search criteria.',
      }),
    ),
  },
  { description: 'A single set of search results, with information for accessing other sets.' },
)

export const ErrorParameterSchema = t.Object({
  name: t.Optional(t.String({ description: 'The object of the error.' })),
  value: t.Optional(t.String({ description: 'The value of the object.' })),
})

export const ErrorSchema = t.Object(
  {
    category: t.Optional(t.String({ description: 'Identifies the type of erro.' })),
    domain: t.Optional(
      t.String({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      }),
    ),
    errorId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'A unique number to identify the error.',
      }),
    ),
    inputRefIds: t.Optional(
      t.Array(t.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    longMessage: t.Optional(t.String({ description: 'A more detailed explanation of the error.' })),
    message: t.Optional(
      t.String({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      }),
    ),
    outputRefIds: t.Optional(
      t.Array(t.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    parameters: t.Optional(
      t.Array(ErrorParameterSchema, {
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      }),
    ),
    subdomain: t.Optional(
      t.String({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      }),
    ),
  },
  { description: 'This type defines the fields that can be returned in an error.' },
)
