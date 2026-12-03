import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleApiHttpBodySchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP Content-Type header value specifying the content type of the body.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP request/response body as raw binary.' }),
  ),
  extensions: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'Application specific response metadata. Must be set in the first response for streaming APIs.',
    }),
  ),
}).annotate({
  description:
    "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
})

export type GoogleApiHttpBody = Schema.Schema.Type<typeof GoogleApiHttpBodySchema>

export const GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for TriggerCatalogRejoin method.' })

export type GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadata = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadataSchema
>

export const GoogleCloudRecommendationengineV1alphaRejoinCatalogResponseSchema = Schema.Struct({
  rejoinedUserEventsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of user events that were joined with latest catalog items.',
    }),
  ),
}).annotate({ description: 'Response message for TriggerCatalogRejoin method.' })

export type GoogleCloudRecommendationengineV1alphaRejoinCatalogResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1alphaRejoinCatalogResponseSchema
>

export const GoogleCloudRecommendationengineV1alphaTuningMetadataSchema = Schema.Struct({
  recommendationModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the recommendation model that this tune applies to. Format: projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/eventStores/{event_store_id}/recommendationModels/{recommendation_model_id}',
    }),
  ),
}).annotate({ description: 'Metadata associated with a tune operation.' })

export type GoogleCloudRecommendationengineV1alphaTuningMetadata = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1alphaTuningMetadataSchema
>

export const GoogleCloudRecommendationengineV1alphaTuningResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response associated with a tune operation.' })

export type GoogleCloudRecommendationengineV1alphaTuningResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1alphaTuningResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema = Schema.Struct({
  dataSchema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The schema to use when parsing the data from the source. Supported values for catalog imports: 1: "catalog_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#json (Default for catalogItems.import) 2: "catalog_merchant_center" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#mc Supported values for user event imports: 1: "user_events_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/manage-user-events#import (Default for userEvents.import) 2. "user_events_ga360" using https://support.google.com/analytics/answer/3437719?hl=en',
    }),
  ),
  datasetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The BigQuery data set to copy the data from.',
    }),
  ),
  gcsStagingDir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Intermediate Cloud Storage directory used for the import. Can be specified if one wants to have the BigQuery export to a specific Cloud Storage directory.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The project id (can be project # or id) that the BigQuery source is in. If not specified, inherits the project id from the parent request.',
    }),
  ),
  tableId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The BigQuery table to copy the data from.' }),
  ),
}).annotate({ description: 'BigQuery source import data from.' })

export type GoogleCloudRecommendationengineV1beta1BigQuerySource = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema = Schema.Struct({
  eventItemLevel: Schema.optionalKey(
    Schema.Literals(['CATALOG_ITEM_LEVEL_UNSPECIFIED', 'VARIANT', 'MASTER']).annotate({
      description:
        'Optional. Level of the catalog at which events are uploaded. See https://cloud.google.com/recommendations-ai/docs/catalog#catalog-levels for more details.',
    }),
  ),
  predictItemLevel: Schema.optionalKey(
    Schema.Literals(['CATALOG_ITEM_LEVEL_UNSPECIFIED', 'VARIANT', 'MASTER']).annotate({
      description:
        'Optional. Level of the catalog at which predictions are made. See https://cloud.google.com/recommendations-ai/docs/catalog#catalog-levels for more details.',
    }),
  ),
}).annotate({
  description:
    'Configures the catalog level that users send events to, and the level at which predictions are made.',
})

export type GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfig = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogSchema = Schema.Struct({
  catalogItemLevelConfig: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema.annotate({
      description: 'Required. The catalog item level configuration.',
    }),
  ),
  defaultEventStoreId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The ID of the default event store.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The catalog display name.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The fully qualified resource name of the catalog.' }),
  ),
}).annotate({ description: 'The catalog configuration. Next ID: 5.' })

export type GoogleCloudRecommendationengineV1beta1Catalog = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1CatalogSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema =
  Schema.Struct({
    categories: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Required. Catalog item categories. Each category should be a UTF-8 encoded string with a length limit of 2 KiB. Note that the order in the list denotes the specificity (from least to most specific).',
      }),
    ),
  }).annotate({ description: 'Category represents catalog item category hierarchy.' })

export type GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchy = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema
>

export const GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'String feature value with a length limit of 128 bytes.',
    }),
  ),
}).annotate({ description: 'A list of string features.' })

export type GoogleCloudRecommendationengineV1beta1FeatureMapStringList = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema
>

export const GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Float feature value.' }),
  ),
}).annotate({ description: 'A list of float features.' })

