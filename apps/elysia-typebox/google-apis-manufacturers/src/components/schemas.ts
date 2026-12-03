import { t } from 'elysia'

export const ImageSchema = t.Object(
  {
    imageUrl: t.Optional(
      t.String({
        description:
          'The URL of the image. For crawled images, this is the provided URL. For uploaded images, this is a serving URL from Google if the image has been processed successfully.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The status of the image. @OutputOnly', default: undefined },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'CRAWLED', 'UPLOADED'], {
        description: 'The type of the image, i.e., crawled or uploaded. @OutputOnly',
        default: undefined,
      }),
    ),
  },
  { description: 'An image.' },
)

export const CapacitySchema = t.Object(
  {
    unit: t.Optional(t.String({ description: 'The unit of the capacity, i.e., MB, GB, or TB.' })),
    value: t.Optional(t.String({ description: 'The numeric value of the capacity.' })),
  },
  {
    description:
      'The capacity of a product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
  },
)

export const CountSchema = t.Object(
  {
    unit: t.Optional(t.String({ description: 'The unit in which these products are counted.' })),
    value: t.Optional(
      t.String({ description: 'The numeric value of the number of products in a package.' }),
    ),
  },
  {
    description:
      'The number of products in a single package. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
  },
)

export const FeatureDescriptionSchema = t.Object(
  {
    headline: t.Optional(t.String({ description: 'A short description of the feature.' })),
    image: t.Optional(ImageSchema),
    text: t.Optional(t.String({ description: 'A detailed description of the feature.' })),
  },
  {
    description:
      'A feature description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
  },
)

export const GrocerySchema = t.Object({
  activeIngredients: t.Optional(t.String({ description: 'Active ingredients.' })),
  alcoholByVolume: t.Optional(t.Number({ format: 'double', description: 'Alcohol by volume.' })),
  allergens: t.Optional(t.String({ description: 'Allergens.' })),
  derivedNutritionClaim: t.Optional(
    t.Array(t.String(), { description: 'Derived nutrition claim.' }),
  ),
  directions: t.Optional(t.String({ description: 'Directions.' })),
  indications: t.Optional(t.String({ description: 'Indications.' })),
  ingredients: t.Optional(t.String({ description: 'Ingredients.' })),
  nutritionClaim: t.Optional(t.Array(t.String(), { description: 'Nutrition claim.' })),
  storageInstructions: t.Optional(t.String({ description: 'Storage instructions.' })),
})

export const FloatUnitSchema = t.Object(
  {
    amount: t.Optional(t.Number({ format: 'double', description: 'amount.' })),
    unit: t.Optional(t.String({ description: 'unit.' })),
  },
  { description: 'Combination of float amount and unit.' },
)

export const VoluntaryNutritionFactSchema = t.Object(
  {
    dailyPercentage: t.Optional(t.Number({ format: 'double', description: 'Daily percentage.' })),
    name: t.Optional(t.String({ description: 'Name.' })),
    value: t.Optional(FloatUnitSchema),
  },
  { description: 'Voluntary Nutrition Facts.' },
)

export const NutritionSchema = t.Object({
  addedSugars: t.Optional(FloatUnitSchema),
  addedSugarsDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Added sugars daily percentage.' }),
  ),
  calcium: t.Optional(FloatUnitSchema),
  calciumDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Calcium daily percentage.' }),
  ),
  cholesterol: t.Optional(FloatUnitSchema),
  cholesterolDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Cholesterol daily percentage.' }),
  ),
  dietaryFiber: t.Optional(FloatUnitSchema),
  dietaryFiberDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Dietary fiber daily percentage.' }),
  ),
  energy: t.Optional(FloatUnitSchema),
  energyFromFat: t.Optional(FloatUnitSchema),
  folateDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Folate daily percentage.' }),
  ),
  folateFolicAcid: t.Optional(FloatUnitSchema),
  folateMcgDfe: t.Optional(t.Number({ format: 'double', description: 'Folate mcg DFE.' })),
  iron: t.Optional(FloatUnitSchema),
  ironDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Iron daily percentage.' }),
  ),
  monounsaturatedFat: t.Optional(FloatUnitSchema),
  nutritionFactMeasure: t.Optional(t.String({ description: 'Nutrition fact measure.' })),
  polyols: t.Optional(FloatUnitSchema),
  polyunsaturatedFat: t.Optional(FloatUnitSchema),
  potassium: t.Optional(FloatUnitSchema),
  potassiumDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Potassium daily percentage.' }),
  ),
  preparedSizeDescription: t.Optional(t.String({ description: 'Prepared size description.' })),
  protein: t.Optional(FloatUnitSchema),
  proteinDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Protein daily percentage.' }),
  ),
  saturatedFat: t.Optional(FloatUnitSchema),
  saturatedFatDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Saturated fat daily percentage.' }),
  ),
  servingSizeDescription: t.Optional(
    t.String({ description: 'Food Serving Size. Serving size description.' }),
  ),
  servingSizeMeasure: t.Optional(FloatUnitSchema),
  servingsPerContainer: t.Optional(t.String({ description: 'Servings per container.' })),
  sodium: t.Optional(FloatUnitSchema),
  sodiumDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Sodium daily percentage.' }),
  ),
  starch: t.Optional(FloatUnitSchema),
  totalCarbohydrate: t.Optional(FloatUnitSchema),
  totalCarbohydrateDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Total carbohydrate daily percentage.' }),
  ),
  totalFat: t.Optional(FloatUnitSchema),
  totalFatDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Total fat daily percentage.' }),
  ),
  totalSugars: t.Optional(FloatUnitSchema),
  totalSugarsDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Total sugars daily percentage.' }),
  ),
  transFat: t.Optional(FloatUnitSchema),
  transFatDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Trans fat daily percentage.' }),
  ),
  vitaminD: t.Optional(FloatUnitSchema),
  vitaminDDailyPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Vitamin D daily percentage.' }),
  ),
  voluntaryNutritionFact: t.Optional(
    t.Array(VoluntaryNutritionFactSchema, { description: 'Voluntary nutrition fact.' }),
  ),
})

