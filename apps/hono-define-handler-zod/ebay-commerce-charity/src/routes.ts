import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressSchema = z
  .object({
    city: z
      .string()
      .meta({ description: 'The city of the charitable organization.' })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          'The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html ">ISO 3166</a> standard of the country of the address. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/commerce/charity/types/bas:CountryCodeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'The postal code of the charitable organization.' })
      .exactOptional(),
    stateOrProvince: z
      .string()
      .meta({ description: 'The state or province of the charitable organization.' })
      .exactOptional(),
  })
  .meta({ description: 'The physical location of the item.' })

export type Address = z.infer<typeof AddressSchema>

export const GeoCoordinatesSchema = z
  .object({
    latitude: z
      .number()
      .meta({ description: 'The latitude component of the geographic coordinate.' })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'The longitude component of the geographic coordinate.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the format of a geographic coordinate.' })

export type GeoCoordinates = z.infer<typeof GeoCoordinatesSchema>

export const LocationSchema = z.object({
  address: AddressSchema.meta({
    description: 'The address of the charitable organization.',
  }).exactOptional(),
  geoCoordinates: GeoCoordinatesSchema.meta({
    description: 'The geo-coordinates of the charitable organization.',
  }).exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

export const ImageSchema = z
  .object({
    height: z.string().meta({ description: 'The height of the logo image.' }).exactOptional(),
    imageUrl: z
      .string()
      .meta({ description: 'The URL to the logo image location.' })
      .exactOptional(),
    width: z.string().meta({ description: 'The width of the logo image.' }).exactOptional(),
  })
  .meta({ description: 'The logo of the charitable organization.' })

export type Image = z.infer<typeof ImageSchema>

export const CharityOrgSchema = z
  .object({
    charityOrgId: z
      .string()
      .meta({ description: 'The ID of the charitable organization.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the charitable organization.' })
      .exactOptional(),
    location: LocationSchema.meta({
      description: 'The location details of the charitable organization.',
    }).exactOptional(),
    logoImage: ImageSchema.meta({
      description: 'The logo of the charitable organization.',
    }).exactOptional(),
    missionStatement: z
      .string()
      .meta({ description: 'The mission statement of the charitable organization.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the charitable organization.' })
      .exactOptional(),
    registrationId: z
      .string()
      .meta({
        description:
          'The registration ID for the charitable organization.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> For the US marketplace, this is the EIN.</span>',
      })
      .exactOptional(),
    website: z
      .string()
      .meta({ description: 'The link to the website for the charitable organization.' })
      .exactOptional(),
  })
  .meta({
    description: 'The full location, ID, logo and other details of the charity organization.',
  })

export type CharityOrg = z.infer<typeof CharityOrgSchema>

export const CharitySearchResponseSchema = z
  .object({
    charityOrgs: z
      .array(CharityOrgSchema)
      .meta({ description: 'The list of charitable organizations that match the search criteria.' })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The relative path to the current set of results.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items, from the result set, returned in a single page.<br /><br /><b>Valid Values:</b> <code>1-100</code><br /><br /><b>Default:</b> <code>20</code>',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({ description: 'The relative path to the next set of results.' })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of items that will be skipped in the result set. This is used with the <b>limit</b> field to control the pagination of the output.<br /><br />For example, if the <b>offset</b> is set to <code>0</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 1 through 10 from the list of items returned. If the <b>offset</b> is set to <code>10</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 11 through 20 from the list of items returned.<br /><br /><b>Valid Values:</b> <code>0-10,000</code><br /><br /><b>Default:</b> <code>0</code>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({ description: 'The relative path to the previous set of results.' })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of matches for the search criteria.' })
      .exactOptional(),
  })
  .meta({
    description: 'A single set of search results, with information for accessing other sets.',
  })

export type CharitySearchResponse = z.infer<typeof CharitySearchResponseSchema>

export const ErrorParameterSchema = z.object({
  name: z.string().meta({ description: 'The object of the error.' }).exactOptional(),
  value: z.string().meta({ description: 'The value of the object.' }).exactOptional(),
})

export type ErrorParameter = z.infer<typeof ErrorParameterSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'Identifies the type of erro.' }).exactOptional(),
    domain: z
      .string()
      .meta({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      })
      .exactOptional(),
    errorId: z
      .int32()
      .meta({ description: 'A unique number to identify the error.' })
      .exactOptional(),
    inputRefIds: z
      .array(z.string())
      .meta({ description: 'An array of request elements most closely associated to the error.' })
      .exactOptional(),
    longMessage: z
      .string()
      .meta({ description: 'A more detailed explanation of the error.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      })
      .exactOptional(),
    outputRefIds: z
      .array(z.string())
      .meta({ description: 'An array of request elements most closely associated to the error.' })
      .exactOptional(),
    parameters: z
      .array(ErrorParameterSchema)
      .meta({
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields that can be returned in an error.' })

export type Error = z.infer<typeof ErrorSchema>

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
  query: z.object({
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    q: z.string().exactOptional(),
    registration_ids: z.string().exactOptional(),
  }),
  header: z.object({ 'x-ebay-c-marketplace-id': z.string() }),
  response: CharitySearchResponseSchema,
})

export const getCharityOrgCharityOrgIdHandler = defineHandler({
  param: z.object({ charity_org_id: z.string() }),
  header: z.object({ 'x-ebay-c-marketplace-id': z.string() }),
  response: CharityOrgSchema,
})
