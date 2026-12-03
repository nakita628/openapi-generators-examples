import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AspectSchema = Schema.Struct({
  localizedName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The localized name of this category aspect.' }),
  ),
  localizedValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of the localized values of this category aspect.',
    }),
  ),
}).annotate({ description: 'This type contains the name and values of a category aspect.' })

export type Aspect = Schema.Schema.Type<typeof AspectSchema>

export const AspectValueDistributionSchema = Schema.Struct({
  localizedAspectValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The localized value of the category aspect identified by <b>refinement.aspectDistributions.localizedAspectName</b>.',
    }),
  ),
  matchCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The number of times the value of <b>localizedAspectValue</b> has been used for eBay product listings. By comparing this quantity to the <b>matchCount</b> for other values of the same aspect, you can present a histogram of the values to sellers, who can use that information to select which aspect value is most appropriate for their product. You can then include the user-selected value in the the <b>search</b> call's <b>aspect_filter</b> parameter to refine your search.",
    }),
  ),
  refinementHref: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A HATEOAS reference that further refines the search with this particular <b>localizedAspectValue</b>.',
    }),
  ),
}).annotate({
  description:
    'This type contains information about one value of a specified aspect. This value serves as a product refinement.',
})

export type AspectValueDistribution = Schema.Schema.Type<typeof AspectValueDistributionSchema>

export const AspectDistributionSchema = Schema.Struct({
  aspectValueDistributions: Schema.optionalKey(
    Schema.Array(AspectValueDistributionSchema).annotate({
      description:
        'Contains information about one or more values of the category aspect identified by <b>localizedAspectName</b>. ',
    }),
  ),
  localizedAspectName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The localized name of an aspect that is associated with the category identified by <b>dominantCategoryId</b>.',
    }),
  ),
}).annotate({
  description:
    'This type contains information about one category aspect that is associated with a specified category.',
})

export type AspectDistribution = Schema.Schema.Type<typeof AspectDistributionSchema>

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

export const ImageSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the image in pixels.',
    }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The eBay Picture Services (EPS) URL of the image.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the image in pixels.',
    }),
  ),
}).annotate({
  description:
    'This type contains information about a product image stored in eBay Picture Services (EPS).',
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const ProductSchema = Schema.Struct({
  additionalImages: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({
      description:
        'Contains information about  additional images associated with this product. For the primary image, see the <b>image</b> container.',
    }),
  ),
  aspects: Schema.optionalKey(
    Schema.Array(AspectSchema).annotate({
      description:
        'Contains an array of the category aspects and their values that are associated with this product.',
    }),
  ),
  brand: Schema.optionalKey(
    Schema.String.annotate({ description: "The manufacturer's brand name for this product." }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rich description of this product, which might contain HTML.',
    }),
  ),
  ean: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of all European Article Numbers (EANs) that identify this product.',
    }),
  ),
  epid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The eBay product ID of this product.' }),
  ),
  gtin: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of all GTINs that identify this product. Currently this can include EAN, ISBN, and UPC identifier types.',
    }),
  ),
  image: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Contains information about the primary image of this product. For more images of this product, see the <b>additionalImages</b> container.',
    }),
  ),
  isbn: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of all International Standard Book Numbers (ISBNs) that identify this product. ',
    }),
  ),
  mpn: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of all MPN values that the manufacturer uses to identify this product.',
    }),
  ),
  otherApplicableCategoryIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of category IDs (other than the value of <b>primaryCategoryId</b>) for all the leaf categories to which this product might belong.',
    }),
  ),
  primaryCategoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the leaf category that eBay recommends using to list this product, based on previous listings of similar products. Products in the eBay catalog are not automatically associated with any particular category, but using an inappropriate category can make it difficult for prospective buyers to find the product. For other possible categories that might be used, see <b>otherApplicableCategoryIds</b>.',
    }),
  ),
  productWebUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL for this product's eBay product page." }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of this product on eBay.' }),
  ),
  upc: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of Universal Product Codes (UPCs) that identify this product.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current version number of this product record in the catalog.',
    }),
  ),
}).annotate({
  description:
    "This type contains the full details of a specified product, including information about the product's identifiers, product images, aspects, and categories.",
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductSummarySchema = Schema.Struct({
  additionalImages: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({
      description:
        'Contains information about additional images associated with this product. For the primary image, see the <b>image</b> container.',
    }),
  ),
  aspects: Schema.optionalKey(
    Schema.Array(AspectSchema).annotate({
      description:
        'Contains an array of the category aspects and their values that are associated with this product.',
    }),
  ),
  brand: Schema.optionalKey(
    Schema.String.annotate({ description: "The manufacturer's brand name for this product." }),
  ),
  ean: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of all European Article Numbers (EANs) that identify this product.',
    }),
  ),
  epid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The eBay product ID of this product.' }),
  ),
  gtin: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of all GTINs that identify this product. This includes all of the values returned in the <b>ean</b>, <b>isbn</b>, and <b>upc</b> fields.',
    }),
  ),
  image: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Contains information about the primary image of this product. For more images of this product, see the <b>additionalImages</b> container.',
    }),
  ),
  isbn: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of all International Standard Book Numbers (ISBNs) that identify this product.',
    }),
  ),
  mpn: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of all Manufacturer Product Number (MPN) values that the manufacturer uses to identify this product.',
    }),
  ),
  productHref: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URI of the <b>getProduct</b> call request that retrieves this product's details.",
    }),
  ),
  productWebUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL for this product's eBay product page." }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of this product on eBay.' }),
  ),
  upc: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of Universal Product Codes (UPCs) that identify this product.',
    }),
  ),
}).annotate({
  description:
    "This type contains a summary of a specified product. The product summary includes information about the product's identifiers, product images, aspects, and the <b>getProduct</b> URL for retrieving the product details.",
})

