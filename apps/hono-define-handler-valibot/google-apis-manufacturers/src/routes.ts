import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      imageUrl: v.pipe(
        v.string(),
        v.description(
          'The URL of the image. For crawled images, this is the provided URL. For uploaded images, this is a serving URL from Google if the image has been processed successfully.',
        ),
      ),
      status: v.pipe(
        v.picklist([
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
        ]),
        v.description('The status of the image. @OutputOnly'),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'CRAWLED', 'UPLOADED']),
        v.description('The type of the image, i.e., crawled or uploaded. @OutputOnly'),
      ),
    }),
  ),
  v.description('An image.'),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const CapacitySchema = v.pipe(
  v.partial(
    v.object({
      unit: v.pipe(v.string(), v.description('The unit of the capacity, i.e., MB, GB, or TB.')),
      value: v.pipe(v.string(), v.description('The numeric value of the capacity.')),
    }),
  ),
  v.description(
    'The capacity of a product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
  ),
)

export type Capacity = v.InferOutput<typeof CapacitySchema>

export const CountSchema = v.pipe(
  v.partial(
    v.object({
      unit: v.pipe(v.string(), v.description('The unit in which these products are counted.')),
      value: v.pipe(
        v.string(),
        v.description('The numeric value of the number of products in a package.'),
      ),
    }),
  ),
  v.description(
    'The number of products in a single package. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
  ),
)

export type Count = v.InferOutput<typeof CountSchema>

export const FeatureDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      headline: v.pipe(v.string(), v.description('A short description of the feature.')),
      image: v.pipe(ImageSchema, v.description('An optional image describing the feature.')),
      text: v.pipe(v.string(), v.description('A detailed description of the feature.')),
    }),
  ),
  v.description(
    'A feature description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
  ),
)

export type FeatureDescription = v.InferOutput<typeof FeatureDescriptionSchema>

export const GrocerySchema = v.partial(
  v.object({
    activeIngredients: v.pipe(v.string(), v.description('Active ingredients.')),
    alcoholByVolume: v.pipe(v.number(), v.description('Alcohol by volume.')),
    allergens: v.pipe(v.string(), v.description('Allergens.')),
    derivedNutritionClaim: v.pipe(v.array(v.string()), v.description('Derived nutrition claim.')),
    directions: v.pipe(v.string(), v.description('Directions.')),
    indications: v.pipe(v.string(), v.description('Indications.')),
    ingredients: v.pipe(v.string(), v.description('Ingredients.')),
    nutritionClaim: v.pipe(v.array(v.string()), v.description('Nutrition claim.')),
    storageInstructions: v.pipe(v.string(), v.description('Storage instructions.')),
  }),
)

export type Grocery = v.InferOutput<typeof GrocerySchema>

export const FloatUnitSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.number(), v.description('amount.')),
      unit: v.pipe(v.string(), v.description('unit.')),
    }),
  ),
  v.description('Combination of float amount and unit.'),
)

export type FloatUnit = v.InferOutput<typeof FloatUnitSchema>

export const VoluntaryNutritionFactSchema = v.pipe(
  v.partial(
    v.object({
      dailyPercentage: v.pipe(v.number(), v.description('Daily percentage.')),
      name: v.pipe(v.string(), v.description('Name.')),
      value: v.pipe(FloatUnitSchema, v.description('Value.')),
    }),
  ),
  v.description('Voluntary Nutrition Facts.'),
)

export type VoluntaryNutritionFact = v.InferOutput<typeof VoluntaryNutritionFactSchema>

