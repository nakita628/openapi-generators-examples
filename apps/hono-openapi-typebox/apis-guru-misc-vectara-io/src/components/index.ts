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

export const CorpusKeySemanticsSchema = Type.Optional(
  Type.Union([Type.Literal('DEFAULT'), Type.Literal('QUERY'), Type.Literal('RESPONSE')], {
    ref: 'CorpusKeySemantics',
    description:
      'Semantics controls the interpretation of the query string by the\nserver, and can be used to override the default semantics assigned\nin the corpus definition.\n\n\n\n\n - DEFAULT: Use corpus-assigned semantics.  This is the most common setting.\n - QUERY: Use query semantics.  This is also common.\n - RESPONSE: Use response semantics.  Usage of this is rare.',
    default: 'DEFAULT',
  }),
)

export type CorpusKeySemantics = Static<typeof CorpusKeySemanticsSchema>

export const QueryRequestRerankingConfigSchema = Type.Object(
  { rerankerId: Type.Optional(Type.Integer()) },
  {
    ref: 'QueryRequestRerankingConfig',
    description: 'Configuration options to apply to the reranking.',
  },
)

export type QueryRequestRerankingConfig = Static<typeof QueryRequestRerankingConfigSchema>

export const AdminDimensionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description for the custom dimension.' }),
    ),
    indexingDefault: Type.Optional(
      Type.Number({
        description: 'The default value to give to documents for this custom dimension.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the custom dimension.  The maximum length of the name is\n8 characters.',
      }),
    ),
    servingDefault: Type.Optional(
      Type.Number({
        description:
          'The default weight to give this dimension when running queries. A value of\n0.0, for example, gives it no weight at all.',
      }),
    ),
  },
  {
    ref: 'adminDimension',
    description:
      'A custom dimension is additional numeric metadata that you want to affect\nVectara\'s scoring.  For example, these could be "number of stars" ratings,\nor other business metrics like a product\'s margins that you want to use\nto boost where a result is in the list.',
  },
)

export type AdminDimension = Static<typeof AdminDimensionSchema>

export const AdminFilterAttributeLevelSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('FILTER_ATTRIBUTE_LEVEL__UNDEFINED'),
      Type.Literal('FILTER_ATTRIBUTE_LEVEL__DOCUMENT'),
      Type.Literal('FILTER_ATTRIBUTE_LEVEL__DOCUMENT_PART'),
    ],
    { ref: 'adminFilterAttributeLevel', default: 'FILTER_ATTRIBUTE_LEVEL__UNDEFINED' },
  ),
)

export type AdminFilterAttributeLevel = Static<typeof AdminFilterAttributeLevelSchema>

export const AdminFilterAttributeTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('FILTER_ATTRIBUTE_TYPE__UNDEFINED'),
      Type.Literal('FILTER_ATTRIBUTE_TYPE__INTEGER'),
      Type.Literal('FILTER_ATTRIBUTE_TYPE__INTEGER_LIST'),
      Type.Literal('FILTER_ATTRIBUTE_TYPE__REAL'),
      Type.Literal('FILTER_ATTRIBUTE_TYPE__REAL_LIST'),
      Type.Literal('FILTER_ATTRIBUTE_TYPE__TEXT'),
      Type.Literal('FILTER_ATTRIBUTE_TYPE__TEXT_LIST'),
    ],
    { ref: 'adminFilterAttributeType', default: 'FILTER_ATTRIBUTE_TYPE__UNDEFINED' },
  ),
)

export type AdminFilterAttributeType = Static<typeof AdminFilterAttributeTypeSchema>

export const AdminFilterAttributeSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'An optional description.' })),
    indexed: Type.Optional(
      Type.Boolean({ description: 'Whether the field is indexed for maximum query speed.' }),
    ),
    level: Type.Optional(AdminFilterAttributeLevelSchema),
    name: Type.Optional(Type.String({ description: 'Name of the field, as seen in metadata.' })),
    type: Type.Optional(AdminFilterAttributeTypeSchema),
  },
  {
    ref: 'adminFilterAttribute',
    description: 'Defines metadata fields that can be used in predicate queries.',
  },
)

