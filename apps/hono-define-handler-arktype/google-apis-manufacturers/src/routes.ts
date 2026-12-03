import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ImageSchema = type({
  'imageUrl?': type('string').describe(
    'The URL of the image. For crawled images, this is the provided URL. For uploaded images, this is a serving URL from Google if the image has been processed successfully.',
  ),
  'status?': type(
    "'STATUS_UNSPECIFIED' | 'PENDING_PROCESSING' | 'PENDING_CRAWL' | 'OK' | 'ROBOTED' | 'XROBOTED' | 'CRAWL_ERROR' | 'PROCESSING_ERROR' | 'DECODING_ERROR' | 'TOO_BIG' | 'CRAWL_SKIPPED' | 'HOSTLOADED' | 'HTTP_404'",
  ).describe('The status of the image. @OutputOnly'),
  'type?': type("'TYPE_UNSPECIFIED' | 'CRAWLED' | 'UPLOADED'").describe(
    'The type of the image, i.e., crawled or uploaded. @OutputOnly',
  ),
}).describe('An image.')

export type Image = typeof ImageSchema.infer

export const CapacitySchema = type({
  'unit?': type('string').describe('The unit of the capacity, i.e., MB, GB, or TB.'),
  'value?': type('string').describe('The numeric value of the capacity.'),
}).describe(
  'The capacity of a product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
)

export type Capacity = typeof CapacitySchema.infer

export const CountSchema = type({
  'unit?': type('string').describe('The unit in which these products are counted.'),
  'value?': type('string').describe('The numeric value of the number of products in a package.'),
}).describe(
  'The number of products in a single package. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
)

export type Count = typeof CountSchema.infer

export const FeatureDescriptionSchema = type({
  'headline?': type('string').describe('A short description of the feature.'),
  'image?': ImageSchema.describe('An optional image describing the feature.'),
  'text?': type('string').describe('A detailed description of the feature.'),
}).describe(
  'A feature description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
)

export type FeatureDescription = typeof FeatureDescriptionSchema.infer

export const GrocerySchema = type({
  'activeIngredients?': type('string').describe('Active ingredients.'),
  'alcoholByVolume?': type('number').describe('Alcohol by volume.'),
  'allergens?': type('string').describe('Allergens.'),
  'derivedNutritionClaim?': type('string[]').describe('Derived nutrition claim.'),
  'directions?': type('string').describe('Directions.'),
  'indications?': type('string').describe('Indications.'),
  'ingredients?': type('string').describe('Ingredients.'),
  'nutritionClaim?': type('string[]').describe('Nutrition claim.'),
  'storageInstructions?': type('string').describe('Storage instructions.'),
})

export type Grocery = typeof GrocerySchema.infer

export const FloatUnitSchema = type({
  'amount?': type('number').describe('amount.'),
  'unit?': type('string').describe('unit.'),
}).describe('Combination of float amount and unit.')

export type FloatUnit = typeof FloatUnitSchema.infer

export const VoluntaryNutritionFactSchema = type({
  'dailyPercentage?': type('number').describe('Daily percentage.'),
  'name?': type('string').describe('Name.'),
  'value?': FloatUnitSchema.describe('Value.'),
}).describe('Voluntary Nutrition Facts.')

export type VoluntaryNutritionFact = typeof VoluntaryNutritionFactSchema.infer

