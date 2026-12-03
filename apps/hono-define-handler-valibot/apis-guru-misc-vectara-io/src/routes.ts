import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CorpusKeySemanticsSchema = v.pipe(
  v.optional(v.picklist(['DEFAULT', 'QUERY', 'RESPONSE']), 'DEFAULT'),
  v.description(
    'Semantics controls the interpretation of the query string by the\nserver, and can be used to override the default semantics assigned\nin the corpus definition.\n\n\n\n\n - DEFAULT: Use corpus-assigned semantics.  This is the most common setting.\n - QUERY: Use query semantics.  This is also common.\n - RESPONSE: Use response semantics.  Usage of this is rare.',
  ),
)

export type CorpusKeySemantics = v.InferOutput<typeof CorpusKeySemanticsSchema>

export const QueryRequestRerankingConfigSchema = v.pipe(
  v.partial(
    v.object({
      rerankerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Configuration options to apply to the reranking.'),
)

export type QueryRequestRerankingConfig = v.InferOutput<typeof QueryRequestRerankingConfigSchema>

export const AdminDimensionSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('A description for the custom dimension.')),
      indexingDefault: v.pipe(
        v.number(),
        v.description('The default value to give to documents for this custom dimension.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the custom dimension.  The maximum length of the name is\n8 characters.',
        ),
      ),
      servingDefault: v.pipe(
        v.number(),
        v.description(
          'The default weight to give this dimension when running queries. A value of\n0.0, for example, gives it no weight at all.',
        ),
      ),
    }),
  ),
  v.description(
    'A custom dimension is additional numeric metadata that you want to affect\nVectara\'s scoring.  For example, these could be "number of stars" ratings,\nor other business metrics like a product\'s margins that you want to use\nto boost where a result is in the list.',
  ),
)

export type AdminDimension = v.InferOutput<typeof AdminDimensionSchema>

export const AdminFilterAttributeLevelSchema = v.optional(
  v.picklist([
    'FILTER_ATTRIBUTE_LEVEL__UNDEFINED',
    'FILTER_ATTRIBUTE_LEVEL__DOCUMENT',
    'FILTER_ATTRIBUTE_LEVEL__DOCUMENT_PART',
  ]),
  'FILTER_ATTRIBUTE_LEVEL__UNDEFINED',
)

export type AdminFilterAttributeLevel = v.InferOutput<typeof AdminFilterAttributeLevelSchema>

export const AdminFilterAttributeTypeSchema = v.optional(
  v.picklist([
    'FILTER_ATTRIBUTE_TYPE__UNDEFINED',
    'FILTER_ATTRIBUTE_TYPE__INTEGER',
    'FILTER_ATTRIBUTE_TYPE__INTEGER_LIST',
    'FILTER_ATTRIBUTE_TYPE__REAL',
    'FILTER_ATTRIBUTE_TYPE__REAL_LIST',
    'FILTER_ATTRIBUTE_TYPE__TEXT',
    'FILTER_ATTRIBUTE_TYPE__TEXT_LIST',
  ]),
  'FILTER_ATTRIBUTE_TYPE__UNDEFINED',
)

export type AdminFilterAttributeType = v.InferOutput<typeof AdminFilterAttributeTypeSchema>

export const AdminFilterAttributeSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('An optional description.')),
      indexed: v.pipe(
        v.boolean(),
        v.description('Whether the field is indexed for maximum query speed.'),
      ),
      level: AdminFilterAttributeLevelSchema,
      name: v.pipe(v.string(), v.description('Name of the field, as seen in metadata.')),
      type: AdminFilterAttributeTypeSchema,
    }),
  ),
  v.description('Defines metadata fields that can be used in predicate queries.'),
)

export type AdminFilterAttribute = v.InferOutput<typeof AdminFilterAttributeSchema>