export const ProductDetailSchema = t.Object(
  {
    attributeName: t.Optional(t.String({ description: 'The name of the attribute.' })),
    attributeValue: t.Optional(t.String({ description: 'The value of the attribute.' })),
    sectionName: t.Optional(
      t.String({
        description: 'A short section name that can be reused between multiple product details.',
      }),
    ),
  },
  {
    description:
      'A product detail of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
  },
)

export const PriceSchema = t.Object(
  {
    amount: t.Optional(t.String({ description: 'The numeric value of the price.' })),
    currency: t.Optional(t.String({ description: 'The currency in which the price is denoted.' })),
  },
  { description: 'A price.' },
)

export const AttributesSchema = t.Object(
  {
    additionalImageLink: t.Optional(
      t.Array(ImageSchema, {
        description:
          'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
      }),
    ),
    ageGroup: t.Optional(
      t.String({
        description:
          'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
      }),
    ),
    brand: t.Optional(
      t.String({
        description:
          'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
      }),
    ),
    capacity: t.Optional(CapacitySchema),
    color: t.Optional(
      t.String({
        description:
          'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
      }),
    ),
    count: t.Optional(CountSchema),
    description: t.Optional(
      t.String({
        description:
          'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
      }),
    ),
    disclosureDate: t.Optional(
      t.String({
        description:
          'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
      }),
    ),
    excludedDestination: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
      }),
    ),
    featureDescription: t.Optional(
      t.Array(FeatureDescriptionSchema, {
        description:
          'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
      }),
    ),
    flavor: t.Optional(
      t.String({
        description:
          'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
      }),
    ),
    format: t.Optional(
      t.String({
        description:
          'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
      }),
    ),
    gender: t.Optional(
      t.String({
        description:
          'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
      }),
    ),
    grocery: t.Optional(GrocerySchema),
    gtin: t.Optional(
      t.Array(t.String(), {
        description:
          'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
      }),
    ),
    imageLink: t.Optional(ImageSchema),
    includedDestination: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
      }),
    ),
    itemGroupId: t.Optional(
      t.String({
        description:
          'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
      }),
    ),
    material: t.Optional(
      t.String({
        description:
          'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
      }),
    ),
    mpn: t.Optional(
      t.String({
        description:
          'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
      }),
    ),
    nutrition: t.Optional(NutritionSchema),
    pattern: t.Optional(
      t.String({
        description:
          'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
      }),
    ),
    productDetail: t.Optional(
      t.Array(ProductDetailSchema, {
        description:
          'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
      }),
    ),
    productHighlight: t.Optional(
      t.Array(t.String(), {
        description:
          'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
      }),
    ),
    productLine: t.Optional(
      t.String({
        description:
          'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
      }),
    ),
    productName: t.Optional(
      t.String({
        description:
          'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
      }),
    ),
    productPageUrl: t.Optional(
      t.String({
        description:
          'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
      }),
    ),
    productType: t.Optional(
      t.Array(t.String(), {
        description:
          'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
      }),
    ),
    releaseDate: t.Optional(
      t.String({
        description:
          'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
      }),
    ),
    richProductContent: t.Optional(
      t.Array(t.String(), {
        description:
          'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
      }),
    ),
    scent: t.Optional(
      t.String({
        description:
          'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
      }),
    ),
    size: t.Optional(
      t.String({
        description:
          'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
      }),
    ),
    sizeSystem: t.Optional(
      t.String({
        description:
          'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
      }),
    ),
    sizeType: t.Optional(
      t.Array(t.String(), {
        description:
          'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
      }),
    ),
    suggestedRetailPrice: t.Optional(PriceSchema),
    targetClientId: t.Optional(
      t.String({
        description:
          'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
      }),
    ),
    theme: t.Optional(
      t.String({
        description:
          'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
      }),
    ),
    videoLink: t.Optional(
      t.Array(t.String(), {
        description:
          'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
      }),
    ),
  },
  {
    description:
      'Attributes of the product. For more information, see https://support.google.com/manufacturers/answer/6124116.',
  },
)

