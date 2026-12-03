import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AddressSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city of the charitable organization.' }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html ">ISO 3166</a> standard of the country of the address. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/commerce/charity/types/bas:CountryCodeEnum\'>eBay API documentation</a>',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The postal code of the charitable organization.' }),
  ),
  stateOrProvince: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The state or province of the charitable organization.',
    }),
  ),
}).annotate({ description: 'The physical location of the item.' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const GeoCoordinatesSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The latitude component of the geographic coordinate.' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The longitude component of the geographic coordinate.',
    }),
  ),
}).annotate({ description: 'Defines the format of a geographic coordinate.' })

export type GeoCoordinates = Schema.Schema.Type<typeof GeoCoordinatesSchema>

export const LocationSchema = Schema.Struct({
  address: Schema.optionalKey(
    AddressSchema.annotate({ description: 'The address of the charitable organization.' }),
  ),
  geoCoordinates: Schema.optionalKey(
    GeoCoordinatesSchema.annotate({
      description: 'The geo-coordinates of the charitable organization.',
    }),
  ),
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ImageSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.String.annotate({ description: 'The height of the logo image.' }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to the logo image location.' }),
  ),
  width: Schema.optionalKey(
    Schema.String.annotate({ description: 'The width of the logo image.' }),
  ),
}).annotate({ description: 'The logo of the charitable organization.' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const CharityOrgSchema = Schema.Struct({
  charityOrgId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the charitable organization.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the charitable organization.' }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description: 'The location details of the charitable organization.',
    }),
  ),
  logoImage: Schema.optionalKey(
    ImageSchema.annotate({ description: 'The logo of the charitable organization.' }),
  ),
  missionStatement: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mission statement of the charitable organization.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the charitable organization.' }),
  ),
  registrationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The registration ID for the charitable organization.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> For the US marketplace, this is the EIN.</span>',
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The link to the website for the charitable organization.',
    }),
  ),
}).annotate({
  description: 'The full location, ID, logo and other details of the charity organization.',
})

export type CharityOrg = Schema.Schema.Type<typeof CharityOrgSchema>

export const CharitySearchResponseSchema = Schema.Struct({
  charityOrgs: Schema.optionalKey(
    Schema.Array(CharityOrgSchema).annotate({
      description: 'The list of charitable organizations that match the search criteria.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the current set of results.' }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items, from the result set, returned in a single page.<br /><br /><b>Valid Values:</b> <code>1-100</code><br /><br /><b>Default:</b> <code>20</code>',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the next set of results.' }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items that will be skipped in the result set. This is used with the <b>limit</b> field to control the pagination of the output.<br /><br />For example, if the <b>offset</b> is set to <code>0</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 1 through 10 from the list of items returned. If the <b>offset</b> is set to <code>10</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 11 through 20 from the list of items returned.<br /><br /><b>Valid Values:</b> <code>0-10,000</code><br /><br /><b>Default:</b> <code>0</code>',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the previous set of results.' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of matches for the search criteria.',
    }),
  ),
}).annotate({
  description: 'A single set of search results, with information for accessing other sets.',
})

export type CharitySearchResponse = Schema.Schema.Type<typeof CharitySearchResponseSchema>

export const ErrorParameterSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The object of the error.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the object.' })),
})

export type ErrorParameter = Schema.Schema.Type<typeof ErrorParameterSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the type of erro.' }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name for the primary system where the error occurred. This is relevant for application errors.',
    }),
  ),
  errorId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'A unique number to identify the error.',
    }),
  ),
  inputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of request elements most closely associated to the error.',
    }),
  ),
  longMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'A more detailed explanation of the error.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Information on how to correct the problem, in the end user's terms and language where applicable.",
    }),
  ),
  outputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of request elements most closely associated to the error.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(ErrorParameterSchema).annotate({
      description:
        'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
    }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
    }),
  ),
}).annotate({ description: 'This type defines the fields that can be returned in an error.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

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

export const getCharityOrgHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      registration_ids: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  response: Schema.toStandardSchemaV1(CharitySearchResponseSchema),
})

export const getCharityOrgCharityOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ charity_org_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  response: Schema.toStandardSchemaV1(CharityOrgSchema),
})
