import { t } from 'elysia'

export const CorpusKeySemanticsSchema = t.UnionEnum(['DEFAULT', 'QUERY', 'RESPONSE'], {
  description:
    'Semantics controls the interpretation of the query string by the\nserver, and can be used to override the default semantics assigned\nin the corpus definition.\n\n\n\n\n - DEFAULT: Use corpus-assigned semantics.  This is the most common setting.\n - QUERY: Use query semantics.  This is also common.\n - RESPONSE: Use response semantics.  Usage of this is rare.',
  default: 'DEFAULT',
})

export const QueryRequestRerankingConfigSchema = t.Object(
  {
    rerankerId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title:
          'Which reranking model to use if reranking.  Currently, the only ID\navailable is ID 272725717',
      }),
    ),
  },
  { description: 'Configuration options to apply to the reranking.' },
)

export const AdminDimensionSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'A description for the custom dimension.' })),
    indexingDefault: t.Optional(
      t.Number({
        format: 'double',
        description: 'The default value to give to documents for this custom dimension.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the custom dimension.  The maximum length of the name is\n8 characters.',
      }),
    ),
    servingDefault: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The default weight to give this dimension when running queries. A value of\n0.0, for example, gives it no weight at all.',
      }),
    ),
  },
  {
    description:
      'A custom dimension is additional numeric metadata that you want to affect\nVectara\'s scoring.  For example, these could be "number of stars" ratings,\nor other business metrics like a product\'s margins that you want to use\nto boost where a result is in the list.',
  },
)

export const AdminFilterAttributeLevelSchema = t.UnionEnum(
  [
    'FILTER_ATTRIBUTE_LEVEL__UNDEFINED',
    'FILTER_ATTRIBUTE_LEVEL__DOCUMENT',
    'FILTER_ATTRIBUTE_LEVEL__DOCUMENT_PART',
  ],
  {
    title:
      '- FILTER_ATTRIBUTE_LEVEL__DOCUMENT: Document-level attribute\n - FILTER_ATTRIBUTE_LEVEL__DOCUMENT_PART: Part-level attribute',
    default: 'FILTER_ATTRIBUTE_LEVEL__UNDEFINED',
  },
)

export const AdminFilterAttributeTypeSchema = t.UnionEnum(
  [
    'FILTER_ATTRIBUTE_TYPE__UNDEFINED',
    'FILTER_ATTRIBUTE_TYPE__INTEGER',
    'FILTER_ATTRIBUTE_TYPE__INTEGER_LIST',
    'FILTER_ATTRIBUTE_TYPE__REAL',
    'FILTER_ATTRIBUTE_TYPE__REAL_LIST',
    'FILTER_ATTRIBUTE_TYPE__TEXT',
    'FILTER_ATTRIBUTE_TYPE__TEXT_LIST',
  ],
  { default: 'FILTER_ATTRIBUTE_TYPE__UNDEFINED' },
)

export const AdminFilterAttributeSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'An optional description.' })),
    indexed: t.Optional(
      t.Boolean({ description: 'Whether the field is indexed for maximum query speed.' }),
    ),
    level: t.Optional(AdminFilterAttributeLevelSchema),
    name: t.Optional(t.String({ description: 'Name of the field, as seen in metadata.' })),
    type: t.Optional(AdminFilterAttributeTypeSchema),
  },
  { description: 'Defines metadata fields that can be used in predicate queries.' },
)

export const AdminCorpusSchema = t.Object({
  customDimensions: t.Optional(t.Array(AdminDimensionSchema)),
  description: t.Optional(t.String({ description: 'A description for the corpus.' })),
  dtProvision: t.Optional(
    t.String({ description: 'The time at which the corpus was provisioned.' }),
  ),
  enabled: t.Optional(t.Boolean({ description: 'Whether the corpus is enabled for use or not.' })),
  encoderId: t.Optional(
    t.String({
      description:
        'This is an advanced setting for changing the underlying model type.  The\ndefault value is "1", which is Vectara\'s high-performing global model.\nUnderlying models may be swapped for some paying customers by contacting\nour support team.',
    }),
  ),
  encrypted: t.Optional(
    t.Boolean({ description: 'Encryption is on by default and cannot be turned off.' }),
  ),
  filterAttributes: t.Optional(t.Array(AdminFilterAttributeSchema)),
  id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Corpus ID.' }),
  ),
  metadataMaxBytes: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'An optional maximum size of the metadata that each document can contain.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the corpus.' })),
  swapIenc: t.Optional(
    t.Boolean({
      description:
        'The default query encoder is designed for normal question-answering types\nof queries when the text contains the answer.  Swapping the index encoder\nis generally rare, but can be used to help directly match questions to\nquestions.  This can be useful if you have a FAQ dataset and you want to\ndirectly match the user question to the question in the FAQ.',
    }),
  ),
  swapQenc: t.Optional(t.Boolean()),
  textless: t.Optional(
    t.Boolean({
      description:
        'When a corpus is "textless", Vectara does not store the original text.\nInstead, Vectara converts the text to vectors and only retains metadata.',
    }),
  ),
})

