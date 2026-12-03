import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const CorpusKeySemanticsSchema = type("'DEFAULT' | 'QUERY' | 'RESPONSE'").describe(
  'Semantics controls the interpretation of the query string by the\nserver, and can be used to override the default semantics assigned\nin the corpus definition.\n\n\n\n\n - DEFAULT: Use corpus-assigned semantics.  This is the most common setting.\n - QUERY: Use query semantics.  This is also common.\n - RESPONSE: Use response semantics.  Usage of this is rare.',
)

export type CorpusKeySemantics = typeof CorpusKeySemanticsSchema.infer

export const QueryRequestRerankingConfigSchema = type({
  'rerankerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Configuration options to apply to the reranking.')

export type QueryRequestRerankingConfig = typeof QueryRequestRerankingConfigSchema.infer

export const AdminDimensionSchema = type({
  'description?': type('string').describe('A description for the custom dimension.'),
  'indexingDefault?': type('number').describe(
    'The default value to give to documents for this custom dimension.',
  ),
  'name?': type('string').describe(
    'The name of the custom dimension.  The maximum length of the name is\n8 characters.',
  ),
  'servingDefault?': type('number').describe(
    'The default weight to give this dimension when running queries. A value of\n0.0, for example, gives it no weight at all.',
  ),
}).describe(
  'A custom dimension is additional numeric metadata that you want to affect\nVectara\'s scoring.  For example, these could be "number of stars" ratings,\nor other business metrics like a product\'s margins that you want to use\nto boost where a result is in the list.',
)

export type AdminDimension = typeof AdminDimensionSchema.infer

export const AdminFilterAttributeLevelSchema = type(
  "'FILTER_ATTRIBUTE_LEVEL__UNDEFINED' | 'FILTER_ATTRIBUTE_LEVEL__DOCUMENT' | 'FILTER_ATTRIBUTE_LEVEL__DOCUMENT_PART'",
)

export type AdminFilterAttributeLevel = typeof AdminFilterAttributeLevelSchema.infer

export const AdminFilterAttributeTypeSchema = type(
  "'FILTER_ATTRIBUTE_TYPE__UNDEFINED' | 'FILTER_ATTRIBUTE_TYPE__INTEGER' | 'FILTER_ATTRIBUTE_TYPE__INTEGER_LIST' | 'FILTER_ATTRIBUTE_TYPE__REAL' | 'FILTER_ATTRIBUTE_TYPE__REAL_LIST' | 'FILTER_ATTRIBUTE_TYPE__TEXT' | 'FILTER_ATTRIBUTE_TYPE__TEXT_LIST'",
)

export type AdminFilterAttributeType = typeof AdminFilterAttributeTypeSchema.infer

export const AdminFilterAttributeSchema = type({
  'description?': type('string').describe('An optional description.'),
  'indexed?': type('boolean').describe('Whether the field is indexed for maximum query speed.'),
  'level?': AdminFilterAttributeLevelSchema,
  'name?': type('string').describe('Name of the field, as seen in metadata.'),
  'type?': AdminFilterAttributeTypeSchema,
}).describe('Defines metadata fields that can be used in predicate queries.')

export type AdminFilterAttribute = typeof AdminFilterAttributeSchema.infer

export const AdminCorpusSchema = type({
  'customDimensions?': type(AdminDimensionSchema).array(),
  'description?': type('string').describe('A description for the corpus.'),
  'dtProvision?': type('string').describe('The time at which the corpus was provisioned.'),
  'enabled?': type('boolean').describe('Whether the corpus is enabled for use or not.'),
  'encoderId?': type('string').describe(
    'This is an advanced setting for changing the underlying model type.  The\ndefault value is "1", which is Vectara\'s high-performing global model.\nUnderlying models may be swapped for some paying customers by contacting\nour support team.',
  ),
  'encrypted?': type('boolean').describe('Encryption is on by default and cannot be turned off.'),
  'filterAttributes?': type(AdminFilterAttributeSchema).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Corpus ID.'),
  'metadataMaxBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An optional maximum size of the metadata that each document can contain.'),
  'name?': type('string').describe('The name of the corpus.'),
  'swapIenc?': type('boolean').describe(
    'The default query encoder is designed for normal question-answering types\nof queries when the text contains the answer.  Swapping the index encoder\nis generally rare, but can be used to help directly match questions to\nquestions.  This can be useful if you have a FAQ dataset and you want to\ndirectly match the user question to the question in the FAQ.',
  ),
  'swapQenc?': 'boolean',
  'textless?': type('boolean').describe(
    'When a corpus is "textless", Vectara does not store the original text.\nInstead, Vectara converts the text to vectors and only retains metadata.',
  ),
})

