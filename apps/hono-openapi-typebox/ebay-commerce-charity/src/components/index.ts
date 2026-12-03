import { Type, type Static } from 'typebox'

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'The city of the charitable organization.' })),
    country: Type.Optional(
      Type.String({
        description:
          'The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html ">ISO 3166</a> standard of the country of the address. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/commerce/charity/types/bas:CountryCodeEnum\'>eBay API documentation</a>',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({ description: 'The postal code of the charitable organization.' }),
    ),
    stateOrProvince: Type.Optional(
      Type.String({ description: 'The state or province of the charitable organization.' }),
    ),
  },
  { ref: 'Address', description: 'The physical location of the item.' },
)

export type Address = Static<typeof AddressSchema>

export const GeoCoordinatesSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({ description: 'The latitude component of the geographic coordinate.' }),
    ),
    longitude: Type.Optional(
      Type.Number({ description: 'The longitude component of the geographic coordinate.' }),
    ),
  },
  { ref: 'GeoCoordinates', description: 'Defines the format of a geographic coordinate.' },
)

export type GeoCoordinates = Static<typeof GeoCoordinatesSchema>

export const LocationSchema = Type.Object(
  { address: Type.Optional(AddressSchema), geoCoordinates: Type.Optional(GeoCoordinatesSchema) },
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const ImageSchema = Type.Object(
  {
    height: Type.Optional(Type.String({ description: 'The height of the logo image.' })),
    imageUrl: Type.Optional(Type.String({ description: 'The URL to the logo image location.' })),
    width: Type.Optional(Type.String({ description: 'The width of the logo image.' })),
  },
  { ref: 'Image', description: 'The logo of the charitable organization.' },
)

export type Image = Static<typeof ImageSchema>

export const CharityOrgSchema = Type.Object(
  {
    charityOrgId: Type.Optional(
      Type.String({ description: 'The ID of the charitable organization.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the charitable organization.' }),
    ),
    location: Type.Optional(LocationSchema),
    logoImage: Type.Optional(ImageSchema),
    missionStatement: Type.Optional(
      Type.String({ description: 'The mission statement of the charitable organization.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the charitable organization.' })),
    registrationId: Type.Optional(
      Type.String({
        description:
          'The registration ID for the charitable organization.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> For the US marketplace, this is the EIN.</span>',
      }),
    ),
    website: Type.Optional(
      Type.String({ description: 'The link to the website for the charitable organization.' }),
    ),
  },
  {
    ref: 'CharityOrg',
    description: 'The full location, ID, logo and other details of the charity organization.',
  },
)

export type CharityOrg = Static<typeof CharityOrgSchema>

export const CharitySearchResponseSchema = Type.Object(
  {
    charityOrgs: Type.Optional(
      Type.Array(CharityOrgSchema, {
        description: 'The list of charitable organizations that match the search criteria.',
      }),
    ),
    href: Type.Optional(
      Type.String({ description: 'The relative path to the current set of results.' }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The number of items, from the result set, returned in a single page.<br /><br /><b>Valid Values:</b> <code>1-100</code><br /><br /><b>Default:</b> <code>20</code>',
      }),
    ),
    next: Type.Optional(
      Type.String({ description: 'The relative path to the next set of results.' }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of items that will be skipped in the result set. This is used with the <b>limit</b> field to control the pagination of the output.<br /><br />For example, if the <b>offset</b> is set to <code>0</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 1 through 10 from the list of items returned. If the <b>offset</b> is set to <code>10</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 11 through 20 from the list of items returned.<br /><br /><b>Valid Values:</b> <code>0-10,000</code><br /><br /><b>Default:</b> <code>0</code>',
      }),
    ),
    prev: Type.Optional(
      Type.String({ description: 'The relative path to the previous set of results.' }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of matches for the search criteria.' }),
    ),
  },
  {
    ref: 'CharitySearchResponse',
    description: 'A single set of search results, with information for accessing other sets.',
  },
)

export type CharitySearchResponse = Static<typeof CharitySearchResponseSchema>

export const ErrorParameterSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The object of the error.' })),
    value: Type.Optional(Type.String({ description: 'The value of the object.' })),
  },
  { ref: 'ErrorParameter' },
)

export type ErrorParameter = Static<typeof ErrorParameterSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.Optional(Type.String({ description: 'Identifies the type of erro.' })),
    domain: Type.Optional(
      Type.String({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      }),
    ),
    errorId: Type.Optional(Type.Integer({ description: 'A unique number to identify the error.' })),
    inputRefIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    longMessage: Type.Optional(
      Type.String({ description: 'A more detailed explanation of the error.' }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      }),
    ),
    outputRefIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(ErrorParameterSchema, {
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      }),
    ),
    subdomain: Type.Optional(
      Type.String({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      }),
    ),
  },
  { ref: 'Error', description: 'This type defines the fields that can be returned in an error.' },
)

export type Error = Static<typeof ErrorSchema>

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    clientCredentials: {
      scopes: { 'https://api.ebay.com/oauth/api_scope': 'View public data from eBay' },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}