export const AdminCreateCorpusRequestSchema = t.Object({ corpus: t.Optional(AdminCorpusSchema) })

export const VectaraStatusCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: 'OK' },
)

export const ComvectaraStatusSchema = t.Object({
  code: t.Optional(VectaraStatusCodeSchema),
  statusDetail: t.Optional(t.String()),
})

export const AdminCreateCorpusResponseSchema = t.Object({
  corpusId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Corpus ID that was created.',
    }),
  ),
  status: t.Optional(ComvectaraStatusSchema),
})

export const AdminDeleteCorpusRequestSchema = t.Object({
  corpusId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Corpus ID to be deleted.',
    }),
  ),
  customerId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Customer ID that contains the corpus to be deleted.',
    }),
  ),
})

export const AdminDeleteCorpusResponseSchema = t.Object({
  status: t.Optional(ComvectaraStatusSchema),
})

export const AdminListCorporaRequestSchema = t.Object({
  filter: t.Optional(t.String({ description: 'A regex to match corpora against.' })),
  numResults: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The maximum results to return.',
    }),
  ),
  pageKey: t.Optional(
    t.String({
      format: 'byte',
      description: 'A key that is passed in to retrieve a specific page of results.',
    }),
  ),
})

export const AdminListCorporaResponseSchema = t.Object({
  corpus: t.Optional(t.Array(AdminCorpusSchema)),
  pageKey: t.Optional(
    t.String({
      format: 'byte',
      description:
        'A key that is passed into a subsequent result in order to\nretrieve the next page of results.',
    }),
  ),
  status: t.Optional(ComvectaraStatusSchema),
})

export const AdminResetCorpusRequestSchema = t.Object({
  corpusId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Corpus ID to be reset.',
    }),
  ),
  customerId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Customer ID that contains the corpus to be reset.',
    }),
  ),
})

export const AdminResetCorpusResponseSchema = t.Object({
  status: t.Optional(ComvectaraStatusSchema),
})