export type AdminCorpus = typeof AdminCorpusSchema.infer

export const AdminCreateCorpusRequestSchema = type({ 'corpus?': AdminCorpusSchema })

export type AdminCreateCorpusRequest = typeof AdminCreateCorpusRequestSchema.infer

export const VectaraStatusCodeSchema = type.enumerated(
  'OK',
  'FAILURE',
  'UNKNOWN',
  'INVALID_ARGUMENT',
  'DEADLINE_EXCEEDED',
  'ALREADY_EXISTS',
  'PERMISSION_DENIED',
  'RESOURCE_EXHAUSTED',
  'FAILED_PRECONDITION',
  'ABORTED',
  'OUT_OF_RANGE',
  'UNIMPLEMENTED',
  'INTERNAL',
  'UNAVAILABLE',
  'DATA_LOSS',
  'UNAUTHENTICATED',
  'BAD_REQUEST',
  'UNAUTHORIZED',
  'FORBIDDEN',
  'NOT_FOUND',
  'METHOD_NOT_ALLOWED',
  'CONFLICT',
  'UNSUPPORTED_MEDIA_TYPE',
  'TOO_MANY_REQUESTS',
  'INTERNAL_SERVER_ERROR',
  'NOT_IMPLEMENTED',
  'SERVICE_UNAVAILABLE',
  'INSUFFICIENT_STORAGE',
  'UNPARSEABLE_RESPONSE',
  'DISABLED_CUSTOMER',
  'INVALID_CUSTOMER_ID',
  'DISABLED_CORPUS',
  'INVALID_CORPUS_ID',
  'DISABLED_API_KEY',
  'EXPIRED_API_KEY',
  'INVALID_API_KEY',
  'CMK_INACCESSIBLE',
  'QRY__DISABLED_CORPUS',
  'QRY__DOCUMENT_DB_FAILURE',
  'QRY__ENCODER_FAILURE',
  'QRY__INTERRUPTED',
  'QRY__INVALID_CORPUS',
  'QRY__INVALID_START',
  'QRY__INVALID_NUM_RESULTS',
  'QRY__INVALID_CONTEXT',
  'QRY__MISSING_QUERY',
  'QRY__MISSING_CORPUS',
  'QRY__TIMEOUT',
  'QRY__TOO_MANY_CORPORA',
  'QRY__TOO_MANY_QUERIES',
  'QRY__VECTOR_INDEX_FAILURE',
  'QRY__INVALID_DIMENSION',
  'QRY__INVALID_CLIENTKEY',
  'QRY__DECRYPTION_FAILURE',
  'QRY__INVALID_RERANKER',
  'QRY__PARTIAL_RERANK',
  'QRY__RERANK_FAILURE',
  'QRY__TOO_MANY_RESULT_ROWS',
  'QRY__PARTIAL_RETRIEVAL',
  'CX_SPECS__INVALID_JSON',
  'CX_SPECS__UNREGISTERED_TYPE',
  'CX_SPECS__MISSING_SPEC',
  'CX_SPECS__MISSING_TYPE',
  'CX_SPECS__UNPARSEABLE_SPEC',
  'ADM__INVALID_CUSTOMER_ID',
  'ADM__INVALID_CORPUS_ID',
  'ADM__INVALID_ENCODER_ID',
  'ADM__INVALID_ROLE_ID',
  'ADM__ROLE_ALREADY_EXISTS',
  'ADM__ONLY_ONE_OWNER_SUPPORTED',
  'ADM__INVALID_PERMISSION',
  'ADM__ROLECREATION_FAILURE',
  'ADM__USER_EMAIL_NOT_AVAIALBLE',
  'ADM__USERNAME_NOT_AVAILABLE',
  'ADM__SIGNUP_MISSING_NAME',
  'ADM__SIGNUP_MISSING_ORG',
  'ADM__SIGNUP_MISSING_EMAIL',
  'ADM__SIGNUP_MISSING_PAYMENT',
  'ADM__SIGNUP_MISSING_PLAN',
  'ADM__SIGNUP_MISSING_PASSWORD',
  'ADM__SIGNUP_INVALID_NAME',
  'ADM__SIGNUP_INVALID_ORG',
  'ADM__SIGNUP_INVALID_EMAIL',
  'ADM__SIGNUP_INVALID_PAYMENT',
  'ADM__SIGNUP_INVALID_PLAN',
  'ADM__SIGNUP_INVALID_PASSWORD',
  'ADM__SIGNUP_INVALID_ACCOUNT_ALIAS',
  'ADM__SIGNUP_INVALID_EMAIL_VALIDATION_CODE',
  'ADM__SIGNUP_MISSING_COUNTRY_CODE',
  'ADM__SIGNUP_ROOT_EMAIL_NOT_AVAILABLE',
  'ADM__CUST_MARK_DELETE_FAILED',
  'ADM__CUST_FAISS_DEALLOC_FAILED',
  'ADM__CORPUS_LIMIT_REACHED',
  'ADM__STRIPE_CARD_DECLINED',
  'ADM__STRIPE_PROCESSING_ERROR',
  'ADM__EMAIL_VALIDATION_REQUEST_NOT_FOUND',
  'ADM__EMAIL_NOT_VALIDATED',
  'ADM__CHANGE_PLAN__NO_CURRENT_PLAN',
  'ADM__CHANGE_PLAN__REQUIRES_MANUAL_CHANGE',
  'ADM__CHANGE_PLAN__INVALID_PLAN_ID',
  'ADM__CHANGE_PLAN__NO_PAYMENT_SOURCE',
  'ADM__CHANGE_PLAN__INVALID_EFFECTIVE_DATE',
  'ADM__CHANGE_PLAN__CONFLICTING_CHANGE',
  'SCM__MISCONFIGURED_CONNECTION',
  'STATS_DB_READ_FAILURE',
  'VDB__TEXT_READ_FAILURE',
  'REBUILD__LOW_RECALL',
  'REBUILD__INDEX_UPLOAD_FAILURE',
  'REBUILD__UPDATE_JOURNAL_FAILURE',
  'REBUILD__UPDATE_FAISSPARAMS_FAILURE',
  'REBUILD__NO_DATA',
  'REBUILD__EVALUATION',
  'IDX__TRANSIENT_PARTIAL_DELETION_FAILURE',
  'IDX__PERMANENT_PARTIAL_DELETION_FAILURE',
)

