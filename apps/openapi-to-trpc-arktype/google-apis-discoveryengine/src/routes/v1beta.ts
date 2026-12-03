import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleApiHttpBodySchema,
  GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema,
  GoogleCloudDiscoveryengineV1betaCompletionInfoSchema,
  GoogleCloudDiscoveryengineV1betaCustomAttributeSchema,
  GoogleCloudDiscoveryengineV1betaDocumentInfoSchema,
  GoogleCloudDiscoveryengineV1betaDocumentSchema,
  GoogleCloudDiscoveryengineV1betaGcsSourceSchema,
  GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema,
  GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema,
  GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema,
  GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema,
  GoogleCloudDiscoveryengineV1betaMediaInfoSchema,
  GoogleCloudDiscoveryengineV1betaPageInfoSchema,
  GoogleCloudDiscoveryengineV1betaPanelInfoSchema,
  GoogleCloudDiscoveryengineV1betaRecommendResponseSchema,
  GoogleCloudDiscoveryengineV1betaSearchInfoSchema,
  GoogleCloudDiscoveryengineV1betaTransactionInfoSchema,
  GoogleCloudDiscoveryengineV1betaUserEventSchema,
  GoogleCloudDiscoveryengineV1betaUserInfoSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  getV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'allowMissing?': 'boolean',
        'id?': type('string').describe(
          'Immutable. The identifier of the document. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
        ),
        'jsonData?': type('string').describe(
          'The JSON string representation of the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
        ),
        'parentDocumentId?': type('string').describe(
          'The identifier of the parent document. Currently supports at most two level document hierarchy. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
        ),
        'schemaId?': type('string').describe(
          'The identifier of the schema located in the same data store.',
        ),
        'structData?': type({
          '[string]': type('unknown').describe('Properties of the object.'),
        }).describe(
          'The structured JSON data for the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
        ),
      }),
    )
    .output(GoogleCloudDiscoveryengineV1betaDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaNameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentDocuments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentDocuments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'documentId?': 'string',
        'id?': type('string').describe(
          'Immutable. The identifier of the document. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
        ),
        'jsonData?': type('string').describe(
          'The JSON string representation of the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
        ),
        'name?': type('string').describe(
          'Immutable. The full resource name of the document. Format: `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/branches/{branch}/documents/{document_id}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
        ),
        'parentDocumentId?': type('string').describe(
          'The identifier of the parent document. Currently supports at most two level document hierarchy. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
        ),
        'schemaId?': type('string').describe(
          'The identifier of the schema located in the same data store.',
        ),
        'structData?': type({
          '[string]': type('unknown').describe('Properties of the object.'),
        }).describe(
          'The structured JSON data for the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
        ),
      }),
    )
    .output(GoogleCloudDiscoveryengineV1betaDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentDocumentsImport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'bigquerySource?':
          GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema.describe('BigQuery input source.'),
        'errorConfig?': GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema.describe(
          'The desired location of errors incurred during the Import.',
        ),
        'gcsSource?': GoogleCloudDiscoveryengineV1betaGcsSourceSchema.describe(
          'Cloud Storage location for the input content.',
        ),
        'inlineSource?':
          GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema.describe(
            'The Inline source for the input content for documents.',
          ),
        'reconciliationMode?': type(
          "'RECONCILIATION_MODE_UNSPECIFIED' | 'INCREMENTAL' | 'FULL'",
        ).describe(
          'The mode of reconciliation between existing documents and the documents to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentUserEventsCollect: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'ets?': 'string',
        'uri?': 'string',
        'userEvent?': 'string',
      }),
    )
    .output(GoogleApiHttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentUserEventsImport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'bigquerySource?': GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema.describe(
          'Required. BigQuery input source.',
        ),
        'errorConfig?': GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema.describe(
          'The desired location of errors incurred during the Import. Cannot be set for inline user event imports.',
        ),
        'gcsSource?': GoogleCloudDiscoveryengineV1betaGcsSourceSchema.describe(
          'Required. Cloud Storage location for the input content.',
        ),
        'inlineSource?':
          GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema.describe(
            'Required. The Inline source for the input content for UserEvents.',
          ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentUserEventsWrite: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'attributes?': type({
          '[string]': GoogleCloudDiscoveryengineV1betaCustomAttributeSchema,
        }).describe(
          'Extra user event features to include in the recommendation model. These attributes must NOT contain data that needs to be parsed or processed further, e.g. JSON or other encodings. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Discovery Engine API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
        ),
        'attributionToken?': type('string').describe(
          "Token to attribute an API response to user action(s) to trigger the event. Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be one of: * PredictResponse.attribution_token for events that are the result of PredictionService.Predict. * SearchResponse.attribution_token for events that are the result of SearchService.Search. * CompleteQueryResponse.attribution_token for events that are the result of SearchService.CompleteQuery. This token enables us to accurately attribute page view or conversion completion back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
        ),
        'completionInfo?': GoogleCloudDiscoveryengineV1betaCompletionInfoSchema.describe(
          'CompleteQuery API details related to the event. This field should be set for `search` event when autocomplete function is enabled and the user clicks a suggestion for search.',
        ),
        'directUserRequest?': type('boolean').describe(
          'Should set to true if the request is made directly from the end user, in which case the UserEvent.user_info.user_agent can be populated from the HTTP request. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events). This should not be set when using the JavaScript tag in UserEventService.CollectUserEvent.',
        ),
        'documents?': type(GoogleCloudDiscoveryengineV1betaDocumentInfoSchema)
          .array()
          .describe(
            'List of Documents associated with this user event. This field is optional except for the following event types: * `view-item` * `add-to-cart` * `purchase` * `media-play` * `media-complete` In a `search` event, this field represents the documents returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different UserEvent.documents is desired.',
          ),
        'eventTime?': type('string').describe(
          'Only required for UserEventService.ImportUserEvents method. Timestamp of when the user event happened.',
        ),
        'eventType?': type('string').describe(
          'Required. User event type. Allowed values are: Generic values: * `search`: Search for Documents. * `view-item`: Detailed page view of a Document. * `view-item-list`: View of a panel or ordered list of Documents. * `view-home-page`: View of the home page. * `view-category-page`: View of a category page, e.g. Home > Men > Jeans Retail-related values: * `add-to-cart`: Add an item(s) to cart, e.g. in Retail online shopping * `purchase`: Purchase an item(s) Media-related values: * `media-play`: Start/resume watching a video, playing a song, etc. * `media-complete`: Finished or stopped midway through a video, song, etc.',
        ),
        'filter?': type('string').describe(
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the documents being filtered. One example is for `search` events, the associated SearchService.SearchRequest may contain a filter expression in SearchService.SearchRequest.filter conforming to https://google.aip.dev/160#filtering. Similarly, for `view-item-list` events that are generated from a PredictionService.PredictRequest, this field may be populated directly from PredictionService.PredictRequest.filter conforming to https://google.aip.dev/160#filtering. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
        'mediaInfo?':
          GoogleCloudDiscoveryengineV1betaMediaInfoSchema.describe('Media-specific info.'),
        'pageInfo?': GoogleCloudDiscoveryengineV1betaPageInfoSchema.describe(
          'Page metadata such as categories and other critical information for certain event types such as `view-category-page`.',
        ),
        'panel?': GoogleCloudDiscoveryengineV1betaPanelInfoSchema.describe(
          'Panel metadata associated with this user event.',
        ),
        'promotionIds?': type('string[]').describe(
          'The promotion IDs if this is an event associated with promotions. Currently, this field is restricted to at most one ID.',
        ),
        'searchInfo?': GoogleCloudDiscoveryengineV1betaSearchInfoSchema.describe(
          'Search API details related to the event. This field should be set for `search` event.',
        ),
        'sessionId?': type('string').describe(
          'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the session_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add UserEvent.user_pseudo_id as prefix.',
        ),
        'tagIds?': type('string[]').describe(
          'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups on the customer end.',
        ),
        'transactionInfo?': GoogleCloudDiscoveryengineV1betaTransactionInfoSchema.describe(
          'The transaction metadata (if any) associated with this user event.',
        ),
        'userInfo?': GoogleCloudDiscoveryengineV1betaUserInfoSchema.describe(
          'Information about the end user.',
        ),
        'userPseudoId?': type('string').describe(
          'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Do not set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.',
        ),
      }),
    )
    .output(GoogleCloudDiscoveryengineV1betaUserEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaServingConfigRecommend: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        servingConfig: 'string',
        'filter?': type('string').describe(
          'Filter for restricting recommendation results with a length limit of 5,000 characters. Currently, only filter expressions on the `filter_tags` attribute is supported. Examples: * (filter_tags: ANY("Red", "Blue") OR filter_tags: ANY("Hot", "Cold")) * (filter_tags: ANY("Red", "Blue")) AND NOT (filter_tags: ANY("Green")) If your filter blocks all results, the API will return generic (unfiltered) popular Documents. If you only want results strictly matching the filters, set `strictFiltering` to True in RecommendRequest.params to receive empty results instead. Note that the API will never return Documents with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices.',
        ),
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Maximum number of results to return. Set this property to the number of recommendation results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
        ),
        'params?': type({ '[string]': 'unknown' }).describe(
          "Additional domain specific parameters for the recommendations. Allowed values: * `returnDocument`: Boolean. If set to true, the associated Document object will be returned in RecommendResponse.results.document. * `returnScore`: Boolean. If set to true, the recommendation 'score' corresponding to each returned Document will be set in RecommendResponse.results.metadata. The given 'score' indicates the probability of a Document conversion given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular Documents instead of empty if your filter blocks all recommendation results. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of: * 'no-diversity' * 'low-diversity' * 'medium-diversity' * 'high-diversity' * 'auto-diversity' This gives request-level control and adjusts recommendation results based on Document category.",
        ),
        'userEvent?': GoogleCloudDiscoveryengineV1betaUserEventSchema.describe(
          "Required. Context about the user, what they are looking at and what action they took to trigger the Recommend request. Note that this user event detail won't be ingested to userEvent logs. Thus, a separate userEvent write request is required for event logging. Don't set UserEvent.user_pseudo_id or UserEvent.user_info.user_id to the same fixed ID for different users. If you are trying to receive non-personalized recommendations (not recommended; this can negatively impact model performance), instead set UserEvent.user_pseudo_id to a random unique ID and leave UserEvent.user_info.user_id unset.",
        ),
        'userLabels?': type({ '[string]': 'string' }).describe(
          'The user labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
        ),
        'validateOnly?': type('boolean').describe(
          'Use validate only mode for this recommendation query. If set to true, a fake model will be used that returns arbitrary Document IDs. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
        ),
      }),
    )
    .output(GoogleCloudDiscoveryengineV1betaRecommendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