export const ProtobufAnySchema = t.Object(
  {
    typeUrl: t.Optional(
      t.String({
        description:
          'A URL/resource name that uniquely identifies the type of the serialized\nprotocol buffer message. This string must contain at least\none "/" character. The last segment of the URL\'s path must represent\nthe fully qualified name of the type (as in\n`path/google.protobuf.Duration`). The name should be in a canonical form\n(e.g., leading "." is not accepted).\n\nIn practice, teams usually precompile into the binary all types that they\nexpect it to use in the context of Any. However, for URLs which use the\nscheme `http`, `https`, or no scheme, one can optionally set up a type\nserver that maps type URLs to message definitions as follows:\n\n* If no scheme is provided, `https` is assumed.\n* An HTTP GET on the URL must yield a [google.protobuf.Type][]\n\n\n\n  value in binary format, or produce an error.\n* Applications are allowed to cache lookup results based on the\n\n\n\n  URL, or have them precompiled into a binary to avoid any\n  lookup. Therefore, binary compatibility needs to be preserved\n  on changes to types. (Use versioned type names to manage\n  breaking changes.)\n\nNote: this functionality is not currently available in the official\nprotobuf release, and it is not used for type URLs beginning with\ntype.googleapis.com.\n\nSchemes other than `http`, `https` (or the empty scheme) might be\nused with implementation specific semantics.',
      }),
    ),
    value: t.Optional(
      t.String({
        format: 'byte',
        description: 'Must be a valid serialized protocol buffer of the above specified type.',
      }),
    ),
  },
  {
    description:
      '`Any` contains an arbitrary serialized protocol buffer message along with a\nURL that describes the type of the serialized message.\n\nProtobuf library provides support to pack/unpack Any values in the form\nof utility functions or additional generated methods of the Any type.\n\nExample 1: Pack and unpack a message in C++.\n\n\n\n\n    Foo foo = ...;\n    Any any;\n    any.PackFrom(foo);\n    ...\n    if (any.UnpackTo(&foo)) {\n      ...\n    }\n\nExample 2: Pack and unpack a message in Java.\n\n\n\n\n    Foo foo = ...;\n    Any any = Any.pack(foo);\n    ...\n    if (any.is(Foo.class)) {\n      foo = any.unpack(Foo.class);\n    }\n\nExample 3: Pack and unpack a message in Python.\n\n\n\n\n    foo = Foo(...)\n    any = Any()\n    any.Pack(foo)\n    ...\n    if any.Is(Foo.DESCRIPTOR):\n      any.Unpack(foo)\n      ...\n\nExample 4: Pack and unpack a message in Go\n\n\n\n\n     foo := &pb.Foo{...}\n     any, err := anypb.New(foo)\n     if err != nil {\n       ...\n     }\n     ...\n     foo := &pb.Foo{}\n     if err := any.UnmarshalTo(foo); err != nil {\n       ...\n     }\n\nThe pack methods provided by protobuf library will by default use\n\'type.googleapis.com/full.type.name\' as the type URL and the unpack\nmethods only use the fully qualified type name after the last \'/\'\nin the type URL, for example "foo.bar.com/x/y.z" will yield type\nname "y.z".\n\n\nJSON\n\nThe JSON representation of an `Any` value uses the regular\nrepresentation of the deserialized, embedded message, with an\nadditional field `@type` which contains the type URL. Example:\n\n\n\n\n    package google.profile;\n    message Person {\n      string first_name = 1;\n      string last_name = 2;\n    }\n\n    {\n      "@type": "type.googleapis.com/google.profile.Person",\n      "firstName": <string>,\n      "lastName": <string>\n    }\n\nIf the embedded message type is well-known and has a custom JSON\nrepresentation, that representation will be embedded adding a field\n`value` which holds the custom JSON in addition to the `@type`\nfield. Example (for message [google.protobuf.Duration][]):\n\n\n\n\n    {\n      "@type": "type.googleapis.com/google.protobuf.Duration",\n      "value": "1.212s"\n    }',
  },
)

export const GooglerpcStatusSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  details: t.Optional(t.Array(ProtobufAnySchema)),
  message: t.Optional(t.String()),
})

export const VectaraindexingCustomDimensionSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the dimension.' })),
    value: t.Optional(t.Number({ format: 'double', description: 'The value of the dimension.' })),
  },
  {
    description:
      'The value of a custom dimension. A valid list of custom dimensions is defined ahead of time for a corpus.',
  },
)

export const IndexingSectionSchema = t.Recursive((Self) =>
  t.Object(
    {
      customDims: t.Optional(
        t.Array(VectaraindexingCustomDimensionSchema, {
          description:
            'A list of custom dimension values that are included in the generated\nrepresentation of all subsections (i.e. sections contains by this section).',
        }),
      ),
      id: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Optionally, the unique ID of this section. If set, it will be returned as\nmetadata in query results.',
        }),
      ),
      metadataJson: t.Optional(
        t.String({
          description:
            'Metadata about this section. This should be a json string. It is passed\nthrough the system, without being used at indexing time. It can be\nretrieved at query time.',
        }),
      ),
      section: t.Optional(t.Array(Self, { description: 'A list of subsections.' })),
      text: t.Optional(
        t.String({ description: 'The text of the section. This should never be empty.' }),
      ),
      title: t.Optional(
        t.String({ description: 'Optionally, the title of the section. This may be empty.' }),
      ),
    },
    { description: 'A section within a structured document.' },
  ),
)

export const ServingAttributeSchema = t.Object({
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const VectaraservingCustomDimensionSchema = t.Object(
  { name: t.Optional(t.String()), weight: t.Optional(t.Number({ format: 'double' })) },
  { description: 'Defined the weight of a custom dimension at query time.' },
)

export const ServingCorpusKeySchema = t.Object({
  corpusId: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Corpus ID.' }),
  ),
  customerId: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Customer ID.' }),
  ),
  dim: t.Optional(
    t.Array(VectaraservingCustomDimensionSchema, {
      description: 'Weights on custom dimensions for the corpus.',
    }),
  ),
  metadataFilter: t.Optional(t.String()),
  semantics: t.Optional(CorpusKeySemanticsSchema),
})