export type VectaraStatusCode = typeof VectaraStatusCodeSchema.infer

export const ComvectaraStatusSchema = type({
  'code?': VectaraStatusCodeSchema,
  'statusDetail?': 'string',
})

export type ComvectaraStatus = typeof ComvectaraStatusSchema.infer

export const AdminCreateCorpusResponseSchema = type({
  'corpusId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Corpus ID that was created.'),
  'status?': ComvectaraStatusSchema,
})

export type AdminCreateCorpusResponse = typeof AdminCreateCorpusResponseSchema.infer

export const AdminDeleteCorpusRequestSchema = type({
  'corpusId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Corpus ID to be deleted.'),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Customer ID that contains the corpus to be deleted.'),
})

export type AdminDeleteCorpusRequest = typeof AdminDeleteCorpusRequestSchema.infer

export const AdminDeleteCorpusResponseSchema = type({ 'status?': ComvectaraStatusSchema })

export type AdminDeleteCorpusResponse = typeof AdminDeleteCorpusResponseSchema.infer

export const AdminListCorporaRequestSchema = type({
  'filter?': type('string').describe('A regex to match corpora against.'),
  'numResults?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum results to return.'),
  'pageKey?': type('string').describe(
    'A key that is passed in to retrieve a specific page of results.',
  ),
})

