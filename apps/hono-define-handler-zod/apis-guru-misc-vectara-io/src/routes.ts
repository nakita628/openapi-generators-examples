import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CorpusKeySemanticsSchema = z
  .enum(['DEFAULT', 'QUERY', 'RESPONSE'])
  .default('DEFAULT')
  .meta({
    description:
      'Semantics controls the interpretation of the query string by the\nserver, and can be used to override the default semantics assigned\nin the corpus definition.\n\n\n\n\n - DEFAULT: Use corpus-assigned semantics.  This is the most common setting.\n - QUERY: Use query semantics.  This is also common.\n - RESPONSE: Use response semantics.  Usage of this is rare.',
  })

export type CorpusKeySemantics = z.infer<typeof CorpusKeySemanticsSchema>

export const QueryRequestRerankingConfigSchema = z
  .object({
    rerankerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Configuration options to apply to the reranking.' })

export type QueryRequestRerankingConfig = z.infer<typeof QueryRequestRerankingConfigSchema>

export const AdminDimensionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description for the custom dimension.' })
      .exactOptional(),
    indexingDefault: z
      .number()
      .meta({ description: 'The default value to give to documents for this custom dimension.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the custom dimension.  The maximum length of the name is\n8 characters.',
      })
      .exactOptional(),
    servingDefault: z
      .number()
      .meta({
        description:
          'The default weight to give this dimension when running queries. A value of\n0.0, for example, gives it no weight at all.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A custom dimension is additional numeric metadata that you want to affect\nVectara\'s scoring.  For example, these could be "number of stars" ratings,\nor other business metrics like a product\'s margins that you want to use\nto boost where a result is in the list.',
  })

export type AdminDimension = z.infer<typeof AdminDimensionSchema>

export const AdminFilterAttributeLevelSchema = z
  .enum([
    'FILTER_ATTRIBUTE_LEVEL__UNDEFINED',
    'FILTER_ATTRIBUTE_LEVEL__DOCUMENT',
    'FILTER_ATTRIBUTE_LEVEL__DOCUMENT_PART',
  ])
  .default('FILTER_ATTRIBUTE_LEVEL__UNDEFINED')

export type AdminFilterAttributeLevel = z.infer<typeof AdminFilterAttributeLevelSchema>

export const AdminFilterAttributeTypeSchema = z
  .enum([
    'FILTER_ATTRIBUTE_TYPE__UNDEFINED',
    'FILTER_ATTRIBUTE_TYPE__INTEGER',
    'FILTER_ATTRIBUTE_TYPE__INTEGER_LIST',
    'FILTER_ATTRIBUTE_TYPE__REAL',
    'FILTER_ATTRIBUTE_TYPE__REAL_LIST',
    'FILTER_ATTRIBUTE_TYPE__TEXT',
    'FILTER_ATTRIBUTE_TYPE__TEXT_LIST',
  ])
  .default('FILTER_ATTRIBUTE_TYPE__UNDEFINED')

export type AdminFilterAttributeType = z.infer<typeof AdminFilterAttributeTypeSchema>

export const AdminFilterAttributeSchema = z
  .object({
    description: z.string().meta({ description: 'An optional description.' }).exactOptional(),
    indexed: z
      .boolean()
      .meta({ description: 'Whether the field is indexed for maximum query speed.' })
      .exactOptional(),
    level: AdminFilterAttributeLevelSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the field, as seen in metadata.' })
      .exactOptional(),
    type: AdminFilterAttributeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Defines metadata fields that can be used in predicate queries.' })

export type AdminFilterAttribute = z.infer<typeof AdminFilterAttributeSchema>

export const AdminCorpusSchema = z.object({
  customDimensions: z.array(AdminDimensionSchema).exactOptional(),
  description: z.string().meta({ description: 'A description for the corpus.' }).exactOptional(),
  dtProvision: z
    .string()
    .meta({ description: 'The time at which the corpus was provisioned.' })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: 'Whether the corpus is enabled for use or not.' })
    .exactOptional(),
  encoderId: z
    .string()
    .meta({
      description:
        'This is an advanced setting for changing the underlying model type.  The\ndefault value is "1", which is Vectara\'s high-performing global model.\nUnderlying models may be swapped for some paying customers by contacting\nour support team.',
    })
    .exactOptional(),
  encrypted: z
    .boolean()
    .meta({ description: 'Encryption is on by default and cannot be turned off.' })
    .exactOptional(),
  filterAttributes: z.array(AdminFilterAttributeSchema).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Corpus ID.' })
    .exactOptional(),
  metadataMaxBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'An optional maximum size of the metadata that each document can contain.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the corpus.' }).exactOptional(),
  swapIenc: z
    .boolean()
    .meta({
      description:
        'The default query encoder is designed for normal question-answering types\nof queries when the text contains the answer.  Swapping the index encoder\nis generally rare, but can be used to help directly match questions to\nquestions.  This can be useful if you have a FAQ dataset and you want to\ndirectly match the user question to the question in the FAQ.',
    })
    .exactOptional(),
  swapQenc: z.boolean().exactOptional(),
  textless: z
    .boolean()
    .meta({
      description:
        'When a corpus is "textless", Vectara does not store the original text.\nInstead, Vectara converts the text to vectors and only retains metadata.',
    })
    .exactOptional(),
})

