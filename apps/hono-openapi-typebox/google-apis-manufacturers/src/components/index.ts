import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const ImageSchema = Type.Object(
  {
    imageUrl: Type.Optional(
      Type.String({
        description:
          'The URL of the image. For crawled images, this is the provided URL. For uploaded images, this is a serving URL from Google if the image has been processed successfully.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('PENDING_PROCESSING'),
          Type.Literal('PENDING_CRAWL'),
          Type.Literal('OK'),
          Type.Literal('ROBOTED'),
          Type.Literal('XROBOTED'),
          Type.Literal('CRAWL_ERROR'),
          Type.Literal('PROCESSING_ERROR'),
          Type.Literal('DECODING_ERROR'),
          Type.Literal('TOO_BIG'),
          Type.Literal('CRAWL_SKIPPED'),
          Type.Literal('HOSTLOADED'),
          Type.Literal('HTTP_404'),
        ],
        { description: 'The status of the image. @OutputOnly' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('CRAWLED'), Type.Literal('UPLOADED')],
        { description: 'The type of the image, i.e., crawled or uploaded. @OutputOnly' },
      ),
    ),
  },
  { ref: 'Image', description: 'An image.' },
)

export type Image = Static<typeof ImageSchema>

export const CapacitySchema = Type.Object(
  {
    unit: Type.Optional(
      Type.String({ description: 'The unit of the capacity, i.e., MB, GB, or TB.' }),
    ),
    value: Type.Optional(Type.String({ description: 'The numeric value of the capacity.' })),
  },
  {
    ref: 'Capacity',
    description:
      'The capacity of a product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
  },
)

export type Capacity = Static<typeof CapacitySchema>

export const CountSchema = Type.Object(
  {
    unit: Type.Optional(
      Type.String({ description: 'The unit in which these products are counted.' }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The numeric value of the number of products in a package.' }),
    ),
  },
  {
    ref: 'Count',
    description:
      'The number of products in a single package. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
  },
)

export type Count = Static<typeof CountSchema>

export const FeatureDescriptionSchema = Type.Object(
  {
    headline: Type.Optional(Type.String({ description: 'A short description of the feature.' })),
    image: Type.Optional(ImageSchema),
    text: Type.Optional(Type.String({ description: 'A detailed description of the feature.' })),
  },
  {
    ref: 'FeatureDescription',
    description:
      'A feature description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
  },
)

export type FeatureDescription = Static<typeof FeatureDescriptionSchema>

export const GrocerySchema = Type.Object(
  {
    activeIngredients: Type.Optional(Type.String({ description: 'Active ingredients.' })),
    alcoholByVolume: Type.Optional(Type.Number({ description: 'Alcohol by volume.' })),
    allergens: Type.Optional(Type.String({ description: 'Allergens.' })),
    derivedNutritionClaim: Type.Optional(
      Type.Array(Type.String(), { description: 'Derived nutrition claim.' }),
    ),
    directions: Type.Optional(Type.String({ description: 'Directions.' })),
    indications: Type.Optional(Type.String({ description: 'Indications.' })),
    ingredients: Type.Optional(Type.String({ description: 'Ingredients.' })),
    nutritionClaim: Type.Optional(Type.Array(Type.String(), { description: 'Nutrition claim.' })),
    storageInstructions: Type.Optional(Type.String({ description: 'Storage instructions.' })),
  },
  { ref: 'Grocery' },
)

export type Grocery = Static<typeof GrocerySchema>

export const FloatUnitSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'amount.' })),
    unit: Type.Optional(Type.String({ description: 'unit.' })),
  },
  { ref: 'FloatUnit', description: 'Combination of float amount and unit.' },
)

export type FloatUnit = Static<typeof FloatUnitSchema>

export const VoluntaryNutritionFactSchema = Type.Object(
  {
    dailyPercentage: Type.Optional(Type.Number({ description: 'Daily percentage.' })),
    name: Type.Optional(Type.String({ description: 'Name.' })),
    value: Type.Optional(FloatUnitSchema),
  },
  { ref: 'VoluntaryNutritionFact', description: 'Voluntary Nutrition Facts.' },
)

export type VoluntaryNutritionFact = Static<typeof VoluntaryNutritionFactSchema>

