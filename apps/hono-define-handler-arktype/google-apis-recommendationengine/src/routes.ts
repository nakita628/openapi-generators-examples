import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleApiHttpBodySchema = type({
  'contentType?': type('string').describe(
    'The HTTP Content-Type header value specifying the content type of the body.',
  ),
  'data?': type('string').describe('The HTTP request/response body as raw binary.'),
  'extensions?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'Application specific response metadata. Must be set in the first response for streaming APIs.',
    ),
}).describe(
  "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
)

export type GoogleApiHttpBody = typeof GoogleApiHttpBodySchema.infer

export const GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadataSchema = type({}).describe(
  'Metadata for TriggerCatalogRejoin method.',
)

export type GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadata =
  typeof GoogleCloudRecommendationengineV1alphaRejoinCatalogMetadataSchema.infer

export const GoogleCloudRecommendationengineV1alphaRejoinCatalogResponseSchema = type({
  'rejoinedUserEventsCount?': type('string').describe(
    'Number of user events that were joined with latest catalog items.',
  ),
}).describe('Response message for TriggerCatalogRejoin method.')

export type GoogleCloudRecommendationengineV1alphaRejoinCatalogResponse =
  typeof GoogleCloudRecommendationengineV1alphaRejoinCatalogResponseSchema.infer

export const GoogleCloudRecommendationengineV1alphaTuningMetadataSchema = type({
  'recommendationModel?': type('string').describe(
    'The resource name of the recommendation model that this tune applies to. Format: projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/eventStores/{event_store_id}/recommendationModels/{recommendation_model_id}',
  ),
}).describe('Metadata associated with a tune operation.')

export type GoogleCloudRecommendationengineV1alphaTuningMetadata =
  typeof GoogleCloudRecommendationengineV1alphaTuningMetadataSchema.infer

export const GoogleCloudRecommendationengineV1alphaTuningResponseSchema = type({}).describe(
  'Response associated with a tune operation.',
)

export type GoogleCloudRecommendationengineV1alphaTuningResponse =
  typeof GoogleCloudRecommendationengineV1alphaTuningResponseSchema.infer

export const GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema = type({
  'dataSchema?': type('string').describe(
    'Optional. The schema to use when parsing the data from the source. Supported values for catalog imports: 1: "catalog_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#json (Default for catalogItems.import) 2: "catalog_merchant_center" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#mc Supported values for user event imports: 1: "user_events_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/manage-user-events#import (Default for userEvents.import) 2. "user_events_ga360" using https://support.google.com/analytics/answer/3437719?hl=en',
  ),
  'datasetId?': type('string').describe('Required. The BigQuery data set to copy the data from.'),
  'gcsStagingDir?': type('string').describe(
    'Optional. Intermediate Cloud Storage directory used for the import. Can be specified if one wants to have the BigQuery export to a specific Cloud Storage directory.',
  ),
  'projectId?': type('string').describe(
    'Optional. The project id (can be project # or id) that the BigQuery source is in. If not specified, inherits the project id from the parent request.',
  ),
  'tableId?': type('string').describe('Required. The BigQuery table to copy the data from.'),
}).describe('BigQuery source import data from.')

export type GoogleCloudRecommendationengineV1beta1BigQuerySource =
  typeof GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema.infer

export const GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema = type({
  'eventItemLevel?': type("'CATALOG_ITEM_LEVEL_UNSPECIFIED' | 'VARIANT' | 'MASTER'").describe(
    'Optional. Level of the catalog at which events are uploaded. See https://cloud.google.com/recommendations-ai/docs/catalog#catalog-levels for more details.',
  ),
  'predictItemLevel?': type("'CATALOG_ITEM_LEVEL_UNSPECIFIED' | 'VARIANT' | 'MASTER'").describe(
    'Optional. Level of the catalog at which predictions are made. See https://cloud.google.com/recommendations-ai/docs/catalog#catalog-levels for more details.',
  ),
}).describe(
  'Configures the catalog level that users send events to, and the level at which predictions are made.',
)

export type GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfig =
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema.infer

export const GoogleCloudRecommendationengineV1beta1CatalogSchema = type({
  'catalogItemLevelConfig?':
    GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema.describe(
      'Required. The catalog item level configuration.',
    ),
  'defaultEventStoreId?': type('string').describe('Required. The ID of the default event store.'),
  'displayName?': type('string').describe('Required. The catalog display name.'),
  'name?': type('string').describe('The fully qualified resource name of the catalog.'),
}).describe('The catalog configuration. Next ID: 5.')

export type GoogleCloudRecommendationengineV1beta1Catalog =
  typeof GoogleCloudRecommendationengineV1beta1CatalogSchema.infer

export const GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema = type({
  'categories?': type('string[]').describe(
    'Required. Catalog item categories. Each category should be a UTF-8 encoded string with a length limit of 2 KiB. Note that the order in the list denotes the specificity (from least to most specific).',
  ),
}).describe('Category represents catalog item category hierarchy.')

export type GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchy =
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema.infer

export const GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema = type({
  'value?': type('string[]').describe('String feature value with a length limit of 128 bytes.'),
}).describe('A list of string features.')

export type GoogleCloudRecommendationengineV1beta1FeatureMapStringList =
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema.infer