export const ServingQueryRequestSchema = t.Object({
  corpusKey: t.Optional(t.Array(ServingCorpusKeySchema)),
  numResults: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of results to return.',
    }),
  ),
  query: t.Optional(t.String({ description: 'The query text to use from the end user.' })),
  rerankingConfig: t.Optional(QueryRequestRerankingConfigSchema),
  start: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'The start position in the result set',
    }),
  ),
})

export const ServingBatchQueryRequestSchema = t.Object({
  query: t.Optional(t.Array(ServingQueryRequestSchema)),
})

export const ServingPerformanceMetricsSchema = t.Object(
  {
    queryEncodeMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'How long it took to encode the query.',
      }),
    ),
    rerankMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'How long it took to rerank the results.',
      }),
    ),
    retrievalMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'How long it took to retrieve relevant results.',
      }),
    ),
    userdataRetrievalMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'How long it took to retrieve user data.',
      }),
    ),
  },
  { description: 'Basic performance metrics that can be attached to a server response.' },
)

export const ServingResponseSetDocumentSchema = t.Object({
  id: t.Optional(t.String()),
  metadata: t.Optional(t.Array(ServingAttributeSchema)),
})

export const ServingResponseSchema = t.Object({
  corpusKey: t.Optional(ServingCorpusKeySchema),
  documentIndex: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Use this ID to find the document in the ResponseSet.',
    }),
  ),
  metadata: t.Optional(t.Array(ServingAttributeSchema)),
  score: t.Optional(
    t.Number({
      format: 'float',
      description:
        'The score used for ranking results.  The higher the score, the better the match.',
    }),
  ),
  text: t.Optional(t.String()),
})

export const ServingResponseSetSchema = t.Object({
  document: t.Optional(t.Array(ServingResponseSetDocumentSchema)),
  response: t.Optional(t.Array(ServingResponseSchema)),
  status: t.Optional(
    t.Array(ComvectaraStatusSchema, { description: 'Potentially multiple warnings.' }),
  ),
})

export const ServingBatchQueryResponseSchema = t.Object({
  metrics: t.Optional(ServingPerformanceMetricsSchema),
  responseSet: t.Optional(t.Array(ServingResponseSetSchema)),
  status: t.Optional(t.Array(ComvectaraStatusSchema)),
})

export const VectaraDeleteDocumentRequestSchema = t.Object(
  {
    corpusId: t.Optional(t.String({ description: 'The Corpus ID that contains the document.' })),
    customerId: t.Optional(t.String({ description: 'The Customer ID to issue the request for.' })),
    documentId: t.Optional(t.String({ description: 'The Document ID to be deleted.' })),
  },
  { description: 'Request to delete a document from an index.' },
)

export const VectaraDeleteDocumentResponseSchema = t.Object({})

export const VectaraindexingDocumentSchema = t.Object(
  {
    customDims: t.Optional(
      t.Array(VectaraindexingCustomDimensionSchema, {
        description:
          'A list of custom dimension values that are included in the generated\nrepresentation of all sections.',
      }),
    ),
    description: t.Optional(t.String({ description: 'An optional description for the document.' })),
    documentId: t.Optional(
      t.String({ description: 'Client assigned document ID to this document.' }),
    ),
    metadataJson: t.Optional(
      t.String({
        description:
          'Metadata about the document. This should be a json string, and it can be\nretrieved at query time.',
      }),
    ),
    section: t.Optional(
      t.Array(IndexingSectionSchema, {
        description:
          'The actual content of the document, structured as a repeating list\nof sections.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the document.' })),
  },
  { description: 'A document to index.' },
)

export const VectaraIndexDocumentRequestSchema = t.Object({
  corpusId: t.Optional(t.String()),
  customerId: t.Optional(t.String()),
  document: t.Optional(VectaraindexingDocumentSchema),
})

export const VectaraStorageQuotaSchema = t.Object(
  {
    numChars: t.Optional(
      t.String({
        description: 'The number of chars from the document that consumed the storage quota.',
      }),
    ),
    numMetadataChars: t.Optional(
      t.String({
        description:
          'The number of chars in the metadata of the document that consumed the\nstorage quota.',
      }),
    ),
  },
  { title: 'Encapsulates storage quota consumed by indexed documents.\nNextId: 3' },
)

export const VectaraIndexDocumentResponseSchema = t.Object({
  quotaConsumed: t.Optional(VectaraStorageQuotaSchema),
  status: t.Optional(ComvectaraStatusSchema),
})