export type GoogleCloudRecommendationengineV1beta1FeatureMapFloatList = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema
>

export const GoogleCloudRecommendationengineV1beta1FeatureMapSchema = Schema.Struct({
  categoricalFeatures: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema,
    ).annotate({
      description:
        'Categorical features that can take on one of a limited number of possible values. Some examples would be the brand/maker of a product, or country of a customer. Feature names and values must be UTF-8 encoded strings. For example: `{ "colors": {"value": ["yellow", "green"]}, "sizes": {"value":["S", "M"]}`',
    }),
  ),
  numericalFeatures: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema,
    ).annotate({
      description:
        'Numerical features. Some examples would be the height/weight of a product, or age of a customer. Feature names must be UTF-8 encoded strings. For example: `{ "lengths_cm": {"value":[2.3, 15.4]}, "heights_cm": {"value":[8.1, 6.4]} }`',
    }),
  ),
}).annotate({
  description:
    'FeatureMap represents extra features that customers want to include in the recommendation model for catalogs/user events as categorical/numerical features.',
})

export type GoogleCloudRecommendationengineV1beta1FeatureMap = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema =
  Schema.Struct({
    displayPrice: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'Optional. Display price of the product.' }),
    ),
    originalPrice: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          "Optional. Price of the product without any discount. If zero, by default set to be the 'displayPrice'.",
      }),
    ),
  }).annotate({ description: 'Exact product price.' })

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPrice = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema
>

export const GoogleCloudRecommendationengineV1beta1ImageSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Height of the image in number of pixels.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. URL of the image with a length limit of 5 KiB.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Width of the image in number of pixels.',
    }),
  ),
}).annotate({ description: 'Catalog item thumbnail/detail image.' })

export type GoogleCloudRecommendationengineV1beta1Image = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ImageSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema =
  Schema.Struct({
    max: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'Required. The maximum product price.' }),
    ),
    min: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'Required. The minimum product price.' }),
    ),
  }).annotate({
    description:
      'Product price range when there are a range of prices for different variations of the same product.',
  })

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRange = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema = Schema.Struct({
  availableQuantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The available quantity of the item.' }),
  ),
  canonicalProductUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Canonical URL directly linking to the item detail page with a length limit of 5 KiB..',
    }),
  ),
  costs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        "Optional. A map to pass the costs associated with the product. For example: {\"manufacturing\": 45.5} The profit of selling this item is computed like so: * If 'exactPrice' is provided, profit = displayPrice - sum(costs) * If 'priceRange' is provided, profit = minPrice - sum(costs)",
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Only required if the price is set. Currency code for price/costs. Use three-character ISO-4217 code.',
    }),
  ),
  exactPrice: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema.annotate({
      description: 'Optional. The exact product price.',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommendationengineV1beta1ImageSchema).annotate({
      description: 'Optional. Product images for the catalog item.',
    }),
  ),
  priceRange: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema.annotate({
      description: 'Optional. The product price range.',
    }),
  ),
  stockState: Schema.optionalKey(
    Schema.Literals([
      'STOCK_STATE_UNSPECIFIED',
      'IN_STOCK',
      'OUT_OF_STOCK',
      'PREORDER',
      'BACKORDER',
    ]).annotate({
      description: 'Optional. Online stock state of the catalog item. Default is `IN_STOCK`.',
    }),
  ),
}).annotate({
  description: 'ProductCatalogItem captures item metadata specific to retail products.',
})

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItem = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogItemSchema = Schema.Struct({
  categoryHierarchies: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema).annotate(
      {
        description:
          'Required. Catalog item categories. This field is repeated for supporting one catalog item belonging to several parallel category hierarchies. For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categoryHierarchies": [ { "categories": ["Shoes & Accessories", "Shoes"]}, { "categories": ["Sports & Fitness", "Athletic Clothing", "Shoes"] } ]',
      },
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Catalog item description. UTF-8 encoded string with a length limit of 5 KiB.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Catalog item identifier. UTF-8 encoded string with a length limit of 128 bytes. This id must be unique among all catalog items within the same catalog. It should also be used when logging user events in order for the user events to be joined with the Catalog.',
    }),
  ),
  itemAttributes: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1FeatureMapSchema.annotate({
      description:
        'Optional. Highly encouraged. Extra catalog item attributes to be included in the recommendation model. For example, for retail products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the item attributes here.',
    }),
  ),
  itemGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Variant group identifier for prediction results. UTF-8 encoded string with a length limit of 128 bytes. This field must be enabled before it can be used. [Learn more](/recommendations-ai/docs/catalog#item-group-id).',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Deprecated. The model automatically detects the text language. Your catalog can include text in different languages, but duplicating catalog items to provide text in multiple languages can result in degraded model performance.',
    }),
  ),
  productMetadata: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema.annotate({
      description: 'Optional. Metadata specific to retail products.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Filtering tags associated with the catalog item. Each tag should be a UTF-8 encoded string with a length limit of 1 KiB. This tag can be used for filtering recommendation results by passing the tag as part of the predict request filter.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Catalog item title. UTF-8 encoded string with a length limit of 1 KiB.',
    }),
  ),
}).annotate({
  description: 'CatalogItem captures all metadata information of items to be recommended.',
})