export const AdminCorpusSchema = v.partial(
  v.object({
    customDimensions: v.array(AdminDimensionSchema),
    description: v.pipe(v.string(), v.description('A description for the corpus.')),
    dtProvision: v.pipe(v.string(), v.description('The time at which the corpus was provisioned.')),
    enabled: v.pipe(v.boolean(), v.description('Whether the corpus is enabled for use or not.')),
    encoderId: v.pipe(
      v.string(),
      v.description(
        'This is an advanced setting for changing the underlying model type.  The\ndefault value is "1", which is Vectara\'s high-performing global model.\nUnderlying models may be swapped for some paying customers by contacting\nour support team.',
      ),
    ),
    encrypted: v.pipe(
      v.boolean(),
      v.description('Encryption is on by default and cannot be turned off.'),
    ),
    filterAttributes: v.array(AdminFilterAttributeSchema),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Corpus ID.'),
    ),
    metadataMaxBytes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('An optional maximum size of the metadata that each document can contain.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the corpus.')),
    swapIenc: v.pipe(
      v.boolean(),
      v.description(
        'The default query encoder is designed for normal question-answering types\nof queries when the text contains the answer.  Swapping the index encoder\nis generally rare, but can be used to help directly match questions to\nquestions.  This can be useful if you have a FAQ dataset and you want to\ndirectly match the user question to the question in the FAQ.',
      ),
    ),
    swapQenc: v.boolean(),
    textless: v.pipe(
      v.boolean(),
      v.description(
        'When a corpus is "textless", Vectara does not store the original text.\nInstead, Vectara converts the text to vectors and only retains metadata.',
      ),
    ),
  }),
)

export type AdminCorpus = v.InferOutput<typeof AdminCorpusSchema>

export const AdminCreateCorpusRequestSchema = v.partial(v.object({ corpus: AdminCorpusSchema }))

export type AdminCreateCorpusRequest = v.InferOutput<typeof AdminCreateCorpusRequestSchema>

export const VectaraStatusCodeSchema = v.optional(
  v.picklist([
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
  ]),
  'OK',
)

export type VectaraStatusCode = v.InferOutput<typeof VectaraStatusCodeSchema>

export const ComvectaraStatusSchema = v.partial(
  v.object({ code: VectaraStatusCodeSchema, statusDetail: v.string() }),
)

export type ComvectaraStatus = v.InferOutput<typeof ComvectaraStatusSchema>

export const AdminCreateCorpusResponseSchema = v.partial(
  v.object({
    corpusId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Corpus ID that was created.'),
    ),
    status: ComvectaraStatusSchema,
  }),
)

export type AdminCreateCorpusResponse = v.InferOutput<typeof AdminCreateCorpusResponseSchema>

export const AdminDeleteCorpusRequestSchema = v.partial(
  v.object({
    corpusId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Corpus ID to be deleted.'),
    ),
    customerId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Customer ID that contains the corpus to be deleted.'),
    ),
  }),
)

export type AdminDeleteCorpusRequest = v.InferOutput<typeof AdminDeleteCorpusRequestSchema>

export const AdminDeleteCorpusResponseSchema = v.partial(
  v.object({ status: ComvectaraStatusSchema }),
)

export type AdminDeleteCorpusResponse = v.InferOutput<typeof AdminDeleteCorpusResponseSchema>

export const AdminListCorporaRequestSchema = v.partial(
  v.object({
    filter: v.pipe(v.string(), v.description('A regex to match corpora against.')),
    numResults: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum results to return.'),
    ),
    pageKey: v.pipe(
      v.string(),
      v.description('A key that is passed in to retrieve a specific page of results.'),
    ),
  }),
)

export type AdminListCorporaRequest = v.InferOutput<typeof AdminListCorporaRequestSchema>

export const AdminListCorporaResponseSchema = v.partial(
  v.object({
    corpus: v.array(AdminCorpusSchema),
    pageKey: v.pipe(
      v.string(),
      v.description(
        'A key that is passed into a subsequent result in order to\nretrieve the next page of results.',
      ),
    ),
    status: ComvectaraStatusSchema,
  }),
)