export const GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema = type({
  'value?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe('Float feature value.'),
}).describe('A list of float features.')

export type GoogleCloudRecommendationengineV1beta1FeatureMapFloatList =
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema.infer

export const GoogleCloudRecommendationengineV1beta1FeatureMapSchema = type({
  'categoricalFeatures?': type({
    '[string]': GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema,
  }).describe(
    'Categorical features that can take on one of a limited number of possible values. Some examples would be the brand/maker of a product, or country of a customer. Feature names and values must be UTF-8 encoded strings. For example: `{ "colors": {"value": ["yellow", "green"]}, "sizes": {"value":["S", "M"]}`',
  ),
  'numericalFeatures?': type({
    '[string]': GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema,
  }).describe(
    'Numerical features. Some examples would be the height/weight of a product, or age of a customer. Feature names must be UTF-8 encoded strings. For example: `{ "lengths_cm": {"value":[2.3, 15.4]}, "heights_cm": {"value":[8.1, 6.4]} }`',
  ),
}).describe(
  'FeatureMap represents extra features that customers want to include in the recommendation model for catalogs/user events as categorical/numerical features.',
)

export type GoogleCloudRecommendationengineV1beta1FeatureMap =
  typeof GoogleCloudRecommendationengineV1beta1FeatureMapSchema.infer

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema = type({
  'displayPrice?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Optional. Display price of the product.'),
  'originalPrice?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Optional. Price of the product without any discount. If zero, by default set to be the 'displayPrice'.",
    ),
}).describe('Exact product price.')

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPrice =
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema.infer

export const GoogleCloudRecommendationengineV1beta1ImageSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Height of the image in number of pixels.',
  ),
  'uri?': type('string').describe('Required. URL of the image with a length limit of 5 KiB.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Width of the image in number of pixels.',
  ),
}).describe('Catalog item thumbnail/detail image.')

export type GoogleCloudRecommendationengineV1beta1Image =
  typeof GoogleCloudRecommendationengineV1beta1ImageSchema.infer

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema = type({
  'max?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Required. The maximum product price.'),
  'min?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Required. The minimum product price.'),
}).describe(
  'Product price range when there are a range of prices for different variations of the same product.',
)

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRange =
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema.infer

export const GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema = type({
  'availableQuantity?': type('string').describe('Optional. The available quantity of the item.'),
  'canonicalProductUri?': type('string').describe(
    'Optional. Canonical URL directly linking to the item detail page with a length limit of 5 KiB..',
  ),
  'costs?': type({
    '[string]': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }).describe(
    "Optional. A map to pass the costs associated with the product. For example: {\"manufacturing\": 45.5} The profit of selling this item is computed like so: * If 'exactPrice' is provided, profit = displayPrice - sum(costs) * If 'priceRange' is provided, profit = minPrice - sum(costs)",
  ),
  'currencyCode?': type('string').describe(
    'Optional. Only required if the price is set. Currency code for price/costs. Use three-character ISO-4217 code.',
  ),
  'exactPrice?': GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema.describe(
    'Optional. The exact product price.',
  ),
  'images?': type(GoogleCloudRecommendationengineV1beta1ImageSchema)
    .array()
    .describe('Optional. Product images for the catalog item.'),
  'priceRange?': GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema.describe(
    'Optional. The product price range.',
  ),
  'stockState?': type(
    "'STOCK_STATE_UNSPECIFIED' | 'IN_STOCK' | 'OUT_OF_STOCK' | 'PREORDER' | 'BACKORDER'",
  ).describe('Optional. Online stock state of the catalog item. Default is `IN_STOCK`.'),
}).describe('ProductCatalogItem captures item metadata specific to retail products.')

export type GoogleCloudRecommendationengineV1beta1ProductCatalogItem =
  typeof GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema.infer

export const GoogleCloudRecommendationengineV1beta1CatalogItemSchema = type({
  'categoryHierarchies?': type(
    GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema,
  )
    .array()
    .describe(
      'Required. Catalog item categories. This field is repeated for supporting one catalog item belonging to several parallel category hierarchies. For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categoryHierarchies": [ { "categories": ["Shoes & Accessories", "Shoes"]}, { "categories": ["Sports & Fitness", "Athletic Clothing", "Shoes"] } ]',
    ),
  'description?': type('string').describe(
    'Optional. Catalog item description. UTF-8 encoded string with a length limit of 5 KiB.',
  ),
  'id?': type('string').describe(
    'Required. Catalog item identifier. UTF-8 encoded string with a length limit of 128 bytes. This id must be unique among all catalog items within the same catalog. It should also be used when logging user events in order for the user events to be joined with the Catalog.',
  ),
  'itemAttributes?': GoogleCloudRecommendationengineV1beta1FeatureMapSchema.describe(
    'Optional. Highly encouraged. Extra catalog item attributes to be included in the recommendation model. For example, for retail products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the item attributes here.',
  ),
  'itemGroupId?': type('string').describe(
    'Optional. Variant group identifier for prediction results. UTF-8 encoded string with a length limit of 128 bytes. This field must be enabled before it can be used. [Learn more](/recommendations-ai/docs/catalog#item-group-id).',
  ),
  'languageCode?': type('string').describe(
    'Optional. Deprecated. The model automatically detects the text language. Your catalog can include text in different languages, but duplicating catalog items to provide text in multiple languages can result in degraded model performance.',
  ),
  'productMetadata?': GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema.describe(
    'Optional. Metadata specific to retail products.',
  ),
  'tags?': type('string[]').describe(
    'Optional. Filtering tags associated with the catalog item. Each tag should be a UTF-8 encoded string with a length limit of 1 KiB. This tag can be used for filtering recommendation results by passing the tag as part of the predict request filter.',
  ),
  'title?': type('string').describe(
    'Required. Catalog item title. UTF-8 encoded string with a length limit of 1 KiB.',
  ),
}).describe('CatalogItem captures all metadata information of items to be recommended.')