export type AdminCorpus = z.infer<typeof AdminCorpusSchema>

export const AdminCreateCorpusRequestSchema = z.object({
  corpus: AdminCorpusSchema.exactOptional(),
})

export type AdminCreateCorpusRequest = z.infer<typeof AdminCreateCorpusRequestSchema>

export const VectaraStatusCodeSchema = z
  .enum([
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
  ])
  .default('OK')

export type VectaraStatusCode = z.infer<typeof VectaraStatusCodeSchema>

export const ComvectaraStatusSchema = z.object({
  code: VectaraStatusCodeSchema.exactOptional(),
  statusDetail: z.string().exactOptional(),
})

export type ComvectaraStatus = z.infer<typeof ComvectaraStatusSchema>

export const AdminCreateCorpusResponseSchema = z.object({
  corpusId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Corpus ID that was created.' })
    .exactOptional(),
  status: ComvectaraStatusSchema.exactOptional(),
})

export type AdminCreateCorpusResponse = z.infer<typeof AdminCreateCorpusResponseSchema>

export const AdminDeleteCorpusRequestSchema = z.object({
  corpusId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Corpus ID to be deleted.' })
    .exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Customer ID that contains the corpus to be deleted.' })
    .exactOptional(),
})

export type AdminDeleteCorpusRequest = z.infer<typeof AdminDeleteCorpusRequestSchema>

export const AdminDeleteCorpusResponseSchema = z.object({
  status: ComvectaraStatusSchema.exactOptional(),
})

export type AdminDeleteCorpusResponse = z.infer<typeof AdminDeleteCorpusResponseSchema>

export const AdminListCorporaRequestSchema = z.object({
  filter: z.string().meta({ description: 'A regex to match corpora against.' }).exactOptional(),
  numResults: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum results to return.' })
    .exactOptional(),
  pageKey: z
    .string()
    .meta({ description: 'A key that is passed in to retrieve a specific page of results.' })
    .exactOptional(),
})

export type AdminListCorporaRequest = z.infer<typeof AdminListCorporaRequestSchema>

export const AdminListCorporaResponseSchema = z.object({
  corpus: z.array(AdminCorpusSchema).exactOptional(),
  pageKey: z
    .string()
    .meta({
      description:
        'A key that is passed into a subsequent result in order to\nretrieve the next page of results.',
    })
    .exactOptional(),
  status: ComvectaraStatusSchema.exactOptional(),
})

export type AdminListCorporaResponse = z.infer<typeof AdminListCorporaResponseSchema>