export type AdminFilterAttribute = Static<typeof AdminFilterAttributeSchema>

export const AdminCorpusSchema = Type.Object(
  {
    customDimensions: Type.Optional(Type.Array(AdminDimensionSchema)),
    description: Type.Optional(Type.String({ description: 'A description for the corpus.' })),
    dtProvision: Type.Optional(
      Type.String({ description: 'The time at which the corpus was provisioned.' }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the corpus is enabled for use or not.' }),
    ),
    encoderId: Type.Optional(
      Type.String({
        description:
          'This is an advanced setting for changing the underlying model type.  The\ndefault value is "1", which is Vectara\'s high-performing global model.\nUnderlying models may be swapped for some paying customers by contacting\nour support team.',
      }),
    ),
    encrypted: Type.Optional(
      Type.Boolean({ description: 'Encryption is on by default and cannot be turned off.' }),
    ),
    filterAttributes: Type.Optional(Type.Array(AdminFilterAttributeSchema)),
    id: Type.Optional(Type.Integer({ description: 'The Corpus ID.' })),
    metadataMaxBytes: Type.Optional(
      Type.Integer({
        description: 'An optional maximum size of the metadata that each document can contain.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the corpus.' })),
    swapIenc: Type.Optional(
      Type.Boolean({
        description:
          'The default query encoder is designed for normal question-answering types\nof queries when the text contains the answer.  Swapping the index encoder\nis generally rare, but can be used to help directly match questions to\nquestions.  This can be useful if you have a FAQ dataset and you want to\ndirectly match the user question to the question in the FAQ.',
      }),
    ),
    swapQenc: Type.Optional(Type.Boolean()),
    textless: Type.Optional(
      Type.Boolean({
        description:
          'When a corpus is "textless", Vectara does not store the original text.\nInstead, Vectara converts the text to vectors and only retains metadata.',
      }),
    ),
  },
  { ref: 'adminCorpus' },
)

export type AdminCorpus = Static<typeof AdminCorpusSchema>

export const AdminCreateCorpusRequestSchema = Type.Object(
  { corpus: Type.Optional(AdminCorpusSchema) },
  { ref: 'adminCreateCorpusRequest' },
)

export type AdminCreateCorpusRequest = Static<typeof AdminCreateCorpusRequestSchema>

export const VectaraStatusCodeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('OK'),
      Type.Literal('FAILURE'),
      Type.Literal('UNKNOWN'),
      Type.Literal('INVALID_ARGUMENT'),
      Type.Literal('DEADLINE_EXCEEDED'),
      Type.Literal('ALREADY_EXISTS'),
      Type.Literal('PERMISSION_DENIED'),
      Type.Literal('RESOURCE_EXHAUSTED'),
      Type.Literal('FAILED_PRECONDITION'),
      Type.Literal('ABORTED'),
      Type.Literal('OUT_OF_RANGE'),
      Type.Literal('UNIMPLEMENTED'),
      Type.Literal('INTERNAL'),
      Type.Literal('UNAVAILABLE'),
      Type.Literal('DATA_LOSS'),
      Type.Literal('UNAUTHENTICATED'),
      Type.Literal('BAD_REQUEST'),
      Type.Literal('UNAUTHORIZED'),
      Type.Literal('FORBIDDEN'),
      Type.Literal('NOT_FOUND'),
      Type.Literal('METHOD_NOT_ALLOWED'),
      Type.Literal('CONFLICT'),
      Type.Literal('UNSUPPORTED_MEDIA_TYPE'),
      Type.Literal('TOO_MANY_REQUESTS'),
      Type.Literal('INTERNAL_SERVER_ERROR'),
      Type.Literal('NOT_IMPLEMENTED'),
      Type.Literal('SERVICE_UNAVAILABLE'),
      Type.Literal('INSUFFICIENT_STORAGE'),
      Type.Literal('UNPARSEABLE_RESPONSE'),
      Type.Literal('DISABLED_CUSTOMER'),
      Type.Literal('INVALID_CUSTOMER_ID'),
      Type.Literal('DISABLED_CORPUS'),
      Type.Literal('INVALID_CORPUS_ID'),
      Type.Literal('DISABLED_API_KEY'),
      Type.Literal('EXPIRED_API_KEY'),
      Type.Literal('INVALID_API_KEY'),
      Type.Literal('CMK_INACCESSIBLE'),
      Type.Literal('QRY__DISABLED_CORPUS'),
      Type.Literal('QRY__DOCUMENT_DB_FAILURE'),
      Type.Literal('QRY__ENCODER_FAILURE'),
      Type.Literal('QRY__INTERRUPTED'),
      Type.Literal('QRY__INVALID_CORPUS'),
      Type.Literal('QRY__INVALID_START'),
      Type.Literal('QRY__INVALID_NUM_RESULTS'),
      Type.Literal('QRY__INVALID_CONTEXT'),
      Type.Literal('QRY__MISSING_QUERY'),
      Type.Literal('QRY__MISSING_CORPUS'),
      Type.Literal('QRY__TIMEOUT'),
      Type.Literal('QRY__TOO_MANY_CORPORA'),
      Type.Literal('QRY__TOO_MANY_QUERIES'),
      Type.Literal('QRY__VECTOR_INDEX_FAILURE'),
      Type.Literal('QRY__INVALID_DIMENSION'),
      Type.Literal('QRY__INVALID_CLIENTKEY'),
      Type.Literal('QRY__DECRYPTION_FAILURE'),
      Type.Literal('QRY__INVALID_RERANKER'),
      Type.Literal('QRY__PARTIAL_RERANK'),
      Type.Literal('QRY__RERANK_FAILURE'),
      Type.Literal('QRY__TOO_MANY_RESULT_ROWS'),
      Type.Literal('QRY__PARTIAL_RETRIEVAL'),
      Type.Literal('CX_SPECS__INVALID_JSON'),
      Type.Literal('CX_SPECS__UNREGISTERED_TYPE'),
      Type.Literal('CX_SPECS__MISSING_SPEC'),
      Type.Literal('CX_SPECS__MISSING_TYPE'),
      Type.Literal('CX_SPECS__UNPARSEABLE_SPEC'),
      Type.Literal('ADM__INVALID_CUSTOMER_ID'),
      Type.Literal('ADM__INVALID_CORPUS_ID'),
      Type.Literal('ADM__INVALID_ENCODER_ID'),
      Type.Literal('ADM__INVALID_ROLE_ID'),
      Type.Literal('ADM__ROLE_ALREADY_EXISTS'),
      Type.Literal('ADM__ONLY_ONE_OWNER_SUPPORTED'),
      Type.Literal('ADM__INVALID_PERMISSION'),
      Type.Literal('ADM__ROLECREATION_FAILURE'),
      Type.Literal('ADM__USER_EMAIL_NOT_AVAIALBLE'),
      Type.Literal('ADM__USERNAME_NOT_AVAILABLE'),
      Type.Literal('ADM__SIGNUP_MISSING_NAME'),
      Type.Literal('ADM__SIGNUP_MISSING_ORG'),
      Type.Literal('ADM__SIGNUP_MISSING_EMAIL'),
      Type.Literal('ADM__SIGNUP_MISSING_PAYMENT'),
      Type.Literal('ADM__SIGNUP_MISSING_PLAN'),
      Type.Literal('ADM__SIGNUP_MISSING_PASSWORD'),
      Type.Literal('ADM__SIGNUP_INVALID_NAME'),
      Type.Literal('ADM__SIGNUP_INVALID_ORG'),
      Type.Literal('ADM__SIGNUP_INVALID_EMAIL'),
      Type.Literal('ADM__SIGNUP_INVALID_PAYMENT'),
      Type.Literal('ADM__SIGNUP_INVALID_PLAN'),
      Type.Literal('ADM__SIGNUP_INVALID_PASSWORD'),
      Type.Literal('ADM__SIGNUP_INVALID_ACCOUNT_ALIAS'),
      Type.Literal('ADM__SIGNUP_INVALID_EMAIL_VALIDATION_CODE'),
      Type.Literal('ADM__SIGNUP_MISSING_COUNTRY_CODE'),
      Type.Literal('ADM__SIGNUP_ROOT_EMAIL_NOT_AVAILABLE'),
      Type.Literal('ADM__CUST_MARK_DELETE_FAILED'),
      Type.Literal('ADM__CUST_FAISS_DEALLOC_FAILED'),
      Type.Literal('ADM__CORPUS_LIMIT_REACHED'),
      Type.Literal('ADM__STRIPE_CARD_DECLINED'),
      Type.Literal('ADM__STRIPE_PROCESSING_ERROR'),
      Type.Literal('ADM__EMAIL_VALIDATION_REQUEST_NOT_FOUND'),
      Type.Literal('ADM__EMAIL_NOT_VALIDATED'),
      Type.Literal('ADM__CHANGE_PLAN__NO_CURRENT_PLAN'),
      Type.Literal('ADM__CHANGE_PLAN__REQUIRES_MANUAL_CHANGE'),
      Type.Literal('ADM__CHANGE_PLAN__INVALID_PLAN_ID'),
      Type.Literal('ADM__CHANGE_PLAN__NO_PAYMENT_SOURCE'),
      Type.Literal('ADM__CHANGE_PLAN__INVALID_EFFECTIVE_DATE'),
      Type.Literal('ADM__CHANGE_PLAN__CONFLICTING_CHANGE'),
      Type.Literal('SCM__MISCONFIGURED_CONNECTION'),
      Type.Literal('STATS_DB_READ_FAILURE'),
      Type.Literal('VDB__TEXT_READ_FAILURE'),
      Type.Literal('REBUILD__LOW_RECALL'),
      Type.Literal('REBUILD__INDEX_UPLOAD_FAILURE'),
      Type.Literal('REBUILD__UPDATE_JOURNAL_FAILURE'),
      Type.Literal('REBUILD__UPDATE_FAISSPARAMS_FAILURE'),
      Type.Literal('REBUILD__NO_DATA'),
      Type.Literal('REBUILD__EVALUATION'),
      Type.Literal('IDX__TRANSIENT_PARTIAL_DELETION_FAILURE'),
      Type.Literal('IDX__PERMANENT_PARTIAL_DELETION_FAILURE'),
    ],
    { ref: 'vectaraStatusCode', default: 'OK' },
  ),
)