export type GoogleCloudRecommendationengineV1beta1CatalogItem =
  typeof GoogleCloudRecommendationengineV1beta1CatalogItemSchema.infer

export const GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema = type({
  'catalogItems?': type(GoogleCloudRecommendationengineV1beta1CatalogItemSchema)
    .array()
    .describe('Optional. A list of catalog items to update/create. Recommended max of 10k items.'),
}).describe('The inline source for the input config for ImportCatalogItems method.')

export type GoogleCloudRecommendationengineV1beta1CatalogInlineSource =
  typeof GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema.infer

export const GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema = type({
  'apiKey?': type('string').describe('The API key.'),
}).describe('Registered Api Key.')

export type GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistration =
  typeof GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema.infer

export const GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema =
  type({
    'predictionApiKeyRegistration?':
      GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema.describe(
        'Required. The prediction API key registration.',
      ),
  }).describe('Request message for the `CreatePredictionApiKeyRegistration` method.')

export type GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequest =
  typeof GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema.infer

export const GoogleCloudRecommendationengineV1beta1EventDetailSchema = type({
  'eventAttributes?': GoogleCloudRecommendationengineV1beta1FeatureMapSchema.describe(
    'Optional. Extra user event features to include in the recommendation model. For product recommendation, an example of extra user information is traffic_channel, i.e. how user arrives at the site. Users can arrive at the site by coming to the site directly, or coming through Google search, and etc.',
  ),
  'experimentIds?': type('string[]').describe(
    'Optional. A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups (e.g. using Recommendation Engine system, using different recommendation models).',
  ),
  'pageViewId?': type('string').describe(
    'Optional. A unique id of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. This `pageViewId` will be automatically generated if using the JavaScript pixel.',
  ),
  'recommendationToken?': type('string').describe(
    "Optional. Recommendation token included in the recommendation prediction response. This field enables accurate attribution of recommendation model performance. This token enables us to accurately attribute page view or purchase back to the event and the particular predict response containing this clicked/purchased item. If user clicks on product K in the recommendation results, pass the `PredictResponse.recommendationToken` property as a url parameter to product K's page. When recording events on product K's page, log the PredictResponse.recommendation_token to this field. Optional, but highly encouraged for user events that are the result of a recommendation prediction query.",
  ),
  'referrerUri?': type('string').describe(
    'Optional. The referrer url of the current page. When using the JavaScript pixel, this value is filled in automatically.',
  ),
  'uri?': type('string').describe(
    "Optional. Complete url (window.location.href) of the user's current page. When using the JavaScript pixel, this value is filled in automatically. Maximum length 5KB.",
  ),
}).describe('User event details shared by all recommendation types.')

export type GoogleCloudRecommendationengineV1beta1EventDetail =
  typeof GoogleCloudRecommendationengineV1beta1EventDetailSchema.infer

export const GoogleCloudRecommendationengineV1beta1GcsSourceSchema = type({
  'inputUris?': type('string[]').describe(
    'Required. Google Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files, and each file can be up to 2 GB. See [Importing catalog information](/recommendations-ai/docs/upload-catalog) for the expected file format and setup instructions.',
  ),
  'jsonSchema?': type('string').describe(
    'Optional. The schema to use when parsing the data from the source. Supported values for catalog imports: 1: "catalog_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#json (Default for catalogItems.import) 2: "catalog_merchant_center" using https://cloud.google.com/recommendations-ai/docs/upload-catalog#mc Supported values for user events imports: 1: "user_events_recommendations_ai" using https://cloud.google.com/recommendations-ai/docs/manage-user-events#import (Default for userEvents.import) 2. "user_events_ga360" using https://support.google.com/analytics/answer/3437719?hl=en',
  ),
}).describe('Google Cloud Storage location for input content. format.')

export type GoogleCloudRecommendationengineV1beta1GcsSource =
  typeof GoogleCloudRecommendationengineV1beta1GcsSourceSchema.infer

export const GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema = type({
  'gcsPrefix?': type('string').describe(
    'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Import errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
  ),
}).describe('Configuration of destination for Import related errors.')

export type GoogleCloudRecommendationengineV1beta1ImportErrorsConfig =
  typeof GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.infer