export const NutritionSchema = type({
  'addedSugars?': FloatUnitSchema.describe('Added sugars.'),
  'addedSugarsDailyPercentage?': type('number').describe('Added sugars daily percentage.'),
  'calcium?': FloatUnitSchema.describe('Calcium.'),
  'calciumDailyPercentage?': type('number').describe('Calcium daily percentage.'),
  'cholesterol?': FloatUnitSchema.describe('Cholesterol.'),
  'cholesterolDailyPercentage?': type('number').describe('Cholesterol daily percentage.'),
  'dietaryFiber?': FloatUnitSchema.describe('Dietary fiber.'),
  'dietaryFiberDailyPercentage?': type('number').describe('Dietary fiber daily percentage.'),
  'energy?': FloatUnitSchema.describe('Mandatory Nutrition Facts. Energy.'),
  'energyFromFat?': FloatUnitSchema.describe('Energy from fat.'),
  'folateDailyPercentage?': type('number').describe('Folate daily percentage.'),
  'folateFolicAcid?': FloatUnitSchema.describe('Folate folic acid.'),
  'folateMcgDfe?': type('number').describe('Folate mcg DFE.'),
  'iron?': FloatUnitSchema.describe('Iron.'),
  'ironDailyPercentage?': type('number').describe('Iron daily percentage.'),
  'monounsaturatedFat?': FloatUnitSchema.describe('Monounsaturated fat.'),
  'nutritionFactMeasure?': type('string').describe('Nutrition fact measure.'),
  'polyols?': FloatUnitSchema.describe('Polyols.'),
  'polyunsaturatedFat?': FloatUnitSchema.describe('Polyunsaturated fat.'),
  'potassium?': FloatUnitSchema.describe('Potassium.'),
  'potassiumDailyPercentage?': type('number').describe('Potassium daily percentage.'),
  'preparedSizeDescription?': type('string').describe('Prepared size description.'),
  'protein?': FloatUnitSchema.describe('Protein.'),
  'proteinDailyPercentage?': type('number').describe('Protein daily percentage.'),
  'saturatedFat?': FloatUnitSchema.describe('Saturated fat.'),
  'saturatedFatDailyPercentage?': type('number').describe('Saturated fat daily percentage.'),
  'servingSizeDescription?': type('string').describe(
    'Food Serving Size. Serving size description.',
  ),
  'servingSizeMeasure?': FloatUnitSchema.describe('Serving size measure.'),
  'servingsPerContainer?': type('string').describe('Servings per container.'),
  'sodium?': FloatUnitSchema.describe('Sodium.'),
  'sodiumDailyPercentage?': type('number').describe('Sodium daily percentage.'),
  'starch?': FloatUnitSchema.describe('Starch.'),
  'totalCarbohydrate?': FloatUnitSchema.describe('Total carbohydrate.'),
  'totalCarbohydrateDailyPercentage?': type('number').describe(
    'Total carbohydrate daily percentage.',
  ),
  'totalFat?': FloatUnitSchema.describe('Total fat.'),
  'totalFatDailyPercentage?': type('number').describe('Total fat daily percentage.'),
  'totalSugars?': FloatUnitSchema.describe('Total sugars.'),
  'totalSugarsDailyPercentage?': type('number').describe('Total sugars daily percentage.'),
  'transFat?': FloatUnitSchema.describe('Trans fat.'),
  'transFatDailyPercentage?': type('number').describe('Trans fat daily percentage.'),
  'vitaminD?': FloatUnitSchema.describe('Vitamin D.'),
  'vitaminDDailyPercentage?': type('number').describe('Vitamin D daily percentage.'),
  'voluntaryNutritionFact?': type(VoluntaryNutritionFactSchema)
    .array()
    .describe('Voluntary nutrition fact.'),
})

export type Nutrition = typeof NutritionSchema.infer

export const ProductDetailSchema = type({
  'attributeName?': type('string').describe('The name of the attribute.'),
  'attributeValue?': type('string').describe('The value of the attribute.'),
  'sectionName?': type('string').describe(
    'A short section name that can be reused between multiple product details.',
  ),
}).describe(
  'A product detail of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
)

export type ProductDetail = typeof ProductDetailSchema.infer

export const PriceSchema = type({
  'amount?': type('string').describe('The numeric value of the price.'),
  'currency?': type('string').describe('The currency in which the price is denoted.'),
}).describe('A price.')

export type Price = typeof PriceSchema.infer