export type VectaraStatusCode = Static<typeof VectaraStatusCodeSchema>

export const ComvectaraStatusSchema = Type.Object(
  { code: Type.Optional(VectaraStatusCodeSchema), statusDetail: Type.Optional(Type.String()) },
  { ref: 'comvectaraStatus' },
)

export type ComvectaraStatus = Static<typeof ComvectaraStatusSchema>

export const AdminCreateCorpusResponseSchema = Type.Object(
  {
    corpusId: Type.Optional(Type.Integer({ description: 'The Corpus ID that was created.' })),
    status: Type.Optional(ComvectaraStatusSchema),
  },
  { ref: 'adminCreateCorpusResponse' },
)

export type AdminCreateCorpusResponse = Static<typeof AdminCreateCorpusResponseSchema>

export const AdminDeleteCorpusRequestSchema = Type.Object(
  {
    corpusId: Type.Optional(Type.Integer({ description: 'The Corpus ID to be deleted.' })),
    customerId: Type.Optional(
      Type.Integer({ description: 'The Customer ID that contains the corpus to be deleted.' }),
    ),
  },
  { ref: 'adminDeleteCorpusRequest' },
)

export type AdminDeleteCorpusRequest = Static<typeof AdminDeleteCorpusRequestSchema>

export const AdminDeleteCorpusResponseSchema = Type.Object(
  { status: Type.Optional(ComvectaraStatusSchema) },
  { ref: 'adminDeleteCorpusResponse' },
)