export const GoogleCloudRecommendationengineV1beta1ProductDetailSchema = type({
  'availableQuantity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. Quantity of the products in stock when a user event happens. Optional. If provided, this overrides the available quantity in Catalog for this event. and can only be set if `stock_status` is set to `IN_STOCK`. Note that if an item is out of stock, you must set the `stock_state` field to be `OUT_OF_STOCK`. Leaving this field unspecified / as zero is not sufficient to mark the item out of stock.',
  ),
  'currencyCode?': type('string').describe(
    'Optional. Currency code for price/costs. Use three-character ISO-4217 code. Required only if originalPrice or displayPrice is set.',
  ),
  'displayPrice?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Optional. Display price of the product (e.g. discounted price). If provided, this will override the display price in Catalog for this product.',
    ),
  'id?': type('string').describe(
    'Required. Catalog item ID. UTF-8 encoded string with a length limit of 128 characters.',
  ),
  'itemAttributes?': GoogleCloudRecommendationengineV1beta1FeatureMapSchema.describe(
    'Optional. Extra features associated with a product in the user event.',
  ),
  'originalPrice?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Optional. Original price of the product. If provided, this will override the original price in Catalog for this product.',
    ),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Quantity of the product associated with the user event. For example, this field will be 2 if two products are added to the shopping cart for `add-to-cart` event. Required for `add-to-cart`, `add-to-list`, `remove-from-cart`, `checkout-start`, `purchase-complete`, `refund` event types.',
  ),
  'stockState?': type(
    "'STOCK_STATE_UNSPECIFIED' | 'IN_STOCK' | 'OUT_OF_STOCK' | 'PREORDER' | 'BACKORDER'",
  ).describe(
    'Optional. Item stock state. If provided, this overrides the stock state in Catalog for items in this event.',
  ),
}).describe('Detailed product information associated with a user event.')

export type GoogleCloudRecommendationengineV1beta1ProductDetail =
  typeof GoogleCloudRecommendationengineV1beta1ProductDetailSchema.infer

export const GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema = type({
  'costs?': type({
    '[string]': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }).describe(
    'Optional. All the costs associated with the product. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs. Total product cost such that profit = revenue - (sum(taxes) + sum(costs)) If product_cost is not set, then profit = revenue - tax - shipping - sum(CatalogItem.costs). If CatalogItem.cost is not specified for one of the items, CatalogItem.cost based profit *cannot* be calculated for this Transaction.',
  ),
  'currencyCode?': type('string').describe(
    'Required. Currency code. Use three-character ISO-4217 code. This field is not required if the event type is `refund`.',
  ),
  'id?': type('string').describe('Optional. The transaction ID with a length limit of 128 bytes.'),
  'revenue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Required. Total revenue or grand total associated with the transaction. This value include shipping, tax, or other adjustments to total revenue that you want to include as part of your revenue calculations. This field is not required if the event type is `refund`.',
    ),
  'taxes?': type({
    '[string]': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }).describe('Optional. All the taxes associated with the transaction.'),
}).describe('A transaction represents the entire purchase transaction.')

export type GoogleCloudRecommendationengineV1beta1PurchaseTransaction =
  typeof GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema.infer

export const GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema = type({
  'cartId?': type('string').describe(
    'Optional. The id or name of the associated shopping cart. This id is used to associate multiple items added or present in the cart before purchase. This can only be set for `add-to-cart`, `remove-from-cart`, `checkout-start`, `purchase-complete`, or `shopping-cart-page-view` events.',
  ),
  'listId?': type('string').describe(
    'Required for `add-to-list` and `remove-from-list` events. The id or name of the list that the item is being added to or removed from. Other event types should not set this field.',
  ),
  'pageCategories?': type(GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema)
    .array()
    .describe(
      'Required for `category-page-view` events. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. The categories associated with a category page. Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: categories : ["Sales", "2017 Black Friday Deals"].',
    ),
  'productDetails?': type(GoogleCloudRecommendationengineV1beta1ProductDetailSchema)
    .array()
    .describe(
      "The main product details related to the event. This field is required for the following event types: * `add-to-cart` * `add-to-list` * `checkout-start` * `detail-page-view` * `purchase-complete` * `refund` * `remove-from-cart` * `remove-from-list` This field is optional for the following event types: * `page-visit` * `shopping-cart-page-view` - note that 'product_details' should be set for this unless the shopping cart is empty. * `search` (highly encouraged) In a `search` event, this field represents the products returned to the end user on the current page (the end user may have not finished broswing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new SEARCH event with different product_details is desired. The end user may have not finished broswing the whole page yet. This field is not allowed for the following event types: * `category-page-view` * `home-page-view`",
    ),
  'purchaseTransaction?': GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema.describe(
    'Optional. A transaction represents the entire purchase transaction. Required for `purchase-complete` events. Optional for `checkout-start` events. Other event types should not set this field.',
  ),
  'searchQuery?': type('string').describe(
    "At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. The user's search query as UTF-8 encoded text with a length limit of 5 KiB.",
  ),
}).describe('ProductEventDetail captures user event information specific to retail products.')

export type GoogleCloudRecommendationengineV1beta1ProductEventDetail =
  typeof GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema.infer