export type AdminListCorporaResponse = v.InferOutput<typeof AdminListCorporaResponseSchema>

export const AdminResetCorpusRequestSchema = v.partial(
  v.object({
    corpusId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Corpus ID to be reset.'),
    ),
    customerId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Customer ID that contains the corpus to be reset.'),
    ),
  }),
)

export type AdminResetCorpusRequest = v.InferOutput<typeof AdminResetCorpusRequestSchema>

export const AdminResetCorpusResponseSchema = v.partial(
  v.object({ status: ComvectaraStatusSchema }),
)

export type AdminResetCorpusResponse = v.InferOutput<typeof AdminResetCorpusResponseSchema>

export const ProtobufAnySchema = v.pipe(
  v.partial(
    v.object({
      typeUrl: v.pipe(
        v.string(),
        v.description(
          'A URL/resource name that uniquely identifies the type of the serialized\nprotocol buffer message. This string must contain at least\none "/" character. The last segment of the URL\'s path must represent\nthe fully qualified name of the type (as in\n`path/google.protobuf.Duration`). The name should be in a canonical form\n(e.g., leading "." is not accepted).\n\nIn practice, teams usually precompile into the binary all types that they\nexpect it to use in the context of Any. However, for URLs which use the\nscheme `http`, `https`, or no scheme, one can optionally set up a type\nserver that maps type URLs to message definitions as follows:\n\n* If no scheme is provided, `https` is assumed.\n* An HTTP GET on the URL must yield a [google.protobuf.Type][]\n\n\n\n  value in binary format, or produce an error.\n* Applications are allowed to cache lookup results based on the\n\n\n\n  URL, or have them precompiled into a binary to avoid any\n  lookup. Therefore, binary compatibility needs to be preserved\n  on changes to types. (Use versioned type names to manage\n  breaking changes.)\n\nNote: this functionality is not currently available in the official\nprotobuf release, and it is not used for type URLs beginning with\ntype.googleapis.com.\n\nSchemes other than `http`, `https` (or the empty scheme) might be\nused with implementation specific semantics.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description('Must be a valid serialized protocol buffer of the above specified type.'),
      ),
    }),
  ),
  v.description(
    '`Any` contains an arbitrary serialized protocol buffer message along with a\nURL that describes the type of the serialized message.\n\nProtobuf library provides support to pack/unpack Any values in the form\nof utility functions or additional generated methods of the Any type.\n\nExample 1: Pack and unpack a message in C++.\n\n\n\n\n    Foo foo = ...;\n    Any any;\n    any.PackFrom(foo);\n    ...\n    if (any.UnpackTo(&foo)) {\n      ...\n    }\n\nExample 2: Pack and unpack a message in Java.\n\n\n\n\n    Foo foo = ...;\n    Any any = Any.pack(foo);\n    ...\n    if (any.is(Foo.class)) {\n      foo = any.unpack(Foo.class);\n    }\n\nExample 3: Pack and unpack a message in Python.\n\n\n\n\n    foo = Foo(...)\n    any = Any()\n    any.Pack(foo)\n    ...\n    if any.Is(Foo.DESCRIPTOR):\n      any.Unpack(foo)\n      ...\n\nExample 4: Pack and unpack a message in Go\n\n\n\n\n     foo := &pb.Foo{...}\n     any, err := anypb.New(foo)\n     if err != nil {\n       ...\n     }\n     ...\n     foo := &pb.Foo{}\n     if err := any.UnmarshalTo(foo); err != nil {\n       ...\n     }\n\nThe pack methods provided by protobuf library will by default use\n\'type.googleapis.com/full.type.name\' as the type URL and the unpack\nmethods only use the fully qualified type name after the last \'/\'\nin the type URL, for example "foo.bar.com/x/y.z" will yield type\nname "y.z".\n\n\nJSON\n\nThe JSON representation of an `Any` value uses the regular\nrepresentation of the deserialized, embedded message, with an\nadditional field `@type` which contains the type URL. Example:\n\n\n\n\n    package google.profile;\n    message Person {\n      string first_name = 1;\n      string last_name = 2;\n    }\n\n    {\n      "@type": "type.googleapis.com/google.profile.Person",\n      "firstName": <string>,\n      "lastName": <string>\n    }\n\nIf the embedded message type is well-known and has a custom JSON\nrepresentation, that representation will be embedded adding a field\n`value` which holds the custom JSON in addition to the `@type`\nfield. Example (for message [google.protobuf.Duration][]):\n\n\n\n\n    {\n      "@type": "type.googleapis.com/google.protobuf.Duration",\n      "value": "1.212s"\n    }',
  ),
)

export type ProtobufAny = v.InferOutput<typeof ProtobufAnySchema>

export const GooglerpcStatusSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    details: v.array(ProtobufAnySchema),
    message: v.string(),
  }),
)