export type AdminDeleteCorpusResponse = Static<typeof AdminDeleteCorpusResponseSchema>

export const AdminListCorporaRequestSchema = Type.Object(
  {
    filter: Type.Optional(Type.String({ description: 'A regex to match corpora against.' })),
    numResults: Type.Optional(Type.Integer({ description: 'The maximum results to return.' })),
    pageKey: Type.Optional(
      Type.String({
        description: 'A key that is passed in to retrieve a specific page of results.',
      }),
    ),
  },
  { ref: 'adminListCorporaRequest' },
)

export type AdminListCorporaRequest = Static<typeof AdminListCorporaRequestSchema>

export const AdminListCorporaResponseSchema = Type.Object(
  {
    corpus: Type.Optional(Type.Array(AdminCorpusSchema)),
    pageKey: Type.Optional(
      Type.String({
        description:
          'A key that is passed into a subsequent result in order to\nretrieve the next page of results.',
      }),
    ),
    status: Type.Optional(ComvectaraStatusSchema),
  },
  { ref: 'adminListCorporaResponse' },
)

export type AdminListCorporaResponse = Static<typeof AdminListCorporaResponseSchema>

export const AdminResetCorpusRequestSchema = Type.Object(
  {
    corpusId: Type.Optional(Type.Integer({ description: 'The Corpus ID to be reset.' })),
    customerId: Type.Optional(
      Type.Integer({ description: 'The Customer ID that contains the corpus to be reset.' }),
    ),
  },
  { ref: 'adminResetCorpusRequest' },
)