export type GoogleCloudRecommendationengineV1beta1CatalogItem = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema = Schema.Struct({
  catalogItems: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommendationengineV1beta1CatalogItemSchema).annotate({
      description:
        'Optional. A list of catalog items to update/create. Recommended max of 10k items.',
    }),
  ),
}).annotate({
  description: 'The inline source for the input config for ImportCatalogItems method.',
})

export type GoogleCloudRecommendationengineV1beta1CatalogInlineSource = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema =
  Schema.Struct({
    apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'The API key.' })),
  }).annotate({ description: 'Registered Api Key.' })

export type GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistration = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema
>

export const GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema =
  Schema.Struct({
    predictionApiKeyRegistration: Schema.optionalKey(
      GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema.annotate({
        description: 'Required. The prediction API key registration.',
      }),
    ),
  }).annotate({
    description: 'Request message for the `CreatePredictionApiKeyRegistration` method.',
  })

export type GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequest =
  Schema.Schema.Type<
    typeof GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema
  >

export const GoogleCloudRecommendationengineV1beta1EventDetailSchema = Schema.Struct({
  eventAttributes: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1FeatureMapSchema.annotate({
      description:
        'Optional. Extra user event features to include in the recommendation model. For product recommendation, an example of extra user information is traffic_channel, i.e. how user arrives at the site. Users can arrive at the site by coming to the site directly, or coming through Google search, and etc.',
    }),
  ),
  experimentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups (e.g. using Recommendation Engine system, using different recommendation models).',
    }),
  ),
  pageViewId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A unique id of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. This `pageViewId` will be automatically generated if using the JavaScript pixel.',
    }),
  ),
  recommendationToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Recommendation token included in the recommendation prediction response. This field enables accurate attribution of recommendation model performance. This token enables us to accurately attribute page view or purchase back to the event and the particular predict response containing this clicked/purchased item. If user clicks on product K in the recommendation results, pass the `PredictResponse.recommendationToken` property as a url parameter to product K's page. When recording events on product K's page, log the PredictResponse.recommendation_token to this field. Optional, but highly encouraged for user events that are the result of a recommendation prediction query.",
    }),
  ),
  referrerUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The referrer url of the current page. When using the JavaScript pixel, this value is filled in automatically.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Complete url (window.location.href) of the user's current page. When using the JavaScript pixel, this value is filled in automatically. Maximum length 5KB.",
    }),
  ),
}).annotate({ description: 'User event details shared by all recommendation types.' })

export type GoogleCloudRecommendationengineV1beta1EventDetail = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1EventDetailSchema
>

export const GoogleCloudRecommendationengineV1beta1GcsSourceSchema = Schema.Struct({
  inputUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Google Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files, and each file can be up to 2 GB. See [Importing catalog information](/recommendations-ai/docs/upload-catalog) for the expected file format and setup instructions.',
    }),
  ),
  jsonSchema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The schema to use when parsing the data from the source. Supported values for catalog imports: 1: "catalog_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#json (Default for catalogItems.import) 2: "catalog_merchant_center" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#mc Supported values for user events imports: 1: "user_events_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/manage-user-events#import (Default for userEvents.import) 2. "user_events_ga360" using https://support.google.com/analytics/answer/3437719?hl=en',
    }),
  ),
}).annotate({ description: 'Google Cloud Storage location for input content. format.' })

export type GoogleCloudRecommendationengineV1beta1GcsSource = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1GcsSourceSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema = Schema.Struct({
  gcsPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Import errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
    }),
  ),
}).annotate({ description: 'Configuration of destination for Import related errors.' })