export type GooglerpcStatus = v.InferOutput<typeof GooglerpcStatusSchema>

export const VectaraindexingCustomDimensionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the dimension.')),
      value: v.pipe(v.number(), v.description('The value of the dimension.')),
    }),
  ),
  v.description(
    'The value of a custom dimension. A valid list of custom dimensions is defined ahead of time for a corpus.',
  ),
)

export type VectaraindexingCustomDimension = v.InferOutput<
  typeof VectaraindexingCustomDimensionSchema
>

type IndexingSectionType = {
  customDims?: v.InferOutput<typeof VectaraindexingCustomDimensionSchema>[] | undefined
  id?: number | undefined
  metadataJson?: string | undefined
  section?: IndexingSectionType[] | undefined
  text?: string | undefined
  title?: string | undefined
}

export const IndexingSectionSchema: v.GenericSchema<IndexingSectionType> = v.pipe(
  v.partial(
    v.object({
      customDims: v.pipe(
        v.array(VectaraindexingCustomDimensionSchema),
        v.description(
          'A list of custom dimension values that are included in the generated\nrepresentation of all subsections (i.e. sections contains by this section).',
        ),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optionally, the unique ID of this section. If set, it will be returned as\nmetadata in query results.',
        ),
      ),
      metadataJson: v.pipe(
        v.string(),
        v.description(
          'Metadata about this section. This should be a json string. It is passed\nthrough the system, without being used at indexing time. It can be\nretrieved at query time.',
        ),
      ),
      section: v.pipe(
        v.array(v.lazy(() => IndexingSectionSchema)),
        v.description('A list of subsections.'),
      ),
      text: v.pipe(
        v.string(),
        v.description('The text of the section. This should never be empty.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('Optionally, the title of the section. This may be empty.'),
      ),
    }),
  ),
  v.description('A section within a structured document.'),
)

export type IndexingSection = v.InferOutput<typeof IndexingSectionSchema>

export const ServingAttributeSchema = v.partial(v.object({ name: v.string(), value: v.string() }))

export type ServingAttribute = v.InferOutput<typeof ServingAttributeSchema>

export const VectaraservingCustomDimensionSchema = v.pipe(
  v.partial(v.object({ name: v.string(), weight: v.number() })),
  v.description('Defined the weight of a custom dimension at query time.'),
)

export type VectaraservingCustomDimension = v.InferOutput<
  typeof VectaraservingCustomDimensionSchema
>

export const ServingCorpusKeySchema = v.partial(
  v.object({
    corpusId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Corpus ID.'),
    ),
    customerId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Customer ID.'),
    ),
    dim: v.pipe(
      v.array(VectaraservingCustomDimensionSchema),
      v.description('Weights on custom dimensions for the corpus.'),
    ),
    metadataFilter: v.string(),
    semantics: CorpusKeySemanticsSchema,
  }),
)

export type ServingCorpusKey = v.InferOutput<typeof ServingCorpusKeySchema>