export const NutritionSchema = v.partial(
  v.object({
    addedSugars: v.pipe(FloatUnitSchema, v.description('Added sugars.')),
    addedSugarsDailyPercentage: v.pipe(v.number(), v.description('Added sugars daily percentage.')),
    calcium: v.pipe(FloatUnitSchema, v.description('Calcium.')),
    calciumDailyPercentage: v.pipe(v.number(), v.description('Calcium daily percentage.')),
    cholesterol: v.pipe(FloatUnitSchema, v.description('Cholesterol.')),
    cholesterolDailyPercentage: v.pipe(v.number(), v.description('Cholesterol daily percentage.')),
    dietaryFiber: v.pipe(FloatUnitSchema, v.description('Dietary fiber.')),
    dietaryFiberDailyPercentage: v.pipe(
      v.number(),
      v.description('Dietary fiber daily percentage.'),
    ),
    energy: v.pipe(FloatUnitSchema, v.description('Mandatory Nutrition Facts. Energy.')),
    energyFromFat: v.pipe(FloatUnitSchema, v.description('Energy from fat.')),
    folateDailyPercentage: v.pipe(v.number(), v.description('Folate daily percentage.')),
    folateFolicAcid: v.pipe(FloatUnitSchema, v.description('Folate folic acid.')),
    folateMcgDfe: v.pipe(v.number(), v.description('Folate mcg DFE.')),
    iron: v.pipe(FloatUnitSchema, v.description('Iron.')),
    ironDailyPercentage: v.pipe(v.number(), v.description('Iron daily percentage.')),
    monounsaturatedFat: v.pipe(FloatUnitSchema, v.description('Monounsaturated fat.')),
    nutritionFactMeasure: v.pipe(v.string(), v.description('Nutrition fact measure.')),
    polyols: v.pipe(FloatUnitSchema, v.description('Polyols.')),
    polyunsaturatedFat: v.pipe(FloatUnitSchema, v.description('Polyunsaturated fat.')),
    potassium: v.pipe(FloatUnitSchema, v.description('Potassium.')),
    potassiumDailyPercentage: v.pipe(v.number(), v.description('Potassium daily percentage.')),
    preparedSizeDescription: v.pipe(v.string(), v.description('Prepared size description.')),
    protein: v.pipe(FloatUnitSchema, v.description('Protein.')),
    proteinDailyPercentage: v.pipe(v.number(), v.description('Protein daily percentage.')),
    saturatedFat: v.pipe(FloatUnitSchema, v.description('Saturated fat.')),
    saturatedFatDailyPercentage: v.pipe(
      v.number(),
      v.description('Saturated fat daily percentage.'),
    ),
    servingSizeDescription: v.pipe(
      v.string(),
      v.description('Food Serving Size. Serving size description.'),
    ),
    servingSizeMeasure: v.pipe(FloatUnitSchema, v.description('Serving size measure.')),
    servingsPerContainer: v.pipe(v.string(), v.description('Servings per container.')),
    sodium: v.pipe(FloatUnitSchema, v.description('Sodium.')),
    sodiumDailyPercentage: v.pipe(v.number(), v.description('Sodium daily percentage.')),
    starch: v.pipe(FloatUnitSchema, v.description('Starch.')),
    totalCarbohydrate: v.pipe(FloatUnitSchema, v.description('Total carbohydrate.')),
    totalCarbohydrateDailyPercentage: v.pipe(
      v.number(),
      v.description('Total carbohydrate daily percentage.'),
    ),
    totalFat: v.pipe(FloatUnitSchema, v.description('Total fat.')),
    totalFatDailyPercentage: v.pipe(v.number(), v.description('Total fat daily percentage.')),
    totalSugars: v.pipe(FloatUnitSchema, v.description('Total sugars.')),
    totalSugarsDailyPercentage: v.pipe(v.number(), v.description('Total sugars daily percentage.')),
    transFat: v.pipe(FloatUnitSchema, v.description('Trans fat.')),
    transFatDailyPercentage: v.pipe(v.number(), v.description('Trans fat daily percentage.')),
    vitaminD: v.pipe(FloatUnitSchema, v.description('Vitamin D.')),
    vitaminDDailyPercentage: v.pipe(v.number(), v.description('Vitamin D daily percentage.')),
    voluntaryNutritionFact: v.pipe(
      v.array(VoluntaryNutritionFactSchema),
      v.description('Voluntary nutrition fact.'),
    ),
  }),
)

export type Nutrition = v.InferOutput<typeof NutritionSchema>

export const ProductDetailSchema = v.pipe(
  v.partial(
    v.object({
      attributeName: v.pipe(v.string(), v.description('The name of the attribute.')),
      attributeValue: v.pipe(v.string(), v.description('The value of the attribute.')),
      sectionName: v.pipe(
        v.string(),
        v.description('A short section name that can be reused between multiple product details.'),
      ),
    }),
  ),
  v.description(
    'A product detail of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
  ),
)

export type ProductDetail = v.InferOutput<typeof ProductDetailSchema>