export type AdminListCorporaRequest = typeof AdminListCorporaRequestSchema.infer

export const AdminListCorporaResponseSchema = type({
  'corpus?': type(AdminCorpusSchema).array(),
  'pageKey?': type('string').describe(
    'A key that is passed into a subsequent result in order to\nretrieve the next page of results.',
  ),
  'status?': ComvectaraStatusSchema,
})

export type AdminListCorporaResponse = typeof AdminListCorporaResponseSchema.infer

export const AdminResetCorpusRequestSchema = type({
  'corpusId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Corpus ID to be reset.'),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Customer ID that contains the corpus to be reset.'),
})

export type AdminResetCorpusRequest = typeof AdminResetCorpusRequestSchema.infer

export const AdminResetCorpusResponseSchema = type({ 'status?': ComvectaraStatusSchema })

export type AdminResetCorpusResponse = typeof AdminResetCorpusResponseSchema.infer

export const ProtobufAnySchema = type({
  'typeUrl?': type('string').describe(
    'A URL/resource name that uniquely identifies the type of the serialized\nprotocol buffer message. This string must contain at least\none "/" character. The last segment of the URL\'s path must represent\nthe fully qualified name of the type (as in\n`path/google.protobuf.Duration`). The name should be in a canonical form\n(e.g., leading "." is not accepted).\n\nIn practice, teams usually precompile into the binary all types that they\nexpect it to use in the context of Any. However, for URLs which use the\nscheme `http`, `https`, or no scheme, one can optionally set up a type\nserver that maps type URLs to message definitions as follows:\n\n* If no scheme is provided, `https` is assumed.\n* An HTTP GET on the URL must yield a [google.protobuf.Type][]\n\n\n\n  value in binary format, or produce an error.\n* Applications are allowed to cache lookup results based on the\n\n\n\n  URL, or have them precompiled into a binary to avoid any\n  lookup. Therefore, binary compatibility needs to be preserved\n  on changes to types. (Use versioned type names to manage\n  breaking changes.)\n\nNote: this functionality is not currently available in the official\nprotobuf release, and it is not used for type URLs beginning with\ntype.googleapis.com.\n\nSchemes other than `http`, `https` (or the empty scheme) might be\nused with implementation specific semantics.',
  ),
  'value?': type('string').describe(
    'Must be a valid serialized protocol buffer of the above specified type.',
  ),
}).describe(
  '`Any` contains an arbitrary serialized protocol buffer message along with a\nURL that describes the type of the serialized message.\n\nProtobuf library provides support to pack/unpack Any values in the form\nof utility functions or additional generated methods of the Any type.\n\nExample 1: Pack and unpack a message in C++.\n\n\n\n\n    Foo foo = ...;\n    Any any;\n    any.PackFrom(foo);\n    ...\n    if (any.UnpackTo(&foo)) {\n      ...\n    }\n\nExample 2: Pack and unpack a message in Java.\n\n\n\n\n    Foo foo = ...;\n    Any any = Any.pack(foo);\n    ...\n    if (any.is(Foo.class)) {\n      foo = any.unpack(Foo.class);\n    }\n\nExample 3: Pack and unpack a message in Python.\n\n\n\n\n    foo = Foo(...)\n    any = Any()\n    any.Pack(foo)\n    ...\n    if any.Is(Foo.DESCRIPTOR):\n      any.Unpack(foo)\n      ...\n\nExample 4: Pack and unpack a message in Go\n\n\n\n\n     foo := &pb.Foo{...}\n     any, err := anypb.New(foo)\n     if err != nil {\n       ...\n     }\n     ...\n     foo := &pb.Foo{}\n     if err := any.UnmarshalTo(foo); err != nil {\n       ...\n     }\n\nThe pack methods provided by protobuf library will by default use\n\'type.googleapis.com/full.type.name\' as the type URL and the unpack\nmethods only use the fully qualified type name after the last \'/\'\nin the type URL, for example "foo.bar.com/x/y.z" will yield type\nname "y.z".\n\n\nJSON\n\nThe JSON representation of an `Any` value uses the regular\nrepresentation of the deserialized, embedded message, with an\nadditional field `@type` which contains the type URL. Example:\n\n\n\n\n    package google.profile;\n    message Person {\n      string first_name = 1;\n      string last_name = 2;\n    }\n\n    {\n      "@type": "type.googleapis.com/google.profile.Person",\n      "firstName": <string>,\n      "lastName": <string>\n    }\n\nIf the embedded message type is well-known and has a custom JSON\nrepresentation, that representation will be embedded adding a field\n`value` which holds the custom JSON in addition to the `@type`\nfield. Example (for message [google.protobuf.Duration][]):\n\n\n\n\n    {\n      "@type": "type.googleapis.com/google.protobuf.Duration",\n      "value": "1.212s"\n    }',
)