export const ServingQueryRequestSchema = v.partial(
  v.object({
    corpusKey: v.array(ServingCorpusKeySchema),
    numResults: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of results to return.'),
    ),
    query: v.pipe(v.string(), v.description('The query text to use from the end user.')),
    rerankingConfig: QueryRequestRerankingConfigSchema,
    start: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ServingQueryRequest = v.InferOutput<typeof ServingQueryRequestSchema>

export const ServingBatchQueryRequestSchema = v.partial(
  v.object({ query: v.array(ServingQueryRequestSchema) }),
)

export type ServingBatchQueryRequest = v.InferOutput<typeof ServingBatchQueryRequestSchema>

export const ServingPerformanceMetricsSchema = v.pipe(
  v.partial(
    v.object({
      queryEncodeMs: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('How long it took to encode the query.'),
      ),
      rerankMs: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('How long it took to rerank the results.'),
      ),
      retrievalMs: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('How long it took to retrieve relevant results.'),
      ),
      userdataRetrievalMs: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('How long it took to retrieve user data.'),
      ),
    }),
  ),
  v.description('Basic performance metrics that can be attached to a server response.'),
)

export type ServingPerformanceMetrics = v.InferOutput<typeof ServingPerformanceMetricsSchema>

export const ServingResponseSetDocumentSchema = v.partial(
  v.object({ id: v.string(), metadata: v.array(ServingAttributeSchema) }),
)

export type ServingResponseSetDocument = v.InferOutput<typeof ServingResponseSetDocumentSchema>

export const ServingResponseSchema = v.partial(
  v.object({
    corpusKey: ServingCorpusKeySchema,
    documentIndex: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Use this ID to find the document in the ResponseSet.'),
    ),
    metadata: v.array(ServingAttributeSchema),
    score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'The score used for ranking results.  The higher the score, the better the match.',
      ),
    ),
    text: v.string(),
  }),
)

export type ServingResponse = v.InferOutput<typeof ServingResponseSchema>

export const ServingResponseSetSchema = v.partial(
  v.object({
    document: v.array(ServingResponseSetDocumentSchema),
    response: v.array(ServingResponseSchema),
    status: v.pipe(
      v.array(ComvectaraStatusSchema),
      v.description('Potentially multiple warnings.'),
    ),
  }),
)

export type ServingResponseSet = v.InferOutput<typeof ServingResponseSetSchema>

export const ServingBatchQueryResponseSchema = v.partial(
  v.object({
    metrics: ServingPerformanceMetricsSchema,
    responseSet: v.array(ServingResponseSetSchema),
    status: v.array(ComvectaraStatusSchema),
  }),
)

export type ServingBatchQueryResponse = v.InferOutput<typeof ServingBatchQueryResponseSchema>

export const VectaraDeleteDocumentRequestSchema = v.pipe(
  v.partial(
    v.object({
      corpusId: v.pipe(v.string(), v.description('The Corpus ID that contains the document.')),
      customerId: v.pipe(v.string(), v.description('The Customer ID to issue the request for.')),
      documentId: v.pipe(v.string(), v.description('The Document ID to be deleted.')),
    }),
  ),
  v.description('Request to delete a document from an index.'),
)

export type VectaraDeleteDocumentRequest = v.InferOutput<typeof VectaraDeleteDocumentRequestSchema>

export const VectaraDeleteDocumentResponseSchema = v.object({})

export type VectaraDeleteDocumentResponse = v.InferOutput<
  typeof VectaraDeleteDocumentResponseSchema
>