export const GoogleCloudRecommendationengineV1beta1UserInfoSchema = type({
  'directUserRequest?': type('boolean').describe(
    'Optional. Indicates if the request is made directly from the end user in which case the user_agent and ip_address fields can be populated from the HTTP request. This should *not* be set when using the javascript pixel. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events).',
  ),
  'ipAddress?': type('string').describe(
    'Optional. IP address of the user. This could be either IPv4 (e.g. 104.133.9.80) or IPv6 (e.g. 2001:0db8:85a3:0000:0000:8a2e:0370:7334). This should *not* be set when using the javascript pixel or if `direct_user_request` is set. Used to extract location information for personalization.',
  ),
  'userAgent?': type('string').describe(
    'Optional. User agent as included in the HTTP header. UTF-8 encoded string with a length limit of 1 KiB. This should *not* be set when using the JavaScript pixel or if `directUserRequest` is set.',
  ),
  'userId?': type('string').describe(
    "Optional. Unique identifier for logged-in user with a length limit of 128 bytes. Required only for logged-in users. Don't set for anonymous users. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality.",
  ),
  'visitorId?': type('string').describe(
    "Required. A unique identifier for tracking visitors with a length limit of 128 bytes. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor logs in or out of the website. Maximum length 128 bytes. Cannot be empty. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality.",
  ),
}).describe('Information of end users.')

export type GoogleCloudRecommendationengineV1beta1UserInfo =
  typeof GoogleCloudRecommendationengineV1beta1UserInfoSchema.infer

export const GoogleCloudRecommendationengineV1beta1UserEventSchema = type({
  'eventDetail?': GoogleCloudRecommendationengineV1beta1EventDetailSchema.describe(
    'Optional. User event detailed information common across different recommendation types.',
  ),
  'eventSource?': type(
    "'EVENT_SOURCE_UNSPECIFIED' | 'AUTOML' | 'ECOMMERCE' | 'BATCH_UPLOAD'",
  ).describe(
    'Optional. This field should *not* be set when using JavaScript pixel or the Recommendations AI Tag. Defaults to `EVENT_SOURCE_UNSPECIFIED`.',
  ),
  'eventTime?': type('string').describe(
    'Optional. Only required for ImportUserEvents method. Timestamp of user event created.',
  ),
  'eventType?': type('string').describe(
    'Required. User event type. Allowed values are: * `add-to-cart` Products being added to cart. * `add-to-list` Items being added to a list (shopping list, favorites etc). * `category-page-view` Special pages such as sale or promotion pages viewed. * `checkout-start` User starting a checkout process. * `detail-page-view` Products detail page viewed. * `home-page-view` Homepage viewed. * `page-visit` Generic page visits not included in the event types above. * `purchase-complete` User finishing a purchase. * `refund` Purchased items being refunded or returned. * `remove-from-cart` Products being removed from cart. * `remove-from-list` Items being removed from a list. * `search` Product search. * `shopping-cart-page-view` User viewing a shopping cart. * `impression` List of items displayed. Used by Google Tag Manager.',
  ),
  'productEventDetail?': GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema.describe(
    "Optional. Retail product specific user event metadata. This field is required for the following event types: * `add-to-cart` * `add-to-list` * `category-page-view` * `checkout-start` * `detail-page-view` * `purchase-complete` * `refund` * `remove-from-cart` * `remove-from-list` * `search` This field is optional for the following event types: * `page-visit` * `shopping-cart-page-view` - note that 'product_event_detail' should be set for this unless the shopping cart is empty. This field is not allowed for the following event types: * `home-page-view`",
  ),
  'userInfo?': GoogleCloudRecommendationengineV1beta1UserInfoSchema.describe(
    'Required. User information.',
  ),
}).describe(
  "UserEvent captures all metadata information recommendation engine needs to know about how end users interact with customers' website.",
)

export type GoogleCloudRecommendationengineV1beta1UserEvent =
  typeof GoogleCloudRecommendationengineV1beta1UserEventSchema.infer

export const GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema = type({
  'userEvents?': type(GoogleCloudRecommendationengineV1beta1UserEventSchema)
    .array()
    .describe('Optional. A list of user events to import. Recommended max of 10k items.'),
}).describe('The inline source for the input config for ImportUserEvents method.')

export type GoogleCloudRecommendationengineV1beta1UserEventInlineSource =
  typeof GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema.infer

export const GoogleCloudRecommendationengineV1beta1InputConfigSchema = type({
  'bigQuerySource?':
    GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema.describe('BigQuery input source.'),
  'catalogInlineSource?': GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema.describe(
    'The Inline source for the input content for Catalog items.',
  ),
  'gcsSource?': GoogleCloudRecommendationengineV1beta1GcsSourceSchema.describe(
    'Google Cloud Storage location for the input content.',
  ),
  'userEventInlineSource?':
    GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema.describe(
      'The Inline source for the input content for UserEvents.',
    ),
}).describe('The input config source.')

export type GoogleCloudRecommendationengineV1beta1InputConfig =
  typeof GoogleCloudRecommendationengineV1beta1InputConfigSchema.infer

export const GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema = type({
  'errorsConfig?': GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.describe(
    'Optional. The desired location of errors incurred during the Import.',
  ),
  'inputConfig?': GoogleCloudRecommendationengineV1beta1InputConfigSchema.describe(
    'Required. The desired input location of the data.',
  ),
  'requestId?': type('string').describe(
    'Optional. Unique identifier provided by client, within the ancestor dataset scope. Ensures idempotency and used for request deduplication. Server-generated if unspecified. Up to 128 characters long. This is returned as google.longrunning.Operation.name in the response.',
  ),
  'updateMask?': type('string').describe(
    "Optional. Indicates which fields in the provided imported 'items' to update. If not set, will by default update all fields.",
  ),
}).describe('Request message for Import methods.')