export type ProtobufAny = typeof ProtobufAnySchema.infer

export const GooglerpcStatusSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'details?': type(ProtobufAnySchema).array(),
  'message?': 'string',
})

export type GooglerpcStatus = typeof GooglerpcStatusSchema.infer

export const VectaraindexingCustomDimensionSchema = type({
  'name?': type('string').describe('The name of the dimension.'),
  'value?': type('number').describe('The value of the dimension.'),
}).describe(
  'The value of a custom dimension. A valid list of custom dimensions is defined ahead of time for a corpus.',
)

export type VectaraindexingCustomDimension = typeof VectaraindexingCustomDimensionSchema.infer

export const IndexingSectionSchema = scope({
  VectaraindexingCustomDimensionSchema: VectaraindexingCustomDimensionSchema,
  IndexingSectionSchema: [
    {
      'customDims?': [
        'VectaraindexingCustomDimensionSchema[]',
        '@',
        'A list of custom dimension values that are included in the generated\nrepresentation of all subsections (i.e. sections contains by this section).',
      ],
      'id?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Optionally, the unique ID of this section. If set, it will be returned as\nmetadata in query results.',
      ],
      'metadataJson?': [
        'string',
        '@',
        'Metadata about this section. This should be a json string. It is passed\nthrough the system, without being used at indexing time. It can be\nretrieved at query time.',
      ],
      'section?': ['IndexingSectionSchema[]', '@', 'A list of subsections.'],
      'text?': ['string', '@', 'The text of the section. This should never be empty.'],
      'title?': ['string', '@', 'Optionally, the title of the section. This may be empty.'],
    },
    '@',
    'A section within a structured document.',
  ],
}).export().IndexingSectionSchema

export type IndexingSection = typeof IndexingSectionSchema.infer

export const ServingAttributeSchema = type({ 'name?': 'string', 'value?': 'string' })

export type ServingAttribute = typeof ServingAttributeSchema.infer

export const VectaraservingCustomDimensionSchema = type({
  'name?': 'string',
  'weight?': 'number',
}).describe('Defined the weight of a custom dimension at query time.')

export type VectaraservingCustomDimension = typeof VectaraservingCustomDimensionSchema.infer

export const ServingCorpusKeySchema = type({
  'corpusId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Corpus ID.'),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Customer ID.'),
  'dim?': type(VectaraservingCustomDimensionSchema)
    .array()
    .describe('Weights on custom dimensions for the corpus.'),
  'metadataFilter?': 'string',
  'semantics?': CorpusKeySemanticsSchema,
})

export type ServingCorpusKey = typeof ServingCorpusKeySchema.infer

