import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ImageSchema = z
  .object({
    imageUrl: z
      .string()
      .meta({
        description:
          'The URL of the image. For crawled images, this is the provided URL. For uploaded images, this is a serving URL from Google if the image has been processed successfully.',
      })
      .exactOptional(),
    status: z
      .enum([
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
      ])
      .meta({ description: 'The status of the image. @OutputOnly' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'CRAWLED', 'UPLOADED'])
      .meta({ description: 'The type of the image, i.e., crawled or uploaded. @OutputOnly' })
      .exactOptional(),
  })
  .meta({ description: 'An image.' })

export type Image = z.infer<typeof ImageSchema>

export const CapacitySchema = z
  .object({
    unit: z
      .string()
      .meta({ description: 'The unit of the capacity, i.e., MB, GB, or TB.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The numeric value of the capacity.' }).exactOptional(),
  })
  .meta({
    description:
      'The capacity of a product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
  })

export type Capacity = z.infer<typeof CapacitySchema>

export const CountSchema = z
  .object({
    unit: z
      .string()
      .meta({ description: 'The unit in which these products are counted.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The numeric value of the number of products in a package.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The number of products in a single package. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
  })

export type Count = z.infer<typeof CountSchema>

export const FeatureDescriptionSchema = z
  .object({
    headline: z
      .string()
      .meta({ description: 'A short description of the feature.' })
      .exactOptional(),
    image: ImageSchema.meta({
      description: 'An optional image describing the feature.',
    }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'A detailed description of the feature.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A feature description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
  })

export type FeatureDescription = z.infer<typeof FeatureDescriptionSchema>

export const GrocerySchema = z.object({
  activeIngredients: z.string().meta({ description: 'Active ingredients.' }).exactOptional(),
  alcoholByVolume: z.number().meta({ description: 'Alcohol by volume.' }).exactOptional(),
  allergens: z.string().meta({ description: 'Allergens.' }).exactOptional(),
  derivedNutritionClaim: z
    .array(z.string())
    .meta({ description: 'Derived nutrition claim.' })
    .exactOptional(),
  directions: z.string().meta({ description: 'Directions.' }).exactOptional(),
  indications: z.string().meta({ description: 'Indications.' }).exactOptional(),
  ingredients: z.string().meta({ description: 'Ingredients.' }).exactOptional(),
  nutritionClaim: z.array(z.string()).meta({ description: 'Nutrition claim.' }).exactOptional(),
  storageInstructions: z.string().meta({ description: 'Storage instructions.' }).exactOptional(),
})

export type Grocery = z.infer<typeof GrocerySchema>

export const FloatUnitSchema = z
  .object({
    amount: z.number().meta({ description: 'amount.' }).exactOptional(),
    unit: z.string().meta({ description: 'unit.' }).exactOptional(),
  })
  .meta({ description: 'Combination of float amount and unit.' })

export type FloatUnit = z.infer<typeof FloatUnitSchema>

export const VoluntaryNutritionFactSchema = z
  .object({
    dailyPercentage: z.number().meta({ description: 'Daily percentage.' }).exactOptional(),
    name: z.string().meta({ description: 'Name.' }).exactOptional(),
    value: FloatUnitSchema.meta({ description: 'Value.' }).exactOptional(),
  })
  .meta({ description: 'Voluntary Nutrition Facts.' })

export type VoluntaryNutritionFact = z.infer<typeof VoluntaryNutritionFactSchema>

export const NutritionSchema = z.object({
  addedSugars: FloatUnitSchema.meta({ description: 'Added sugars.' }).exactOptional(),
  addedSugarsDailyPercentage: z
    .number()
    .meta({ description: 'Added sugars daily percentage.' })
    .exactOptional(),
  calcium: FloatUnitSchema.meta({ description: 'Calcium.' }).exactOptional(),
  calciumDailyPercentage: z
    .number()
    .meta({ description: 'Calcium daily percentage.' })
    .exactOptional(),
  cholesterol: FloatUnitSchema.meta({ description: 'Cholesterol.' }).exactOptional(),
  cholesterolDailyPercentage: z
    .number()
    .meta({ description: 'Cholesterol daily percentage.' })
    .exactOptional(),
  dietaryFiber: FloatUnitSchema.meta({ description: 'Dietary fiber.' }).exactOptional(),
  dietaryFiberDailyPercentage: z
    .number()
    .meta({ description: 'Dietary fiber daily percentage.' })
    .exactOptional(),
  energy: FloatUnitSchema.meta({
    description: 'Mandatory Nutrition Facts. Energy.',
  }).exactOptional(),
  energyFromFat: FloatUnitSchema.meta({ description: 'Energy from fat.' }).exactOptional(),
  folateDailyPercentage: z
    .number()
    .meta({ description: 'Folate daily percentage.' })
    .exactOptional(),
  folateFolicAcid: FloatUnitSchema.meta({ description: 'Folate folic acid.' }).exactOptional(),
  folateMcgDfe: z.number().meta({ description: 'Folate mcg DFE.' }).exactOptional(),
  iron: FloatUnitSchema.meta({ description: 'Iron.' }).exactOptional(),
  ironDailyPercentage: z.number().meta({ description: 'Iron daily percentage.' }).exactOptional(),
  monounsaturatedFat: FloatUnitSchema.meta({ description: 'Monounsaturated fat.' }).exactOptional(),
  nutritionFactMeasure: z.string().meta({ description: 'Nutrition fact measure.' }).exactOptional(),
  polyols: FloatUnitSchema.meta({ description: 'Polyols.' }).exactOptional(),
  polyunsaturatedFat: FloatUnitSchema.meta({ description: 'Polyunsaturated fat.' }).exactOptional(),
  potassium: FloatUnitSchema.meta({ description: 'Potassium.' }).exactOptional(),
  potassiumDailyPercentage: z
    .number()
    .meta({ description: 'Potassium daily percentage.' })
    .exactOptional(),
  preparedSizeDescription: z
    .string()
    .meta({ description: 'Prepared size description.' })
    .exactOptional(),
  protein: FloatUnitSchema.meta({ description: 'Protein.' }).exactOptional(),
  proteinDailyPercentage: z
    .number()
    .meta({ description: 'Protein daily percentage.' })
    .exactOptional(),
  saturatedFat: FloatUnitSchema.meta({ description: 'Saturated fat.' }).exactOptional(),
  saturatedFatDailyPercentage: z
    .number()
    .meta({ description: 'Saturated fat daily percentage.' })
    .exactOptional(),
  servingSizeDescription: z
    .string()
    .meta({ description: 'Food Serving Size. Serving size description.' })
    .exactOptional(),
  servingSizeMeasure: FloatUnitSchema.meta({
    description: 'Serving size measure.',
  }).exactOptional(),
  servingsPerContainer: z.string().meta({ description: 'Servings per container.' }).exactOptional(),
  sodium: FloatUnitSchema.meta({ description: 'Sodium.' }).exactOptional(),
  sodiumDailyPercentage: z
    .number()
    .meta({ description: 'Sodium daily percentage.' })
    .exactOptional(),
  starch: FloatUnitSchema.meta({ description: 'Starch.' }).exactOptional(),
  totalCarbohydrate: FloatUnitSchema.meta({ description: 'Total carbohydrate.' }).exactOptional(),
  totalCarbohydrateDailyPercentage: z
    .number()
    .meta({ description: 'Total carbohydrate daily percentage.' })
    .exactOptional(),
  totalFat: FloatUnitSchema.meta({ description: 'Total fat.' }).exactOptional(),
  totalFatDailyPercentage: z
    .number()
    .meta({ description: 'Total fat daily percentage.' })
    .exactOptional(),
  totalSugars: FloatUnitSchema.meta({ description: 'Total sugars.' }).exactOptional(),
  totalSugarsDailyPercentage: z
    .number()
    .meta({ description: 'Total sugars daily percentage.' })
    .exactOptional(),
  transFat: FloatUnitSchema.meta({ description: 'Trans fat.' }).exactOptional(),
  transFatDailyPercentage: z
    .number()
    .meta({ description: 'Trans fat daily percentage.' })
    .exactOptional(),
  vitaminD: FloatUnitSchema.meta({ description: 'Vitamin D.' }).exactOptional(),
  vitaminDDailyPercentage: z
    .number()
    .meta({ description: 'Vitamin D daily percentage.' })
    .exactOptional(),
  voluntaryNutritionFact: z
    .array(VoluntaryNutritionFactSchema)
    .meta({ description: 'Voluntary nutrition fact.' })
    .exactOptional(),
})

export type Nutrition = z.infer<typeof NutritionSchema>

export const ProductDetailSchema = z
  .object({
    attributeName: z.string().meta({ description: 'The name of the attribute.' }).exactOptional(),
    attributeValue: z.string().meta({ description: 'The value of the attribute.' }).exactOptional(),
    sectionName: z
      .string()
      .meta({
        description: 'A short section name that can be reused between multiple product details.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A product detail of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
  })

export type ProductDetail = z.infer<typeof ProductDetailSchema>

export const PriceSchema = z
  .object({
    amount: z.string().meta({ description: 'The numeric value of the price.' }).exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The currency in which the price is denoted.' })
      .exactOptional(),
  })
  .meta({ description: 'A price.' })

export type Price = z.infer<typeof PriceSchema>

export const AttributesSchema = z
  .object({
    additionalImageLink: z
      .array(ImageSchema)
      .meta({
        description:
          'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
      })
      .exactOptional(),
    ageGroup: z
      .string()
      .meta({
        description:
          'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
      })
      .exactOptional(),
    brand: z
      .string()
      .meta({
        description:
          'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
      })
      .exactOptional(),
    capacity: CapacitySchema.meta({
      description:
        'The capacity of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
    }).exactOptional(),
    color: z
      .string()
      .meta({
        description:
          'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
      })
      .exactOptional(),
    count: CountSchema.meta({
      description:
        'The count of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
      })
      .exactOptional(),
    disclosureDate: z
      .string()
      .meta({
        description:
          'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
      })
      .exactOptional(),
    excludedDestination: z
      .array(z.string())
      .meta({
        description:
          'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
      })
      .exactOptional(),
    featureDescription: z
      .array(FeatureDescriptionSchema)
      .meta({
        description:
          'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
      })
      .exactOptional(),
    flavor: z
      .string()
      .meta({
        description:
          'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
      })
      .exactOptional(),
    format: z
      .string()
      .meta({
        description:
          'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
      })
      .exactOptional(),
    gender: z
      .string()
      .meta({
        description:
          'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
      })
      .exactOptional(),
    grocery: GrocerySchema.meta({
      description:
        'Grocery Attributes. See more at https://support.google.com/manufacturers/answer/12098458#grocery.',
    }).exactOptional(),
    gtin: z
      .array(z.string())
      .meta({
        description:
          'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
      })
      .exactOptional(),
    imageLink: ImageSchema.meta({
      description:
        'The image of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#image.',
    }).exactOptional(),
    includedDestination: z
      .array(z.string())
      .meta({
        description:
          'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
      })
      .exactOptional(),
    itemGroupId: z
      .string()
      .meta({
        description:
          'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
      })
      .exactOptional(),
    material: z
      .string()
      .meta({
        description:
          'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
      })
      .exactOptional(),
    mpn: z
      .string()
      .meta({
        description:
          'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
      })
      .exactOptional(),
    nutrition: NutritionSchema.meta({
      description:
        'Nutrition Attributes. See more at https://support.google.com/manufacturers/answer/12098458#food-servings.',
    }).exactOptional(),
    pattern: z
      .string()
      .meta({
        description:
          'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
      })
      .exactOptional(),
    productDetail: z
      .array(ProductDetailSchema)
      .meta({
        description:
          'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
      })
      .exactOptional(),
    productHighlight: z
      .array(z.string())
      .meta({
        description:
          'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
      })
      .exactOptional(),
    productLine: z
      .string()
      .meta({
        description:
          'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
      })
      .exactOptional(),
    productName: z
      .string()
      .meta({
        description:
          'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
      })
      .exactOptional(),
    productPageUrl: z
      .string()
      .meta({
        description:
          'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
      })
      .exactOptional(),
    productType: z
      .array(z.string())
      .meta({
        description:
          'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
      })
      .exactOptional(),
    releaseDate: z
      .string()
      .meta({
        description:
          'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
      })
      .exactOptional(),
    richProductContent: z
      .array(z.string())
      .meta({
        description:
          'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
      })
      .exactOptional(),
    scent: z
      .string()
      .meta({
        description:
          'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
      })
      .exactOptional(),
    size: z
      .string()
      .meta({
        description:
          'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
      })
      .exactOptional(),
    sizeSystem: z
      .string()
      .meta({
        description:
          'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
      })
      .exactOptional(),
    sizeType: z
      .array(z.string())
      .meta({
        description:
          'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
      })
      .exactOptional(),
    suggestedRetailPrice: PriceSchema.meta({
      description:
        'The suggested retail price (MSRP) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#price.',
    }).exactOptional(),
    targetClientId: z
      .string()
      .meta({
        description:
          'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
      })
      .exactOptional(),
    theme: z
      .string()
      .meta({
        description:
          'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
      })
      .exactOptional(),
    videoLink: z
      .array(z.string())
      .meta({
        description:
          'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Attributes of the product. For more information, see https://support.google.com/manufacturers/answer/6124116.',
  })

export type Attributes = z.infer<typeof AttributesSchema>

export const CertificationSchema = z
  .object({
    authority: z
      .string()
      .meta({ description: 'Required. Name of the certification body.' })
      .exactOptional(),
    link: z
      .string()
      .meta({ description: 'Optional. A URL link to the certification.' })
      .exactOptional(),
    logo: z
      .string()
      .meta({ description: 'Optional. A URL link to the certification logo.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Required. Name of the certification.' }).exactOptional(),
    validUntil: z
      .string()
      .meta({ description: 'Optional. The expiration date (UTC).' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Required. A custom value of the certification.' })
      .exactOptional(),
  })
  .meta({ description: 'Description of a certification.' })

export type Certification = z.infer<typeof CertificationSchema>

export const DestinationStatusSchema = z
  .object({
    destination: z.string().meta({ description: 'The name of the destination.' }).exactOptional(),
    status: z
      .enum(['UNKNOWN', 'ACTIVE', 'PENDING', 'DISAPPROVED'])
      .meta({ description: 'The status of the destination.' })
      .exactOptional(),
  })
  .meta({ description: 'The destination status.' })

export type DestinationStatus = z.infer<typeof DestinationStatusSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const IssueSchema = z
  .object({
    attribute: z
      .string()
      .meta({
        description:
          'If present, the attribute that triggered the issue. For more information about attributes, see https://support.google.com/manufacturers/answer/6124116.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Longer description of the issue focused on how to resolve it.' })
      .exactOptional(),
    destination: z
      .string()
      .meta({ description: 'The destination this issue applies to.' })
      .exactOptional(),
    resolution: z
      .enum(['RESOLUTION_UNSPECIFIED', 'USER_ACTION', 'PENDING_PROCESSING'])
      .meta({ description: 'What needs to happen to resolve the issue.' })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'])
      .meta({ description: 'The severity of the issue.' })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'The timestamp when this issue appeared.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Short title describing the nature of the issue.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The server-generated type of the issue, for example, “INCORRECT_TEXT_FORMATTING”, “IMAGE_NOT_SERVEABLE”, etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Product issue.' })

export type Issue = z.infer<typeof IssueSchema>

export const ProductCertificationSchema = z
  .object({
    brand: z
      .string()
      .meta({
        description:
          "Required. This is the product's brand name. The brand is used to help identify your product.",
      })
      .exactOptional(),
    certification: z
      .array(CertificationSchema)
      .meta({ description: 'Required. A list of certifications to link to the described product.' })
      .exactOptional(),
    countryCode: z
      .array(z.string())
      .meta({ description: 'Optional. A 2-letter country code (ISO 3166-1 Alpha 2).' })
      .exactOptional(),
    destinationStatuses: z
      .array(DestinationStatusSchema)
      .meta({ description: 'Output only. The statuses of the destinations.', readOnly: true })
      .exactOptional(),
    issues: z
      .array(IssueSchema)
      .meta({
        description: 'Output only. A server-generated list of issues associated with the product.',
        readOnly: true,
      })
      .exactOptional(),
    mpn: z
      .array(z.string())
      .meta({
        description:
          'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The unique name identifier of a product certification Format: accounts/{account}/languages/{language_code}/productCertifications/{id} Where `id` is a some unique identifier and `language_code` is a 2-letter ISO 639-1 code of a Shopping supported language according to https://support.google.com/merchants/answer/160637.',
      })
      .exactOptional(),
    productCode: z
      .array(z.string())
      .meta({ description: 'Optional. Another name for GTIN.' })
      .exactOptional(),
    productType: z
      .array(z.string())
      .meta({
        description:
          'Optional. These are your own product categorization system in your product data.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'Required. This is to clearly identify the product you are certifying.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Product certification data.' })

export type ProductCertification = z.infer<typeof ProductCertificationSchema>

export const ListProductCertificationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    productCertifications: z
      .array(ProductCertificationSchema)
      .meta({ description: 'The product certifications from the specified certification body.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListProductCertifications method.' })

export type ListProductCertificationsResponse = z.infer<
  typeof ListProductCertificationsResponseSchema
>

export const ProductSchema = z
  .object({
    attributes: AttributesSchema.meta({
      description:
        'Attributes of the product uploaded to the Manufacturer Center. Manually edited attributes are taken into account.',
    }).exactOptional(),
    contentLanguage: z
      .string()
      .meta({
        description:
          'The content language of the product as a two-letter ISO 639-1 language code (for example, en).',
      })
      .exactOptional(),
    destinationStatuses: z
      .array(DestinationStatusSchema)
      .meta({ description: 'The status of the destinations.' })
      .exactOptional(),
    issues: z
      .array(IssueSchema)
      .meta({ description: 'A server-generated list of issues associated with the product.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name in the format `{target_country}:{content_language}:{product_id}`. `target_country` - The target country of the product as a CLDR territory code (for example, US). `content_language` - The content language of the product as a two-letter ISO 639-1 language code (for example, en). `product_id` - The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Parent ID in the format `accounts/{account_id}`. `account_id` - The ID of the Manufacturer Center account.',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
      })
      .exactOptional(),
    targetCountry: z
      .string()
      .meta({
        description:
          'The target country of the product as a CLDR territory code (for example, US).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Product data.' })

export type Product = z.infer<typeof ProductSchema>

export const ListProductsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of product statuses.' })
    .exactOptional(),
  products: z.array(ProductSchema).meta({ description: 'List of the products.' }).exactOptional(),
})

export type ListProductsResponse = z.infer<typeof ListProductsResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ProductCertificationSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: ProductCertificationSchema,
  response: ProductCertificationSchema,
})

export const getV1ParentProductCertificationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListProductCertificationsResponseSchema,
})

export const getV1ParentProductsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES'])),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListProductsResponseSchema,
})

export const getV1ParentProductsNameHandler = defineHandler({
  param: z.object({ parent: z.string(), name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES'])),
      )
      .exactOptional(),
  }),
  response: ProductSchema,
})

export const putV1ParentProductsNameHandler = defineHandler({
  param: z.object({ parent: z.string(), name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AttributesSchema,
  response: EmptySchema,
})

export const deleteV1ParentProductsNameHandler = defineHandler({
  param: z.object({ parent: z.string(), name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})