export type GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequest =
  typeof GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponseSchema = type({
  'errorSamples?': type(GoogleRpcStatusSchema)
    .array()
    .describe('A sample of errors encountered while processing the request.'),
  'errorsConfig?': GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.describe(
    'Echoes the destination for the complete errors in the request if set.',
  ),
}).describe(
  'Response of the ImportCatalogItemsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
)

export type GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponse =
  typeof GoogleCloudRecommendationengineV1beta1ImportCatalogItemsResponseSchema.infer

export const GoogleCloudRecommendationengineV1beta1ImportMetadataSchema = type({
  'createTime?': type('string').describe('Operation create time.'),
  'failureCount?': type('string').describe(
    'Count of entries that encountered errors while processing.',
  ),
  'operationName?': type('string').describe('Name of the operation.'),
  'requestId?': type('string').describe(
    'Id of the request / operation. This is parroting back the requestId that was passed in the request.',
  ),
  'successCount?': type('string').describe('Count of entries that were processed successfully.'),
  'updateTime?': type('string').describe(
    'Operation last update time. If the operation is done, this is also the finish time.',
  ),
}).describe(
  'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
)

export type GoogleCloudRecommendationengineV1beta1ImportMetadata =
  typeof GoogleCloudRecommendationengineV1beta1ImportMetadataSchema.infer

export const GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema = type({
  'errorsConfig?': GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.describe(
    'Optional. The desired location of errors incurred during the Import.',
  ),
  'inputConfig?': GoogleCloudRecommendationengineV1beta1InputConfigSchema.describe(
    'Required. The desired input location of the data.',
  ),
  'requestId?': type('string').describe(
    'Optional. Unique identifier provided by client, within the ancestor dataset scope. Ensures idempotency for expensive long running operations. Server-generated if unspecified. Up to 128 characters long. This is returned as google.longrunning.Operation.name in the response. Note that this field must not be set if the desired input config is catalog_inline_source.',
  ),
}).describe('Request message for the ImportUserEvents request.')

export type GoogleCloudRecommendationengineV1beta1ImportUserEventsRequest =
  typeof GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema.infer

export const GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema = type({
  'joinedEventsCount?': type('string').describe(
    'Count of user events imported with complete existing catalog information.',
  ),
  'unjoinedEventsCount?': type('string').describe(
    'Count of user events imported, but with catalog information not found in the imported catalog.',
  ),
}).describe(
  'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
)

export type GoogleCloudRecommendationengineV1beta1UserEventImportSummary =
  typeof GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema.infer

export const GoogleCloudRecommendationengineV1beta1ImportUserEventsResponseSchema = type({
  'errorSamples?': type(GoogleRpcStatusSchema)
    .array()
    .describe('A sample of errors encountered while processing the request.'),
  'errorsConfig?': GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema.describe(
    'Echoes the destination for the complete errors if this field was set in the request.',
  ),
  'importSummary?': GoogleCloudRecommendationengineV1beta1UserEventImportSummarySchema.describe(
    'Aggregated statistics of user event import status.',
  ),
}).describe(
  'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
)

export type GoogleCloudRecommendationengineV1beta1ImportUserEventsResponse =
  typeof GoogleCloudRecommendationengineV1beta1ImportUserEventsResponseSchema.infer

export const GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema = type({
  'catalogItems?': type(GoogleCloudRecommendationengineV1beta1CatalogItemSchema)
    .array()
    .describe('The catalog items.'),
  'nextPageToken?': type('string').describe(
    "If empty, the list is complete. If nonempty, the token to pass to the next request's ListCatalogItemRequest.page_token.",
  ),
}).describe('Response message for ListCatalogItems method.')

export type GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponse =
  typeof GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema.infer

export const GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema = type({
  'catalogs?': type(GoogleCloudRecommendationengineV1beta1CatalogSchema)
    .array()
    .describe("Output only. All the customer's catalogs."),
  'nextPageToken?': type('string').describe(
    'Pagination token, if not returned indicates the last page.',
  ),
}).describe('Response for ListCatalogs method.')

export type GoogleCloudRecommendationengineV1beta1ListCatalogsResponse =
  typeof GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema.infer

export const GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema =
  type({
    'nextPageToken?': type('string').describe(
      "If empty, the list is complete. If nonempty, pass the token to the next request's `ListPredictionApiKeysRegistrationsRequest.pageToken`.",
    ),
    'predictionApiKeyRegistrations?': type(
      GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema,
    )
      .array()
      .describe('The list of registered API keys.'),
  }).describe('Response message for the `ListPredictionApiKeyRegistrations`.')

export type GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponse =
  typeof GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema.infer

export const GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    "If empty, the list is complete. If nonempty, the token to pass to the next request's ListUserEvents.page_token.",
  ),
  'userEvents?': type(GoogleCloudRecommendationengineV1beta1UserEventSchema)
    .array()
    .describe('The user events.'),
}).describe('Response message for ListUserEvents method.')

export type GoogleCloudRecommendationengineV1beta1ListUserEventsResponse =
  typeof GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema.infer