export type AdminResetCorpusRequest = Static<typeof AdminResetCorpusRequestSchema>

export const AdminResetCorpusResponseSchema = Type.Object(
  { status: Type.Optional(ComvectaraStatusSchema) },
  { ref: 'adminResetCorpusResponse' },
)

export type AdminResetCorpusResponse = Static<typeof AdminResetCorpusResponseSchema>

export const ProtobufAnySchema = Type.Object(
  {
    typeUrl: Type.Optional(
      Type.String({
        description:
          'A URL/resource name that uniquely identifies the type of the serialized\nprotocol buffer message. This string must contain at least\none "/" character. The last segment of the URL\'s path must represent\nthe fully qualified name of the type (as in\n`path/google.protobuf.Duration`). The name should be in a canonical form\n(e.g., leading "." is not accepted).\n\nIn practice, teams usually precompile into the binary all types that they\nexpect it to use in the context of Any. However, for URLs which use the\nscheme `http`, `https`, or no scheme, one can optionally set up a type\nserver that maps type URLs to message definitions as follows:\n\n* If no scheme is provided, `https` is assumed.\n* An HTTP GET on the URL must yield a [google.protobuf.Type][]\n\n\n\n  value in binary format, or produce an error.\n* Applications are allowed to cache lookup results based on the\n\n\n\n  URL, or have them precompiled into a binary to avoid any\n  lookup. Therefore, binary compatibility needs to be preserved\n  on changes to types. (Use versioned type names to manage\n  breaking changes.)\n\nNote: this functionality is not currently available in the official\nprotobuf release, and it is not used for type URLs beginning with\ntype.googleapis.com.\n\nSchemes other than `http`, `https` (or the empty scheme) might be\nused with implementation specific semantics.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'Must be a valid serialized protocol buffer of the above specified type.',
      }),
    ),
  },
  {
    ref: 'protobufAny',
    description:
      '`Any` contains an arbitrary serialized protocol buffer message along with a\nURL that describes the type of the serialized message.\n\nProtobuf library provides support to pack/unpack Any values in the form\nof utility functions or additional generated methods of the Any type.\n\nExample 1: Pack and unpack a message in C++.\n\n\n\n\n    Foo foo = ...;\n    Any any;\n    any.PackFrom(foo);\n    ...\n    if (any.UnpackTo(&foo)) {\n      ...\n    }\n\nExample 2: Pack and unpack a message in Java.\n\n\n\n\n    Foo foo = ...;\n    Any any = Any.pack(foo);\n    ...\n    if (any.is(Foo.class)) {\n      foo = any.unpack(Foo.class);\n    }\n\nExample 3: Pack and unpack a message in Python.\n\n\n\n\n    foo = Foo(...)\n    any = Any()\n    any.Pack(foo)\n    ...\n    if any.Is(Foo.DESCRIPTOR):\n      any.Unpack(foo)\n      ...\n\nExample 4: Pack and unpack a message in Go\n\n\n\n\n     foo := &pb.Foo{...}\n     any, err := anypb.New(foo)\n     if err != nil {\n       ...\n     }\n     ...\n     foo := &pb.Foo{}\n     if err := any.UnmarshalTo(foo); err != nil {\n       ...\n     }\n\nThe pack methods provided by protobuf library will by default use\n\'type.googleapis.com/full.type.name\' as the type URL and the unpack\nmethods only use the fully qualified type name after the last \'/\'\nin the type URL, for example "foo.bar.com/x/y.z" will yield type\nname "y.z".\n\n\nJSON\n\nThe JSON representation of an `Any` value uses the regular\nrepresentation of the deserialized, embedded message, with an\nadditional field `@type` which contains the type URL. Example:\n\n\n\n\n    package google.profile;\n    message Person {\n      string first_name = 1;\n      string last_name = 2;\n    }\n\n    {\n      "@type": "type.googleapis.com/google.profile.Person",\n      "firstName": <string>,\n      "lastName": <string>\n    }\n\nIf the embedded message type is well-known and has a custom JSON\nrepresentation, that representation will be embedded adding a field\n`value` which holds the custom JSON in addition to the `@type`\nfield. Example (for message [google.protobuf.Duration][]):\n\n\n\n\n    {\n      "@type": "type.googleapis.com/google.protobuf.Duration",\n      "value": "1.212s"\n    }',
  },
)

