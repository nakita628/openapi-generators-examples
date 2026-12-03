import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ImageSchema = Schema.Struct({
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the image. For crawled images, this is the provided URL. For uploaded images, this is a serving URL from Google if the image has been processed successfully.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'PENDING_PROCESSING',
      'PENDING_CRAWL',
      'OK',
      'ROBOTED',
      'XROBOTED',
      'CRAWL_ERROR',
      'PROCESSING_ERROR',
      'DECODING_ERROR',
      'TOO_BIG',
      'CRAWL_SKIPPED',
      'HOSTLOADED',
      'HTTP_404',
    ]).annotate({ description: 'The status of the image. @OutputOnly' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'CRAWLED', 'UPLOADED']).annotate({
      description: 'The type of the image, i.e., crawled or uploaded. @OutputOnly',
    }),
  ),
}).annotate({ description: 'An image.' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const CapacitySchema = Schema.Struct({
  unit: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unit of the capacity, i.e., MB, GB, or TB.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The numeric value of the capacity.' }),
  ),
}).annotate({
  description:
    'The capacity of a product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
})

export type Capacity = Schema.Schema.Type<typeof CapacitySchema>

export const CountSchema = Schema.Struct({
  unit: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unit in which these products are counted.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The numeric value of the number of products in a package.',
    }),
  ),
}).annotate({
  description:
    'The number of products in a single package. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
})

export type Count = Schema.Schema.Type<typeof CountSchema>

export const FeatureDescriptionSchema = Schema.Struct({
  headline: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short description of the feature.' }),
  ),
  image: Schema.optionalKey(
    ImageSchema.annotate({ description: 'An optional image describing the feature.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description of the feature.' }),
  ),
}).annotate({
  description:
    'A feature description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
})

export type FeatureDescription = Schema.Schema.Type<typeof FeatureDescriptionSchema>

export const GrocerySchema = Schema.Struct({
  activeIngredients: Schema.optionalKey(
    Schema.String.annotate({ description: 'Active ingredients.' }),
  ),
  alcoholByVolume: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Alcohol by volume.' }),
  ),
  allergens: Schema.optionalKey(Schema.String.annotate({ description: 'Allergens.' })),
  derivedNutritionClaim: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Derived nutrition claim.' }),
  ),
  directions: Schema.optionalKey(Schema.String.annotate({ description: 'Directions.' })),
  indications: Schema.optionalKey(Schema.String.annotate({ description: 'Indications.' })),
  ingredients: Schema.optionalKey(Schema.String.annotate({ description: 'Ingredients.' })),
  nutritionClaim: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Nutrition claim.' }),
  ),
  storageInstructions: Schema.optionalKey(
    Schema.String.annotate({ description: 'Storage instructions.' }),
  ),
})

export type Grocery = Schema.Schema.Type<typeof GrocerySchema>

export const FloatUnitSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'amount.' })),
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'unit.' })),
}).annotate({ description: 'Combination of float amount and unit.' })

export type FloatUnit = Schema.Schema.Type<typeof FloatUnitSchema>

export const VoluntaryNutritionFactSchema = Schema.Struct({
  dailyPercentage: Schema.optionalKey(Schema.Number.annotate({ description: 'Daily percentage.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
  value: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Value.' })),
}).annotate({ description: 'Voluntary Nutrition Facts.' })

export type VoluntaryNutritionFact = Schema.Schema.Type<typeof VoluntaryNutritionFactSchema>

export const NutritionSchema = Schema.Struct({
  addedSugars: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Added sugars.' })),
  addedSugarsDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Added sugars daily percentage.' }),
  ),
  calcium: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Calcium.' })),
  calciumDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Calcium daily percentage.' }),
  ),
  cholesterol: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Cholesterol.' })),
  cholesterolDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cholesterol daily percentage.' }),
  ),
  dietaryFiber: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Dietary fiber.' })),
  dietaryFiberDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Dietary fiber daily percentage.' }),
  ),
  energy: Schema.optionalKey(
    FloatUnitSchema.annotate({ description: 'Mandatory Nutrition Facts. Energy.' }),
  ),
  energyFromFat: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Energy from fat.' })),
  folateDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Folate daily percentage.' }),
  ),
  folateFolicAcid: Schema.optionalKey(
    FloatUnitSchema.annotate({ description: 'Folate folic acid.' }),
  ),
  folateMcgDfe: Schema.optionalKey(Schema.Number.annotate({ description: 'Folate mcg DFE.' })),
  iron: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Iron.' })),
  ironDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Iron daily percentage.' }),
  ),
  monounsaturatedFat: Schema.optionalKey(
    FloatUnitSchema.annotate({ description: 'Monounsaturated fat.' }),
  ),
  nutritionFactMeasure: Schema.optionalKey(
    Schema.String.annotate({ description: 'Nutrition fact measure.' }),
  ),
  polyols: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Polyols.' })),
  polyunsaturatedFat: Schema.optionalKey(
    FloatUnitSchema.annotate({ description: 'Polyunsaturated fat.' }),
  ),
  potassium: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Potassium.' })),
  potassiumDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Potassium daily percentage.' }),
  ),
  preparedSizeDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Prepared size description.' }),
  ),
  protein: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Protein.' })),
  proteinDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Protein daily percentage.' }),
  ),
  saturatedFat: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Saturated fat.' })),
  saturatedFatDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Saturated fat daily percentage.' }),
  ),
  servingSizeDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Food Serving Size. Serving size description.' }),
  ),
  servingSizeMeasure: Schema.optionalKey(
    FloatUnitSchema.annotate({ description: 'Serving size measure.' }),
  ),
  servingsPerContainer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Servings per container.' }),
  ),
  sodium: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Sodium.' })),
  sodiumDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Sodium daily percentage.' }),
  ),
  starch: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Starch.' })),
  totalCarbohydrate: Schema.optionalKey(
    FloatUnitSchema.annotate({ description: 'Total carbohydrate.' }),
  ),
  totalCarbohydrateDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total carbohydrate daily percentage.' }),
  ),
  totalFat: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Total fat.' })),
  totalFatDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total fat daily percentage.' }),
  ),
  totalSugars: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Total sugars.' })),
  totalSugarsDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total sugars daily percentage.' }),
  ),
  transFat: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Trans fat.' })),
  transFatDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Trans fat daily percentage.' }),
  ),
  vitaminD: Schema.optionalKey(FloatUnitSchema.annotate({ description: 'Vitamin D.' })),
  vitaminDDailyPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Vitamin D daily percentage.' }),
  ),
  voluntaryNutritionFact: Schema.optionalKey(
    Schema.Array(VoluntaryNutritionFactSchema).annotate({
      description: 'Voluntary nutrition fact.',
    }),
  ),
})