export const GoogleCloudRecommendationengineV1beta1PredictRequestSchema = type({
  'dryRun?': type('boolean').describe(
    'Optional. Use dryRun mode for this prediction query. If set to true, a fake model will be used that returns arbitrary catalog items. Note that the dryRun mode should only be used for testing the API, or if the model is not ready.',
  ),
  'filter?': type('string').describe(
    'Optional. Filter for restricting prediction results. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to items that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-"tagA"` is also supported and is equivalent to `NOT "tagA"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1 KiB. * filterOutOfStockItems. Restricts predictions to items that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=("Red" OR "Blue") tag="New-Arrival" tag=(NOT "promotional") * filterOutOfStockItems tag=(-"promotional") * filterOutOfStockItems If your filter blocks all prediction results, nothing will be returned. If you want generic (unfiltered) popular items to be returned instead, set `strictFiltering` to false in `PredictRequest.params`.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels for the predict request. * Label keys can contain lowercase letters, digits and hyphens, must start with a letter, and must end with a letter or digit. * Non-zero label values can contain lowercase letters, digits and hyphens, must start with a letter, and must end with a letter or digit. * No more than 64 labels can be associated with a given request. See https://goo.gl/xmQnxf for more information on and examples of labels.',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Maximum number of results to return per page. Set this property to the number of prediction results required. If zero, the service will choose a reasonable default.',
  ),
  'pageToken?': type('string').describe('Optional. The previous PredictResponse.next_page_token.'),
  'params?': type({ '[string]': 'unknown' }).describe(
    "Optional. Additional domain specific parameters for the predictions. Allowed values: * `returnCatalogItem`: Boolean. If set to true, the associated catalogItem object will be returned in the `PredictResponse.PredictionResult.itemMetadata` object in the method response. * `returnItemScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned item will be set in the `metadata` field in the prediction response. The given 'score' indicates the probability of an item being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular items instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request level control and adjust prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request level control and adjust prediction results based on product category.",
  ),
  'userEvent?': GoogleCloudRecommendationengineV1beta1UserEventSchema.describe(
    "Required. Context about the user, what they are looking at and what action they took to trigger the predict request. Note that this user event detail won't be ingested to userEvent logs. Thus, a separate userEvent write request is required for event logging. Don't set UserInfo.visitor_id or UserInfo.user_id to the same fixed ID for different users. If you are trying to receive non-personalized recommendations (not recommended; this can negatively impact model performance), instead set UserInfo.visitor_id to a random unique ID and leave UserInfo.user_id unset.",
  ),
}).describe(
  'Request message for Predict method. Full resource name of the format: `{name=projects/*/locations/global/catalogs/default_catalog/eventStores/default_event_store/placements/*}` The id of the recommendation engine placement. This id is used to identify the set of models that will be used to make the prediction. We currently support three placements with the following IDs by default: // * `shopping_cart`: Predicts items frequently bought together with one or more catalog items in the same shopping session. Commonly displayed after `add-to-cart` event, on product detail pages, or on the shopping cart page. * `home_page`: Predicts the next product that a user will most likely engage with or purchase based on the shopping or viewing history of the specified `userId` or `visitorId`. For example - Recommendations for you. * `product_detail`: Predicts the next product that a user will most likely engage with or purchase. The prediction is based on the shopping or viewing history of the specified `userId` or `visitorId` and its relevance to a specified `CatalogItem`. Typically used on product detail pages. For example - More items like this. * `recently_viewed_default`: Returns up to 75 items recently viewed by the specified `userId` or `visitorId`, most recent ones first. Returns nothing if neither of them has viewed any items yet. For example - Recently viewed. The full list of available placements can be seen at https://console.cloud.google.com/recommendation/catalogs/default_catalog/placements',
)

export type GoogleCloudRecommendationengineV1beta1PredictRequest =
  typeof GoogleCloudRecommendationengineV1beta1PredictRequestSchema.infer

export const GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema = type({
  'id?': type('string').describe('ID of the recommended catalog item'),
  'itemMetadata?': type({ '[string]': 'unknown' }).describe(
    'Additional item metadata / annotations. Possible values: * `catalogItem`: JSON representation of the catalogItem. Will be set if `returnCatalogItem` is set to true in `PredictRequest.params`. * `score`: Prediction score in double value. Will be set if `returnItemScore` is set to true in `PredictRequest.params`.',
  ),
}).describe('PredictionResult represents the recommendation prediction results.')

export type GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResult =
  typeof GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema.infer

export const GoogleCloudRecommendationengineV1beta1PredictResponseSchema = type({
  'dryRun?': type('boolean').describe('True if the dryRun property was set in the request.'),
  'itemsMissingInCatalog?': type('string[]').describe(
    'IDs of items in the request that were missing from the catalog.',
  ),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    'Additional domain specific prediction response metadata.',
  ),
  'nextPageToken?': type('string').describe(
    "If empty, the list is complete. If nonempty, the token to pass to the next request's PredictRequest.page_token.",
  ),
  'recommendationToken?': type('string').describe(
    'A unique recommendation token. This should be included in the user event logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
  ),
  'results?': type(GoogleCloudRecommendationengineV1beta1PredictResponsePredictionResultSchema)
    .array()
    .describe(
      'A list of recommended items. The order represents the ranking (from the most relevant item to the least).',
    ),
}).describe('Response message for predict method.')