export const NutritionSchema = Type.Object(
  {
    addedSugars: Type.Optional(FloatUnitSchema),
    addedSugarsDailyPercentage: Type.Optional(
      Type.Number({ description: 'Added sugars daily percentage.' }),
    ),
    calcium: Type.Optional(FloatUnitSchema),
    calciumDailyPercentage: Type.Optional(
      Type.Number({ description: 'Calcium daily percentage.' }),
    ),
    cholesterol: Type.Optional(FloatUnitSchema),
    cholesterolDailyPercentage: Type.Optional(
      Type.Number({ description: 'Cholesterol daily percentage.' }),
    ),
    dietaryFiber: Type.Optional(FloatUnitSchema),
    dietaryFiberDailyPercentage: Type.Optional(
      Type.Number({ description: 'Dietary fiber daily percentage.' }),
    ),
    energy: Type.Optional(FloatUnitSchema),
    energyFromFat: Type.Optional(FloatUnitSchema),
    folateDailyPercentage: Type.Optional(Type.Number({ description: 'Folate daily percentage.' })),
    folateFolicAcid: Type.Optional(FloatUnitSchema),
    folateMcgDfe: Type.Optional(Type.Number({ description: 'Folate mcg DFE.' })),
    iron: Type.Optional(FloatUnitSchema),
    ironDailyPercentage: Type.Optional(Type.Number({ description: 'Iron daily percentage.' })),
    monounsaturatedFat: Type.Optional(FloatUnitSchema),
    nutritionFactMeasure: Type.Optional(Type.String({ description: 'Nutrition fact measure.' })),
    polyols: Type.Optional(FloatUnitSchema),
    polyunsaturatedFat: Type.Optional(FloatUnitSchema),
    potassium: Type.Optional(FloatUnitSchema),
    potassiumDailyPercentage: Type.Optional(
      Type.Number({ description: 'Potassium daily percentage.' }),
    ),
    preparedSizeDescription: Type.Optional(
      Type.String({ description: 'Prepared size description.' }),
    ),
    protein: Type.Optional(FloatUnitSchema),
    proteinDailyPercentage: Type.Optional(
      Type.Number({ description: 'Protein daily percentage.' }),
    ),
    saturatedFat: Type.Optional(FloatUnitSchema),
    saturatedFatDailyPercentage: Type.Optional(
      Type.Number({ description: 'Saturated fat daily percentage.' }),
    ),
    servingSizeDescription: Type.Optional(
      Type.String({ description: 'Food Serving Size. Serving size description.' }),
    ),
    servingSizeMeasure: Type.Optional(FloatUnitSchema),
    servingsPerContainer: Type.Optional(Type.String({ description: 'Servings per container.' })),
    sodium: Type.Optional(FloatUnitSchema),
    sodiumDailyPercentage: Type.Optional(Type.Number({ description: 'Sodium daily percentage.' })),
    starch: Type.Optional(FloatUnitSchema),
    totalCarbohydrate: Type.Optional(FloatUnitSchema),
    totalCarbohydrateDailyPercentage: Type.Optional(
      Type.Number({ description: 'Total carbohydrate daily percentage.' }),
    ),
    totalFat: Type.Optional(FloatUnitSchema),
    totalFatDailyPercentage: Type.Optional(
      Type.Number({ description: 'Total fat daily percentage.' }),
    ),
    totalSugars: Type.Optional(FloatUnitSchema),
    totalSugarsDailyPercentage: Type.Optional(
      Type.Number({ description: 'Total sugars daily percentage.' }),
    ),
    transFat: Type.Optional(FloatUnitSchema),
    transFatDailyPercentage: Type.Optional(
      Type.Number({ description: 'Trans fat daily percentage.' }),
    ),
    vitaminD: Type.Optional(FloatUnitSchema),
    vitaminDDailyPercentage: Type.Optional(
      Type.Number({ description: 'Vitamin D daily percentage.' }),
    ),
    voluntaryNutritionFact: Type.Optional(
      Type.Array(VoluntaryNutritionFactSchema, { description: 'Voluntary nutrition fact.' }),
    ),
  },
  { ref: 'Nutrition' },
)

export type Nutrition = Static<typeof NutritionSchema>

export const ProductDetailSchema = Type.Object(
  {
    attributeName: Type.Optional(Type.String({ description: 'The name of the attribute.' })),
    attributeValue: Type.Optional(Type.String({ description: 'The value of the attribute.' })),
    sectionName: Type.Optional(
      Type.String({
        description: 'A short section name that can be reused between multiple product details.',
      }),
    ),
  },
  {
    ref: 'ProductDetail',
    description:
      'A product detail of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
  },
)

export type ProductDetail = Static<typeof ProductDetailSchema>

export const PriceSchema = Type.Object(
  {
    amount: Type.Optional(Type.String({ description: 'The numeric value of the price.' })),
    currency: Type.Optional(
      Type.String({ description: 'The currency in which the price is denoted.' }),
    ),
  },
  { ref: 'Price', description: 'A price.' },
)