export type ProductSummary = Schema.Schema.Type<typeof ProductSummarySchema>

export const RefinementSchema = Schema.Struct({
  aspectDistributions: Schema.optionalKey(
    Schema.Array(AspectDistributionSchema).annotate({
      description:
        'Contains information about one or more aspects that are associated with the category identified by <b>dominantCategoryId</b>.',
    }),
  ),
  dominantCategoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the category that eBay determines is most likely to cover the products matching the search criteria.',
    }),
  ),
}).annotate({
  description:
    'This type identifies a product category and the aspects associated with that category. Each aspect distribution container returns the distribution of values that have been used for the aspect.',
})

export type Refinement = Schema.Schema.Type<typeof RefinementSchema>

export const ProductSearchResponseSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is reserved for internal or future use. <!-- The URI of the <b>search</b> method request that produced this result set. -->',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of product summaries returned in the response. This is the <i>result set</i>, a subset of the full collection of products that match the search or filter criteria of this call. If the <b>limit</b> query parameter was included in the request, this field will have the same value. <br /><br /> <b>Default:</b> <code>50</code>',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is reserved for internal or future use. <!-- <i>Returned only if</i> there are more product records to retrieve from the current collection of matching products, this field contains the <b>search</b> call URI for the next result set. For example, the following URI returns records 41 thru 50 from the collection of matched products: <br /><br /> <code><i>path</i>/product_summary/search?limit=10&offset=40</code> <br /><br />  <span class="tablenote"><strong>Note:</strong> This feature employs a zero-based list, where the first product in the list has an offset of <code>0</code>.</span> -->',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This field is reserved for internal or future use. <!-- The distance (number of records) from the first product in the collection to the first product in this result set. If the <b>offset</b> query parameter was included in the request, this field will have the same value. The <b>offset</b> value is used in conjunction with the <b>limit</b> value to control the pagination of the output. For example, if <b>offset</b> is set to <code>30</code> and <b>limit</b> is set to <code>10</code>, the call retrieves products 31 thru 40 from the resulting collection of products. <br /><br />  <span class="tablenote"><strong>Note:</strong> This feature employs a zero-based list, where the first item in the list has an offset of <code>0</code>.</span> <br /><br /> <b>Default:</b> <code>0</code> (zero) -->',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is reserved for internal or future use.  !-- <i>Not returned if</i> the currently returned result set is the first set of product records from the current collection of matching products. This field contains the <b>search</b> call URI for the previous result set. For example, the following URI returns products 21 thru 30 from the collection of products: <br /><br /> <code><i>path</i>/product_summary/search?limit=10&offset=20</code> <br /><br />  <span class="tablenote"><strong>Note:</strong> This feature employs a zero-based list, where the first product in the list has an offset of <code>0</code>.</span> >',
    }),
  ),
  productSummaries: Schema.optionalKey(
    Schema.Array(ProductSummarySchema).annotate({
      description:
        "<i>Returned if</i> the <b>fieldGroups</b> query parameter was omitted from the request, or if it was included with a value of <code>MATCHING_PRODUCTS</code> or <code>FULL</code>. This container provides an array of product summaries in the current result set for products that match the combination of the <b>q</b>, <b>category_ids</b>, and <b>aspect_filter</b> parameters that were provided in the request. Each product summary includes information about the product's identifiers, product images, aspects, the product page URL, and the <b>getProduct</b> URL for retrieving the product details.",
    }),
  ),
  refinement: Schema.optionalKey(
    RefinementSchema.annotate({
      description:
        "<i>Returned only if</i> the <b>fieldGroups</b> query parameter was included in the request with a value of <code>ASPECT_REFINEMENTS</code> or <code>FULL</code>. <br /><br /> An aspect is a property of a category, used by sellers to provide details about the items they're listing. For example, the <i>Cell Phones &amp; Smartphones</i> category (#9355) includes a <i>Storage Capacity</i> aspect. <br /><br /> This container provides information about the distribution of values of a set of category aspects. The category aspects are those associated with the category that eBay determines is most likely to cover the products that match the search criteria.",
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This field is reserved for internal or future use. <!-- The total number of product records in the returned collection of matched products. >',
    }),
  ),
}).annotate({
  description:
    'This type contains the specifications for the collection of products that match the search or filter criteria of a <b>search</b> call. A maximum of 200 product summaries is returned (the result set), fewer if you include the <b>limit</b> query parameter in the request. ',
})

export type ProductSearchResponse = Schema.Schema.Type<typeof ProductSearchResponseSchema>

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.ebay.com/oauth2/authorize',
      scopes: {
        'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly':
          ' This scope would allow signed in user to read catalog data.',
        'https://api.ebay.com/oauth/api_scope/sell.inventory':
          'View and manage your inventory and offers',
      },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getProductEpidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ epid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const getProductSummarySearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      aspect_filter: Schema.optionalKey(Schema.String),
      category_ids: Schema.optionalKey(Schema.String),
      fieldgroups: Schema.optionalKey(Schema.String),
      gtin: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      mpn: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProductSearchResponseSchema),
})