export type Nutrition = Schema.Schema.Type<typeof NutritionSchema>

export const ProductDetailSchema = Schema.Struct({
  attributeName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the attribute.' }),
  ),
  attributeValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the attribute.' }),
  ),
  sectionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short section name that can be reused between multiple product details.',
    }),
  ),
}).annotate({
  description:
    'A product detail of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
})

export type ProductDetail = Schema.Schema.Type<typeof ProductDetailSchema>

export const PriceSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The numeric value of the price.' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency in which the price is denoted.' }),
  ),
}).annotate({ description: 'A price.' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const AttributesSchema = Schema.Struct({
  additionalImageLink: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({
      description:
        'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
    }),
  ),
  ageGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
    }),
  ),
  brand: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
    }),
  ),
  capacity: Schema.optionalKey(
    CapacitySchema.annotate({
      description:
        'The capacity of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
    }),
  ),
  count: Schema.optionalKey(
    CountSchema.annotate({
      description:
        'The count of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
    }),
  ),
  disclosureDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
    }),
  ),
  excludedDestination: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
    }),
  ),
  featureDescription: Schema.optionalKey(
    Schema.Array(FeatureDescriptionSchema).annotate({
      description:
        'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
    }),
  ),
  flavor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
    }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
    }),
  ),
  grocery: Schema.optionalKey(
    GrocerySchema.annotate({
      description:
        'Grocery Attributes. See more at https://support.google.com/manufacturers/answer/12098458#grocery.',
    }),
  ),
  gtin: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
    }),
  ),
  imageLink: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'The image of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#image.',
    }),
  ),
  includedDestination: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
    }),
  ),
  itemGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
    }),
  ),
  material: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
    }),
  ),
  mpn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
    }),
  ),
  nutrition: Schema.optionalKey(
    NutritionSchema.annotate({
      description:
        'Nutrition Attributes. See more at https://support.google.com/manufacturers/answer/12098458#food-servings.',
    }),
  ),
  pattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
    }),
  ),
  productDetail: Schema.optionalKey(
    Schema.Array(ProductDetailSchema).annotate({
      description:
        'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
    }),
  ),
  productHighlight: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
    }),
  ),
  productLine: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
    }),
  ),
  productName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
    }),
  ),
  productPageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
    }),
  ),
  productType: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
    }),
  ),
  releaseDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
    }),
  ),
  richProductContent: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
    }),
  ),
  scent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
    }),
  ),
  sizeSystem: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
    }),
  ),
  sizeType: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
    }),
  ),
  suggestedRetailPrice: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The suggested retail price (MSRP) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#price.',
    }),
  ),
  targetClientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
    }),
  ),
  theme: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
    }),
  ),
  videoLink: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
    }),
  ),
}).annotate({
  description:
    'Attributes of the product. For more information, see https://support.google.com/manufacturers/answer/6124116.',
})

export type Attributes = Schema.Schema.Type<typeof AttributesSchema>

export const CertificationSchema = Schema.Struct({
  authority: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the certification body.' }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A URL link to the certification.' }),
  ),
  logo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A URL link to the certification logo.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the certification.' }),
  ),
  validUntil: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The expiration date (UTC).' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A custom value of the certification.' }),
  ),
}).annotate({ description: 'Description of a certification.' })

