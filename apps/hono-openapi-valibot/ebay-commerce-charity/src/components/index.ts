import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        city: v.pipe(v.string(), v.description('The city of the charitable organization.')),
        country: v.pipe(
          v.string(),
          v.description(
            'The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html ">ISO 3166</a> standard of the country of the address. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/commerce/charity/types/bas:CountryCodeEnum\'>eBay API documentation</a>',
          ),
        ),
        postalCode: v.pipe(
          v.string(),
          v.description('The postal code of the charitable organization.'),
        ),
        stateOrProvince: v.pipe(
          v.string(),
          v.description('The state or province of the charitable organization.'),
        ),
      }),
    ),
    v.description('The physical location of the item.'),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const GeoCoordinatesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latitude: v.pipe(
          v.number(),
          v.description('The latitude component of the geographic coordinate.'),
        ),
        longitude: v.pipe(
          v.number(),
          v.description('The longitude component of the geographic coordinate.'),
        ),
      }),
    ),
    v.description('Defines the format of a geographic coordinate.'),
  ),
  v.metadata({ ref: 'GeoCoordinates' }),
)

export type GeoCoordinates = v.InferOutput<typeof GeoCoordinatesSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(AddressSchema, v.description('The address of the charitable organization.')),
      geoCoordinates: v.pipe(
        GeoCoordinatesSchema,
        v.description('The geo-coordinates of the charitable organization.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        height: v.pipe(v.string(), v.description('The height of the logo image.')),
        imageUrl: v.pipe(v.string(), v.description('The URL to the logo image location.')),
        width: v.pipe(v.string(), v.description('The width of the logo image.')),
      }),
    ),
    v.description('The logo of the charitable organization.'),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const CharityOrgSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        charityOrgId: v.pipe(v.string(), v.description('The ID of the charitable organization.')),
        description: v.pipe(
          v.string(),
          v.description('The description of the charitable organization.'),
        ),
        location: v.pipe(
          LocationSchema,
          v.description('The location details of the charitable organization.'),
        ),
        logoImage: v.pipe(ImageSchema, v.description('The logo of the charitable organization.')),
        missionStatement: v.pipe(
          v.string(),
          v.description('The mission statement of the charitable organization.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the charitable organization.')),
        registrationId: v.pipe(
          v.string(),
          v.description(
            'The registration ID for the charitable organization.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> For the US marketplace, this is the EIN.</span>',
          ),
        ),
        website: v.pipe(
          v.string(),
          v.description('The link to the website for the charitable organization.'),
        ),
      }),
    ),
    v.description('The full location, ID, logo and other details of the charity organization.'),
  ),
  v.metadata({ ref: 'CharityOrg' }),
)

export type CharityOrg = v.InferOutput<typeof CharityOrgSchema>

export const CharitySearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        charityOrgs: v.pipe(
          v.array(CharityOrgSchema),
          v.description('The list of charitable organizations that match the search criteria.'),
        ),
        href: v.pipe(v.string(), v.description('The relative path to the current set of results.')),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of items, from the result set, returned in a single page.<br /><br /><b>Valid Values:</b> <code>1-100</code><br /><br /><b>Default:</b> <code>20</code>',
          ),
        ),
        next: v.pipe(v.string(), v.description('The relative path to the next set of results.')),
        offset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of items that will be skipped in the result set. This is used with the <b>limit</b> field to control the pagination of the output.<br /><br />For example, if the <b>offset</b> is set to <code>0</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 1 through 10 from the list of items returned. If the <b>offset</b> is set to <code>10</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 11 through 20 from the list of items returned.<br /><br /><b>Valid Values:</b> <code>0-10,000</code><br /><br /><b>Default:</b> <code>0</code>',
          ),
        ),
        prev: v.pipe(
          v.string(),
          v.description('The relative path to the previous set of results.'),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of matches for the search criteria.'),
        ),
      }),
    ),
    v.description('A single set of search results, with information for accessing other sets.'),
  ),
  v.metadata({ ref: 'CharitySearchResponse' }),
)

export type CharitySearchResponse = v.InferOutput<typeof CharitySearchResponseSchema>

export const ErrorParameterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The object of the error.')),
      value: v.pipe(v.string(), v.description('The value of the object.')),
    }),
  ),
  v.metadata({ ref: 'ErrorParameter' }),
)

export type ErrorParameter = v.InferOutput<typeof ErrorParameterSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(v.string(), v.description('Identifies the type of erro.')),
        domain: v.pipe(
          v.string(),
          v.description(
            'Name for the primary system where the error occurred. This is relevant for application errors.',
          ),
        ),
        errorId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('A unique number to identify the error.'),
        ),
        inputRefIds: v.pipe(
          v.array(v.string()),
          v.description('An array of request elements most closely associated to the error.'),
        ),
        longMessage: v.pipe(v.string(), v.description('A more detailed explanation of the error.')),
        message: v.pipe(
          v.string(),
          v.description(
            "Information on how to correct the problem, in the end user's terms and language where applicable.",
          ),
        ),
        outputRefIds: v.pipe(
          v.array(v.string()),
          v.description('An array of request elements most closely associated to the error.'),
        ),
        parameters: v.pipe(
          v.array(ErrorParameterSchema),
          v.description(
            'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
          ),
        ),
        subdomain: v.pipe(
          v.string(),
          v.description(
            'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
          ),
        ),
      }),
    ),
    v.description('This type defines the fields that can be returned in an error.'),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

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