export type GoogleCloudRecommendationengineV1beta1ImportErrorsConfig = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductDetailSchema = Schema.Struct({
  availableQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Quantity of the products in stock when a user event happens. Optional. If provided, this overrides the available quantity in Catalog for this event. and can only be set if `stock_status` is set to `IN_STOCK`. Note that if an item is out of stock, you must set the `stock_state` field to be `OUT_OF_STOCK`. Leaving this field unspecified / as zero is not sufficient to mark the item out of stock.',
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Currency code for price/costs. Use three-character ISO-4217 code. Required only if originalPrice or displayPrice is set.',
    }),
  ),
  displayPrice: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Optional. Display price of the product (e.g. discounted price). If provided, this will override the display price in Catalog for this product.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Catalog item ID. UTF-8 encoded string with a length limit of 128 characters.',
    }),
  ),
  itemAttributes: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1FeatureMapSchema.annotate({
      description: 'Optional. Extra features associated with a product in the user event.',
    }),
  ),
  originalPrice: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Optional. Original price of the product. If provided, this will override the original price in Catalog for this product.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Quantity of the product associated with the user event. For example, this field will be 2 if two products are added to the shopping cart for `add-to-cart` event. Required for `add-to-cart`, `add-to-list`, `remove-from-cart`, `checkout-start`, `purchase-complete`, `refund` event types.',
    }),
  ),
  stockState: Schema.optionalKey(
    Schema.Literals([
      'STOCK_STATE_UNSPECIFIED',
      'IN_STOCK',
      'OUT_OF_STOCK',
      'PREORDER',
      'BACKORDER',
    ]).annotate({
      description:
        'Optional. Item stock state. If provided, this overrides the stock state in Catalog for items in this event.',
    }),
  ),
}).annotate({ description: 'Detailed product information associated with a user event.' })

export type GoogleCloudRecommendationengineV1beta1ProductDetail = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ProductDetailSchema
>

export const GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema = Schema.Struct({
  costs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Optional. All the costs associated with the product. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs. Total product cost such that profit = revenue - (sum(taxes) + sum(costs)) If product_cost is not set, then profit = revenue - tax - shipping - sum(CatalogItem.costs). If CatalogItem.cost is not specified for one of the items, CatalogItem.cost based profit *cannot* be calculated for this Transaction.',
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Currency code. Use three-character ISO-4217 code. This field is not required if the event type is `refund`.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The transaction ID with a length limit of 128 bytes.',
    }),
  ),
  revenue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Required. Total revenue or grand total associated with the transaction. This value include shipping, tax, or other adjustments to total revenue that you want to include as part of your revenue calculations. This field is not required if the event type is `refund`.',
    }),
  ),
  taxes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Optional. All the taxes associated with the transaction.' }),
  ),
}).annotate({ description: 'A transaction represents the entire purchase transaction.' })

export type GoogleCloudRecommendationengineV1beta1PurchaseTransaction = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema = Schema.Struct({
  cartId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The id or name of the associated shopping cart. This id is used to associate multiple items added or present in the cart before purchase. This can only be set for `add-to-cart`, `remove-from-cart`, `checkout-start`, `purchase-complete`, or `shopping-cart-page-view` events.',
    }),
  ),
  listId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required for `add-to-list` and `remove-from-list` events. The id or name of the list that the item is being added to or removed from. Other event types should not set this field.',
    }),
  ),
  pageCategories: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema).annotate(
      {
        description:
          'Required for `category-page-view` events. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. The categories associated with a category page. Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: categories : ["Sales", "2017 Black Friday Deals"].',
      },
    ),
  ),
  productDetails: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommendationengineV1beta1ProductDetailSchema).annotate({
      description:
        "The main product details related to the event. This field is required for the following event types: * `add-to-cart` * `add-to-list` * `checkout-start` * `detail-page-view` * `purchase-complete` * `refund` * `remove-from-cart` * `remove-from-list` This field is optional for the following event types: * `page-visit` * `shopping-cart-page-view` - note that 'product_details' should be set for this unless the shopping cart is empty. * `search` (highly encouraged) In a `search` event, this field represents the products returned to the end user on the current page (the end user may have not finished broswing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new SEARCH event with different product_details is desired. The end user may have not finished broswing the whole page yet. This field is not allowed for the following event types: * `category-page-view` * `home-page-view`",
    }),
  ),
  purchaseTransaction: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema.annotate({
      description:
        'Optional. A transaction represents the entire purchase transaction. Required for `purchase-complete` events. Optional for `checkout-start` events. Other event types should not set this field.',
    }),
  ),
  searchQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. The user's search query as UTF-8 encoded text with a length limit of 5 KiB.",
    }),
  ),
}).annotate({
  description: 'ProductEventDetail captures user event information specific to retail products.',
})

export type GoogleCloudRecommendationengineV1beta1ProductEventDetail = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema
>