export const PriceSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.string(), v.description('The numeric value of the price.')),
      currency: v.pipe(v.string(), v.description('The currency in which the price is denoted.')),
    }),
  ),
  v.description('A price.'),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const AttributesSchema = v.pipe(
  v.partial(
    v.object({
      additionalImageLink: v.pipe(
        v.array(ImageSchema),
        v.description(
          'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
        ),
      ),
      ageGroup: v.pipe(
        v.string(),
        v.description(
          'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
        ),
      ),
      brand: v.pipe(
        v.string(),
        v.description(
          'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
        ),
      ),
      capacity: v.pipe(
        CapacitySchema,
        v.description(
          'The capacity of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
        ),
      ),
      color: v.pipe(
        v.string(),
        v.description(
          'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
        ),
      ),
      count: v.pipe(
        CountSchema,
        v.description(
          'The count of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
        ),
      ),
      disclosureDate: v.pipe(
        v.string(),
        v.description(
          'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
        ),
      ),
      excludedDestination: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
        ),
      ),
      featureDescription: v.pipe(
        v.array(FeatureDescriptionSchema),
        v.description(
          'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
        ),
      ),
      flavor: v.pipe(
        v.string(),
        v.description(
          'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
        ),
      ),
      format: v.pipe(
        v.string(),
        v.description(
          'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
        ),
      ),
      gender: v.pipe(
        v.string(),
        v.description(
          'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
        ),
      ),
      grocery: v.pipe(
        GrocerySchema,
        v.description(
          'Grocery Attributes. See more at https://support.google.com/manufacturers/answer/12098458#grocery.',
        ),
      ),
      gtin: v.pipe(
        v.array(v.string()),
        v.description(
          'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
        ),
      ),
      imageLink: v.pipe(
        ImageSchema,
        v.description(
          'The image of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#image.',
        ),
      ),
      includedDestination: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
        ),
      ),
      itemGroupId: v.pipe(
        v.string(),
        v.description(
          'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
        ),
      ),
      material: v.pipe(
        v.string(),
        v.description(
          'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
        ),
      ),
      mpn: v.pipe(
        v.string(),
        v.description(
          'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
        ),
      ),
      nutrition: v.pipe(
        NutritionSchema,
        v.description(
          'Nutrition Attributes. See more at https://support.google.com/manufacturers/answer/12098458#food-servings.',
        ),
      ),
      pattern: v.pipe(
        v.string(),
        v.description(
          'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
        ),
      ),
      productDetail: v.pipe(
        v.array(ProductDetailSchema),
        v.description(
          'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
        ),
      ),
      productHighlight: v.pipe(
        v.array(v.string()),
        v.description(
          'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
        ),
      ),
      productLine: v.pipe(
        v.string(),
        v.description(
          'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
        ),
      ),
      productName: v.pipe(
        v.string(),
        v.description(
          'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
        ),
      ),
      productPageUrl: v.pipe(
        v.string(),
        v.description(
          'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
        ),
      ),
      productType: v.pipe(
        v.array(v.string()),
        v.description(
          'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
        ),
      ),
      releaseDate: v.pipe(
        v.string(),
        v.description(
          'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
        ),
      ),
      richProductContent: v.pipe(
        v.array(v.string()),
        v.description(
          'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
        ),
      ),
      scent: v.pipe(
        v.string(),
        v.description(
          'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
        ),
      ),
      size: v.pipe(
        v.string(),
        v.description(
          'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
        ),
      ),
      sizeSystem: v.pipe(
        v.string(),
        v.description(
          'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
        ),
      ),
      sizeType: v.pipe(
        v.array(v.string()),
        v.description(
          'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
        ),
      ),
      suggestedRetailPrice: v.pipe(
        PriceSchema,
        v.description(
          'The suggested retail price (MSRP) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#price.',
        ),
      ),
      targetClientId: v.pipe(
        v.string(),
        v.description(
          'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
        ),
      ),
      theme: v.pipe(
        v.string(),
        v.description(
          'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
        ),
      ),
      videoLink: v.pipe(
        v.array(v.string()),
        v.description(
          'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
        ),
      ),
    }),
  ),
  v.description(
    'Attributes of the product. For more information, see https://support.google.com/manufacturers/answer/6124116.',
  ),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const CertificationSchema = v.pipe(
  v.partial(
    v.object({
      authority: v.pipe(v.string(), v.description('Required. Name of the certification body.')),
      link: v.pipe(v.string(), v.description('Optional. A URL link to the certification.')),
      logo: v.pipe(v.string(), v.description('Optional. A URL link to the certification logo.')),
      name: v.pipe(v.string(), v.description('Required. Name of the certification.')),
      validUntil: v.pipe(v.string(), v.description('Optional. The expiration date (UTC).')),
      value: v.pipe(v.string(), v.description('Required. A custom value of the certification.')),
    }),
  ),
  v.description('Description of a certification.'),
)

export type Certification = v.InferOutput<typeof CertificationSchema>

export const DestinationStatusSchema = v.pipe(
  v.partial(
    v.object({
      destination: v.pipe(v.string(), v.description('The name of the destination.')),
      status: v.pipe(
        v.picklist(['UNKNOWN', 'ACTIVE', 'PENDING', 'DISAPPROVED']),
        v.description('The status of the destination.'),
      ),
    }),
  ),
  v.description('The destination status.'),
)