export type Price = Static<typeof PriceSchema>

export const AttributesSchema = Type.Object(
  {
    additionalImageLink: Type.Optional(
      Type.Array(ImageSchema, {
        description:
          'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
      }),
    ),
    ageGroup: Type.Optional(
      Type.String({
        description:
          'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
      }),
    ),
    brand: Type.Optional(
      Type.String({
        description:
          'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
      }),
    ),
    capacity: Type.Optional(CapacitySchema),
    color: Type.Optional(
      Type.String({
        description:
          'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
      }),
    ),
    count: Type.Optional(CountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
      }),
    ),
    disclosureDate: Type.Optional(
      Type.String({
        description:
          'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
      }),
    ),
    excludedDestination: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
      }),
    ),
    featureDescription: Type.Optional(
      Type.Array(FeatureDescriptionSchema, {
        description:
          'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
      }),
    ),
    flavor: Type.Optional(
      Type.String({
        description:
          'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
      }),
    ),
    format: Type.Optional(
      Type.String({
        description:
          'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
      }),
    ),
    gender: Type.Optional(
      Type.String({
        description:
          'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
      }),
    ),
    grocery: Type.Optional(GrocerySchema),
    gtin: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
      }),
    ),
    imageLink: Type.Optional(ImageSchema),
    includedDestination: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
      }),
    ),
    itemGroupId: Type.Optional(
      Type.String({
        description:
          'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
      }),
    ),
    material: Type.Optional(
      Type.String({
        description:
          'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
      }),
    ),
    mpn: Type.Optional(
      Type.String({
        description:
          'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
      }),
    ),
    nutrition: Type.Optional(NutritionSchema),
    pattern: Type.Optional(
      Type.String({
        description:
          'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
      }),
    ),
    productDetail: Type.Optional(
      Type.Array(ProductDetailSchema, {
        description:
          'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
      }),
    ),
    productHighlight: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
      }),
    ),
    productLine: Type.Optional(
      Type.String({
        description:
          'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
      }),
    ),
    productName: Type.Optional(
      Type.String({
        description:
          'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
      }),
    ),
    productPageUrl: Type.Optional(
      Type.String({
        description:
          'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
      }),
    ),
    productType: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
      }),
    ),
    releaseDate: Type.Optional(
      Type.String({
        description:
          'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
      }),
    ),
    richProductContent: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
      }),
    ),
    scent: Type.Optional(
      Type.String({
        description:
          'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
      }),
    ),
    size: Type.Optional(
      Type.String({
        description:
          'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
      }),
    ),
    sizeSystem: Type.Optional(
      Type.String({
        description:
          'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
      }),
    ),
    sizeType: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
      }),
    ),
    suggestedRetailPrice: Type.Optional(PriceSchema),
    targetClientId: Type.Optional(
      Type.String({
        description:
          'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
      }),
    ),
    theme: Type.Optional(
      Type.String({
        description:
          'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
      }),
    ),
    videoLink: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
      }),
    ),
  },
  {
    ref: 'Attributes',
    description:
      'Attributes of the product. For more information, see https://support.google.com/manufacturers/answer/6124116.',
  },
)

export type Attributes = Static<typeof AttributesSchema>

export const CertificationSchema = Type.Object(
  {
    authority: Type.Optional(
      Type.String({ description: 'Required. Name of the certification body.' }),
    ),
    link: Type.Optional(Type.String({ description: 'Optional. A URL link to the certification.' })),
    logo: Type.Optional(
      Type.String({ description: 'Optional. A URL link to the certification logo.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. Name of the certification.' })),
    validUntil: Type.Optional(Type.String({ description: 'Optional. The expiration date (UTC).' })),
    value: Type.Optional(
      Type.String({ description: 'Required. A custom value of the certification.' }),
    ),
  },
  { ref: 'Certification', description: 'Description of a certification.' },
)

export type Certification = Static<typeof CertificationSchema>

export const DestinationStatusSchema = Type.Object(
  {
    destination: Type.Optional(Type.String({ description: 'The name of the destination.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('ACTIVE'),
          Type.Literal('PENDING'),
          Type.Literal('DISAPPROVED'),
        ],
        { description: 'The status of the destination.' },
      ),
    ),
  },
  { ref: 'DestinationStatus', description: 'The destination status.' },
)