export const AttributesSchema = type({
  'additionalImageLink?': type(ImageSchema)
    .array()
    .describe(
      'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
    ),
  'ageGroup?': type('string').describe(
    'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
  ),
  'brand?': type('string').describe(
    'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
  ),
  'capacity?': CapacitySchema.describe(
    'The capacity of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
  ),
  'color?': type('string').describe(
    'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
  ),
  'count?': CountSchema.describe(
    'The count of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
  ),
  'description?': type('string').describe(
    'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
  ),
  'disclosureDate?': type('string').describe(
    'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
  ),
  'excludedDestination?': type('string[]').describe(
    'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
  ),
  'featureDescription?': type(FeatureDescriptionSchema)
    .array()
    .describe(
      'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
    ),
  'flavor?': type('string').describe(
    'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
  ),
  'format?': type('string').describe(
    'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
  ),
  'gender?': type('string').describe(
    'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
  ),
  'grocery?': GrocerySchema.describe(
    'Grocery Attributes. See more at https://support.google.com/manufacturers/answer/12098458#grocery.',
  ),
  'gtin?': type('string[]').describe(
    'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
  ),
  'imageLink?': ImageSchema.describe(
    'The image of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#image.',
  ),
  'includedDestination?': type('string[]').describe(
    'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
  ),
  'itemGroupId?': type('string').describe(
    'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
  ),
  'material?': type('string').describe(
    'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
  ),
  'mpn?': type('string').describe(
    'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
  ),
  'nutrition?': NutritionSchema.describe(
    'Nutrition Attributes. See more at https://support.google.com/manufacturers/answer/12098458#food-servings.',
  ),
  'pattern?': type('string').describe(
    'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
  ),
  'productDetail?': type(ProductDetailSchema)
    .array()
    .describe(
      'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
    ),
  'productHighlight?': type('string[]').describe(
    'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
  ),
  'productLine?': type('string').describe(
    'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
  ),
  'productName?': type('string').describe(
    'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
  ),
  'productPageUrl?': type('string').describe(
    'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
  ),
  'productType?': type('string[]').describe(
    'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
  ),
  'releaseDate?': type('string').describe(
    'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
  ),
  'richProductContent?': type('string[]').describe(
    'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
  ),
  'scent?': type('string').describe(
    'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
  ),
  'size?': type('string').describe(
    'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
  ),
  'sizeSystem?': type('string').describe(
    'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
  ),
  'sizeType?': type('string[]').describe(
    'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
  ),
  'suggestedRetailPrice?': PriceSchema.describe(
    'The suggested retail price (MSRP) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#price.',
  ),
  'targetClientId?': type('string').describe(
    'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
  ),
  'theme?': type('string').describe(
    'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
  ),
  'title?': type('string').describe(
    'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
  ),
  'videoLink?': type('string[]').describe(
    'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
  ),
}).describe(
  'Attributes of the product. For more information, see https://support.google.com/manufacturers/answer/6124116.',
)

export type Attributes = typeof AttributesSchema.infer

export const CertificationSchema = type({
  'authority?': type('string').describe('Required. Name of the certification body.'),
  'link?': type('string').describe('Optional. A URL link to the certification.'),
  'logo?': type('string').describe('Optional. A URL link to the certification logo.'),
  'name?': type('string').describe('Required. Name of the certification.'),
  'validUntil?': type('string').describe('Optional. The expiration date (UTC).'),
  'value?': type('string').describe('Required. A custom value of the certification.'),
}).describe('Description of a certification.')

export type Certification = typeof CertificationSchema.infer

export const DestinationStatusSchema = type({
  'destination?': type('string').describe('The name of the destination.'),
  'status?': type("'UNKNOWN' | 'ACTIVE' | 'PENDING' | 'DISAPPROVED'").describe(
    'The status of the destination.',
  ),
}).describe('The destination status.')

export type DestinationStatus = typeof DestinationStatusSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const IssueSchema = type({
  'attribute?': type('string').describe(
    'If present, the attribute that triggered the issue. For more information about attributes, see https://support.google.com/manufacturers/answer/6124116.',
  ),
  'description?': type('string').describe(
    'Longer description of the issue focused on how to resolve it.',
  ),
  'destination?': type('string').describe('The destination this issue applies to.'),
  'resolution?': type("'RESOLUTION_UNSPECIFIED' | 'USER_ACTION' | 'PENDING_PROCESSING'").describe(
    'What needs to happen to resolve the issue.',
  ),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'ERROR' | 'WARNING' | 'INFO'").describe(
    'The severity of the issue.',
  ),
  'timestamp?': type('string').describe('The timestamp when this issue appeared.'),
  'title?': type('string').describe('Short title describing the nature of the issue.'),
  'type?': type('string').describe(
    'The server-generated type of the issue, for example, “INCORRECT_TEXT_FORMATTING”, “IMAGE_NOT_SERVEABLE”, etc.',
  ),
}).describe('Product issue.')

