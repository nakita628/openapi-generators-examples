import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type({
  'city?': type('string').describe('The city of the charitable organization.'),
  'country?': type('string').describe(
    'The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html ">ISO 3166</a> standard of the country of the address. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/commerce/charity/types/bas:CountryCodeEnum\'>eBay API documentation</a>',
  ),
  'postalCode?': type('string').describe('The postal code of the charitable organization.'),
  'stateOrProvince?': type('string').describe(
    'The state or province of the charitable organization.',
  ),
}).describe('The physical location of the item.')

export type Address = typeof AddressSchema.infer

export const GeoCoordinatesSchema = type({
  'latitude?': type('number').describe('The latitude component of the geographic coordinate.'),
  'longitude?': type('number').describe('The longitude component of the geographic coordinate.'),
}).describe('Defines the format of a geographic coordinate.')

export type GeoCoordinates = typeof GeoCoordinatesSchema.infer

export const LocationSchema = type({
  'address?': AddressSchema.describe('The address of the charitable organization.'),
  'geoCoordinates?': GeoCoordinatesSchema.describe(
    'The geo-coordinates of the charitable organization.',
  ),
})

export type Location = typeof LocationSchema.infer

export const ImageSchema = type({
  'height?': type('string').describe('The height of the logo image.'),
  'imageUrl?': type('string').describe('The URL to the logo image location.'),
  'width?': type('string').describe('The width of the logo image.'),
}).describe('The logo of the charitable organization.')

export type Image = typeof ImageSchema.infer

export const CharityOrgSchema = type({
  'charityOrgId?': type('string').describe('The ID of the charitable organization.'),
  'description?': type('string').describe('The description of the charitable organization.'),
  'location?': LocationSchema.describe('The location details of the charitable organization.'),
  'logoImage?': ImageSchema.describe('The logo of the charitable organization.'),
  'missionStatement?': type('string').describe(
    'The mission statement of the charitable organization.',
  ),
  'name?': type('string').describe('The name of the charitable organization.'),
  'registrationId?': type('string').describe(
    'The registration ID for the charitable organization.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> For the US marketplace, this is the EIN.</span>',
  ),
  'website?': type('string').describe('The link to the website for the charitable organization.'),
}).describe('The full location, ID, logo and other details of the charity organization.')

export type CharityOrg = typeof CharityOrgSchema.infer

export const CharitySearchResponseSchema = type({
  'charityOrgs?': type(CharityOrgSchema)
    .array()
    .describe('The list of charitable organizations that match the search criteria.'),
  'href?': type('string').describe('The relative path to the current set of results.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items, from the result set, returned in a single page.<br /><br /><b>Valid Values:</b> <code>1-100</code><br /><br /><b>Default:</b> <code>20</code>',
  ),
  'next?': type('string').describe('The relative path to the next set of results.'),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items that will be skipped in the result set. This is used with the <b>limit</b> field to control the pagination of the output.<br /><br />For example, if the <b>offset</b> is set to <code>0</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 1 through 10 from the list of items returned. If the <b>offset</b> is set to <code>10</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 11 through 20 from the list of items returned.<br /><br /><b>Valid Values:</b> <code>0-10,000</code><br /><br /><b>Default:</b> <code>0</code>',
  ),
  'prev?': type('string').describe('The relative path to the previous set of results.'),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of matches for the search criteria.',
  ),
}).describe('A single set of search results, with information for accessing other sets.')

export type CharitySearchResponse = typeof CharitySearchResponseSchema.infer

export const ErrorParameterSchema = type({
  'name?': type('string').describe('The object of the error.'),
  'value?': type('string').describe('The value of the object.'),
})

export type ErrorParameter = typeof ErrorParameterSchema.infer

export const ErrorSchema = type({
  'category?': type('string').describe('Identifies the type of erro.'),
  'domain?': type('string').describe(
    'Name for the primary system where the error occurred. This is relevant for application errors.',
  ),
  'errorId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A unique number to identify the error.',
  ),
  'inputRefIds?': type('string[]').describe(
    'An array of request elements most closely associated to the error.',
  ),
  'longMessage?': type('string').describe('A more detailed explanation of the error.'),
  'message?': type('string').describe(
    "Information on how to correct the problem, in the end user's terms and language where applicable.",
  ),
  'outputRefIds?': type('string[]').describe(
    'An array of request elements most closely associated to the error.',
  ),
  'parameters?': type(ErrorParameterSchema)
    .array()
    .describe(
      'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
    ),
  'subdomain?': type('string').describe(
    'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
  ),
}).describe('This type defines the fields that can be returned in an error.')

export type Error = typeof ErrorSchema.infer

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
  query: {
    '~standard': type({
      'limit?': 'string',
      'offset?': 'string',
      'q?': 'string',
      'registration_ids?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ebay-c-marketplace-id': 'string' })['~standard'] },
  response: { '~standard': CharitySearchResponseSchema['~standard'] },
})

export const getCharityOrgCharityOrgIdHandler = defineHandler({
  param: { '~standard': type({ charity_org_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-ebay-c-marketplace-id': 'string' })['~standard'] },
  response: { '~standard': CharityOrgSchema['~standard'] },
})