export const AdminResetCorpusRequestSchema = z.object({
  corpusId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Corpus ID to be reset.' })
    .exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Customer ID that contains the corpus to be reset.' })
    .exactOptional(),
})

export type AdminResetCorpusRequest = z.infer<typeof AdminResetCorpusRequestSchema>

export const AdminResetCorpusResponseSchema = z.object({
  status: ComvectaraStatusSchema.exactOptional(),
})

export type AdminResetCorpusResponse = z.infer<typeof AdminResetCorpusResponseSchema>

export const ProtobufAnySchema = z
  .object({
    typeUrl: z
      .string()
      .meta({
        description:
          'A URL/resource name that uniquely identifies the type of the serialized\nprotocol buffer message. This string must contain at least\none "/" character. The last segment of the URL\'s path must represent\nthe fully qualified name of the type (as in\n`path/google.protobuf.Duration`). The name should be in a canonical form\n(e.g., leading "." is not accepted).\n\nIn practice, teams usually precompile into the binary all types that they\nexpect it to use in the context of Any. However, for URLs which use the\nscheme `http`, `https`, or no scheme, one can optionally set up a type\nserver that maps type URLs to message definitions as follows:\n\n* If no scheme is provided, `https` is assumed.\n* An HTTP GET on the URL must yield a [google.protobuf.Type][]\n\n\n\n  value in binary format, or produce an error.\n* Applications are allowed to cache lookup results based on the\n\n\n\n  URL, or have them precompiled into a binary to avoid any\n  lookup. Therefore, binary compatibility needs to be preserved\n  on changes to types. (Use versioned type names to manage\n  breaking changes.)\n\nNote: this functionality is not currently available in the official\nprotobuf release, and it is not used for type URLs beginning with\ntype.googleapis.com.\n\nSchemes other than `http`, `https` (or the empty scheme) might be\nused with implementation specific semantics.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'Must be a valid serialized protocol buffer of the above specified type.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '`Any` contains an arbitrary serialized protocol buffer message along with a\nURL that describes the type of the serialized message.\n\nProtobuf library provides support to pack/unpack Any values in the form\nof utility functions or additional generated methods of the Any type.\n\nExample 1: Pack and unpack a message in C++.\n\n\n\n\n    Foo foo = ...;\n    Any any;\n    any.PackFrom(foo);\n    ...\n    if (any.UnpackTo(&foo)) {\n      ...\n    }\n\nExample 2: Pack and unpack a message in Java.\n\n\n\n\n    Foo foo = ...;\n    Any any = Any.pack(foo);\n    ...\n    if (any.is(Foo.class)) {\n      foo = any.unpack(Foo.class);\n    }\n\nExample 3: Pack and unpack a message in Python.\n\n\n\n\n    foo = Foo(...)\n    any = Any()\n    any.Pack(foo)\n    ...\n    if any.Is(Foo.DESCRIPTOR):\n      any.Unpack(foo)\n      ...\n\nExample 4: Pack and unpack a message in Go\n\n\n\n\n     foo := &pb.Foo{...}\n     any, err := anypb.New(foo)\n     if err != nil {\n       ...\n     }\n     ...\n     foo := &pb.Foo{}\n     if err := any.UnmarshalTo(foo); err != nil {\n       ...\n     }\n\nThe pack methods provided by protobuf library will by default use\n\'type.googleapis.com/full.type.name\' as the type URL and the unpack\nmethods only use the fully qualified type name after the last \'/\'\nin the type URL, for example "foo.bar.com/x/y.z" will yield type\nname "y.z".\n\n\nJSON\n\nThe JSON representation of an `Any` value uses the regular\nrepresentation of the deserialized, embedded message, with an\nadditional field `@type` which contains the type URL. Example:\n\n\n\n\n    package google.profile;\n    message Person {\n      string first_name = 1;\n      string last_name = 2;\n    }\n\n    {\n      "@type": "type.googleapis.com/google.profile.Person",\n      "firstName": <string>,\n      "lastName": <string>\n    }\n\nIf the embedded message type is well-known and has a custom JSON\nrepresentation, that representation will be embedded adding a field\n`value` which holds the custom JSON in addition to the `@type`\nfield. Example (for message [google.protobuf.Duration][]):\n\n\n\n\n    {\n      "@type": "type.googleapis.com/google.protobuf.Duration",\n      "value": "1.212s"\n    }',
  })

export type ProtobufAny = z.infer<typeof ProtobufAnySchema>

export const GooglerpcStatusSchema = z.object({
  code: z.int32().exactOptional(),
  details: z.array(ProtobufAnySchema).exactOptional(),
  message: z.string().exactOptional(),
})

export type GooglerpcStatus = z.infer<typeof GooglerpcStatusSchema>

export const VectaraindexingCustomDimensionSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the dimension.' }).exactOptional(),
    value: z.number().meta({ description: 'The value of the dimension.' }).exactOptional(),
  })
  .meta({
    description:
      'The value of a custom dimension. A valid list of custom dimensions is defined ahead of time for a corpus.',
  })