export const ServingQueryRequestSchema = type({
  'corpusKey?': type(ServingCorpusKeySchema).array(),
  'numResults?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of results to return.'),
  'query?': type('string').describe('The query text to use from the end user.'),
  'rerankingConfig?': QueryRequestRerankingConfigSchema,
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ServingQueryRequest = typeof ServingQueryRequestSchema.infer

export const ServingBatchQueryRequestSchema = type({
  'query?': type(ServingQueryRequestSchema).array(),
})

export type ServingBatchQueryRequest = typeof ServingBatchQueryRequestSchema.infer

export const ServingPerformanceMetricsSchema = type({
  'queryEncodeMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('How long it took to encode the query.'),
  'rerankMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('How long it took to rerank the results.'),
  'retrievalMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('How long it took to retrieve relevant results.'),
  'userdataRetrievalMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('How long it took to retrieve user data.'),
}).describe('Basic performance metrics that can be attached to a server response.')

export type ServingPerformanceMetrics = typeof ServingPerformanceMetricsSchema.infer

export const ServingResponseSetDocumentSchema = type({
  'id?': 'string',
  'metadata?': type(ServingAttributeSchema).array(),
})

export type ServingResponseSetDocument = typeof ServingResponseSetDocumentSchema.infer

export const ServingResponseSchema = type({
  'corpusKey?': ServingCorpusKeySchema,
  'documentIndex?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Use this ID to find the document in the ResponseSet.'),
  'metadata?': type(ServingAttributeSchema).array(),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The score used for ranking results.  The higher the score, the better the match.'),
  'text?': 'string',
})

export type ServingResponse = typeof ServingResponseSchema.infer

export const ServingResponseSetSchema = type({
  'document?': type(ServingResponseSetDocumentSchema).array(),
  'response?': type(ServingResponseSchema).array(),
  'status?': type(ComvectaraStatusSchema).array().describe('Potentially multiple warnings.'),
})

export type ServingResponseSet = typeof ServingResponseSetSchema.infer

export const ServingBatchQueryResponseSchema = type({
  'metrics?': ServingPerformanceMetricsSchema,
  'responseSet?': type(ServingResponseSetSchema).array(),
  'status?': type(ComvectaraStatusSchema).array(),
})

export type ServingBatchQueryResponse = typeof ServingBatchQueryResponseSchema.infer

export const VectaraDeleteDocumentRequestSchema = type({
  'corpusId?': type('string').describe('The Corpus ID that contains the document.'),
  'customerId?': type('string').describe('The Customer ID to issue the request for.'),
  'documentId?': type('string').describe('The Document ID to be deleted.'),
}).describe('Request to delete a document from an index.')

export type VectaraDeleteDocumentRequest = typeof VectaraDeleteDocumentRequestSchema.infer

export const VectaraDeleteDocumentResponseSchema = type({})

export type VectaraDeleteDocumentResponse = typeof VectaraDeleteDocumentResponseSchema.infer

export const VectaraindexingDocumentSchema = type({
  'customDims?': type(VectaraindexingCustomDimensionSchema)
    .array()
    .describe(
      'A list of custom dimension values that are included in the generated\nrepresentation of all sections.',
    ),
  'description?': type('string').describe('An optional description for the document.'),
  'documentId?': type('string').describe('Client assigned document ID to this document.'),
  'metadataJson?': type('string').describe(
    'Metadata about the document. This should be a json string, and it can be\nretrieved at query time.',
  ),
  'section?': type(IndexingSectionSchema)
    .array()
    .describe('The actual content of the document, structured as a repeating list\nof sections.'),
  'title?': type('string').describe('The title of the document.'),
}).describe('A document to index.')

export type VectaraindexingDocument = typeof VectaraindexingDocumentSchema.infer

export const VectaraIndexDocumentRequestSchema = type({
  'corpusId?': 'string',
  'customerId?': 'string',
  'document?': VectaraindexingDocumentSchema,
})