export type ProtobufAny = Static<typeof ProtobufAnySchema>

export const GooglerpcStatusSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    details: Type.Optional(Type.Array(ProtobufAnySchema)),
    message: Type.Optional(Type.String()),
  },
  { ref: 'googlerpcStatus' },
)

export type GooglerpcStatus = Static<typeof GooglerpcStatusSchema>

export const VectaraindexingCustomDimensionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the dimension.' })),
    value: Type.Optional(Type.Number({ description: 'The value of the dimension.' })),
  },
  {
    ref: 'vectaraindexingCustomDimension',
    description:
      'The value of a custom dimension. A valid list of custom dimensions is defined ahead of time for a corpus.',
  },
)

export type VectaraindexingCustomDimension = Static<typeof VectaraindexingCustomDimensionSchema>

export const IndexingSectionSchema = Type.Cyclic(
  {
    IndexingSectionSchema: Type.Object(
      {
        customDims: Type.Optional(
          Type.Array(VectaraindexingCustomDimensionSchema, {
            description:
              'A list of custom dimension values that are included in the generated\nrepresentation of all subsections (i.e. sections contains by this section).',
          }),
        ),
        id: Type.Optional(
          Type.Integer({
            description:
              'Optionally, the unique ID of this section. If set, it will be returned as\nmetadata in query results.',
          }),
        ),
        metadataJson: Type.Optional(
          Type.String({
            description:
              'Metadata about this section. This should be a json string. It is passed\nthrough the system, without being used at indexing time. It can be\nretrieved at query time.',
          }),
        ),
        section: Type.Optional(
          Type.Array(Type.Ref('IndexingSectionSchema'), { description: 'A list of subsections.' }),
        ),
        text: Type.Optional(
          Type.String({ description: 'The text of the section. This should never be empty.' }),
        ),
        title: Type.Optional(
          Type.String({ description: 'Optionally, the title of the section. This may be empty.' }),
        ),
      },
      { description: 'A section within a structured document.' },
    ),
  },
  'IndexingSectionSchema',
  { ref: 'indexingSection' },
)

export type IndexingSection = Static<typeof IndexingSectionSchema>

export const ServingAttributeSchema = Type.Object(
  { name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'servingAttribute' },
)