export type VectaraindexingCustomDimension = z.infer<typeof VectaraindexingCustomDimensionSchema>

type IndexingSectionType = {
  customDims?: z.infer<typeof VectaraindexingCustomDimensionSchema>[]
  id?: number
  metadataJson?: string
  section?: IndexingSectionType[]
  text?: string
  title?: string
}

export const IndexingSectionSchema: z.ZodType<IndexingSectionType> = z
  .object({
    customDims: z
      .array(VectaraindexingCustomDimensionSchema)
      .meta({
        description:
          'A list of custom dimension values that are included in the generated\nrepresentation of all subsections (i.e. sections contains by this section).',
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({
        description:
          'Optionally, the unique ID of this section. If set, it will be returned as\nmetadata in query results.',
      })
      .exactOptional(),
    metadataJson: z
      .string()
      .meta({
        description:
          'Metadata about this section. This should be a json string. It is passed\nthrough the system, without being used at indexing time. It can be\nretrieved at query time.',
      })
      .exactOptional(),
    section: z
      .array(z.lazy(() => IndexingSectionSchema))
      .meta({ description: 'A list of subsections.' })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The text of the section. This should never be empty.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Optionally, the title of the section. This may be empty.' })
      .exactOptional(),
  })
  .meta({ description: 'A section within a structured document.' })

export type IndexingSection = z.infer<typeof IndexingSectionSchema>

export const ServingAttributeSchema = z.object({
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type ServingAttribute = z.infer<typeof ServingAttributeSchema>

export const VectaraservingCustomDimensionSchema = z
  .object({ name: z.string().exactOptional(), weight: z.number().exactOptional() })
  .meta({ description: 'Defined the weight of a custom dimension at query time.' })

export type VectaraservingCustomDimension = z.infer<typeof VectaraservingCustomDimensionSchema>

export const ServingCorpusKeySchema = z.object({
  corpusId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Corpus ID.' })
    .exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Customer ID.' })
    .exactOptional(),
  dim: z
    .array(VectaraservingCustomDimensionSchema)
    .meta({ description: 'Weights on custom dimensions for the corpus.' })
    .exactOptional(),
  metadataFilter: z.string().exactOptional(),
  semantics: CorpusKeySemanticsSchema.exactOptional(),
})

export type ServingCorpusKey = z.infer<typeof ServingCorpusKeySchema>

export const ServingQueryRequestSchema = z.object({
  corpusKey: z.array(ServingCorpusKeySchema).exactOptional(),
  numResults: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of results to return.' })
    .exactOptional(),
  query: z
    .string()
    .meta({ description: 'The query text to use from the end user.' })
    .exactOptional(),
  rerankingConfig: QueryRequestRerankingConfigSchema.exactOptional(),
  start: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ServingQueryRequest = z.infer<typeof ServingQueryRequestSchema>

export const ServingBatchQueryRequestSchema = z.object({
  query: z.array(ServingQueryRequestSchema).exactOptional(),
})

export type ServingBatchQueryRequest = z.infer<typeof ServingBatchQueryRequestSchema>

export const ServingPerformanceMetricsSchema = z
  .object({
    queryEncodeMs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'How long it took to encode the query.' })
      .exactOptional(),
    rerankMs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'How long it took to rerank the results.' })
      .exactOptional(),
    retrievalMs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'How long it took to retrieve relevant results.' })
      .exactOptional(),
    userdataRetrievalMs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'How long it took to retrieve user data.' })
      .exactOptional(),
  })
  .meta({ description: 'Basic performance metrics that can be attached to a server response.' })