export const GoogleCloudRecommendationengineV1beta1UserInfoSchema = Schema.Struct({
  directUserRequest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates if the request is made directly from the end user in which case the user_agent and ip_address fields can be populated from the HTTP request. This should *not* be set when using the javascript pixel. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events).',
    }),
  ),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. IP address of the user. This could be either IPv4 (e.g. 104.133.9.80) or IPv6 (e.g. 2001:0db8:85a3:0000:0000:8a2e:0370:7334). This should *not* be set when using the javascript pixel or if `direct_user_request` is set. Used to extract location information for personalization.',
    }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User agent as included in the HTTP header. UTF-8 encoded string with a length limit of 1 KiB. This should *not* be set when using the JavaScript pixel or if `directUserRequest` is set.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Unique identifier for logged-in user with a length limit of 128 bytes. Required only for logged-in users. Don't set for anonymous users. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality.",
    }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. A unique identifier for tracking visitors with a length limit of 128 bytes. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor logs in or out of the website. Maximum length 128 bytes. Cannot be empty. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality.",
    }),
  ),
}).annotate({ description: 'Information of end users.' })

export type GoogleCloudRecommendationengineV1beta1UserInfo = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1UserInfoSchema
>

export const GoogleCloudRecommendationengineV1beta1UserEventSchema = Schema.Struct({
  eventDetail: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1EventDetailSchema.annotate({
      description:
        'Optional. User event detailed information common across different recommendation types.',
    }),
  ),
  eventSource: Schema.optionalKey(
    Schema.Literals(['EVENT_SOURCE_UNSPECIFIED', 'AUTOML', 'ECOMMERCE', 'BATCH_UPLOAD']).annotate({
      description:
        'Optional. This field should *not* be set when using JavaScript pixel or the Recommendations AI Tag. Defaults to `EVENT_SOURCE_UNSPECIFIED`.',
    }),
  ),
  eventTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Only required for ImportUserEvents method. Timestamp of user event created.',
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. User event type. Allowed values are: * `add-to-cart` Products being added to cart. * `add-to-list` Items being added to a list (shopping list, favorites etc). * `category-page-view` Special pages such as sale or promotion pages viewed. * `checkout-start` User starting a checkout process. * `detail-page-view` Products detail page viewed. * `home-page-view` Homepage viewed. * `page-visit` Generic page visits not included in the event types above. * `purchase-complete` User finishing a purchase. * `refund` Purchased items being refunded or returned. * `remove-from-cart` Products being removed from cart. * `remove-from-list` Items being removed from a list. * `search` Product search. * `shopping-cart-page-view` User viewing a shopping cart. * `impression` List of items displayed. Used by Google Tag Manager.',
    }),
  ),
  productEventDetail: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema.annotate({
      description:
        "Optional. Retail product specific user event metadata. This field is required for the following event types: * `add-to-cart` * `add-to-list` * `category-page-view` * `checkout-start` * `detail-page-view` * `purchase-complete` * `refund` * `remove-from-cart` * `remove-from-list` * `search` This field is optional for the following event types: * `page-visit` * `shopping-cart-page-view` - note that 'product_event_detail' should be set for this unless the shopping cart is empty. This field is not allowed for the following event types: * `home-page-view`",
    }),
  ),
  userInfo: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1UserInfoSchema.annotate({
      description: 'Required. User information.',
    }),
  ),
}).annotate({
  description:
    "UserEvent captures all metadata information recommendation engine needs to know about how end users interact with customers' website.",
})

export type GoogleCloudRecommendationengineV1beta1UserEvent = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1UserEventSchema
>

export const GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema = Schema.Struct({
  userEvents: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommendationengineV1beta1UserEventSchema).annotate({
      description: 'Optional. A list of user events to import. Recommended max of 10k items.',
    }),
  ),
}).annotate({ description: 'The inline source for the input config for ImportUserEvents method.' })

export type GoogleCloudRecommendationengineV1beta1UserEventInlineSource = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema
>

export const GoogleCloudRecommendationengineV1beta1InputConfigSchema = Schema.Struct({
  bigQuerySource: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema.annotate({
      description: 'BigQuery input source.',
    }),
  ),
  catalogInlineSource: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema.annotate({
      description: 'The Inline source for the input content for Catalog items.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1GcsSourceSchema.annotate({
      description: 'Google Cloud Storage location for the input content.',
    }),
  ),
  userEventInlineSource: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema.annotate({
      description: 'The Inline source for the input content for UserEvents.',
    }),
  ),
}).annotate({ description: 'The input config source.' })

