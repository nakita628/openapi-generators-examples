import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProductSearchResponseSchema } from '../components'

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

export const productSummaryHandler = new Hono().get(
  '/product_summary/search',
  describeRoute({
    description:
      'This method searches for and retrieves summaries of one or more products in the eBay catalog that match the search criteria provided by a seller. The seller can use the summaries to select the product in the eBay catalog that corresponds to the item that the seller wants to offer for sale. When a corresponding product is found and adopted by the seller, eBay will use the product information to populate the item listing. The criteria supported by <b>search</b> include keywords, product categories, and category aspects. To see the full details of a selected product, use the <b>getProduct</b> call. <br /><br /> In addition to product summaries, this method can also be used to identify <i>refinements</i>, which help you to better pinpoint the product you\'re looking for. A refinement consists of one or more <i>aspect</i> values and a count of the number of times that each value has been used in previous eBay listings. An aspect is a property (e.g. color or size) of an eBay category, used by sellers to provide details about the items they\'re listing. The <b>refinement</b> container is returned when you include the <b>fieldGroups</b> query parameter in the request with a value of <code>ASPECT_REFINEMENTS</code> or <code>FULL</code>. <br /><br /> <span style="padding: 15px 20px; display: block; border: 1px solid #cccccc"><b>Example</b> <br />A seller wants to find a product that is "gray" in color, but doesn\'t know what term the manufacturer uses for that color. It might be <code>Silver</code>, <code>Brushed Nickel</code>, <code>Pewter</code>, or even <code>Grey</code>. The returned <b>refinement</b> container identifies all aspects that have been used in past listings for products that match your search criteria, along with all of the values those aspects have taken, and the number of times each value was used. You can use this data to present the seller with a histogram of the values of each aspect. The seller can see which color values have been used in the past, and how frequently they have been used, and selects the most likely value or values for their product. You issue the <b>search</b> method again with those values in the <b>aspect_filter</b> parameter to narrow down the collection of products returned by the call.</span> <br /><br /> Although all query parameters are optional, this method must include at least the <b>q</b> parameter, or the <b>category_ids</b>, <b>gtin</b>, or <b>mpn</b> parameter with a valid value. If you provide more than one of these parameters, they will be combined with a logical AND to further refine the returned collection of matching products. <br /><br /> <span class="tablenote"><strong>Note:</strong> This method requires that certain special characters in the query parameters be percent-encoded: <br /><br /> &nbsp;&nbsp;&nbsp;&nbsp;<code>(space)</code> = <code>%20</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>,</code> = <code>%2C</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>:</code> = <code>%3A</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>[</code> = <code>%5B</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>]</code> = <code>%5D</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>{</code> = <code>%7B</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>|</code> = <code>%7C</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>}</code> = <code>%7D</code> <br /><br /> This requirement applies to all query parameter values. However, for readability, method examples and samples in this documentation will not use the encoding.</span> <br /><br /> This method returns product summaries rather than the full details of the products. To retrieve the full details of a product, use the <b>getProduct</b> method with an ePID.',
    operationId: 'search',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ProductSearchResponseSchema)) },
        },
        description: 'Success',
      },
      '204': { description: 'No Content' },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '75001': {
              category: 'REQUEST',
              description:
                "The call must have a valid 'q', or 'category_ids' or 'gtin' or 'mpn' query parameter.",
              domain: 'API_CATALOG',
            },
            '75004': {
              category: 'REQUEST',
              description: "The 'limit' value should be between 1 and 200 (inclusive).",
              domain: 'API_CATALOG',
            },
            '75006': {
              category: 'REQUEST',
              description:
                'Top level category browsing is not allowed. Please provide keywords or more filters for the applied top level category.',
              domain: 'API_CATALOG',
            },
            '75007': {
              category: 'REQUEST',
              description:
                'Currently, the {marketplaceId} marketplace is not supported. The supported Marketplaces are: {allowedMarketplaces} .',
              domain: 'API_CATALOG',
            },
            '75008': {
              category: 'REQUEST',
              description:
                "The 'fieldgroups' value {fieldgroups} is invalid. The supported fieldgroups are: {supportedFieldgroups}",
              domain: 'API_CATALOG',
            },
            '75012': {
              category: 'REQUEST',
              description:
                'The aspect_filter format is invalid. For more information, see the API call reference documentation.',
              domain: 'API_CATALOG',
            },
            '75013': {
              category: 'REQUEST',
              description:
                "The 'aspect_filter' query parameter must include a categoryId. For more information, see the API call reference documentation.",
              domain: 'API_CATALOG',
            },
            '75014': {
              category: 'REQUEST',
              description:
                "The categoryId in 'aspect_filter' query parameter is invalid. For more information, see the API call reference documentation.",
              domain: 'API_CATALOG',
            },
            '75015': {
              category: 'REQUEST',
              description: 'Insufficient permissions to fulfill the request.',
              domain: 'API_CATALOG',
            },
            '75017': {
              category: 'REQUEST',
              description: 'The specified GTIN value is invalid.',
              domain: 'API_CATALOG',
            },
            '75018': {
              category: 'REQUEST',
              description: "The call must be made with either 'q' or 'gtin/mpn'.",
              domain: 'API_CATALOG',
            },
            '75019': {
              category: 'REQUEST',
              description: "The call with 'gtin/mpn' cannot be made with aspect_filter.",
              domain: 'API_CATALOG',
            },
          },
        },
      },
      '403': { description: 'Forbidden' },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '75000': {
              category: 'APPLICATION',
              description:
                'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
              domain: 'API_CATALOG',
            },
          },
        },
      },
    },
    security: [
      {
        api_auth: [
          'https://api.ebay.com/oauth/api_scope/sell.inventory',
          'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
        ],
      },
    ],
    tags: ['product_summary'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        aspect_filter: Type.Optional(Type.String()),
        category_ids: Type.Optional(Type.String()),
        fieldgroups: Type.Optional(Type.String()),
        gtin: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        mpn: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