export type ServingPerformanceMetrics = z.infer<typeof ServingPerformanceMetricsSchema>

export const ServingResponseSetDocumentSchema = z.object({
  id: z.string().exactOptional(),
  metadata: z.array(ServingAttributeSchema).exactOptional(),
})

export type ServingResponseSetDocument = z.infer<typeof ServingResponseSetDocumentSchema>

export const ServingResponseSchema = z.object({
  corpusKey: ServingCorpusKeySchema.exactOptional(),
  documentIndex: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Use this ID to find the document in the ResponseSet.' })
    .exactOptional(),
  metadata: z.array(ServingAttributeSchema).exactOptional(),
  score: z
    .float32()
    .meta({
      description:
        'The score used for ranking results.  The higher the score, the better the match.',
    })
    .exactOptional(),
  text: z.string().exactOptional(),
})

export type ServingResponse = z.infer<typeof ServingResponseSchema>

export const ServingResponseSetSchema = z.object({
  document: z.array(ServingResponseSetDocumentSchema).exactOptional(),
  response: z.array(ServingResponseSchema).exactOptional(),
  status: z
    .array(ComvectaraStatusSchema)
    .meta({ description: 'Potentially multiple warnings.' })
    .exactOptional(),
})

export type ServingResponseSet = z.infer<typeof ServingResponseSetSchema>

export const ServingBatchQueryResponseSchema = z.object({
  metrics: ServingPerformanceMetricsSchema.exactOptional(),
  responseSet: z.array(ServingResponseSetSchema).exactOptional(),
  status: z.array(ComvectaraStatusSchema).exactOptional(),
})

export type ServingBatchQueryResponse = z.infer<typeof ServingBatchQueryResponseSchema>

export const VectaraDeleteDocumentRequestSchema = z
  .object({
    corpusId: z
      .string()
      .meta({ description: 'The Corpus ID that contains the document.' })
      .exactOptional(),
    customerId: z
      .string()
      .meta({ description: 'The Customer ID to issue the request for.' })
      .exactOptional(),
    documentId: z.string().meta({ description: 'The Document ID to be deleted.' }).exactOptional(),
  })
  .meta({ description: 'Request to delete a document from an index.' })

export type VectaraDeleteDocumentRequest = z.infer<typeof VectaraDeleteDocumentRequestSchema>

export const VectaraDeleteDocumentResponseSchema = z.object({})

export type VectaraDeleteDocumentResponse = z.infer<typeof VectaraDeleteDocumentResponseSchema>