export type ServingAttribute = Static<typeof ServingAttributeSchema>

export const VectaraservingCustomDimensionSchema = Type.Object(
  { name: Type.Optional(Type.String()), weight: Type.Optional(Type.Number()) },
  {
    ref: 'vectaraservingCustomDimension',
    description: 'Defined the weight of a custom dimension at query time.',
  },
)

export type VectaraservingCustomDimension = Static<typeof VectaraservingCustomDimensionSchema>

export const ServingCorpusKeySchema = Type.Object(
  {
    corpusId: Type.Optional(Type.Integer({ description: 'The Corpus ID.' })),
    customerId: Type.Optional(Type.Integer({ description: 'The Customer ID.' })),
    dim: Type.Optional(
      Type.Array(VectaraservingCustomDimensionSchema, {
        description: 'Weights on custom dimensions for the corpus.',
      }),
    ),
    metadataFilter: Type.Optional(Type.String()),
    semantics: Type.Optional(CorpusKeySemanticsSchema),
  },
  { ref: 'servingCorpusKey' },
)

export type ServingCorpusKey = Static<typeof ServingCorpusKeySchema>

export const ServingQueryRequestSchema = Type.Object(
  {
    corpusKey: Type.Optional(Type.Array(ServingCorpusKeySchema)),
    numResults: Type.Optional(Type.Integer({ description: 'The number of results to return.' })),
    query: Type.Optional(Type.String({ description: 'The query text to use from the end user.' })),
    rerankingConfig: Type.Optional(QueryRequestRerankingConfigSchema),
    start: Type.Optional(Type.Integer()),
  },
  { ref: 'servingQueryRequest' },
)

export type ServingQueryRequest = Static<typeof ServingQueryRequestSchema>

export const ServingBatchQueryRequestSchema = Type.Object(
  { query: Type.Optional(Type.Array(ServingQueryRequestSchema)) },
  { ref: 'servingBatchQueryRequest' },
)

export type ServingBatchQueryRequest = Static<typeof ServingBatchQueryRequestSchema>

export const ServingPerformanceMetricsSchema = Type.Object(
  {
    queryEncodeMs: Type.Optional(
      Type.Integer({ description: 'How long it took to encode the query.' }),
    ),
    rerankMs: Type.Optional(
      Type.Integer({ description: 'How long it took to rerank the results.' }),
    ),
    retrievalMs: Type.Optional(
      Type.Integer({ description: 'How long it took to retrieve relevant results.' }),
    ),
    userdataRetrievalMs: Type.Optional(
      Type.Integer({ description: 'How long it took to retrieve user data.' }),
    ),
  },
  {
    ref: 'servingPerformanceMetrics',
    description: 'Basic performance metrics that can be attached to a server response.',
  },
)

export type ServingPerformanceMetrics = Static<typeof ServingPerformanceMetricsSchema>

export const ServingResponseSetDocumentSchema = Type.Object(
  { id: Type.Optional(Type.String()), metadata: Type.Optional(Type.Array(ServingAttributeSchema)) },
  { ref: 'servingResponseSetDocument' },
)

export type ServingResponseSetDocument = Static<typeof ServingResponseSetDocumentSchema>

export const ServingResponseSchema = Type.Object(
  {
    corpusKey: Type.Optional(ServingCorpusKeySchema),
    documentIndex: Type.Optional(
      Type.Integer({ description: 'Use this ID to find the document in the ResponseSet.' }),
    ),
    metadata: Type.Optional(Type.Array(ServingAttributeSchema)),
    score: Type.Optional(
      Type.Number({
        description:
          'The score used for ranking results.  The higher the score, the better the match.',
      }),
    ),
    text: Type.Optional(Type.String()),
  },
  { ref: 'servingResponse' },
)

export type ServingResponse = Static<typeof ServingResponseSchema>