export type GoogleCloudRecommendationengineV1beta1InputConfig = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1InputConfigSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema = Schema.Struct({
  errorsConfig: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.annotate({
      description: 'Optional. The desired location of errors incurred during the Import.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1InputConfigSchema.annotate({
      description: 'Required. The desired input location of the data.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Unique identifier provided by client, within the ancestor dataset scope. Ensures idempotency and used for request deduplication. Server-generated if unspecified. Up to 128 characters long. This is returned as google.longrunning.Operation.name in the response.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Indicates which fields in the provided imported 'items' to update. If not set, will by default update all fields.",
    }),
  ),
}).annotate({ description: 'Request message for Import methods.' })

export type GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequest = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponseSchema = Schema.Struct(
  {
    errorSamples: Schema.optionalKey(
      Schema.Array(GoogleRpcStatusSchema).annotate({
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Schema.optionalKey(
      GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.annotate({
        description: 'Echoes the destination for the complete errors in the request if set.',
      }),
    ),
  },
).annotate({
  description:
    'Response of the ImportCatalogItemsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
})

export type GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Operation create time.' })),
  failureCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of entries that encountered errors while processing.',
    }),
  ),
  operationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the operation.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the request / operation. This is parroting back the requestId that was passed in the request.',
    }),
  ),
  successCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of entries that were processed successfully.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operation last update time. If the operation is done, this is also the finish time.',
    }),
  ),
}).annotate({
  description:
    'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
})

export type GoogleCloudRecommendationengineV1beta1ImportMetadata = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ImportMetadataSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema = Schema.Struct({
  errorsConfig: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.annotate({
      description: 'Optional. The desired location of errors incurred during the Import.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1InputConfigSchema.annotate({
      description: 'Required. The desired input location of the data.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Unique identifier provided by client, within the ancestor dataset scope. Ensures idempotency for expensive long running operations. Server-generated if unspecified. Up to 128 characters long. This is returned as google.longrunning.Operation.name in the response. Note that this field must not be set if the desired input config is catalog_inline_source.',
    }),
  ),
}).annotate({ description: 'Request message for the ImportUserEvents request.' })

export type GoogleCloudRecommendationengineV1beta1ImportUserEventsRequest = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema = Schema.Struct({
  joinedEventsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of user events imported with complete existing catalog information.',
    }),
  ),
  unjoinedEventsCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Count of user events imported, but with catalog information not found in the imported catalog.',
    }),
  ),
}).annotate({
  description:
    'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
})

export type GoogleCloudRecommendationengineV1beta1UserEventImportSummary = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema
>

export const GoogleCloudRecommendationengineV1beta1ImportUserEventsResponseSchema = Schema.Struct({
  errorSamples: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'A sample of errors encountered while processing the request.',
    }),
  ),
  errorsConfig: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.annotate({
      description:
        'Echoes the destination for the complete errors if this field was set in the request.',
    }),
  ),
  importSummary: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema.annotate({
      description: 'Aggregated statistics of user event import status.',
    }),
  ),
}).annotate({
  description:
    'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
})

export type GoogleCloudRecommendationengineV1beta1ImportUserEventsResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ImportUserEventsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema = Schema.Struct({
  catalogItems: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommendationengineV1beta1CatalogItemSchema).annotate({
      description: 'The catalog items.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If empty, the list is complete. If nonempty, the token to pass to the next request's ListCatalogItemRequest.page_token.",
    }),
  ),
}).annotate({ description: 'Response message for ListCatalogItems method.' })

export type GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema = Schema.Struct({
  catalogs: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommendationengineV1beta1CatalogSchema).annotate({
      description: "Output only. All the customer's catalogs.",
      readOnly: true,
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token, if not returned indicates the last page.',
    }),
  ),
}).annotate({ description: 'Response for ListCatalogs method.' })

export type GoogleCloudRecommendationengineV1beta1ListCatalogsResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema =
  Schema.Struct({
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If empty, the list is complete. If nonempty, pass the token to the next request's `ListPredictionApiKeysRegistrationsRequest.pageToken`.",
      }),
    ),
    predictionApiKeyRegistrations: Schema.optionalKey(
      Schema.Array(
        GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema,
      ).annotate({ description: 'The list of registered API keys.' }),
    ),
  }).annotate({ description: 'Response message for the `ListPredictionApiKeyRegistrations`.' })

export type GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponse =
  Schema.Schema.Type<
    typeof GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema
  >