export const VectaraindexingDocumentSchema = z
  .object({
    customDims: z
      .array(VectaraindexingCustomDimensionSchema)
      .meta({
        description:
          'A list of custom dimension values that are included in the generated\nrepresentation of all sections.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'An optional description for the document.' })
      .exactOptional(),
    documentId: z
      .string()
      .meta({ description: 'Client assigned document ID to this document.' })
      .exactOptional(),
    metadataJson: z
      .string()
      .meta({
        description:
          'Metadata about the document. This should be a json string, and it can be\nretrieved at query time.',
      })
      .exactOptional(),
    section: z
      .array(IndexingSectionSchema)
      .meta({
        description:
          'The actual content of the document, structured as a repeating list\nof sections.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the document.' }).exactOptional(),
  })
  .meta({ description: 'A document to index.' })

export type VectaraindexingDocument = z.infer<typeof VectaraindexingDocumentSchema>

export const VectaraIndexDocumentRequestSchema = z.object({
  corpusId: z.string().exactOptional(),
  customerId: z.string().exactOptional(),
  document: VectaraindexingDocumentSchema.exactOptional(),
})

export type VectaraIndexDocumentRequest = z.infer<typeof VectaraIndexDocumentRequestSchema>

export const VectaraStorageQuotaSchema = z.object({
  numChars: z
    .string()
    .meta({ description: 'The number of chars from the document that consumed the storage quota.' })
    .exactOptional(),
  numMetadataChars: z
    .string()
    .meta({
      description:
        'The number of chars in the metadata of the document that consumed the\nstorage quota.',
    })
    .exactOptional(),
})

export type VectaraStorageQuota = z.infer<typeof VectaraStorageQuotaSchema>

export const VectaraIndexDocumentResponseSchema = z.object({
  quotaConsumed: VectaraStorageQuotaSchema.exactOptional(),
  status: ComvectaraStatusSchema.exactOptional(),
})

export type VectaraIndexDocumentResponse = z.infer<typeof VectaraIndexDocumentResponseSchema>

export const CustomerIdentifierParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)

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
  header: z.object({
    'customer-id': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AdminCreateCorpusRequestSchema,
  response: AdminCreateCorpusResponseSchema,
})

export const postV1DeleteCorpusHandler = defineHandler({
  header: z.object({
    'customer-id': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AdminDeleteCorpusRequestSchema,
  response: AdminDeleteCorpusResponseSchema,
})

export const postV1DeleteDocHandler = defineHandler({
  header: z.object({
    'customer-id': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: VectaraDeleteDocumentRequestSchema,
  response: VectaraDeleteDocumentResponseSchema,
})

export const postV1IndexHandler = defineHandler({
  header: z.object({
    'customer-id': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: VectaraIndexDocumentRequestSchema,
  response: VectaraIndexDocumentResponseSchema,
})

export const postV1ListCorporaHandler = defineHandler({
  header: z.object({
    'customer-id': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AdminListCorporaRequestSchema,
  response: AdminListCorporaResponseSchema,
})

export const postV1QueryHandler = defineHandler({
  header: z.object({
    'customer-id': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ServingBatchQueryRequestSchema,
  response: ServingBatchQueryResponseSchema,
})

export const postV1ResetCorpusHandler = defineHandler({
  header: z.object({
    'customer-id': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AdminResetCorpusRequestSchema,
  response: AdminResetCorpusResponseSchema,
})

export const postV1StreamQueryHandler = defineHandler({
  header: z.object({
    'customer-id': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ServingBatchQueryRequestSchema,
  response: z.object({
    error: GooglerpcStatusSchema.exactOptional(),
    result: ServingResponseSetSchema.exactOptional(),
  }),
})

export const postV1UploadHandler = defineHandler({
  query: z.object({
    c: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    o: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    d: z.stringbool().exactOptional(),
  }),
  form: z.object({
    doc_metadata: z
      .string()
      .meta({
        description: 'A JSON string of any additional metadata you want attached to the file.',
      })
      .exactOptional(),
    file: z.file().meta({ description: 'The file to be indexed into Vectara.' }).exactOptional(),
  }),
  response: z.object({
    response: z
      .object({
        quotaConsumed: z
          .object({
            numChars: z
              .string()
              .meta({
                description: 'The number of characters Vectara indexed from the file uploaded.',
              })
              .exactOptional(),
            numMetadataChars: z
              .string()
              .meta({
                description:
                  'The number of metadata characters Vectara indexed from the file uploaded.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        status: z.object({}).exactOptional(),
      })
      .exactOptional(),
  }),
})