export type Issue = typeof IssueSchema.infer

export const ProductCertificationSchema = type({
  'brand?': type('string').describe(
    "Required. This is the product's brand name. The brand is used to help identify your product.",
  ),
  'certification?': type(CertificationSchema)
    .array()
    .describe('Required. A list of certifications to link to the described product.'),
  'countryCode?': type('string[]').describe(
    'Optional. A 2-letter country code (ISO 3166-1 Alpha 2).',
  ),
  'destinationStatuses?': type(DestinationStatusSchema)
    .array()
    .describe('Output only. The statuses of the destinations.'),
  'issues?': type(IssueSchema)
    .array()
    .describe('Output only. A server-generated list of issues associated with the product.'),
  'mpn?': type('string[]').describe(
    'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
  ),
  'name?': type('string').describe(
    'Required. The unique name identifier of a product certification Format: accounts/{account}/languages/{language_code}/productCertifications/{id} Where `id` is a some unique identifier and `language_code` is a 2-letter ISO 639-1 code of a Shopping supported language according to https://support.google.com/merchants/answer/160637.',
  ),
  'productCode?': type('string[]').describe('Optional. Another name for GTIN.'),
  'productType?': type('string[]').describe(
    'Optional. These are your own product categorization system in your product data.',
  ),
  'title?': type('string').describe(
    'Required. This is to clearly identify the product you are certifying.',
  ),
}).describe('Product certification data.')

export type ProductCertification = typeof ProductCertificationSchema.infer

export const ListProductCertificationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'productCertifications?': type(ProductCertificationSchema)
    .array()
    .describe('The product certifications from the specified certification body.'),
}).describe('Response for ListProductCertifications method.')

export type ListProductCertificationsResponse = typeof ListProductCertificationsResponseSchema.infer

export const ProductSchema = type({
  'attributes?': AttributesSchema.describe(
    'Attributes of the product uploaded to the Manufacturer Center. Manually edited attributes are taken into account.',
  ),
  'contentLanguage?': type('string').describe(
    'The content language of the product as a two-letter ISO 639-1 language code (for example, en).',
  ),
  'destinationStatuses?': type(DestinationStatusSchema)
    .array()
    .describe('The status of the destinations.'),
  'issues?': type(IssueSchema)
    .array()
    .describe('A server-generated list of issues associated with the product.'),
  'name?': type('string').describe(
    'Name in the format `{target_country}:{content_language}:{product_id}`. `target_country` - The target country of the product as a CLDR territory code (for example, US). `content_language` - The content language of the product as a two-letter ISO 639-1 language code (for example, en). `product_id` - The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
  ),
  'parent?': type('string').describe(
    'Parent ID in the format `accounts/{account_id}`. `account_id` - The ID of the Manufacturer Center account.',
  ),
  'productId?': type('string').describe(
    'The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
  ),
  'targetCountry?': type('string').describe(
    'The target country of the product as a CLDR territory code (for example, US).',
  ),
}).describe('Product data.')

export type Product = typeof ProductSchema.infer

export const ListProductsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of product statuses.',
  ),
  'products?': type(ProductSchema).array().describe('List of the products.'),
})

export type ListProductsResponse = typeof ListProductsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/manufacturercenter':
          'Manage your product listings for Google Manufacturer Center',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/manufacturercenter':
          'Manage your product listings for Google Manufacturer Center',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProductCertificationSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProductCertificationSchema['~standard'] },
  response: { '~standard': ProductCertificationSchema['~standard'] },
})

export const getV1ParentProductCertificationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProductCertificationsResponseSchema['~standard'] },
})

export const getV1ParentProductsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNKNOWN' | 'ATTRIBUTES' | 'ISSUES' | 'DESTINATION_STATUSES'").array(),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProductsResponseSchema['~standard'] },
})

export const getV1ParentProductsNameHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNKNOWN' | 'ATTRIBUTES' | 'ISSUES' | 'DESTINATION_STATUSES'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ProductSchema['~standard'] },
})

export const putV1ParentProductsNameHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AttributesSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const deleteV1ParentProductsNameHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})