export const GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If empty, the list is complete. If nonempty, the token to pass to the next request's ListUserEvents.page_token.",
    }),
  ),
  userEvents: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommendationengineV1beta1UserEventSchema).annotate({
      description: 'The user events.',
    }),
  ),
}).annotate({ description: 'Response message for ListUserEvents method.' })

export type GoogleCloudRecommendationengineV1beta1ListUserEventsResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictRequestSchema = Schema.Struct({
  dryRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Use dryRun mode for this prediction query. If set to true, a fake model will be used that returns arbitrary catalog items. Note that the dryRun mode should only be used for testing the API, or if the model is not ready.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Filter for restricting prediction results. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to items that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-"tagA"` is also supported and is equivalent to `NOT "tagA"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1 KiB. * filterOutOfStockItems. Restricts predictions to items that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=("Red" OR "Blue") tag="New-Arrival" tag=(NOT "promotional") * filterOutOfStockItems tag=(-"promotional") * filterOutOfStockItems If your filter blocks all prediction results, nothing will be returned. If you want generic (unfiltered) popular items to be returned instead, set `strictFiltering` to false in `PredictRequest.params`.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels for the predict request. * Label keys can contain lowercase letters, digits and hyphens, must start with a letter, and must end with a letter or digit. * Non-zero label values can contain lowercase letters, digits and hyphens, must start with a letter, and must end with a letter or digit. * No more than 64 labels can be associated with a given request. See https://goo.gl/xmQnxf for more information on and examples of labels.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Maximum number of results to return per page. Set this property to the number of prediction results required. If zero, the service will choose a reasonable default.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The previous PredictResponse.next_page_token.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Optional. Additional domain specific parameters for the predictions. Allowed values: * `returnCatalogItem`: Boolean. If set to true, the associated catalogItem object will be returned in the `PredictResponse.PredictionResult.itemMetadata` object in the method response. * `returnItemScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned item will be set in the `metadata` field in the prediction response. The given 'score' indicates the probability of an item being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular items instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request level control and adjust prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request level control and adjust prediction results based on product category.",
    }),
  ),
  userEvent: Schema.optionalKey(
    GoogleCloudRecommendationengineV1beta1UserEventSchema.annotate({
      description:
        "Required. Context about the user, what they are looking at and what action they took to trigger the predict request. Note that this user event detail won't be ingested to userEvent logs. Thus, a separate userEvent write request is required for event logging. Don't set UserInfo.visitor_id or UserInfo.user_id to the same fixed ID for different users. If you are trying to receive non-personalized recommendations (not recommended; this can negatively impact model performance), instead set UserInfo.visitor_id to a random unique ID and leave UserInfo.user_id unset.",
    }),
  ),
}).annotate({
  description:
    'Request message for Predict method. Full resource name of the format: `{name=projects/*/locations/global/catalogs/default_catalog/eventStores/default_event_store/placements/*}` The id of the recommendation engine placement. This id is used to identify the set of models that will be used to make the prediction. We currently support three placements with the following IDs by default: // * `shopping_cart`: Predicts items frequently bought together with one or more catalog items in the same shopping session. Commonly displayed after `add-to-cart` event, on product detail pages, or on the shopping cart page. * `home_page`: Predicts the next product that a user will most likely engage with or purchase based on the shopping or viewing history of the specified `userId` or `visitorId`. For example - Recommendations for you. * `product_detail`: Predicts the next product that a user will most likely engage with or purchase. The prediction is based on the shopping or viewing history of the specified `userId` or `visitorId` and its relevance to a specified `CatalogItem`. Typically used on product detail pages. For example - More items like this. * `recently_viewed_default`: Returns up to 75 items recently viewed by the specified `userId` or `visitorId`, most recent ones first. Returns nothing if neither of them has viewed any items yet. For example - Recently viewed. The full list of available placements can be seen at https://console.cloud.google.com/recommendation/catalogs/default_catalog/placements',
})

export type GoogleCloudRecommendationengineV1beta1PredictRequest = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1PredictRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema =
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the recommended catalog item' }),
    ),
    itemMetadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description:
          'Additional item metadata / annotations. Possible values: * `catalogItem`: JSON representation of the catalogItem. Will be set if `returnCatalogItem` is set to true in `PredictRequest.params`. * `score`: Prediction score in double value. Will be set if `returnItemScore` is set to true in `PredictRequest.params`.',
      }),
    ),
  }).annotate({ description: 'PredictionResult represents the recommendation prediction results.' })

export type GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResult =
  Schema.Schema.Type<
    typeof GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema
  >

