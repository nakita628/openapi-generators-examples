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

export const GoogleApiHttpBodySchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: Type.Optional(
      Type.String({ description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'Application specific response metadata. Must be set in the first response for streaming APIs.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleApiHttpBody',
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export type GoogleApiHttpBody = Static<typeof GoogleApiHttpBodySchema>

export const GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadata',
    description: 'Metadata for TriggerCatalogRejoin method.',
  },
)

export type GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadata = Static<
  typeof GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadataSchema
>

export const GoogleCloudRecommendationengineV1alphaRejoinCatalogResponseSchema = Type.Object(
  {
    rejoinedUserEventsCount: Type.Optional(
      Type.String({
        description: 'Number of user events that were joined with latest catalog items.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1alphaRejoinCatalogResponse',
    description: 'Response message for TriggerCatalogRejoin method.',
  },
)

export type GoogleCloudRecommendationengineV1alphaRejoinCatalogResponse = Static<
  typeof GoogleCloudRecommendationengineV1alphaRejoinCatalogResponseSchema
>

export const GoogleCloudRecommendationengineV1alphaTuningMetadataSchema = Type.Object(
  {
    recommendationModel: Type.Optional(
      Type.String({
        description:
          'The resource name of the recommendation model that this tune applies to. Format: projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/eventStores/{event_store_id}/recommendationModels/{recommendation_model_id}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1alphaTuningMetadata',
    description: 'Metadata associated with a tune operation.',
  },
)

export type GoogleCloudRecommendationengineV1alphaTuningMetadata = Static<
  typeof GoogleCloudRecommendationengineV1alphaTuningMetadataSchema
>

export const GoogleCloudRecommendationengineV1alphaTuningResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRecommendationengineV1alphaTuningResponse',
    description: 'Response associated with a tune operation.',
  },
)

export type GoogleCloudRecommendationengineV1alphaTuningResponse = Static<
  typeof GoogleCloudRecommendationengineV1alphaTuningResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema = Type.Object(
  {
    dataSchema: Type.Optional(
      Type.String({
        description:
          'Optional. The schema to use when parsing the data from the source. Supported values for catalog imports: 1: "catalog_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#json (Default for catalogItems.import) 2: "catalog_merchant_center" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#mc Supported values for user event imports: 1: "user_events_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/manage-user-events#import (Default for userEvents.import) 2. "user_events_ga360" using https://support.google.com/analytics/answer/3437719?hl=en',
      }),
    ),
    datasetId: Type.Optional(
      Type.String({ description: 'Required. The BigQuery data set to copy the data from.' }),
    ),
    gcsStagingDir: Type.Optional(
      Type.String({
        description:
          'Optional. Intermediate Cloud Storage directory used for the import. Can be specified if one wants to have the BigQuery export to a specific Cloud Storage directory.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Optional. The project id (can be project # or id) that the BigQuery source is in. If not specified, inherits the project id from the parent request.',
      }),
    ),
    tableId: Type.Optional(
      Type.String({ description: 'Required. The BigQuery table to copy the data from.' }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1BigQuerySource',
    description: 'BigQuery source import data from.',
  },
)

export type GoogleCloudRecommendationengineV1beta1BigQuerySource = Static<
  typeof GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema = Type.Object(
  {
    eventItemLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CATALOG_ITEM_LEVEL_UNSPECIFIED'),
          Type.Literal('VARIANT'),
          Type.Literal('MASTER'),
        ],
        {
          description:
            'Optional. Level of the catalog at which events are uploaded. See https://cloud.google.com/recommendations-ai/docs/catalog#catalog-levels for more details.',
        },
      ),
    ),
    predictItemLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CATALOG_ITEM_LEVEL_UNSPECIFIED'),
          Type.Literal('VARIANT'),
          Type.Literal('MASTER'),
        ],
        {
          description:
            'Optional. Level of the catalog at which predictions are made. See https://cloud.google.com/recommendations-ai/docs/catalog#catalog-levels for more details.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfig',
    description:
      'Configures the catalog level that users send events to, and the level at which predictions are made.',
  },
)

export type GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfig = Static<
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogSchema = Type.Object(
  {
    catalogItemLevelConfig: Type.Optional(
      GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema,
    ),
    defaultEventStoreId: Type.Optional(
      Type.String({ description: 'Required. The ID of the default event store.' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Required. The catalog display name.' })),
    name: Type.Optional(
      Type.String({ description: 'The fully qualified resource name of the catalog.' }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1Catalog',
    description: 'The catalog configuration. Next ID: 5.',
  },
)

export type GoogleCloudRecommendationengineV1beta1Catalog = Static<
  typeof GoogleCloudRecommendationengineV1beta1CatalogSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Catalog item categories. Each category should be a UTF-8 encoded string with a length limit of 2 KiB. Note that the order in the list denotes the specificity (from least to most specific).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchy',
    description: 'Category represents catalog item category hierarchy.',
  },
)

export type GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchy = Static<
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema
>

export const GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Array(Type.String(), {
        description: 'String feature value with a length limit of 128 bytes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1FeatureMapStringList',
    description: 'A list of string features.',
  },
)

export type GoogleCloudRecommendationengineV1beta1FeatureMapStringList = Static<
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema
>

export const GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema = Type.Object(
  { value: Type.Optional(Type.Array(Type.Number(), { description: 'Float feature value.' })) },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1FeatureMapFloatList',
    description: 'A list of float features.',
  },
)

export type GoogleCloudRecommendationengineV1beta1FeatureMapFloatList = Static<
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema
>

export const GoogleCloudRecommendationengineV1beta1FeatureMapSchema = Type.Object(
  {
    categoricalFeatures: Type.Optional(
      Type.Record(Type.String(), GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema, {
        description:
          'Categorical features that can take on one of a limited number of possible values. Some examples would be the brand/maker of a product, or country of a customer. Feature names and values must be UTF-8 encoded strings. For example: `{ "colors": {"value": ["yellow", "green"]}, "sizes": {"value":["S", "M"]}`',
      }),
    ),
    numericalFeatures: Type.Optional(
      Type.Record(Type.String(), GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema, {
        description:
          'Numerical features. Some examples would be the height/weight of a product, or age of a customer. Feature names must be UTF-8 encoded strings. For example: `{ "lengths_cm": {"value":[2.3, 15.4]}, "heights_cm": {"value":[8.1, 6.4]} }`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1FeatureMap',
    description:
      'FeatureMap represents extra features that customers want to include in the recommendation model for catalogs/user events as categorical/numerical features.',
  },
)

export type GoogleCloudRecommendationengineV1beta1FeatureMap = Static<
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema = Type.Object(
  {
    displayPrice: Type.Optional(
      Type.Number({ description: 'Optional. Display price of the product.' }),
    ),
    originalPrice: Type.Optional(
      Type.Number({
        description:
          "Optional. Price of the product without any discount. If zero, by default set to be the 'displayPrice'.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPrice',
    description: 'Exact product price.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPrice = Static<
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema
>

export const GoogleCloudRecommendationengineV1beta1ImageSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Integer({ description: 'Optional. Height of the image in number of pixels.' }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'Required. URL of the image with a length limit of 5 KiB.' }),
    ),
    width: Type.Optional(
      Type.Integer({ description: 'Optional. Width of the image in number of pixels.' }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1Image',
    description: 'Catalog item thumbnail/detail image.',
  },
)

export type GoogleCloudRecommendationengineV1beta1Image = Static<
  typeof GoogleCloudRecommendationengineV1beta1ImageSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema = Type.Object(
  {
    max: Type.Optional(Type.Number({ description: 'Required. The maximum product price.' })),
    min: Type.Optional(Type.Number({ description: 'Required. The minimum product price.' })),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRange',
    description:
      'Product price range when there are a range of prices for different variations of the same product.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRange = Static<
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema = Type.Object(
  {
    availableQuantity: Type.Optional(
      Type.String({ description: 'Optional. The available quantity of the item.' }),
    ),
    canonicalProductUri: Type.Optional(
      Type.String({
        description:
          'Optional. Canonical URL directly linking to the item detail page with a length limit of 5 KiB..',
      }),
    ),
    costs: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description:
          "Optional. A map to pass the costs associated with the product. For example: {\"manufacturing\": 45.5} The profit of selling this item is computed like so: * If 'exactPrice' is provided, profit = displayPrice - sum(costs) * If 'priceRange' is provided, profit = minPrice - sum(costs)",
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Optional. Only required if the price is set. Currency code for price/costs. Use three-character ISO-4217 code.',
      }),
    ),
    exactPrice: Type.Optional(
      GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema,
    ),
    images: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1ImageSchema, {
        description: 'Optional. Product images for the catalog item.',
      }),
    ),
    priceRange: Type.Optional(
      GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema,
    ),
    stockState: Type.Optional(
      Type.Union(
        [
          Type.Literal('STOCK_STATE_UNSPECIFIED'),
          Type.Literal('IN_STOCK'),
          Type.Literal('OUT_OF_STOCK'),
          Type.Literal('PREORDER'),
          Type.Literal('BACKORDER'),
        ],
        { description: 'Optional. Online stock state of the catalog item. Default is `IN_STOCK`.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ProductCatalogItem',
    description: 'ProductCatalogItem captures item metadata specific to retail products.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItem = Static<
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogItemSchema = Type.Object(
  {
    categoryHierarchies: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema, {
        description:
          'Required. Catalog item categories. This field is repeated for supporting one catalog item belonging to several parallel category hierarchies. For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categoryHierarchies": [ { "categories": ["Shoes & Accessories", "Shoes"]}, { "categories": ["Sports & Fitness", "Athletic Clothing", "Shoes"] } ]',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Catalog item description. UTF-8 encoded string with a length limit of 5 KiB.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Required. Catalog item identifier. UTF-8 encoded string with a length limit of 128 bytes. This id must be unique among all catalog items within the same catalog. It should also be used when logging user events in order for the user events to be joined with the Catalog.',
      }),
    ),
    itemAttributes: Type.Optional(GoogleCloudRecommendationengineV1beta1FeatureMapSchema),
    itemGroupId: Type.Optional(
      Type.String({
        description:
          'Optional. Variant group identifier for prediction results. UTF-8 encoded string with a length limit of 128 bytes. This field must be enabled before it can be used. [Learn more](/recommendations-ai/docs/catalog#item-group-id).',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. Deprecated. The model automatically detects the text language. Your catalog can include text in different languages, but duplicating catalog items to provide text in multiple languages can result in degraded model performance.',
      }),
    ),
    productMetadata: Type.Optional(GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Filtering tags associated with the catalog item. Each tag should be a UTF-8 encoded string with a length limit of 1 KiB. This tag can be used for filtering recommendation results by passing the tag as part of the predict request filter.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Required. Catalog item title. UTF-8 encoded string with a length limit of 1 KiB.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1CatalogItem',
    description: 'CatalogItem captures all metadata information of items to be recommended.',
  },
)

export type GoogleCloudRecommendationengineV1beta1CatalogItem = Static<
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema = Type.Object(
  {
    catalogItems: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1CatalogItemSchema, {
        description:
          'Optional. A list of catalog items to update/create. Recommended max of 10k items.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1CatalogInlineSource',
    description: 'The inline source for the input config for ImportCatalogItems method.',
  },
)

export type GoogleCloudRecommendationengineV1beta1CatalogInlineSource = Static<
  typeof GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema = Type.Object(
  { apiKey: Type.Optional(Type.String({ description: 'The API key.' })) },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistration',
    description: 'Registered Api Key.',
  },
)

export type GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistration = Static<
  typeof GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema
>

export const GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema =
  Type.Object(
    {
      predictionApiKeyRegistration: Type.Optional(
        GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema,
      ),
    },
    {
      ref: 'GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequest',
      description: 'Request message for the `CreatePredictionApiKeyRegistration` method.',
    },
  )

export type GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequest =
  Static<
    typeof GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema
  >

export const GoogleCloudRecommendationengineV1beta1EventDetailSchema = Type.Object(
  {
    eventAttributes: Type.Optional(GoogleCloudRecommendationengineV1beta1FeatureMapSchema),
    experimentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups (e.g. using Recommendation Engine system, using different recommendation models).',
      }),
    ),
    pageViewId: Type.Optional(
      Type.String({
        description:
          'Optional. A unique id of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. This `pageViewId` will be automatically generated if using the JavaScript pixel.',
      }),
    ),
    recommendationToken: Type.Optional(
      Type.String({
        description:
          "Optional. Recommendation token included in the recommendation prediction response. This field enables accurate attribution of recommendation model performance. This token enables us to accurately attribute page view or purchase back to the event and the particular predict response containing this clicked/purchased item. If user clicks on product K in the recommendation results, pass the `PredictResponse.recommendationToken` property as a url parameter to product K's page. When recording events on product K's page, log the PredictResponse.recommendation_token to this field. Optional, but highly encouraged for user events that are the result of a recommendation prediction query.",
      }),
    ),
    referrerUri: Type.Optional(
      Type.String({
        description:
          'Optional. The referrer url of the current page. When using the JavaScript pixel, this value is filled in automatically.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          "Optional. Complete url (window.location.href) of the user's current page. When using the JavaScript pixel, this value is filled in automatically. Maximum length 5KB.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1EventDetail',
    description: 'User event details shared by all recommendation types.',
  },
)

export type GoogleCloudRecommendationengineV1beta1EventDetail = Static<
  typeof GoogleCloudRecommendationengineV1beta1EventDetailSchema
>

export const GoogleCloudRecommendationengineV1beta1GcsSourceSchema = Type.Object(
  {
    inputUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Google Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files, and each file can be up to 2 GB. See [Importing catalog information](/recommendations-ai/docs/upload-catalog) for the expected file format and setup instructions.',
      }),
    ),
    jsonSchema: Type.Optional(
      Type.String({
        description:
          'Optional. The schema to use when parsing the data from the source. Supported values for catalog imports: 1: "catalog_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#json (Default for catalogItems.import) 2: "catalog_merchant_center" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#mc Supported values for user events imports: 1: "user_events_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/manage-user-events#import (Default for userEvents.import) 2. "user_events_ga360" using https://support.google.com/analytics/answer/3437719?hl=en',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1GcsSource',
    description: 'Google Cloud Storage location for input content. format.',
  },
)

export type GoogleCloudRecommendationengineV1beta1GcsSource = Static<
  typeof GoogleCloudRecommendationengineV1beta1GcsSourceSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema = Type.Object(
  {
    gcsPrefix: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Import errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ImportErrorsConfig',
    description: 'Configuration of destination for Import related errors.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ImportErrorsConfig = Static<
  typeof GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductDetailSchema = Type.Object(
  {
    availableQuantity: Type.Optional(
      Type.Integer({
        description:
          'Optional. Quantity of the products in stock when a user event happens. Optional. If provided, this overrides the available quantity in Catalog for this event. and can only be set if `stock_status` is set to `IN_STOCK`. Note that if an item is out of stock, you must set the `stock_state` field to be `OUT_OF_STOCK`. Leaving this field unspecified / as zero is not sufficient to mark the item out of stock.',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Optional. Currency code for price/costs. Use three-character ISO-4217 code. Required only if originalPrice or displayPrice is set.',
      }),
    ),
    displayPrice: Type.Optional(
      Type.Number({
        description:
          'Optional. Display price of the product (e.g. discounted price). If provided, this will override the display price in Catalog for this product.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Required. Catalog item ID. UTF-8 encoded string with a length limit of 128 characters.',
      }),
    ),
    itemAttributes: Type.Optional(GoogleCloudRecommendationengineV1beta1FeatureMapSchema),
    originalPrice: Type.Optional(
      Type.Number({
        description:
          'Optional. Original price of the product. If provided, this will override the original price in Catalog for this product.',
      }),
    ),
    quantity: Type.Optional(
      Type.Integer({
        description:
          'Optional. Quantity of the product associated with the user event. For example, this field will be 2 if two products are added to the shopping cart for `add-to-cart` event. Required for `add-to-cart`, `add-to-list`, `remove-from-cart`, `checkout-start`, `purchase-complete`, `refund` event types.',
      }),
    ),
    stockState: Type.Optional(
      Type.Union(
        [
          Type.Literal('STOCK_STATE_UNSPECIFIED'),
          Type.Literal('IN_STOCK'),
          Type.Literal('OUT_OF_STOCK'),
          Type.Literal('PREORDER'),
          Type.Literal('BACKORDER'),
        ],
        {
          description:
            'Optional. Item stock state. If provided, this overrides the stock state in Catalog for items in this event.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ProductDetail',
    description: 'Detailed product information associated with a user event.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ProductDetail = Static<
  typeof GoogleCloudRecommendationengineV1beta1ProductDetailSchema
>

export const GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema = Type.Object(
  {
    costs: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description:
          'Optional. All the costs associated with the product. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs. Total product cost such that profit = revenue - (sum(taxes) + sum(costs)) If product_cost is not set, then profit = revenue - tax - shipping - sum(CatalogItem.costs). If CatalogItem.cost is not specified for one of the items, CatalogItem.cost based profit *cannot* be calculated for this Transaction.',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Required. Currency code. Use three-character ISO-4217 code. This field is not required if the event type is `refund`.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Optional. The transaction ID with a length limit of 128 bytes.',
      }),
    ),
    revenue: Type.Optional(
      Type.Number({
        description:
          'Required. Total revenue or grand total associated with the transaction. This value include shipping, tax, or other adjustments to total revenue that you want to include as part of your revenue calculations. This field is not required if the event type is `refund`.',
      }),
    ),
    taxes: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description: 'Optional. All the taxes associated with the transaction.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1PurchaseTransaction',
    description: 'A transaction represents the entire purchase transaction.',
  },
)

export type GoogleCloudRecommendationengineV1beta1PurchaseTransaction = Static<
  typeof GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema = Type.Object(
  {
    cartId: Type.Optional(
      Type.String({
        description:
          'Optional. The id or name of the associated shopping cart. This id is used to associate multiple items added or present in the cart before purchase. This can only be set for `add-to-cart`, `remove-from-cart`, `checkout-start`, `purchase-complete`, or `shopping-cart-page-view` events.',
      }),
    ),
    listId: Type.Optional(
      Type.String({
        description:
          'Required for `add-to-list` and `remove-from-list` events. The id or name of the list that the item is being added to or removed from. Other event types should not set this field.',
      }),
    ),
    pageCategories: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema, {
        description:
          'Required for `category-page-view` events. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. The categories associated with a category page. Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: categories : ["Sales", "2017 Black Friday Deals"].',
      }),
    ),
    productDetails: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1ProductDetailSchema, {
        description:
          "The main product details related to the event. This field is required for the following event types: * `add-to-cart` * `add-to-list` * `checkout-start` * `detail-page-view` * `purchase-complete` * `refund` * `remove-from-cart` * `remove-from-list` This field is optional for the following event types: * `page-visit` * `shopping-cart-page-view` - note that 'product_details' should be set for this unless the shopping cart is empty. * `search` (highly encouraged) In a `search` event, this field represents the products returned to the end user on the current page (the end user may have not finished broswing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new SEARCH event with different product_details is desired. The end user may have not finished broswing the whole page yet. This field is not allowed for the following event types: * `category-page-view` * `home-page-view`",
      }),
    ),
    purchaseTransaction: Type.Optional(
      GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema,
    ),
    searchQuery: Type.Optional(
      Type.String({
        description:
          "At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. The user's search query as UTF-8 encoded text with a length limit of 5 KiB.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ProductEventDetail',
    description: 'ProductEventDetail captures user event information specific to retail products.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ProductEventDetail = Static<
  typeof GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema
>

export const GoogleCloudRecommendationengineV1beta1UserInfoSchema = Type.Object(
  {
    directUserRequest: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates if the request is made directly from the end user in which case the user_agent and ip_address fields can be populated from the HTTP request. This should *not* be set when using the javascript pixel. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events).',
      }),
    ),
    ipAddress: Type.Optional(
      Type.String({
        description:
          'Optional. IP address of the user. This could be either IPv4 (e.g. 104.133.9.80) or IPv6 (e.g. 2001:0db8:85a3:0000:0000:8a2e:0370:7334). This should *not* be set when using the javascript pixel or if `direct_user_request` is set. Used to extract location information for personalization.',
      }),
    ),
    userAgent: Type.Optional(
      Type.String({
        description:
          'Optional. User agent as included in the HTTP header. UTF-8 encoded string with a length limit of 1 KiB. This should *not* be set when using the JavaScript pixel or if `directUserRequest` is set.',
      }),
    ),
    userId: Type.Optional(
      Type.String({
        description:
          "Optional. Unique identifier for logged-in user with a length limit of 128 bytes. Required only for logged-in users. Don't set for anonymous users. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality.",
      }),
    ),
    visitorId: Type.Optional(
      Type.String({
        description:
          "Required. A unique identifier for tracking visitors with a length limit of 128 bytes. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor logs in or out of the website. Maximum length 128 bytes. Cannot be empty. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1UserInfo',
    description: 'Information of end users.',
  },
)

export type GoogleCloudRecommendationengineV1beta1UserInfo = Static<
  typeof GoogleCloudRecommendationengineV1beta1UserInfoSchema
>

export const GoogleCloudRecommendationengineV1beta1UserEventSchema = Type.Object(
  {
    eventDetail: Type.Optional(GoogleCloudRecommendationengineV1beta1EventDetailSchema),
    eventSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_SOURCE_UNSPECIFIED'),
          Type.Literal('AUTOML'),
          Type.Literal('ECOMMERCE'),
          Type.Literal('BATCH_UPLOAD'),
        ],
        {
          description:
            'Optional. This field should *not* be set when using JavaScript pixel or the Recommendations AI Tag. Defaults to `EVENT_SOURCE_UNSPECIFIED`.',
        },
      ),
    ),
    eventTime: Type.Optional(
      Type.String({
        description:
          'Optional. Only required for ImportUserEvents method. Timestamp of user event created.',
      }),
    ),
    eventType: Type.Optional(
      Type.String({
        description:
          'Required. User event type. Allowed values are: * `add-to-cart` Products being added to cart. * `add-to-list` Items being added to a list (shopping list, favorites etc). * `category-page-view` Special pages such as sale or promotion pages viewed. * `checkout-start` User starting a checkout process. * `detail-page-view` Products detail page viewed. * `home-page-view` Homepage viewed. * `page-visit` Generic page visits not included in the event types above. * `purchase-complete` User finishing a purchase. * `refund` Purchased items being refunded or returned. * `remove-from-cart` Products being removed from cart. * `remove-from-list` Items being removed from a list. * `search` Product search. * `shopping-cart-page-view` User viewing a shopping cart. * `impression` List of items displayed. Used by Google Tag Manager.',
      }),
    ),
    productEventDetail: Type.Optional(
      GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema,
    ),
    userInfo: Type.Optional(GoogleCloudRecommendationengineV1beta1UserInfoSchema),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1UserEvent',
    description:
      "UserEvent captures all metadata information recommendation engine needs to know about how end users interact with customers' website.",
  },
)

export type GoogleCloudRecommendationengineV1beta1UserEvent = Static<
  typeof GoogleCloudRecommendationengineV1beta1UserEventSchema
>

export const GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema = Type.Object(
  {
    userEvents: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1UserEventSchema, {
        description: 'Optional. A list of user events to import. Recommended max of 10k items.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1UserEventInlineSource',
    description: 'The inline source for the input config for ImportUserEvents method.',
  },
)

export type GoogleCloudRecommendationengineV1beta1UserEventInlineSource = Static<
  typeof GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema
>

export const GoogleCloudRecommendationengineV1beta1InputConfigSchema = Type.Object(
  {
    bigQuerySource: Type.Optional(GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema),
    catalogInlineSource: Type.Optional(
      GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema,
    ),
    gcsSource: Type.Optional(GoogleCloudRecommendationengineV1beta1GcsSourceSchema),
    userEventInlineSource: Type.Optional(
      GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema,
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1InputConfig',
    description: 'The input config source.',
  },
)

export type GoogleCloudRecommendationengineV1beta1InputConfig = Static<
  typeof GoogleCloudRecommendationengineV1beta1InputConfigSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema = Type.Object(
  {
    errorsConfig: Type.Optional(GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema),
    inputConfig: Type.Optional(GoogleCloudRecommendationengineV1beta1InputConfigSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. Unique identifier provided by client, within the ancestor dataset scope. Ensures idempotency and used for request deduplication. Server-generated if unspecified. Up to 128 characters long. This is returned as google.longrunning.Operation.name in the response.',
      }),
    ),
    updateMask: Type.Optional(
      Type.String({
        description:
          "Optional. Indicates which fields in the provided imported 'items' to update. If not set, will by default update all fields.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequest',
    description: 'Request message for Import methods.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequest = Static<
  typeof GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponse',
    description:
      'Response of the ImportCatalogItemsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponse = Static<
  typeof GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    failureCount: Type.Optional(
      Type.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
    operationName: Type.Optional(Type.String({ description: 'Name of the operation.' })),
    requestId: Type.Optional(
      Type.String({
        description:
          'Id of the request / operation. This is parroting back the requestId that was passed in the request.',
      }),
    ),
    successCount: Type.Optional(
      Type.String({ description: 'Count of entries that were processed successfully.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ImportMetadata',
    description:
      'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ImportMetadata = Static<
  typeof GoogleCloudRecommendationengineV1beta1ImportMetadataSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema = Type.Object(
  {
    errorsConfig: Type.Optional(GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema),
    inputConfig: Type.Optional(GoogleCloudRecommendationengineV1beta1InputConfigSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. Unique identifier provided by client, within the ancestor dataset scope. Ensures idempotency for expensive long running operations. Server-generated if unspecified. Up to 128 characters long. This is returned as google.longrunning.Operation.name in the response. Note that this field must not be set if the desired input config is catalog_inline_source.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ImportUserEventsRequest',
    description: 'Request message for the ImportUserEvents request.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ImportUserEventsRequest = Static<
  typeof GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema = Type.Object(
  {
    joinedEventsCount: Type.Optional(
      Type.String({
        description: 'Count of user events imported with complete existing catalog information.',
      }),
    ),
    unjoinedEventsCount: Type.Optional(
      Type.String({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1UserEventImportSummary',
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  },
)

export type GoogleCloudRecommendationengineV1beta1UserEventImportSummary = Static<
  typeof GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema
>

export const GoogleCloudRecommendationengineV1beta1ImportUserEventsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema),
    importSummary: Type.Optional(
      GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema,
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ImportUserEventsResponse',
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ImportUserEventsResponse = Static<
  typeof GoogleCloudRecommendationengineV1beta1ImportUserEventsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema = Type.Object(
  {
    catalogItems: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1CatalogItemSchema, {
        description: 'The catalog items.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          "If empty, the list is complete. If nonempty, the token to pass to the next request's ListCatalogItemRequest.page_token.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponse',
    description: 'Response message for ListCatalogItems method.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponse = Static<
  typeof GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema = Type.Object(
  {
    catalogs: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1CatalogSchema, {
        description: "Output only. All the customer's catalogs.",
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token, if not returned indicates the last page.' }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ListCatalogsResponse',
    description: 'Response for ListCatalogs method.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ListCatalogsResponse = Static<
  typeof GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema =
  Type.Object(
    {
      nextPageToken: Type.Optional(
        Type.String({
          description:
            "If empty, the list is complete. If nonempty, pass the token to the next request's `ListPredictionApiKeysRegistrationsRequest.pageToken`.",
        }),
      ),
      predictionApiKeyRegistrations: Type.Optional(
        Type.Array(GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema, {
          description: 'The list of registered API keys.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponse',
      description: 'Response message for the `ListPredictionApiKeyRegistrations`.',
    },
  )

export type GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponse =
  Static<
    typeof GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema
  >

export const GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          "If empty, the list is complete. If nonempty, the token to pass to the next request's ListUserEvents.page_token.",
      }),
    ),
    userEvents: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1UserEventSchema, {
        description: 'The user events.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1ListUserEventsResponse',
    description: 'Response message for ListUserEvents method.',
  },
)

export type GoogleCloudRecommendationengineV1beta1ListUserEventsResponse = Static<
  typeof GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictRequestSchema = Type.Object(
  {
    dryRun: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Use dryRun mode for this prediction query. If set to true, a fake model will be used that returns arbitrary catalog items. Note that the dryRun mode should only be used for testing the API, or if the model is not ready.',
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'Optional. Filter for restricting prediction results. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to items that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-"tagA"` is also supported and is equivalent to `NOT "tagA"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1 KiB. * filterOutOfStockItems. Restricts predictions to items that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=("Red" OR "Blue") tag="New-Arrival" tag=(NOT "promotional") * filterOutOfStockItems tag=(-"promotional") * filterOutOfStockItems If your filter blocks all prediction results, nothing will be returned. If you want generic (unfiltered) popular items to be returned instead, set `strictFiltering` to false in `PredictRequest.params`.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels for the predict request. * Label keys can contain lowercase letters, digits and hyphens, must start with a letter, and must end with a letter or digit. * Non-zero label values can contain lowercase letters, digits and hyphens, must start with a letter, and must end with a letter or digit. * No more than 64 labels can be associated with a given request. See https://goo.gl/xmQnxf for more information on and examples of labels.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Optional. Maximum number of results to return per page. Set this property to the number of prediction results required. If zero, the service will choose a reasonable default.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({ description: 'Optional. The previous PredictResponse.next_page_token.' }),
    ),
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Optional. Additional domain specific parameters for the predictions. Allowed values: * `returnCatalogItem`: Boolean. If set to true, the associated catalogItem object will be returned in the `PredictResponse.PredictionResult.itemMetadata` object in the method response. * `returnItemScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned item will be set in the `metadata` field in the prediction response. The given 'score' indicates the probability of an item being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular items instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request level control and adjust prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request level control and adjust prediction results based on product category.",
      }),
    ),
    userEvent: Type.Optional(GoogleCloudRecommendationengineV1beta1UserEventSchema),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1PredictRequest',
    description:
      'Request message for Predict method. Full resource name of the format: `{name=projects/*/locations/global/catalogs/default_catalog/eventStores/default_event_store/placements/*}` The id of the recommendation engine placement. This id is used to identify the set of models that will be used to make the prediction. We currently support three placements with the following IDs by default: // * `shopping_cart`: Predicts items frequently bought together with one or more catalog items in the same shopping session. Commonly displayed after `add-to-cart` event, on product detail pages, or on the shopping cart page. * `home_page`: Predicts the next product that a user will most likely engage with or purchase based on the shopping or viewing history of the specified `userId` or `visitorId`. For example - Recommendations for you. * `product_detail`: Predicts the next product that a user will most likely engage with or purchase. The prediction is based on the shopping or viewing history of the specified `userId` or `visitorId` and its relevance to a specified `CatalogItem`. Typically used on product detail pages. For example - More items like this. * `recently_viewed_default`: Returns up to 75 items recently viewed by the specified `userId` or `visitorId`, most recent ones first. Returns nothing if neither of them has viewed any items yet. For example - Recently viewed. The full list of available placements can be seen at https://console.cloud.google.com/recommendation/catalogs/default_catalog/placements',
  },
)

export type GoogleCloudRecommendationengineV1beta1PredictRequest = Static<
  typeof GoogleCloudRecommendationengineV1beta1PredictRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema =
  Type.Object(
    {
      id: Type.Optional(Type.String({ description: 'ID of the recommended catalog item' })),
      itemMetadata: Type.Optional(
        Type.Record(Type.String(), Type.Any(), {
          description:
            'Additional item metadata / annotations. Possible values: * `catalogItem`: JSON representation of the catalogItem. Will be set if `returnCatalogItem` is set to true in `PredictRequest.params`. * `score`: Prediction score in double value. Will be set if `returnItemScore` is set to true in `PredictRequest.params`.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResult',
      description: 'PredictionResult represents the recommendation prediction results.',
    },
  )

export type GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResult = Static<
  typeof GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictResponseSchema = Type.Object(
  {
    dryRun: Type.Optional(
      Type.Boolean({ description: 'True if the dryRun property was set in the request.' }),
    ),
    itemsMissingInCatalog: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of items in the request that were missing from the catalog.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Additional domain specific prediction response metadata.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          "If empty, the list is complete. If nonempty, the token to pass to the next request's PredictRequest.page_token.",
      }),
    ),
    recommendationToken: Type.Optional(
      Type.String({
        description:
          'A unique recommendation token. This should be included in the user event logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema, {
        description:
          'A list of recommended items. The order represents the ranking (from the most relevant item to the least).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1PredictResponse',
    description: 'Response message for predict method.',
  },
)

export type GoogleCloudRecommendationengineV1beta1PredictResponse = Static<
  typeof GoogleCloudRecommendationengineV1beta1PredictResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    operationName: Type.Optional(
      Type.String({ description: 'The ID of the request / operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadata',
    description:
      'Metadata related to the progress of the PurgeUserEvents operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadata = Static<
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadataSchema
>

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'Required. The filter string to specify the events to be deleted. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: UserEvent.eventType field of type string. * `eventTime`: in ISO 8601 "zulu" format. * `visitorId`: field of type string. Specifying this will delete all events associated with a visitor. * `userId`: field of type string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > "2012-04-23T18:25:43.511Z" eventTime < "2012-04-23T18:30:43.511Z"` * Deleting specific eventType in time range: `eventTime > "2012-04-23T18:25:43.511Z" eventType = "detail-page-view"` * Deleting all events for a specific visitor: `visitorId = "visitor1024"` The filtering fields are assumed to have an implicit AND.',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description:
          'Optional. The default value is false. Override this flag to true to actually perform the purge. If the field is not set to true, a sampling of events to be deleted will be returned.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequest',
    description: 'Request message for PurgeUserEvents method.',
  },
)

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequest = Static<
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponseSchema = Type.Object(
  {
    purgedEventsCount: Type.Optional(
      Type.String({
        description: 'The total count of events purged as a result of the operation.',
      }),
    ),
    userEventsSample: Type.Optional(
      Type.Array(GoogleCloudRecommendationengineV1beta1UserEventSchema, {
        description:
          'A sampling of events deleted (or will be deleted) depending on the `force` property in the request. Max of 500 items will be returned.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponse',
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  },
)

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponse = Static<
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadata',
    description: 'Metadata for RejoinUserEvents method.',
  },
)

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadata = Static<
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadataSchema
>

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema = Type.Object(
  {
    userEventRejoinScope: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_EVENT_REJOIN_SCOPE_UNSPECIFIED'),
          Type.Literal('JOINED_EVENTS'),
          Type.Literal('UNJOINED_EVENTS'),
        ],
        {
          description:
            'Required. The type of the catalog rejoin to define the scope and range of the user events to be rejoined with catalog items.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequest',
    description: 'Request message for CatalogRejoin method.',
  },
)

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequest = Static<
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponseSchema = Type.Object(
  {
    rejoinedUserEventsCount: Type.Optional(
      Type.String({
        description: 'Number of user events that were joined with latest catalog items.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponse',
    description: 'Response message for RejoinUserEvents method.',
  },
)

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponse = Static<
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponseSchema
>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