export type DestinationStatus = v.InferOutput<typeof DestinationStatusSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const IssueSchema = v.pipe(
  v.partial(
    v.object({
      attribute: v.pipe(
        v.string(),
        v.description(
          'If present, the attribute that triggered the issue. For more information about attributes, see https://support.google.com/manufacturers/answer/6124116.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Longer description of the issue focused on how to resolve it.'),
      ),
      destination: v.pipe(v.string(), v.description('The destination this issue applies to.')),
      resolution: v.pipe(
        v.picklist(['RESOLUTION_UNSPECIFIED', 'USER_ACTION', 'PENDING_PROCESSING']),
        v.description('What needs to happen to resolve the issue.'),
      ),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO']),
        v.description('The severity of the issue.'),
      ),
      timestamp: v.pipe(v.string(), v.description('The timestamp when this issue appeared.')),
      title: v.pipe(v.string(), v.description('Short title describing the nature of the issue.')),
      type: v.pipe(
        v.string(),
        v.description(
          'The server-generated type of the issue, for example, “INCORRECT_TEXT_FORMATTING”, “IMAGE_NOT_SERVEABLE”, etc.',
        ),
      ),
    }),
  ),
  v.description('Product issue.'),
)

export type Issue = v.InferOutput<typeof IssueSchema>

export const ProductCertificationSchema = v.pipe(
  v.partial(
    v.object({
      brand: v.pipe(
        v.string(),
        v.description(
          "Required. This is the product's brand name. The brand is used to help identify your product.",
        ),
      ),
      certification: v.pipe(
        v.array(CertificationSchema),
        v.description('Required. A list of certifications to link to the described product.'),
      ),
      countryCode: v.pipe(
        v.array(v.string()),
        v.description('Optional. A 2-letter country code (ISO 3166-1 Alpha 2).'),
      ),
      destinationStatuses: v.pipe(
        v.array(DestinationStatusSchema),
        v.description('Output only. The statuses of the destinations.'),
        v.metadata({ readOnly: true }),
      ),
      issues: v.pipe(
        v.array(IssueSchema),
        v.description(
          'Output only. A server-generated list of issues associated with the product.',
        ),
        v.metadata({ readOnly: true }),
      ),
      mpn: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The unique name identifier of a product certification Format: accounts/{account}/languages/{language_code}/productCertifications/{id} Where `id` is a some unique identifier and `language_code` is a 2-letter ISO 639-1 code of a Shopping supported language according to https://support.google.com/merchants/answer/160637.',
        ),
      ),
      productCode: v.pipe(v.array(v.string()), v.description('Optional. Another name for GTIN.')),
      productType: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. These are your own product categorization system in your product data.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description('Required. This is to clearly identify the product you are certifying.'),
      ),
    }),
  ),
  v.description('Product certification data.'),
)

export type ProductCertification = v.InferOutput<typeof ProductCertificationSchema>

export const ListProductCertificationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      productCertifications: v.pipe(
        v.array(ProductCertificationSchema),
        v.description('The product certifications from the specified certification body.'),
      ),
    }),
  ),
  v.description('Response for ListProductCertifications method.'),
)

export type ListProductCertificationsResponse = v.InferOutput<
  typeof ListProductCertificationsResponseSchema
>

export const ProductSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        AttributesSchema,
        v.description(
          'Attributes of the product uploaded to the Manufacturer Center. Manually edited attributes are taken into account.',
        ),
      ),
      contentLanguage: v.pipe(
        v.string(),
        v.description(
          'The content language of the product as a two-letter ISO 639-1 language code (for example, en).',
        ),
      ),
      destinationStatuses: v.pipe(
        v.array(DestinationStatusSchema),
        v.description('The status of the destinations.'),
      ),
      issues: v.pipe(
        v.array(IssueSchema),
        v.description('A server-generated list of issues associated with the product.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name in the format `{target_country}:{content_language}:{product_id}`. `target_country` - The target country of the product as a CLDR territory code (for example, US). `content_language` - The content language of the product as a two-letter ISO 639-1 language code (for example, en). `product_id` - The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
        ),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'Parent ID in the format `accounts/{account_id}`. `account_id` - The ID of the Manufacturer Center account.',
        ),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
        ),
      ),
      targetCountry: v.pipe(
        v.string(),
        v.description(
          'The target country of the product as a CLDR territory code (for example, US).',
        ),
      ),
    }),
  ),
  v.description('Product data.'),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ListProductsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of product statuses.'),
    ),
    products: v.pipe(v.array(ProductSchema), v.description('List of the products.')),
  }),
)

export type ListProductsResponse = v.InferOutput<typeof ListProductsResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ProductCertificationSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: ProductCertificationSchema,
  response: ProductCertificationSchema,
})

export const getV1ParentProductCertificationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListProductCertificationsResponseSchema,
})

export const getV1ParentProductsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES'])),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListProductsResponseSchema,
})

export const getV1ParentProductsNameHandler = defineHandler({
  param: v.object({ parent: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES'])),
      ),
    }),
  ),
  response: ProductSchema,
})

export const putV1ParentProductsNameHandler = defineHandler({
  param: v.object({ parent: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AttributesSchema,
  response: EmptySchema,
})

export const deleteV1ParentProductsNameHandler = defineHandler({
  param: v.object({ parent: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})
