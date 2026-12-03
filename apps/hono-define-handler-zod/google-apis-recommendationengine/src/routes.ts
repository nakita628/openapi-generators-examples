import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleApiHttpBodySchema = z
  .object({
    contentType: z
      .string()
      .meta({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      })
      .exactOptional(),
    data: z
      .string()
      .meta({ description: 'The HTTP request/response body as raw binary.' })
      .exactOptional(),
    extensions: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  })

export type GoogleApiHttpBody = z.infer<typeof GoogleApiHttpBodySchema>

export const GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for TriggerCatalogRejoin method.' })

export type GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadata = z.infer<
  typeof GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadataSchema
>

export const GoogleCloudRecommendationengineV1alphaRejoinCatalogResponseSchema = z
  .object({
    rejoinedUserEventsCount: z
      .string()
      .meta({ description: 'Number of user events that were joined with latest catalog items.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for TriggerCatalogRejoin method.' })

export type GoogleCloudRecommendationengineV1alphaRejoinCatalogResponse = z.infer<
  typeof GoogleCloudRecommendationengineV1alphaRejoinCatalogResponseSchema
>

export const GoogleCloudRecommendationengineV1alphaTuningMetadataSchema = z
  .object({
    recommendationModel: z
      .string()
      .meta({
        description:
          'The resource name of the recommendation model that this tune applies to. Format: projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/eventStores/{event_store_id}/recommendationModels/{recommendation_model_id}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata associated with a tune operation.' })

export type GoogleCloudRecommendationengineV1alphaTuningMetadata = z.infer<
  typeof GoogleCloudRecommendationengineV1alphaTuningMetadataSchema
>

export const GoogleCloudRecommendationengineV1alphaTuningResponseSchema = z
  .object({})
  .meta({ description: 'Response associated with a tune operation.' })

export type GoogleCloudRecommendationengineV1alphaTuningResponse = z.infer<
  typeof GoogleCloudRecommendationengineV1alphaTuningResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema = z
  .object({
    dataSchema: z
      .string()
      .meta({
        description:
          'Optional. The schema to use when parsing the data from the source. Supported values for catalog imports: 1: "catalog_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#json (Default for catalogItems.import) 2: "catalog_merchant_center" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#mc Supported values for user event imports: 1: "user_events_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/manage-user-events#import (Default for userEvents.import) 2. "user_events_ga360" using https://support.google.com/analytics/answer/3437719?hl=en',
      })
      .exactOptional(),
    datasetId: z
      .string()
      .meta({ description: 'Required. The BigQuery data set to copy the data from.' })
      .exactOptional(),
    gcsStagingDir: z
      .string()
      .meta({
        description:
          'Optional. Intermediate Cloud Storage directory used for the import. Can be specified if one wants to have the BigQuery export to a specific Cloud Storage directory.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Optional. The project id (can be project # or id) that the BigQuery source is in. If not specified, inherits the project id from the parent request.',
      })
      .exactOptional(),
    tableId: z
      .string()
      .meta({ description: 'Required. The BigQuery table to copy the data from.' })
      .exactOptional(),
  })
  .meta({ description: 'BigQuery source import data from.' })

export type GoogleCloudRecommendationengineV1beta1BigQuerySource = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema = z
  .object({
    eventItemLevel: z
      .enum(['CATALOG_ITEM_LEVEL_UNSPECIFIED', 'VARIANT', 'MASTER'])
      .meta({
        description:
          'Optional. Level of the catalog at which events are uploaded. See https://cloud.google.com/recommendations-ai/docs/catalog#catalog-levels for more details.',
      })
      .exactOptional(),
    predictItemLevel: z
      .enum(['CATALOG_ITEM_LEVEL_UNSPECIFIED', 'VARIANT', 'MASTER'])
      .meta({
        description:
          'Optional. Level of the catalog at which predictions are made. See https://cloud.google.com/recommendations-ai/docs/catalog#catalog-levels for more details.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configures the catalog level that users send events to, and the level at which predictions are made.',
  })

export type GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfig = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogSchema = z
  .object({
    catalogItemLevelConfig: GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema.meta(
      { description: 'Required. The catalog item level configuration.' },
    ).exactOptional(),
    defaultEventStoreId: z
      .string()
      .meta({ description: 'Required. The ID of the default event store.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The catalog display name.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The fully qualified resource name of the catalog.' })
      .exactOptional(),
  })
  .meta({ description: 'The catalog configuration. Next ID: 5.' })

export type GoogleCloudRecommendationengineV1beta1Catalog = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1CatalogSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema = z
  .object({
    categories: z
      .array(z.string())
      .meta({
        description:
          'Required. Catalog item categories. Each category should be a UTF-8 encoded string with a length limit of 2 KiB. Note that the order in the list denotes the specificity (from least to most specific).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Category represents catalog item category hierarchy.' })

export type GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchy = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema
>

export const GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema = z
  .object({
    value: z
      .array(z.string())
      .meta({ description: 'String feature value with a length limit of 128 bytes.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of string features.' })

export type GoogleCloudRecommendationengineV1beta1FeatureMapStringList = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema
>

export const GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema = z
  .object({
    value: z.array(z.float32()).meta({ description: 'Float feature value.' }).exactOptional(),
  })
  .meta({ description: 'A list of float features.' })

export type GoogleCloudRecommendationengineV1beta1FeatureMapFloatList = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema
>

export const GoogleCloudRecommendationengineV1beta1FeatureMapSchema = z
  .object({
    categoricalFeatures: z
      .record(z.string(), GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema)
      .meta({
        description:
          'Categorical features that can take on one of a limited number of possible values. Some examples would be the brand/maker of a product, or country of a customer. Feature names and values must be UTF-8 encoded strings. For example: `{ "colors": {"value": ["yellow", "green"]}, "sizes": {"value":["S", "M"]}`',
      })
      .exactOptional(),
    numericalFeatures: z
      .record(z.string(), GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema)
      .meta({
        description:
          'Numerical features. Some examples would be the height/weight of a product, or age of a customer. Feature names must be UTF-8 encoded strings. For example: `{ "lengths_cm": {"value":[2.3, 15.4]}, "heights_cm": {"value":[8.1, 6.4]} }`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'FeatureMap represents extra features that customers want to include in the recommendation model for catalogs/user events as categorical/numerical features.',
  })

export type GoogleCloudRecommendationengineV1beta1FeatureMap = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema = z
  .object({
    displayPrice: z
      .float32()
      .meta({ description: 'Optional. Display price of the product.' })
      .exactOptional(),
    originalPrice: z
      .float32()
      .meta({
        description:
          "Optional. Price of the product without any discount. If zero, by default set to be the 'displayPrice'.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Exact product price.' })

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPrice = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema
>

export const GoogleCloudRecommendationengineV1beta1ImageSchema = z
  .object({
    height: z
      .int32()
      .meta({ description: 'Optional. Height of the image in number of pixels.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'Required. URL of the image with a length limit of 5 KiB.' })
      .exactOptional(),
    width: z
      .int32()
      .meta({ description: 'Optional. Width of the image in number of pixels.' })
      .exactOptional(),
  })
  .meta({ description: 'Catalog item thumbnail/detail image.' })

export type GoogleCloudRecommendationengineV1beta1Image = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ImageSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema = z
  .object({
    max: z.float32().meta({ description: 'Required. The maximum product price.' }).exactOptional(),
    min: z.float32().meta({ description: 'Required. The minimum product price.' }).exactOptional(),
  })
  .meta({
    description:
      'Product price range when there are a range of prices for different variations of the same product.',
  })

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRange = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema = z
  .object({
    availableQuantity: z
      .string()
      .meta({ description: 'Optional. The available quantity of the item.' })
      .exactOptional(),
    canonicalProductUri: z
      .string()
      .meta({
        description:
          'Optional. Canonical URL directly linking to the item detail page with a length limit of 5 KiB..',
      })
      .exactOptional(),
    costs: z
      .record(z.string(), z.float32())
      .meta({
        description:
          "Optional. A map to pass the costs associated with the product. For example: {\"manufacturing\": 45.5} The profit of selling this item is computed like so: * If 'exactPrice' is provided, profit = displayPrice - sum(costs) * If 'priceRange' is provided, profit = minPrice - sum(costs)",
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'Optional. Only required if the price is set. Currency code for price/costs. Use three-character ISO-4217 code.',
      })
      .exactOptional(),
    exactPrice: GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema.meta({
      description: 'Optional. The exact product price.',
    }).exactOptional(),
    images: z
      .array(GoogleCloudRecommendationengineV1beta1ImageSchema)
      .meta({ description: 'Optional. Product images for the catalog item.' })
      .exactOptional(),
    priceRange: GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema.meta({
      description: 'Optional. The product price range.',
    }).exactOptional(),
    stockState: z
      .enum(['STOCK_STATE_UNSPECIFIED', 'IN_STOCK', 'OUT_OF_STOCK', 'PREORDER', 'BACKORDER'])
      .meta({
        description: 'Optional. Online stock state of the catalog item. Default is `IN_STOCK`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ProductCatalogItem captures item metadata specific to retail products.' })

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItem = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogItemSchema = z
  .object({
    categoryHierarchies: z
      .array(GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema)
      .meta({
        description:
          'Required. Catalog item categories. This field is repeated for supporting one catalog item belonging to several parallel category hierarchies. For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categoryHierarchies": [ { "categories": ["Shoes & Accessories", "Shoes"]}, { "categories": ["Sports & Fitness", "Athletic Clothing", "Shoes"] } ]',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional. Catalog item description. UTF-8 encoded string with a length limit of 5 KiB.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. Catalog item identifier. UTF-8 encoded string with a length limit of 128 bytes. This id must be unique among all catalog items within the same catalog. It should also be used when logging user events in order for the user events to be joined with the Catalog.',
      })
      .exactOptional(),
    itemAttributes: GoogleCloudRecommendationengineV1beta1FeatureMapSchema.meta({
      description:
        'Optional. Highly encouraged. Extra catalog item attributes to be included in the recommendation model. For example, for retail products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the item attributes here.',
    }).exactOptional(),
    itemGroupId: z
      .string()
      .meta({
        description:
          'Optional. Variant group identifier for prediction results. UTF-8 encoded string with a length limit of 128 bytes. This field must be enabled before it can be used. [Learn more](/recommendations-ai/docs/catalog#item-group-id).',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. Deprecated. The model automatically detects the text language. Your catalog can include text in different languages, but duplicating catalog items to provide text in multiple languages can result in degraded model performance.',
      })
      .exactOptional(),
    productMetadata: GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema.meta({
      description: 'Optional. Metadata specific to retail products.',
    }).exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Optional. Filtering tags associated with the catalog item. Each tag should be a UTF-8 encoded string with a length limit of 1 KiB. This tag can be used for filtering recommendation results by passing the tag as part of the predict request filter.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Required. Catalog item title. UTF-8 encoded string with a length limit of 1 KiB.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'CatalogItem captures all metadata information of items to be recommended.',
  })

export type GoogleCloudRecommendationengineV1beta1CatalogItem = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemSchema
>

export const GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema = z
  .object({
    catalogItems: z
      .array(GoogleCloudRecommendationengineV1beta1CatalogItemSchema)
      .meta({
        description:
          'Optional. A list of catalog items to update/create. Recommended max of 10k items.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The inline source for the input config for ImportCatalogItems method.' })

export type GoogleCloudRecommendationengineV1beta1CatalogInlineSource = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema = z
  .object({ apiKey: z.string().meta({ description: 'The API key.' }).exactOptional() })
  .meta({ description: 'Registered Api Key.' })

export type GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistration = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema
>

export const GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema =
  z
    .object({
      predictionApiKeyRegistration:
        GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema.meta({
          description: 'Required. The prediction API key registration.',
        }).exactOptional(),
    })
    .meta({ description: 'Request message for the `CreatePredictionApiKeyRegistration` method.' })

export type GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequest =
  z.infer<
    typeof GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema
  >

export const GoogleCloudRecommendationengineV1beta1EventDetailSchema = z
  .object({
    eventAttributes: GoogleCloudRecommendationengineV1beta1FeatureMapSchema.meta({
      description:
        'Optional. Extra user event features to include in the recommendation model. For product recommendation, an example of extra user information is traffic_channel, i.e. how user arrives at the site. Users can arrive at the site by coming to the site directly, or coming through Google search, and etc.',
    }).exactOptional(),
    experimentIds: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups (e.g. using Recommendation Engine system, using different recommendation models).',
      })
      .exactOptional(),
    pageViewId: z
      .string()
      .meta({
        description:
          'Optional. A unique id of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. This `pageViewId` will be automatically generated if using the JavaScript pixel.',
      })
      .exactOptional(),
    recommendationToken: z
      .string()
      .meta({
        description:
          "Optional. Recommendation token included in the recommendation prediction response. This field enables accurate attribution of recommendation model performance. This token enables us to accurately attribute page view or purchase back to the event and the particular predict response containing this clicked/purchased item. If user clicks on product K in the recommendation results, pass the `PredictResponse.recommendationToken` property as a url parameter to product K's page. When recording events on product K's page, log the PredictResponse.recommendation_token to this field. Optional, but highly encouraged for user events that are the result of a recommendation prediction query.",
      })
      .exactOptional(),
    referrerUri: z
      .string()
      .meta({
        description:
          'Optional. The referrer url of the current page. When using the JavaScript pixel, this value is filled in automatically.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          "Optional. Complete url (window.location.href) of the user's current page. When using the JavaScript pixel, this value is filled in automatically. Maximum length 5KB.",
      })
      .exactOptional(),
  })
  .meta({ description: 'User event details shared by all recommendation types.' })

export type GoogleCloudRecommendationengineV1beta1EventDetail = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1EventDetailSchema
>

export const GoogleCloudRecommendationengineV1beta1GcsSourceSchema = z
  .object({
    inputUris: z
      .array(z.string())
      .meta({
        description:
          'Required. Google Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files, and each file can be up to 2 GB. See [Importing catalog information](/recommendations-ai/docs/upload-catalog) for the expected file format and setup instructions.',
      })
      .exactOptional(),
    jsonSchema: z
      .string()
      .meta({
        description:
          'Optional. The schema to use when parsing the data from the source. Supported values for catalog imports: 1: "catalog_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#json (Default for catalogItems.import) 2: "catalog_merchant_center" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#mc Supported values for user events imports: 1: "user_events_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/manage-user-events#import (Default for userEvents.import) 2. "user_events_ga360" using https://support.google.com/analytics/answer/3437719?hl=en',
      })
      .exactOptional(),
  })
  .meta({ description: 'Google Cloud Storage location for input content. format.' })

export type GoogleCloudRecommendationengineV1beta1GcsSource = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1GcsSourceSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema = z
  .object({
    gcsPrefix: z
      .string()
      .meta({
        description:
          'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Import errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of destination for Import related errors.' })

export type GoogleCloudRecommendationengineV1beta1ImportErrorsConfig = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductDetailSchema = z
  .object({
    availableQuantity: z
      .int32()
      .meta({
        description:
          'Optional. Quantity of the products in stock when a user event happens. Optional. If provided, this overrides the available quantity in Catalog for this event. and can only be set if `stock_status` is set to `IN_STOCK`. Note that if an item is out of stock, you must set the `stock_state` field to be `OUT_OF_STOCK`. Leaving this field unspecified / as zero is not sufficient to mark the item out of stock.',
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'Optional. Currency code for price/costs. Use three-character ISO-4217 code. Required only if originalPrice or displayPrice is set.',
      })
      .exactOptional(),
    displayPrice: z
      .float32()
      .meta({
        description:
          'Optional. Display price of the product (e.g. discounted price). If provided, this will override the display price in Catalog for this product.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. Catalog item ID. UTF-8 encoded string with a length limit of 128 characters.',
      })
      .exactOptional(),
    itemAttributes: GoogleCloudRecommendationengineV1beta1FeatureMapSchema.meta({
      description: 'Optional. Extra features associated with a product in the user event.',
    }).exactOptional(),
    originalPrice: z
      .float32()
      .meta({
        description:
          'Optional. Original price of the product. If provided, this will override the original price in Catalog for this product.',
      })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({
        description:
          'Optional. Quantity of the product associated with the user event. For example, this field will be 2 if two products are added to the shopping cart for `add-to-cart` event. Required for `add-to-cart`, `add-to-list`, `remove-from-cart`, `checkout-start`, `purchase-complete`, `refund` event types.',
      })
      .exactOptional(),
    stockState: z
      .enum(['STOCK_STATE_UNSPECIFIED', 'IN_STOCK', 'OUT_OF_STOCK', 'PREORDER', 'BACKORDER'])
      .meta({
        description:
          'Optional. Item stock state. If provided, this overrides the stock state in Catalog for items in this event.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detailed product information associated with a user event.' })

export type GoogleCloudRecommendationengineV1beta1ProductDetail = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ProductDetailSchema
>

export const GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema = z
  .object({
    costs: z
      .record(z.string(), z.float32())
      .meta({
        description:
          'Optional. All the costs associated with the product. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs. Total product cost such that profit = revenue - (sum(taxes) + sum(costs)) If product_cost is not set, then profit = revenue - tax - shipping - sum(CatalogItem.costs). If CatalogItem.cost is not specified for one of the items, CatalogItem.cost based profit *cannot* be calculated for this Transaction.',
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'Required. Currency code. Use three-character ISO-4217 code. This field is not required if the event type is `refund`.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Optional. The transaction ID with a length limit of 128 bytes.' })
      .exactOptional(),
    revenue: z
      .float32()
      .meta({
        description:
          'Required. Total revenue or grand total associated with the transaction. This value include shipping, tax, or other adjustments to total revenue that you want to include as part of your revenue calculations. This field is not required if the event type is `refund`.',
      })
      .exactOptional(),
    taxes: z
      .record(z.string(), z.float32())
      .meta({ description: 'Optional. All the taxes associated with the transaction.' })
      .exactOptional(),
  })
  .meta({ description: 'A transaction represents the entire purchase transaction.' })

export type GoogleCloudRecommendationengineV1beta1PurchaseTransaction = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema
>

export const GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema = z
  .object({
    cartId: z
      .string()
      .meta({
        description:
          'Optional. The id or name of the associated shopping cart. This id is used to associate multiple items added or present in the cart before purchase. This can only be set for `add-to-cart`, `remove-from-cart`, `checkout-start`, `purchase-complete`, or `shopping-cart-page-view` events.',
      })
      .exactOptional(),
    listId: z
      .string()
      .meta({
        description:
          'Required for `add-to-list` and `remove-from-list` events. The id or name of the list that the item is being added to or removed from. Other event types should not set this field.',
      })
      .exactOptional(),
    pageCategories: z
      .array(GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema)
      .meta({
        description:
          'Required for `category-page-view` events. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. The categories associated with a category page. Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: categories : ["Sales", "2017 Black Friday Deals"].',
      })
      .exactOptional(),
    productDetails: z
      .array(GoogleCloudRecommendationengineV1beta1ProductDetailSchema)
      .meta({
        description:
          "The main product details related to the event. This field is required for the following event types: * `add-to-cart` * `add-to-list` * `checkout-start` * `detail-page-view` * `purchase-complete` * `refund` * `remove-from-cart` * `remove-from-list` This field is optional for the following event types: * `page-visit` * `shopping-cart-page-view` - note that 'product_details' should be set for this unless the shopping cart is empty. * `search` (highly encouraged) In a `search` event, this field represents the products returned to the end user on the current page (the end user may have not finished broswing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new SEARCH event with different product_details is desired. The end user may have not finished broswing the whole page yet. This field is not allowed for the following event types: * `category-page-view` * `home-page-view`",
      })
      .exactOptional(),
    purchaseTransaction: GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema.meta({
      description:
        'Optional. A transaction represents the entire purchase transaction. Required for `purchase-complete` events. Optional for `checkout-start` events. Other event types should not set this field.',
    }).exactOptional(),
    searchQuery: z
      .string()
      .meta({
        description:
          "At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. The user's search query as UTF-8 encoded text with a length limit of 5 KiB.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'ProductEventDetail captures user event information specific to retail products.',
  })

export type GoogleCloudRecommendationengineV1beta1ProductEventDetail = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema
>

export const GoogleCloudRecommendationengineV1beta1UserInfoSchema = z
  .object({
    directUserRequest: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates if the request is made directly from the end user in which case the user_agent and ip_address fields can be populated from the HTTP request. This should *not* be set when using the javascript pixel. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events).',
      })
      .exactOptional(),
    ipAddress: z
      .string()
      .meta({
        description:
          'Optional. IP address of the user. This could be either IPv4 (e.g. 104.133.9.80) or IPv6 (e.g. 2001:0db8:85a3:0000:0000:8a2e:0370:7334). This should *not* be set when using the javascript pixel or if `direct_user_request` is set. Used to extract location information for personalization.',
      })
      .exactOptional(),
    userAgent: z
      .string()
      .meta({
        description:
          'Optional. User agent as included in the HTTP header. UTF-8 encoded string with a length limit of 1 KiB. This should *not* be set when using the JavaScript pixel or if `directUserRequest` is set.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description:
          "Optional. Unique identifier for logged-in user with a length limit of 128 bytes. Required only for logged-in users. Don't set for anonymous users. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality.",
      })
      .exactOptional(),
    visitorId: z
      .string()
      .meta({
        description:
          "Required. A unique identifier for tracking visitors with a length limit of 128 bytes. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor logs in or out of the website. Maximum length 128 bytes. Cannot be empty. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Information of end users.' })

export type GoogleCloudRecommendationengineV1beta1UserInfo = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1UserInfoSchema
>

export const GoogleCloudRecommendationengineV1beta1UserEventSchema = z
  .object({
    eventDetail: GoogleCloudRecommendationengineV1beta1EventDetailSchema.meta({
      description:
        'Optional. User event detailed information common across different recommendation types.',
    }).exactOptional(),
    eventSource: z
      .enum(['EVENT_SOURCE_UNSPECIFIED', 'AUTOML', 'ECOMMERCE', 'BATCH_UPLOAD'])
      .meta({
        description:
          'Optional. This field should *not* be set when using JavaScript pixel or the Recommendations AI Tag. Defaults to `EVENT_SOURCE_UNSPECIFIED`.',
      })
      .exactOptional(),
    eventTime: z
      .string()
      .meta({
        description:
          'Optional. Only required for ImportUserEvents method. Timestamp of user event created.',
      })
      .exactOptional(),
    eventType: z
      .string()
      .meta({
        description:
          'Required. User event type. Allowed values are: * `add-to-cart` Products being added to cart. * `add-to-list` Items being added to a list (shopping list, favorites etc). * `category-page-view` Special pages such as sale or promotion pages viewed. * `checkout-start` User starting a checkout process. * `detail-page-view` Products detail page viewed. * `home-page-view` Homepage viewed. * `page-visit` Generic page visits not included in the event types above. * `purchase-complete` User finishing a purchase. * `refund` Purchased items being refunded or returned. * `remove-from-cart` Products being removed from cart. * `remove-from-list` Items being removed from a list. * `search` Product search. * `shopping-cart-page-view` User viewing a shopping cart. * `impression` List of items displayed. Used by Google Tag Manager.',
      })
      .exactOptional(),
    productEventDetail: GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema.meta({
      description:
        "Optional. Retail product specific user event metadata. This field is required for the following event types: * `add-to-cart` * `add-to-list` * `category-page-view` * `checkout-start` * `detail-page-view` * `purchase-complete` * `refund` * `remove-from-cart` * `remove-from-list` * `search` This field is optional for the following event types: * `page-visit` * `shopping-cart-page-view` - note that 'product_event_detail' should be set for this unless the shopping cart is empty. This field is not allowed for the following event types: * `home-page-view`",
    }).exactOptional(),
    userInfo: GoogleCloudRecommendationengineV1beta1UserInfoSchema.meta({
      description: 'Required. User information.',
    }).exactOptional(),
  })
  .meta({
    description:
      "UserEvent captures all metadata information recommendation engine needs to know about how end users interact with customers' website.",
  })

export type GoogleCloudRecommendationengineV1beta1UserEvent = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1UserEventSchema
>

export const GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema = z
  .object({
    userEvents: z
      .array(GoogleCloudRecommendationengineV1beta1UserEventSchema)
      .meta({
        description: 'Optional. A list of user events to import. Recommended max of 10k items.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The inline source for the input config for ImportUserEvents method.' })

export type GoogleCloudRecommendationengineV1beta1UserEventInlineSource = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema
>

export const GoogleCloudRecommendationengineV1beta1InputConfigSchema = z
  .object({
    bigQuerySource: GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema.meta({
      description: 'BigQuery input source.',
    }).exactOptional(),
    catalogInlineSource: GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema.meta({
      description: 'The Inline source for the input content for Catalog items.',
    }).exactOptional(),
    gcsSource: GoogleCloudRecommendationengineV1beta1GcsSourceSchema.meta({
      description: 'Google Cloud Storage location for the input content.',
    }).exactOptional(),
    userEventInlineSource: GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema.meta({
      description: 'The Inline source for the input content for UserEvents.',
    }).exactOptional(),
  })
  .meta({ description: 'The input config source.' })

export type GoogleCloudRecommendationengineV1beta1InputConfig = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1InputConfigSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema = z
  .object({
    errorsConfig: GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.meta({
      description: 'Optional. The desired location of errors incurred during the Import.',
    }).exactOptional(),
    inputConfig: GoogleCloudRecommendationengineV1beta1InputConfigSchema.meta({
      description: 'Required. The desired input location of the data.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. Unique identifier provided by client, within the ancestor dataset scope. Ensures idempotency and used for request deduplication. Server-generated if unspecified. Up to 128 characters long. This is returned as google.longrunning.Operation.name in the response.',
      })
      .exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          "Optional. Indicates which fields in the provided imported 'items' to update. If not set, will by default update all fields.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Import methods.' })

export type GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequest = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.meta({
      description: 'Echoes the destination for the complete errors in the request if set.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportCatalogItemsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponse = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'Operation create time.' }).exactOptional(),
    failureCount: z
      .string()
      .meta({ description: 'Count of entries that encountered errors while processing.' })
      .exactOptional(),
    operationName: z.string().meta({ description: 'Name of the operation.' }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Id of the request / operation. This is parroting back the requestId that was passed in the request.',
      })
      .exactOptional(),
    successCount: z
      .string()
      .meta({ description: 'Count of entries that were processed successfully.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRecommendationengineV1beta1ImportMetadata = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ImportMetadataSchema
>

export const GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema = z
  .object({
    errorsConfig: GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.meta({
      description: 'Optional. The desired location of errors incurred during the Import.',
    }).exactOptional(),
    inputConfig: GoogleCloudRecommendationengineV1beta1InputConfigSchema.meta({
      description: 'Required. The desired input location of the data.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. Unique identifier provided by client, within the ancestor dataset scope. Ensures idempotency for expensive long running operations. Server-generated if unspecified. Up to 128 characters long. This is returned as google.longrunning.Operation.name in the response. Note that this field must not be set if the desired input config is catalog_inline_source.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ImportUserEvents request.' })

export type GoogleCloudRecommendationengineV1beta1ImportUserEventsRequest = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema = z
  .object({
    joinedEventsCount: z
      .string()
      .meta({
        description: 'Count of user events imported with complete existing catalog information.',
      })
      .exactOptional(),
    unjoinedEventsCount: z
      .string()
      .meta({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  })

export type GoogleCloudRecommendationengineV1beta1UserEventImportSummary = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema
>

export const GoogleCloudRecommendationengineV1beta1ImportUserEventsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.meta({
      description:
        'Echoes the destination for the complete errors if this field was set in the request.',
    }).exactOptional(),
    importSummary: GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema.meta({
      description: 'Aggregated statistics of user event import status.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRecommendationengineV1beta1ImportUserEventsResponse = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ImportUserEventsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema = z
  .object({
    catalogItems: z
      .array(GoogleCloudRecommendationengineV1beta1CatalogItemSchema)
      .meta({ description: 'The catalog items.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          "If empty, the list is complete. If nonempty, the token to pass to the next request's ListCatalogItemRequest.page_token.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListCatalogItems method.' })

export type GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponse = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema = z
  .object({
    catalogs: z
      .array(GoogleCloudRecommendationengineV1beta1CatalogSchema)
      .meta({ description: "Output only. All the customer's catalogs.", readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token, if not returned indicates the last page.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListCatalogs method.' })

export type GoogleCloudRecommendationengineV1beta1ListCatalogsResponse = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema =
  z
    .object({
      nextPageToken: z
        .string()
        .meta({
          description:
            "If empty, the list is complete. If nonempty, pass the token to the next request's `ListPredictionApiKeysRegistrationsRequest.pageToken`.",
        })
        .exactOptional(),
      predictionApiKeyRegistrations: z
        .array(GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema)
        .meta({ description: 'The list of registered API keys.' })
        .exactOptional(),
    })
    .meta({ description: 'Response message for the `ListPredictionApiKeyRegistrations`.' })

export type GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponse =
  z.infer<
    typeof GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema
  >

export const GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          "If empty, the list is complete. If nonempty, the token to pass to the next request's ListUserEvents.page_token.",
      })
      .exactOptional(),
    userEvents: z
      .array(GoogleCloudRecommendationengineV1beta1UserEventSchema)
      .meta({ description: 'The user events.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListUserEvents method.' })

export type GoogleCloudRecommendationengineV1beta1ListUserEventsResponse = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictRequestSchema = z
  .object({
    dryRun: z
      .boolean()
      .meta({
        description:
          'Optional. Use dryRun mode for this prediction query. If set to true, a fake model will be used that returns arbitrary catalog items. Note that the dryRun mode should only be used for testing the API, or if the model is not ready.',
      })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'Optional. Filter for restricting prediction results. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to items that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-"tagA"` is also supported and is equivalent to `NOT "tagA"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1 KiB. * filterOutOfStockItems. Restricts predictions to items that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=("Red" OR "Blue") tag="New-Arrival" tag=(NOT "promotional") * filterOutOfStockItems tag=(-"promotional") * filterOutOfStockItems If your filter blocks all prediction results, nothing will be returned. If you want generic (unfiltered) popular items to be returned instead, set `strictFiltering` to false in `PredictRequest.params`.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels for the predict request. * Label keys can contain lowercase letters, digits and hyphens, must start with a letter, and must end with a letter or digit. * Non-zero label values can contain lowercase letters, digits and hyphens, must start with a letter, and must end with a letter or digit. * No more than 64 labels can be associated with a given request. See https://goo.gl/xmQnxf for more information on and examples of labels.',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Optional. Maximum number of results to return per page. Set this property to the number of prediction results required. If zero, the service will choose a reasonable default.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({ description: 'Optional. The previous PredictResponse.next_page_token.' })
      .exactOptional(),
    params: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Optional. Additional domain specific parameters for the predictions. Allowed values: * `returnCatalogItem`: Boolean. If set to true, the associated catalogItem object will be returned in the `PredictResponse.PredictionResult.itemMetadata` object in the method response. * `returnItemScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned item will be set in the `metadata` field in the prediction response. The given 'score' indicates the probability of an item being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular items instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request level control and adjust prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request level control and adjust prediction results based on product category.",
      })
      .exactOptional(),
    userEvent: GoogleCloudRecommendationengineV1beta1UserEventSchema.meta({
      description:
        "Required. Context about the user, what they are looking at and what action they took to trigger the predict request. Note that this user event detail won't be ingested to userEvent logs. Thus, a separate userEvent write request is required for event logging. Don't set UserInfo.visitor_id or UserInfo.user_id to the same fixed ID for different users. If you are trying to receive non-personalized recommendations (not recommended; this can negatively impact model performance), instead set UserInfo.visitor_id to a random unique ID and leave UserInfo.user_id unset.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Request message for Predict method. Full resource name of the format: `{name=projects/*/locations/global/catalogs/default_catalog/eventStores/default_event_store/placements/*}` The id of the recommendation engine placement. This id is used to identify the set of models that will be used to make the prediction. We currently support three placements with the following IDs by default: // * `shopping_cart`: Predicts items frequently bought together with one or more catalog items in the same shopping session. Commonly displayed after `add-to-cart` event, on product detail pages, or on the shopping cart page. * `home_page`: Predicts the next product that a user will most likely engage with or purchase based on the shopping or viewing history of the specified `userId` or `visitorId`. For example - Recommendations for you. * `product_detail`: Predicts the next product that a user will most likely engage with or purchase. The prediction is based on the shopping or viewing history of the specified `userId` or `visitorId` and its relevance to a specified `CatalogItem`. Typically used on product detail pages. For example - More items like this. * `recently_viewed_default`: Returns up to 75 items recently viewed by the specified `userId` or `visitorId`, most recent ones first. Returns nothing if neither of them has viewed any items yet. For example - Recently viewed. The full list of available placements can be seen at https://console.cloud.google.com/recommendation/catalogs/default_catalog/placements',
  })

export type GoogleCloudRecommendationengineV1beta1PredictRequest = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1PredictRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema = z
  .object({
    id: z.string().meta({ description: 'ID of the recommended catalog item' }).exactOptional(),
    itemMetadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Additional item metadata / annotations. Possible values: * `catalogItem`: JSON representation of the catalogItem. Will be set if `returnCatalogItem` is set to true in `PredictRequest.params`. * `score`: Prediction score in double value. Will be set if `returnItemScore` is set to true in `PredictRequest.params`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'PredictionResult represents the recommendation prediction results.' })

export type GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResult = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema
>

export const GoogleCloudRecommendationengineV1beta1PredictResponseSchema = z
  .object({
    dryRun: z
      .boolean()
      .meta({ description: 'True if the dryRun property was set in the request.' })
      .exactOptional(),
    itemsMissingInCatalog: z
      .array(z.string())
      .meta({ description: 'IDs of items in the request that were missing from the catalog.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({ description: 'Additional domain specific prediction response metadata.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          "If empty, the list is complete. If nonempty, the token to pass to the next request's PredictRequest.page_token.",
      })
      .exactOptional(),
    recommendationToken: z
      .string()
      .meta({
        description:
          'A unique recommendation token. This should be included in the user event logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
      })
      .exactOptional(),
    results: z
      .array(GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema)
      .meta({
        description:
          'A list of recommended items. The order represents the ranking (from the most relevant item to the least).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for predict method.' })

export type GoogleCloudRecommendationengineV1beta1PredictResponse = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1PredictResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'Operation create time.' }).exactOptional(),
    operationName: z
      .string()
      .meta({ description: 'The ID of the request / operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata related to the progress of the PurgeUserEvents operation. This will be returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadata = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadataSchema
>

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema = z
  .object({
    filter: z
      .string()
      .meta({
        description:
          'Required. The filter string to specify the events to be deleted. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: UserEvent.eventType field of type string. * `eventTime`: in ISO 8601 "zulu" format. * `visitorId`: field of type string. Specifying this will delete all events associated with a visitor. * `userId`: field of type string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > "2012-04-23T18:25:43.511Z" eventTime < "2012-04-23T18:30:43.511Z"` * Deleting specific eventType in time range: `eventTime > "2012-04-23T18:25:43.511Z" eventType = "detail-page-view"` * Deleting all events for a specific visitor: `visitorId = "visitor1024"` The filtering fields are assumed to have an implicit AND.',
      })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description:
          'Optional. The default value is false. Override this flag to true to actually perform the purge. If the field is not set to true, a sampling of events to be deleted will be returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for PurgeUserEvents method.' })

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequest = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponseSchema = z
  .object({
    purgedEventsCount: z
      .string()
      .meta({ description: 'The total count of events purged as a result of the operation.' })
      .exactOptional(),
    userEventsSample: z
      .array(GoogleCloudRecommendationengineV1beta1UserEventSchema)
      .meta({
        description:
          'A sampling of events deleted (or will be deleted) depending on the `force` property in the request. Max of 500 items will be returned.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  })

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponse = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponseSchema
>

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for RejoinUserEvents method.' })

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadata = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadataSchema
>

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema = z
  .object({
    userEventRejoinScope: z
      .enum(['USER_EVENT_REJOIN_SCOPE_UNSPECIFIED', 'JOINED_EVENTS', 'UNJOINED_EVENTS'])
      .meta({
        description:
          'Required. The type of the catalog rejoin to define the scope and range of the user events to be rejoined with catalog items.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CatalogRejoin method.' })

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequest = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema
>

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponseSchema = z
  .object({
    rejoinedUserEventsCount: z
      .string()
      .meta({ description: 'Number of user events that were joined with latest catalog items.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for RejoinUserEvents method.' })

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponse = z.infer<
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponseSchema
>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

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
  response: GoogleLongrunningOperationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
  response: GoogleProtobufEmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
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
  json: GoogleCloudRecommendationengineV1beta1CatalogItemSchema,
  response: GoogleCloudRecommendationengineV1beta1CatalogItemSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1beta1NamePredictHandler = defineHandler({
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
  json: GoogleCloudRecommendationengineV1beta1PredictRequestSchema,
  response: GoogleCloudRecommendationengineV1beta1PredictResponseSchema,
})

export const getV1beta1ParentCatalogItemsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema,
})

export const postV1beta1ParentCatalogItemsHandler = defineHandler({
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
  }),
  json: GoogleCloudRecommendationengineV1beta1CatalogItemSchema,
  response: GoogleCloudRecommendationengineV1beta1CatalogItemSchema,
})

export const postV1beta1ParentCatalogItemsImportHandler = defineHandler({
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
  }),
  json: GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1beta1ParentCatalogsHandler = defineHandler({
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
  response: GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema,
})

export const getV1beta1ParentPredictionApiKeyRegistrationsHandler = defineHandler({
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
  response: GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema,
})

export const postV1beta1ParentPredictionApiKeyRegistrationsHandler = defineHandler({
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
  }),
  json: GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema,
  response: GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema,
})

export const getV1beta1ParentUserEventsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema,
})

export const getV1beta1ParentUserEventsCollectHandler = defineHandler({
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
    ets: z.string().exactOptional(),
    uri: z.string().exactOptional(),
    userEvent: z.string().exactOptional(),
  }),
  response: GoogleApiHttpBodySchema,
})

export const postV1beta1ParentUserEventsImportHandler = defineHandler({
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
  }),
  json: GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta1ParentUserEventsPurgeHandler = defineHandler({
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
  }),
  json: GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta1ParentUserEventsRejoinHandler = defineHandler({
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
  }),
  json: GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta1ParentUserEventsWriteHandler = defineHandler({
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
  }),
  json: GoogleCloudRecommendationengineV1beta1UserEventSchema,
  response: GoogleCloudRecommendationengineV1beta1UserEventSchema,
})