export const GoogleCloudRecommendationengineV1beta1PredictResponseSchema = Schema.Struct({
  dryRun: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the dryRun property was set in the request.' }),
  ),
  itemsMissingInCatalog: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of items in the request that were missing from the catalog.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Additional domain specific prediction response metadata.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If empty, the list is complete. If nonempty, the token to pass to the next request's PredictRequest.page_token.",
    }),
  ),
  recommendationToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique recommendation token. This should be included in the user event logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(
      GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema,
    ).annotate({
      description:
        'A list of recommended items. The order represents the ranking (from the most relevant item to the least).',
    }),
  ),
}).annotate({ description: 'Response message for predict method.' })

export type GoogleCloudRecommendationengineV1beta1PredictResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1PredictResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Operation create time.' })),
  operationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the request / operation.' }),
  ),
}).annotate({
  description:
    'Metadata related to the progress of the PurgeUserEvents operation. This will be returned by the google.longrunning.Operation.metadata field.',
})

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadata = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadataSchema
>

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The filter string to specify the events to be deleted. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: UserEvent.eventType field of type string. * `eventTime`: in ISO 8601 "zulu" format. * `visitorId`: field of type string. Specifying this will delete all events associated with a visitor. * `userId`: field of type string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > "2012-04-23T18:25:43.511Z" eventTime < "2012-04-23T18:30:43.511Z"` * Deleting specific eventType in time range: `eventTime > "2012-04-23T18:25:43.511Z" eventType = "detail-page-view"` * Deleting all events for a specific visitor: `visitorId = "visitor1024"` The filtering fields are assumed to have an implicit AND.',
    }),
  ),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. The default value is false. Override this flag to true to actually perform the purge. If the field is not set to true, a sampling of events to be deleted will be returned.',
    }),
  ),
}).annotate({ description: 'Request message for PurgeUserEvents method.' })

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequest = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponseSchema = Schema.Struct({
  purgedEventsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total count of events purged as a result of the operation.',
    }),
  ),
  userEventsSample: Schema.optionalKey(
    Schema.Array(GoogleCloudRecommendationengineV1beta1UserEventSchema).annotate({
      description:
        'A sampling of events deleted (or will be deleted) depending on the `force` property in the request. Max of 500 items will be returned.',
    }),
  ),
}).annotate({
  description:
    'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
})

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata for RejoinUserEvents method.' })

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadata = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadataSchema
>

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema = Schema.Struct({
  userEventRejoinScope: Schema.optionalKey(
    Schema.Literals([
      'USER_EVENT_REJOIN_SCOPE_UNSPECIFIED',
      'JOINED_EVENTS',
      'UNJOINED_EVENTS',
    ]).annotate({
      description:
        'Required. The type of the catalog rejoin to define the scope and range of the user events to be rejoined with catalog items.',
    }),
  ),
}).annotate({ description: 'Request message for CatalogRejoin method.' })

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequest = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponseSchema = Schema.Struct({
  rejoinedUserEventsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of user events that were joined with latest catalog items.',
    }),
  ),
}).annotate({ description: 'Response message for RejoinUserEvents method.' })

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponse = Schema.Schema.Type<
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponseSchema
>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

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

export const getV1beta1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1beta1NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudRecommendationengineV1beta1CatalogItemSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommendationengineV1beta1CatalogItemSchema),
})

export const getV1beta1NameOperationsHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const postV1beta1NamePredictHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudRecommendationengineV1beta1PredictRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommendationengineV1beta1PredictResponseSchema),
})

export const getV1beta1ParentCatalogItemsHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema,
  ),
})

export const postV1beta1ParentCatalogItemsHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudRecommendationengineV1beta1CatalogItemSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommendationengineV1beta1CatalogItemSchema),
})

export const postV1beta1ParentCatalogItemsImportHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1beta1ParentCatalogsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema,
  ),
})

export const getV1beta1ParentPredictionApiKeyRegistrationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema,
  ),
})

export const postV1beta1ParentPredictionApiKeyRegistrationsHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema,
  ),
})

export const getV1beta1ParentUserEventsHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema,
  ),
})

export const getV1beta1ParentUserEventsCollectHandler = defineHandler({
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
      ets: Schema.optionalKey(Schema.String),
      uri: Schema.optionalKey(Schema.String),
      userEvent: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
})

export const postV1beta1ParentUserEventsImportHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta1ParentUserEventsPurgeHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta1ParentUserEventsRejoinHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta1ParentUserEventsWriteHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudRecommendationengineV1beta1UserEventSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecommendationengineV1beta1UserEventSchema),
})