export type Certification = Schema.Schema.Type<typeof CertificationSchema>

export const DestinationStatusSchema = Schema.Struct({
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the destination.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'ACTIVE', 'PENDING', 'DISAPPROVED']).annotate({
      description: 'The status of the destination.',
    }),
  ),
}).annotate({ description: 'The destination status.' })

export type DestinationStatus = Schema.Schema.Type<typeof DestinationStatusSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const IssueSchema = Schema.Struct({
  attribute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If present, the attribute that triggered the issue. For more information about attributes, see https://support.google.com/manufacturers/answer/6124116.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Longer description of the issue focused on how to resolve it.',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'The destination this issue applies to.' }),
  ),
  resolution: Schema.optionalKey(
    Schema.Literals(['RESOLUTION_UNSPECIFIED', 'USER_ACTION', 'PENDING_PROCESSING']).annotate({
      description: 'What needs to happen to resolve the issue.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO']).annotate({
      description: 'The severity of the issue.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when this issue appeared.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short title describing the nature of the issue.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-generated type of the issue, for example, “INCORRECT_TEXT_FORMATTING”, “IMAGE_NOT_SERVEABLE”, etc.',
    }),
  ),
}).annotate({ description: 'Product issue.' })

export type Issue = Schema.Schema.Type<typeof IssueSchema>

export const ProductCertificationSchema = Schema.Struct({
  brand: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. This is the product's brand name. The brand is used to help identify your product.",
    }),
  ),
  certification: Schema.optionalKey(
    Schema.Array(CertificationSchema).annotate({
      description: 'Required. A list of certifications to link to the described product.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. A 2-letter country code (ISO 3166-1 Alpha 2).',
    }),
  ),
  destinationStatuses: Schema.optionalKey(
    Schema.Array(DestinationStatusSchema).annotate({
      description: 'Output only. The statuses of the destinations.',
      readOnly: true,
    }),
  ),
  issues: Schema.optionalKey(
    Schema.Array(IssueSchema).annotate({
      description: 'Output only. A server-generated list of issues associated with the product.',
      readOnly: true,
    }),
  ),
  mpn: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique name identifier of a product certification Format: accounts/{account}/languages/{language_code}/productCertifications/{id} Where `id` is a some unique identifier and `language_code` is a 2-letter ISO 639-1 code of a Shopping supported language according to https://support.google.com/merchants/answer/160637.',
    }),
  ),
  productCode: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Optional. Another name for GTIN.' }),
  ),
  productType: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. These are your own product categorization system in your product data.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. This is to clearly identify the product you are certifying.',
    }),
  ),
}).annotate({ description: 'Product certification data.' })

export type ProductCertification = Schema.Schema.Type<typeof ProductCertificationSchema>

export const ListProductCertificationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  productCertifications: Schema.optionalKey(
    Schema.Array(ProductCertificationSchema).annotate({
      description: 'The product certifications from the specified certification body.',
    }),
  ),
}).annotate({ description: 'Response for ListProductCertifications method.' })

export type ListProductCertificationsResponse = Schema.Schema.Type<
  typeof ListProductCertificationsResponseSchema
>

export const ProductSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    AttributesSchema.annotate({
      description:
        'Attributes of the product uploaded to the Manufacturer Center. Manually edited attributes are taken into account.',
    }),
  ),
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content language of the product as a two-letter ISO 639-1 language code (for example, en).',
    }),
  ),
  destinationStatuses: Schema.optionalKey(
    Schema.Array(DestinationStatusSchema).annotate({
      description: 'The status of the destinations.',
    }),
  ),
  issues: Schema.optionalKey(
    Schema.Array(IssueSchema).annotate({
      description: 'A server-generated list of issues associated with the product.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name in the format `{target_country}:{content_language}:{product_id}`. `target_country` - The target country of the product as a CLDR territory code (for example, US). `content_language` - The content language of the product as a two-letter ISO 639-1 language code (for example, en). `product_id` - The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Parent ID in the format `accounts/{account_id}`. `account_id` - The ID of the Manufacturer Center account.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The target country of the product as a CLDR territory code (for example, US).',
    }),
  ),
}).annotate({ description: 'Product data.' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ListProductsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of product statuses.',
    }),
  ),
  products: Schema.optionalKey(
    Schema.Array(ProductSchema).annotate({ description: 'List of the products.' }),
  ),
})

export type ListProductsResponse = Schema.Schema.Type<typeof ListProductsResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductCertificationSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductCertificationSchema),
  response: Schema.toStandardSchemaV1(ProductCertificationSchema),
})

export const getV1ParentProductCertificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListProductCertificationsResponseSchema),
})

export const getV1ParentProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES']),
            ),
          ),
        ),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListProductsResponseSchema),
})

export const getV1ParentProductsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String, name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES']),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const putV1ParentProductsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String, name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AttributesSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const deleteV1ParentProductsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String, name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})