export type VectaraIndexDocumentRequest = typeof VectaraIndexDocumentRequestSchema.infer

export const VectaraStorageQuotaSchema = type({
  'numChars?': type('string').describe(
    'The number of chars from the document that consumed the storage quota.',
  ),
  'numMetadataChars?': type('string').describe(
    'The number of chars in the metadata of the document that consumed the\nstorage quota.',
  ),
})

export type VectaraStorageQuota = typeof VectaraStorageQuotaSchema.infer

export const VectaraIndexDocumentResponseSchema = type({
  'quotaConsumed?': VectaraStorageQuotaSchema,
  'status?': ComvectaraStatusSchema,
})

export type VectaraIndexDocumentResponse = typeof VectaraIndexDocumentResponseSchema.infer

export const CustomerIdentifierParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const OAuthSecurityScheme = {
  description: 'OAuth2 access to Vectara',
  flows: {
    clientCredentials: {
      scopes: {},
      tokenUrl:
        'https://vectara-prod-YOUR_VECTARA_CUSTOMER_ID.auth.us-west-2.amazoncognito.com/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const ServingBatchQueryRequestRequestBody = {
  content: { 'application/json': { schema: ServingBatchQueryRequestSchema } },
  required: true,
}

export const postV1CreateCorpusHandler = defineHandler({
  header: {
    '~standard': type({
      'customer-id': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AdminCreateCorpusRequestSchema['~standard'] },
  response: { '~standard': AdminCreateCorpusResponseSchema['~standard'] },
})

export const postV1DeleteCorpusHandler = defineHandler({
  header: {
    '~standard': type({
      'customer-id': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AdminDeleteCorpusRequestSchema['~standard'] },
  response: { '~standard': AdminDeleteCorpusResponseSchema['~standard'] },
})

export const postV1DeleteDocHandler = defineHandler({
  header: {
    '~standard': type({
      'customer-id': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': VectaraDeleteDocumentRequestSchema['~standard'] },
  response: { '~standard': VectaraDeleteDocumentResponseSchema['~standard'] },
})

export const postV1IndexHandler = defineHandler({
  header: {
    '~standard': type({
      'customer-id': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': VectaraIndexDocumentRequestSchema['~standard'] },
  response: { '~standard': VectaraIndexDocumentResponseSchema['~standard'] },
})

export const postV1ListCorporaHandler = defineHandler({
  header: {
    '~standard': type({
      'customer-id': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AdminListCorporaRequestSchema['~standard'] },
  response: { '~standard': AdminListCorporaResponseSchema['~standard'] },
})

export const postV1QueryHandler = defineHandler({
  header: {
    '~standard': type({
      'customer-id': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ServingBatchQueryRequestSchema['~standard'] },
  response: { '~standard': ServingBatchQueryResponseSchema['~standard'] },
})

export const postV1ResetCorpusHandler = defineHandler({
  header: {
    '~standard': type({
      'customer-id': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AdminResetCorpusRequestSchema['~standard'] },
  response: { '~standard': AdminResetCorpusResponseSchema['~standard'] },
})

export const postV1StreamQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'customer-id': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ServingBatchQueryRequestSchema['~standard'] },
  response: {
    '~standard': type({ 'error?': GooglerpcStatusSchema, 'result?': ServingResponseSetSchema })[
      '~standard'
    ],
  },
})

export const postV1UploadHandler = defineHandler({
  query: {
    '~standard': type({
      c: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      o: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'doc_metadata?': type('string').describe(
        'A JSON string of any additional metadata you want attached to the file.',
      ),
      'file?': type('File').describe('The file to be indexed into Vectara.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'response?': type({
        'quotaConsumed?': type({
          'numChars?': type('string').describe(
            'The number of characters Vectara indexed from the file uploaded.',
          ),
          'numMetadataChars?': type('string').describe(
            'The number of metadata characters Vectara indexed from the file uploaded.',
          ),
        }),
        'status?': type({}),
      }),
    })['~standard'],
  },
})