export const VectaraindexingDocumentSchema = v.pipe(
  v.partial(
    v.object({
      customDims: v.pipe(
        v.array(VectaraindexingCustomDimensionSchema),
        v.description(
          'A list of custom dimension values that are included in the generated\nrepresentation of all sections.',
        ),
      ),
      description: v.pipe(v.string(), v.description('An optional description for the document.')),
      documentId: v.pipe(
        v.string(),
        v.description('Client assigned document ID to this document.'),
      ),
      metadataJson: v.pipe(
        v.string(),
        v.description(
          'Metadata about the document. This should be a json string, and it can be\nretrieved at query time.',
        ),
      ),
      section: v.pipe(
        v.array(IndexingSectionSchema),
        v.description(
          'The actual content of the document, structured as a repeating list\nof sections.',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title of the document.')),
    }),
  ),
  v.description('A document to index.'),
)

export type VectaraindexingDocument = v.InferOutput<typeof VectaraindexingDocumentSchema>

export const VectaraIndexDocumentRequestSchema = v.partial(
  v.object({
    corpusId: v.string(),
    customerId: v.string(),
    document: VectaraindexingDocumentSchema,
  }),
)

export type VectaraIndexDocumentRequest = v.InferOutput<typeof VectaraIndexDocumentRequestSchema>

export const VectaraStorageQuotaSchema = v.partial(
  v.object({
    numChars: v.pipe(
      v.string(),
      v.description('The number of chars from the document that consumed the storage quota.'),
    ),
    numMetadataChars: v.pipe(
      v.string(),
      v.description(
        'The number of chars in the metadata of the document that consumed the\nstorage quota.',
      ),
    ),
  }),
)

export type VectaraStorageQuota = v.InferOutput<typeof VectaraStorageQuotaSchema>

export const VectaraIndexDocumentResponseSchema = v.partial(
  v.object({ quotaConsumed: VectaraStorageQuotaSchema, status: ComvectaraStatusSchema }),
)

export type VectaraIndexDocumentResponse = v.InferOutput<typeof VectaraIndexDocumentResponseSchema>

export const CustomerIdentifierParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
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
  header: v.object({
    'customer-id': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AdminCreateCorpusRequestSchema,
  response: AdminCreateCorpusResponseSchema,
})

export const postV1DeleteCorpusHandler = defineHandler({
  header: v.object({
    'customer-id': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AdminDeleteCorpusRequestSchema,
  response: AdminDeleteCorpusResponseSchema,
})

export const postV1DeleteDocHandler = defineHandler({
  header: v.object({
    'customer-id': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: VectaraDeleteDocumentRequestSchema,
  response: VectaraDeleteDocumentResponseSchema,
})

export const postV1IndexHandler = defineHandler({
  header: v.object({
    'customer-id': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: VectaraIndexDocumentRequestSchema,
  response: VectaraIndexDocumentResponseSchema,
})

export const postV1ListCorporaHandler = defineHandler({
  header: v.object({
    'customer-id': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AdminListCorporaRequestSchema,
  response: AdminListCorporaResponseSchema,
})

export const postV1QueryHandler = defineHandler({
  header: v.object({
    'customer-id': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ServingBatchQueryRequestSchema,
  response: ServingBatchQueryResponseSchema,
})

export const postV1ResetCorpusHandler = defineHandler({
  header: v.object({
    'customer-id': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AdminResetCorpusRequestSchema,
  response: AdminResetCorpusResponseSchema,
})

export const postV1StreamQueryHandler = defineHandler({
  header: v.object({
    'customer-id': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ServingBatchQueryRequestSchema,
  response: v.partial(v.object({ error: GooglerpcStatusSchema, result: ServingResponseSetSchema })),
})

export const postV1UploadHandler = defineHandler({
  query: v.object({
    c: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    o: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    d: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  form: v.partial(
    v.object({
      doc_metadata: v.pipe(
        v.string(),
        v.description('A JSON string of any additional metadata you want attached to the file.'),
      ),
      file: v.pipe(v.file(), v.description('The file to be indexed into Vectara.')),
    }),
  ),
  response: v.partial(
    v.object({
      response: v.partial(
        v.object({
          quotaConsumed: v.partial(
            v.object({
              numChars: v.pipe(
                v.string(),
                v.description('The number of characters Vectara indexed from the file uploaded.'),
              ),
              numMetadataChars: v.pipe(
                v.string(),
                v.description(
                  'The number of metadata characters Vectara indexed from the file uploaded.',
                ),
              ),
            }),
          ),
          status: v.object({}),
        }),
      ),
    }),
  ),
})