export const ServingResponseSetSchema = Type.Object(
  {
    document: Type.Optional(Type.Array(ServingResponseSetDocumentSchema)),
    response: Type.Optional(Type.Array(ServingResponseSchema)),
    status: Type.Optional(
      Type.Array(ComvectaraStatusSchema, { description: 'Potentially multiple warnings.' }),
    ),
  },
  { ref: 'servingResponseSet' },
)

export type ServingResponseSet = Static<typeof ServingResponseSetSchema>

export const ServingBatchQueryResponseSchema = Type.Object(
  {
    metrics: Type.Optional(ServingPerformanceMetricsSchema),
    responseSet: Type.Optional(Type.Array(ServingResponseSetSchema)),
    status: Type.Optional(Type.Array(ComvectaraStatusSchema)),
  },
  { ref: 'servingBatchQueryResponse' },
)

export type ServingBatchQueryResponse = Static<typeof ServingBatchQueryResponseSchema>

export const VectaraDeleteDocumentRequestSchema = Type.Object(
  {
    corpusId: Type.Optional(
      Type.String({ description: 'The Corpus ID that contains the document.' }),
    ),
    customerId: Type.Optional(
      Type.String({ description: 'The Customer ID to issue the request for.' }),
    ),
    documentId: Type.Optional(Type.String({ description: 'The Document ID to be deleted.' })),
  },
  {
    ref: 'vectaraDeleteDocumentRequest',
    description: 'Request to delete a document from an index.',
  },
)

export type VectaraDeleteDocumentRequest = Static<typeof VectaraDeleteDocumentRequestSchema>

export const VectaraDeleteDocumentResponseSchema = Type.Object(
  {},
  { ref: 'vectaraDeleteDocumentResponse' },
)

export type VectaraDeleteDocumentResponse = Static<typeof VectaraDeleteDocumentResponseSchema>

export const VectaraindexingDocumentSchema = Type.Object(
  {
    customDims: Type.Optional(
      Type.Array(VectaraindexingCustomDimensionSchema, {
        description:
          'A list of custom dimension values that are included in the generated\nrepresentation of all sections.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'An optional description for the document.' }),
    ),
    documentId: Type.Optional(
      Type.String({ description: 'Client assigned document ID to this document.' }),
    ),
    metadataJson: Type.Optional(
      Type.String({
        description:
          'Metadata about the document. This should be a json string, and it can be\nretrieved at query time.',
      }),
    ),
    section: Type.Optional(
      Type.Array(IndexingSectionSchema, {
        description:
          'The actual content of the document, structured as a repeating list\nof sections.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the document.' })),
  },
  { ref: 'vectaraindexingDocument', description: 'A document to index.' },
)

export type VectaraindexingDocument = Static<typeof VectaraindexingDocumentSchema>

export const VectaraIndexDocumentRequestSchema = Type.Object(
  {
    corpusId: Type.Optional(Type.String()),
    customerId: Type.Optional(Type.String()),
    document: Type.Optional(VectaraindexingDocumentSchema),
  },
  { ref: 'vectaraIndexDocumentRequest' },
)

export type VectaraIndexDocumentRequest = Static<typeof VectaraIndexDocumentRequestSchema>

export const VectaraStorageQuotaSchema = Type.Object(
  {
    numChars: Type.Optional(
      Type.String({
        description: 'The number of chars from the document that consumed the storage quota.',
      }),
    ),
    numMetadataChars: Type.Optional(
      Type.String({
        description:
          'The number of chars in the metadata of the document that consumed the\nstorage quota.',
      }),
    ),
  },
  { ref: 'vectaraStorageQuota' },
)

export type VectaraStorageQuota = Static<typeof VectaraStorageQuotaSchema>

export const VectaraIndexDocumentResponseSchema = Type.Object(
  {
    quotaConsumed: Type.Optional(VectaraStorageQuotaSchema),
    status: Type.Optional(ComvectaraStatusSchema),
  },
  { ref: 'vectaraIndexDocumentResponse' },
)

export type VectaraIndexDocumentResponse = Static<typeof VectaraIndexDocumentResponseSchema>

export const CustomerIdentifierParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ServingBatchQueryRequestSchema)) },
  },
  required: true,
}