export type GoogleCloudRecommendationengineV1beta1PredictResponse =
  typeof GoogleCloudRecommendationengineV1beta1PredictResponseSchema.infer

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadataSchema = type({
  'createTime?': type('string').describe('Operation create time.'),
  'operationName?': type('string').describe('The ID of the request / operation.'),
}).describe(
  'Metadata related to the progress of the PurgeUserEvents operation. This will be returned by the google.longrunning.Operation.metadata field.',
)

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadata =
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsMetadataSchema.infer

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema = type({
  'filter?': type('string').describe(
    'Required. The filter string to specify the events to be deleted. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: UserEvent.eventType field of type string. * `eventTime`: in ISO 8601 "zulu" format. * `visitorId`: field of type string. Specifying this will delete all events associated with a visitor. * `userId`: field of type string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > "2012-04-23T18:25:43.511Z" eventTime < "2012-04-23T18:30:43.511Z"` * Deleting specific eventType in time range: `eventTime > "2012-04-23T18:25:43.511Z" eventType = "detail-page-view"` * Deleting all events for a specific visitor: `visitorId = "visitor1024"` The filtering fields are assumed to have an implicit AND.',
  ),
  'force?': type('boolean').describe(
    'Optional. The default value is false. Override this flag to true to actually perform the purge. If the field is not set to true, a sampling of events to be deleted will be returned.',
  ),
}).describe('Request message for PurgeUserEvents method.')

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequest =
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema.infer

export const GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponseSchema = type({
  'purgedEventsCount?': type('string').describe(
    'The total count of events purged as a result of the operation.',
  ),
  'userEventsSample?': type(GoogleCloudRecommendationengineV1beta1UserEventSchema)
    .array()
    .describe(
      'A sampling of events deleted (or will be deleted) depending on the `force` property in the request. Max of 500 items will be returned.',
    ),
}).describe(
  'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
)

export type GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponse =
  typeof GoogleCloudRecommendationengineV1beta1PurgeUserEventsResponseSchema.infer

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadataSchema = type(
  {},
).describe('Metadata for RejoinUserEvents method.')

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadata =
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsMetadataSchema.infer

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema = type({
  'userEventRejoinScope?': type(
    "'USER_EVENT_REJOIN_SCOPE_UNSPECIFIED' | 'JOINED_EVENTS' | 'UNJOINED_EVENTS'",
  ).describe(
    'Required. The type of the catalog rejoin to define the scope and range of the user events to be rejoined with catalog items.',
  ),
}).describe('Request message for CatalogRejoin method.')

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequest =
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema.infer

export const GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponseSchema = type({
  'rejoinedUserEventsCount?': type('string').describe(
    'Number of user events that were joined with latest catalog items.',
  ),
}).describe('Response message for RejoinUserEvents method.')

export type GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponse =
  typeof GoogleCloudRecommendationengineV1beta1RejoinUserEventsResponseSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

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
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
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
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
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
  json: { '~standard': GoogleCloudRecommendationengineV1beta1CatalogItemSchema['~standard'] },
  response: { '~standard': GoogleCloudRecommendationengineV1beta1CatalogItemSchema['~standard'] },
})

export const getV1beta1NameOperationsHandler = defineHandler({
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const postV1beta1NamePredictHandler = defineHandler({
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
  json: { '~standard': GoogleCloudRecommendationengineV1beta1PredictRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudRecommendationengineV1beta1PredictResponseSchema['~standard'],
  },
})

export const getV1beta1ParentCatalogItemsHandler = defineHandler({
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema['~standard'],
  },
})

export const postV1beta1ParentCatalogItemsHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': GoogleCloudRecommendationengineV1beta1CatalogItemSchema['~standard'] },
  response: { '~standard': GoogleCloudRecommendationengineV1beta1CatalogItemSchema['~standard'] },
})

export const postV1beta1ParentCatalogItemsImportHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1beta1ParentCatalogsHandler = defineHandler({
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
  response: {
    '~standard': GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema['~standard'],
  },
})

export const getV1beta1ParentPredictionApiKeyRegistrationsHandler = defineHandler({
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
  response: {
    '~standard':
      GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema[
        '~standard'
      ],
  },
})

export const postV1beta1ParentPredictionApiKeyRegistrationsHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard':
      GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema[
        '~standard'
      ],
  },
  response: {
    '~standard':
      GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema['~standard'],
  },
})

export const getV1beta1ParentUserEventsHandler = defineHandler({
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema['~standard'],
  },
})

export const getV1beta1ParentUserEventsCollectHandler = defineHandler({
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
      'ets?': 'string',
      'uri?': 'string',
      'userEvent?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleApiHttpBodySchema['~standard'] },
})

export const postV1beta1ParentUserEventsImportHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1beta1ParentUserEventsPurgeHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1beta1ParentUserEventsRejoinHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1beta1ParentUserEventsWriteHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': GoogleCloudRecommendationengineV1beta1UserEventSchema['~standard'] },
  response: { '~standard': GoogleCloudRecommendationengineV1beta1UserEventSchema['~standard'] },
})