export const CertificationSchema = t.Object(
  {
    authority: t.Optional(t.String({ description: 'Required. Name of the certification body.' })),
    link: t.Optional(t.String({ description: 'Optional. A URL link to the certification.' })),
    logo: t.Optional(t.String({ description: 'Optional. A URL link to the certification logo.' })),
    name: t.Optional(t.String({ description: 'Required. Name of the certification.' })),
    validUntil: t.Optional(t.String({ description: 'Optional. The expiration date (UTC).' })),
    value: t.Optional(t.String({ description: 'Required. A custom value of the certification.' })),
  },
  { description: 'Description of a certification.' },
)

export const DestinationStatusSchema = t.Object(
  {
    destination: t.Optional(t.String({ description: 'The name of the destination.' })),
    status: t.Optional(
      t.UnionEnum(['UNKNOWN', 'ACTIVE', 'PENDING', 'DISAPPROVED'], {
        description: 'The status of the destination.',
        default: undefined,
      }),
    ),
  },
  { description: 'The destination status.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const IssueSchema = t.Object(
  {
    attribute: t.Optional(
      t.String({
        description:
          'If present, the attribute that triggered the issue. For more information about attributes, see https://support.google.com/manufacturers/answer/6124116.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Longer description of the issue focused on how to resolve it.' }),
    ),
    destination: t.Optional(t.String({ description: 'The destination this issue applies to.' })),
    resolution: t.Optional(
      t.UnionEnum(['RESOLUTION_UNSPECIFIED', 'USER_ACTION', 'PENDING_PROCESSING'], {
        description: 'What needs to happen to resolve the issue.',
        default: undefined,
      }),
    ),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'], {
        description: 'The severity of the issue.',
        default: undefined,
      }),
    ),
    timestamp: t.Optional(t.String({ description: 'The timestamp when this issue appeared.' })),
    title: t.Optional(t.String({ description: 'Short title describing the nature of the issue.' })),
    type: t.Optional(
      t.String({
        description:
          'The server-generated type of the issue, for example, “INCORRECT_TEXT_FORMATTING”, “IMAGE_NOT_SERVEABLE”, etc.',
      }),
    ),
  },
  { description: 'Product issue.' },
)

export const ProductCertificationSchema = t.Object(
  {
    brand: t.Optional(
      t.String({
        description:
          "Required. This is the product's brand name. The brand is used to help identify your product.",
      }),
    ),
    certification: t.Optional(
      t.Array(CertificationSchema, {
        description: 'Required. A list of certifications to link to the described product.',
      }),
    ),
    countryCode: t.Optional(
      t.Array(t.String(), {
        description: 'Optional. A 2-letter country code (ISO 3166-1 Alpha 2).',
      }),
    ),
    destinationStatuses: t.ReadonlyOptional(
      t.Array(DestinationStatusSchema, {
        description: 'Output only. The statuses of the destinations.',
        readOnly: true,
      }),
    ),
    issues: t.ReadonlyOptional(
      t.Array(IssueSchema, {
        description: 'Output only. A server-generated list of issues associated with the product.',
        readOnly: true,
      }),
    ),
    mpn: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The unique name identifier of a product certification Format: accounts/{account}/languages/{language_code}/productCertifications/{id} Where `id` is a some unique identifier and `language_code` is a 2-letter ISO 639-1 code of a Shopping supported language according to https://support.google.com/merchants/answer/160637.',
      }),
    ),
    productCode: t.Optional(
      t.Array(t.String(), { description: 'Optional. Another name for GTIN.' }),
    ),
    productType: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. These are your own product categorization system in your product data.',
      }),
    ),
    title: t.Optional(
      t.String({
        description: 'Required. This is to clearly identify the product you are certifying.',
      }),
    ),
  },
  { description: 'Product certification data.' },
)

export const ListProductCertificationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    productCertifications: t.Optional(
      t.Array(ProductCertificationSchema, {
        description: 'The product certifications from the specified certification body.',
      }),
    ),
  },
  { description: 'Response for ListProductCertifications method.' },
)

export const ProductSchema = t.Object(
  {
    attributes: t.Optional(AttributesSchema),
    contentLanguage: t.Optional(
      t.String({
        description:
          'The content language of the product as a two-letter ISO 639-1 language code (for example, en).',
      }),
    ),
    destinationStatuses: t.Optional(
      t.Array(DestinationStatusSchema, { description: 'The status of the destinations.' }),
    ),
    issues: t.Optional(
      t.Array(IssueSchema, {
        description: 'A server-generated list of issues associated with the product.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name in the format `{target_country}:{content_language}:{product_id}`. `target_country` - The target country of the product as a CLDR territory code (for example, US). `content_language` - The content language of the product as a two-letter ISO 639-1 language code (for example, en). `product_id` - The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'Parent ID in the format `accounts/{account_id}`. `account_id` - The ID of the Manufacturer Center account.',
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
      }),
    ),
    targetCountry: t.Optional(
      t.String({
        description:
          'The target country of the product as a CLDR territory code (for example, US).',
      }),
    ),
  },
  { description: 'Product data.' },
)

export const ListProductsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of product statuses.' }),
  ),
  products: t.Optional(t.Array(ProductSchema, { description: 'List of the products.' })),
})