export type DestinationStatus = Static<typeof DestinationStatusSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const IssueSchema = Type.Object(
  {
    attribute: Type.Optional(
      Type.String({
        description:
          'If present, the attribute that triggered the issue. For more information about attributes, see https://support.google.com/manufacturers/answer/6124116.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Longer description of the issue focused on how to resolve it.' }),
    ),
    destination: Type.Optional(
      Type.String({ description: 'The destination this issue applies to.' }),
    ),
    resolution: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOLUTION_UNSPECIFIED'),
          Type.Literal('USER_ACTION'),
          Type.Literal('PENDING_PROCESSING'),
        ],
        { description: 'What needs to happen to resolve the issue.' },
      ),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('WARNING'),
          Type.Literal('INFO'),
        ],
        { description: 'The severity of the issue.' },
      ),
    ),
    timestamp: Type.Optional(
      Type.String({ description: 'The timestamp when this issue appeared.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Short title describing the nature of the issue.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The server-generated type of the issue, for example, “INCORRECT_TEXT_FORMATTING”, “IMAGE_NOT_SERVEABLE”, etc.',
      }),
    ),
  },
  { ref: 'Issue', description: 'Product issue.' },
)

export type Issue = Static<typeof IssueSchema>

export const ProductCertificationSchema = Type.Object(
  {
    brand: Type.Optional(
      Type.String({
        description:
          "Required. This is the product's brand name. The brand is used to help identify your product.",
      }),
    ),
    certification: Type.Optional(
      Type.Array(CertificationSchema, {
        description: 'Required. A list of certifications to link to the described product.',
      }),
    ),
    countryCode: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. A 2-letter country code (ISO 3166-1 Alpha 2).',
      }),
    ),
    destinationStatuses: Type.Optional(
      Type.Array(DestinationStatusSchema, {
        description: 'Output only. The statuses of the destinations.',
        readOnly: true,
      }),
    ),
    issues: Type.Optional(
      Type.Array(IssueSchema, {
        description: 'Output only. A server-generated list of issues associated with the product.',
        readOnly: true,
      }),
    ),
    mpn: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The unique name identifier of a product certification Format: accounts/{account}/languages/{language_code}/productCertifications/{id} Where `id` is a some unique identifier and `language_code` is a 2-letter ISO 639-1 code of a Shopping supported language according to https://support.google.com/merchants/answer/160637.',
      }),
    ),
    productCode: Type.Optional(
      Type.Array(Type.String(), { description: 'Optional. Another name for GTIN.' }),
    ),
    productType: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. These are your own product categorization system in your product data.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Required. This is to clearly identify the product you are certifying.',
      }),
    ),
  },
  { ref: 'ProductCertification', description: 'Product certification data.' },
)

export type ProductCertification = Static<typeof ProductCertificationSchema>

export const ListProductCertificationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    productCertifications: Type.Optional(
      Type.Array(ProductCertificationSchema, {
        description: 'The product certifications from the specified certification body.',
      }),
    ),
  },
  {
    ref: 'ListProductCertificationsResponse',
    description: 'Response for ListProductCertifications method.',
  },
)

export type ListProductCertificationsResponse = Static<
  typeof ListProductCertificationsResponseSchema
>

export const ProductSchema = Type.Object(
  {
    attributes: Type.Optional(AttributesSchema),
    contentLanguage: Type.Optional(
      Type.String({
        description:
          'The content language of the product as a two-letter ISO 639-1 language code (for example, en).',
      }),
    ),
    destinationStatuses: Type.Optional(
      Type.Array(DestinationStatusSchema, { description: 'The status of the destinations.' }),
    ),
    issues: Type.Optional(
      Type.Array(IssueSchema, {
        description: 'A server-generated list of issues associated with the product.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name in the format `{target_country}:{content_language}:{product_id}`. `target_country` - The target country of the product as a CLDR territory code (for example, US). `content_language` - The content language of the product as a two-letter ISO 639-1 language code (for example, en). `product_id` - The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Parent ID in the format `accounts/{account_id}`. `account_id` - The ID of the Manufacturer Center account.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#id.',
      }),
    ),
    targetCountry: Type.Optional(
      Type.String({
        description:
          'The target country of the product as a CLDR territory code (for example, US).',
      }),
    ),
  },
  { ref: 'Product', description: 'Product data.' },
)

export type Product = Static<typeof ProductSchema>

export const ListProductsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token for the retrieval of the next page of product statuses.',
      }),
    ),
    products: Type.Optional(Type.Array(ProductSchema, { description: 'List of the products.' })),
  },
  { ref: 'ListProductsResponse' },
)

export type ListProductsResponse = Static<typeof ListProductsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
