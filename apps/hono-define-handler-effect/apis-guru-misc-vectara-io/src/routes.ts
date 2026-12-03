import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CorpusKeySemanticsSchema = Schema.Literals(['DEFAULT', 'QUERY', 'RESPONSE'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('DEFAULT')))
  .annotate({
    description:
      'Semantics controls the interpretation of the query string by the\nserver, and can be used to override the default semantics assigned\nin the corpus definition.\n\n\n\n\n - DEFAULT: Use corpus-assigned semantics.  This is the most common setting.\n - QUERY: Use query semantics.  This is also common.\n - RESPONSE: Use response semantics.  Usage of this is rare.',
  })

export type CorpusKeySemantics = Schema.Schema.Type<typeof CorpusKeySemanticsSchema>

export const QueryRequestRerankingConfigSchema = Schema.Struct({
  rerankerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Configuration options to apply to the reranking.' })

export type QueryRequestRerankingConfig = Schema.Schema.Type<
  typeof QueryRequestRerankingConfigSchema
>

export const AdminDimensionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description for the custom dimension.' }),
  ),
  indexingDefault: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The default value to give to documents for this custom dimension.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the custom dimension.  The maximum length of the name is\n8 characters.',
    }),
  ),
  servingDefault: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The default weight to give this dimension when running queries. A value of\n0.0, for example, gives it no weight at all.',
    }),
  ),
}).annotate({
  description:
    'A custom dimension is additional numeric metadata that you want to affect\nVectara\'s scoring.  For example, these could be "number of stars" ratings,\nor other business metrics like a product\'s margins that you want to use\nto boost where a result is in the list.',
})

export type AdminDimension = Schema.Schema.Type<typeof AdminDimensionSchema>

export const AdminFilterAttributeLevelSchema = Schema.Literals([
  'FILTER_ATTRIBUTE_LEVEL__UNDEFINED',
  'FILTER_ATTRIBUTE_LEVEL__DOCUMENT',
  'FILTER_ATTRIBUTE_LEVEL__DOCUMENT_PART',
]).pipe(Schema.withDecodingDefault(Effect.succeed('FILTER_ATTRIBUTE_LEVEL__UNDEFINED')))

export type AdminFilterAttributeLevel = Schema.Schema.Type<typeof AdminFilterAttributeLevelSchema>

export const AdminFilterAttributeTypeSchema = Schema.Literals([
  'FILTER_ATTRIBUTE_TYPE__UNDEFINED',
  'FILTER_ATTRIBUTE_TYPE__INTEGER',
  'FILTER_ATTRIBUTE_TYPE__INTEGER_LIST',
  'FILTER_ATTRIBUTE_TYPE__REAL',
  'FILTER_ATTRIBUTE_TYPE__REAL_LIST',
  'FILTER_ATTRIBUTE_TYPE__TEXT',
  'FILTER_ATTRIBUTE_TYPE__TEXT_LIST',
]).pipe(Schema.withDecodingDefault(Effect.succeed('FILTER_ATTRIBUTE_TYPE__UNDEFINED')))

export type AdminFilterAttributeType = Schema.Schema.Type<typeof AdminFilterAttributeTypeSchema>

export const AdminFilterAttributeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description.' }),
  ),
  indexed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the field is indexed for maximum query speed.',
    }),
  ),
  level: Schema.optionalKey(AdminFilterAttributeLevelSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the field, as seen in metadata.' }),
  ),
  type: Schema.optionalKey(AdminFilterAttributeTypeSchema),
}).annotate({ description: 'Defines metadata fields that can be used in predicate queries.' })

export type AdminFilterAttribute = Schema.Schema.Type<typeof AdminFilterAttributeSchema>

export const AdminCorpusSchema = Schema.Struct({
  customDimensions: Schema.optionalKey(Schema.Array(AdminDimensionSchema)),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description for the corpus.' }),
  ),
  dtProvision: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the corpus was provisioned.' }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the corpus is enabled for use or not.' }),
  ),
  encoderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is an advanced setting for changing the underlying model type.  The\ndefault value is "1", which is Vectara\'s high-performing global model.\nUnderlying models may be swapped for some paying customers by contacting\nour support team.',
    }),
  ),
  encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Encryption is on by default and cannot be turned off.',
    }),
  ),
  filterAttributes: Schema.optionalKey(Schema.Array(AdminFilterAttributeSchema)),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Corpus ID.' }),
  ),
  metadataMaxBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'An optional maximum size of the metadata that each document can contain.',
      }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the corpus.' })),
  swapIenc: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The default query encoder is designed for normal question-answering types\nof queries when the text contains the answer.  Swapping the index encoder\nis generally rare, but can be used to help directly match questions to\nquestions.  This can be useful if you have a FAQ dataset and you want to\ndirectly match the user question to the question in the FAQ.',
    }),
  ),
  swapQenc: Schema.optionalKey(Schema.Boolean),
  textless: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When a corpus is "textless", Vectara does not store the original text.\nInstead, Vectara converts the text to vectors and only retains metadata.',
    }),
  ),
})

export type AdminCorpus = Schema.Schema.Type<typeof AdminCorpusSchema>

export const AdminCreateCorpusRequestSchema = Schema.Struct({
  corpus: Schema.optionalKey(AdminCorpusSchema),
})

export type AdminCreateCorpusRequest = Schema.Schema.Type<typeof AdminCreateCorpusRequestSchema>

export const VectaraStatusCodeSchema = Schema.Literals([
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
]).pipe(Schema.withDecodingDefault(Effect.succeed('OK')))

export type VectaraStatusCode = Schema.Schema.Type<typeof VectaraStatusCodeSchema>

export const ComvectaraStatusSchema = Schema.Struct({
  code: Schema.optionalKey(VectaraStatusCodeSchema),
  statusDetail: Schema.optionalKey(Schema.String),
})

export type ComvectaraStatus = Schema.Schema.Type<typeof ComvectaraStatusSchema>

export const AdminCreateCorpusResponseSchema = Schema.Struct({
  corpusId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Corpus ID that was created.' }),
  ),
  status: Schema.optionalKey(ComvectaraStatusSchema),
})

export type AdminCreateCorpusResponse = Schema.Schema.Type<typeof AdminCreateCorpusResponseSchema>

export const AdminDeleteCorpusRequestSchema = Schema.Struct({
  corpusId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Corpus ID to be deleted.' }),
  ),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Customer ID that contains the corpus to be deleted.' }),
  ),
})

export type AdminDeleteCorpusRequest = Schema.Schema.Type<typeof AdminDeleteCorpusRequestSchema>

export const AdminDeleteCorpusResponseSchema = Schema.Struct({
  status: Schema.optionalKey(ComvectaraStatusSchema),
})

export type AdminDeleteCorpusResponse = Schema.Schema.Type<typeof AdminDeleteCorpusResponseSchema>

export const AdminListCorporaRequestSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.String.annotate({ description: 'A regex to match corpora against.' }),
  ),
  numResults: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The maximum results to return.' }),
  ),
  pageKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A key that is passed in to retrieve a specific page of results.',
    }),
  ),
})

export type AdminListCorporaRequest = Schema.Schema.Type<typeof AdminListCorporaRequestSchema>

export const AdminListCorporaResponseSchema = Schema.Struct({
  corpus: Schema.optionalKey(Schema.Array(AdminCorpusSchema)),
  pageKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A key that is passed into a subsequent result in order to\nretrieve the next page of results.',
    }),
  ),
  status: Schema.optionalKey(ComvectaraStatusSchema),
})

export type AdminListCorporaResponse = Schema.Schema.Type<typeof AdminListCorporaResponseSchema>

export const AdminResetCorpusRequestSchema = Schema.Struct({
  corpusId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Corpus ID to be reset.' }),
  ),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Customer ID that contains the corpus to be reset.' }),
  ),
})

export type AdminResetCorpusRequest = Schema.Schema.Type<typeof AdminResetCorpusRequestSchema>

export const AdminResetCorpusResponseSchema = Schema.Struct({
  status: Schema.optionalKey(ComvectaraStatusSchema),
})

export type AdminResetCorpusResponse = Schema.Schema.Type<typeof AdminResetCorpusResponseSchema>

export const ProtobufAnySchema = Schema.Struct({
  typeUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL/resource name that uniquely identifies the type of the serialized\nprotocol buffer message. This string must contain at least\none "/" character. The last segment of the URL\'s path must represent\nthe fully qualified name of the type (as in\n`path/google.protobuf.Duration`). The name should be in a canonical form\n(e.g., leading "." is not accepted).\n\nIn practice, teams usually precompile into the binary all types that they\nexpect it to use in the context of Any. However, for URLs which use the\nscheme `http`, `https`, or no scheme, one can optionally set up a type\nserver that maps type URLs to message definitions as follows:\n\n* If no scheme is provided, `https` is assumed.\n* An HTTP GET on the URL must yield a [google.protobuf.Type][]\n\n\n\n  value in binary format, or produce an error.\n* Applications are allowed to cache lookup results based on the\n\n\n\n  URL, or have them precompiled into a binary to avoid any\n  lookup. Therefore, binary compatibility needs to be preserved\n  on changes to types. (Use versioned type names to manage\n  breaking changes.)\n\nNote: this functionality is not currently available in the official\nprotobuf release, and it is not used for type URLs beginning with\ntype.googleapis.com.\n\nSchemes other than `http`, `https` (or the empty scheme) might be\nused with implementation specific semantics.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Must be a valid serialized protocol buffer of the above specified type.',
    }),
  ),
}).annotate({
  description:
    '`Any` contains an arbitrary serialized protocol buffer message along with a\nURL that describes the type of the serialized message.\n\nProtobuf library provides support to pack/unpack Any values in the form\nof utility functions or additional generated methods of the Any type.\n\nExample 1: Pack and unpack a message in C++.\n\n\n\n\n    Foo foo = ...;\n    Any any;\n    any.PackFrom(foo);\n    ...\n    if (any.UnpackTo(&foo)) {\n      ...\n    }\n\nExample 2: Pack and unpack a message in Java.\n\n\n\n\n    Foo foo = ...;\n    Any any = Any.pack(foo);\n    ...\n    if (any.is(Foo.class)) {\n      foo = any.unpack(Foo.class);\n    }\n\nExample 3: Pack and unpack a message in Python.\n\n\n\n\n    foo = Foo(...)\n    any = Any()\n    any.Pack(foo)\n    ...\n    if any.Is(Foo.DESCRIPTOR):\n      any.Unpack(foo)\n      ...\n\nExample 4: Pack and unpack a message in Go\n\n\n\n\n     foo := &pb.Foo{...}\n     any, err := anypb.New(foo)\n     if err != nil {\n       ...\n     }\n     ...\n     foo := &pb.Foo{}\n     if err := any.UnmarshalTo(foo); err != nil {\n       ...\n     }\n\nThe pack methods provided by protobuf library will by default use\n\'type.googleapis.com/full.type.name\' as the type URL and the unpack\nmethods only use the fully qualified type name after the last \'/\'\nin the type URL, for example "foo.bar.com/x/y.z" will yield type\nname "y.z".\n\n\nJSON\n\nThe JSON representation of an `Any` value uses the regular\nrepresentation of the deserialized, embedded message, with an\nadditional field `@type` which contains the type URL. Example:\n\n\n\n\n    package google.profile;\n    message Person {\n      string first_name = 1;\n      string last_name = 2;\n    }\n\n    {\n      "@type": "type.googleapis.com/google.profile.Person",\n      "firstName": <string>,\n      "lastName": <string>\n    }\n\nIf the embedded message type is well-known and has a custom JSON\nrepresentation, that representation will be embedded adding a field\n`value` which holds the custom JSON in addition to the `@type`\nfield. Example (for message [google.protobuf.Duration][]):\n\n\n\n\n    {\n      "@type": "type.googleapis.com/google.protobuf.Duration",\n      "value": "1.212s"\n    }',
})

export type ProtobufAny = Schema.Schema.Type<typeof ProtobufAnySchema>

export const GooglerpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  details: Schema.optionalKey(Schema.Array(ProtobufAnySchema)),
  message: Schema.optionalKey(Schema.String),
})

export type GooglerpcStatus = Schema.Schema.Type<typeof GooglerpcStatusSchema>

export const VectaraindexingCustomDimensionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the dimension.' })),
  value: Schema.optionalKey(Schema.Number.annotate({ description: 'The value of the dimension.' })),
}).annotate({
  description:
    'The value of a custom dimension. A valid list of custom dimensions is defined ahead of time for a corpus.',
})

export type VectaraindexingCustomDimension = Schema.Schema.Type<
  typeof VectaraindexingCustomDimensionSchema
>

type IndexingSectionType = {
  customDims?: readonly Schema.Schema.Type<typeof VectaraindexingCustomDimensionSchema>[]
  id?: number
  metadataJson?: string
  section?: readonly IndexingSectionType[]
  text?: string
  title?: string
}

export const IndexingSectionSchema: Schema.Codec<IndexingSectionType, unknown> = Schema.Struct({
  customDims: Schema.optionalKey(
    Schema.Array(VectaraindexingCustomDimensionSchema).annotate({
      description:
        'A list of custom dimension values that are included in the generated\nrepresentation of all subsections (i.e. sections contains by this section).',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optionally, the unique ID of this section. If set, it will be returned as\nmetadata in query results.',
    }),
  ),
  metadataJson: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Metadata about this section. This should be a json string. It is passed\nthrough the system, without being used at indexing time. It can be\nretrieved at query time.',
    }),
  ),
  section: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => IndexingSectionSchema)).annotate({
      description: 'A list of subsections.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text of the section. This should never be empty.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optionally, the title of the section. This may be empty.',
    }),
  ),
}).annotate({ description: 'A section within a structured document.' })

export type IndexingSection = Schema.Schema.Type<typeof IndexingSectionSchema>

export const ServingAttributeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type ServingAttribute = Schema.Schema.Type<typeof ServingAttributeSchema>

export const VectaraservingCustomDimensionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number),
}).annotate({ description: 'Defined the weight of a custom dimension at query time.' })

export type VectaraservingCustomDimension = Schema.Schema.Type<
  typeof VectaraservingCustomDimensionSchema
>

export const ServingCorpusKeySchema = Schema.Struct({
  corpusId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Corpus ID.' }),
  ),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Customer ID.' }),
  ),
  dim: Schema.optionalKey(
    Schema.Array(VectaraservingCustomDimensionSchema).annotate({
      description: 'Weights on custom dimensions for the corpus.',
    }),
  ),
  metadataFilter: Schema.optionalKey(Schema.String),
  semantics: Schema.optionalKey(CorpusKeySemanticsSchema),
})

export type ServingCorpusKey = Schema.Schema.Type<typeof ServingCorpusKeySchema>

export const ServingQueryRequestSchema = Schema.Struct({
  corpusKey: Schema.optionalKey(Schema.Array(ServingCorpusKeySchema)),
  numResults: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of results to return.' }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({ description: 'The query text to use from the end user.' }),
  ),
  rerankingConfig: Schema.optionalKey(QueryRequestRerankingConfigSchema),
  start: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ServingQueryRequest = Schema.Schema.Type<typeof ServingQueryRequestSchema>

export const ServingBatchQueryRequestSchema = Schema.Struct({
  query: Schema.optionalKey(Schema.Array(ServingQueryRequestSchema)),
})

export type ServingBatchQueryRequest = Schema.Schema.Type<typeof ServingBatchQueryRequestSchema>

export const ServingPerformanceMetricsSchema = Schema.Struct({
  queryEncodeMs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'How long it took to encode the query.' }),
  ),
  rerankMs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'How long it took to rerank the results.' }),
  ),
  retrievalMs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'How long it took to retrieve relevant results.' }),
  ),
  userdataRetrievalMs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'How long it took to retrieve user data.' }),
  ),
}).annotate({ description: 'Basic performance metrics that can be attached to a server response.' })

export type ServingPerformanceMetrics = Schema.Schema.Type<typeof ServingPerformanceMetricsSchema>

export const ServingResponseSetDocumentSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(Schema.Array(ServingAttributeSchema)),
})

export type ServingResponseSetDocument = Schema.Schema.Type<typeof ServingResponseSetDocumentSchema>

export const ServingResponseSchema = Schema.Struct({
  corpusKey: Schema.optionalKey(ServingCorpusKeySchema),
  documentIndex: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Use this ID to find the document in the ResponseSet.' }),
  ),
  metadata: Schema.optionalKey(Schema.Array(ServingAttributeSchema)),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The score used for ranking results.  The higher the score, the better the match.',
    }),
  ),
  text: Schema.optionalKey(Schema.String),
})

export type ServingResponse = Schema.Schema.Type<typeof ServingResponseSchema>

export const ServingResponseSetSchema = Schema.Struct({
  document: Schema.optionalKey(Schema.Array(ServingResponseSetDocumentSchema)),
  response: Schema.optionalKey(Schema.Array(ServingResponseSchema)),
  status: Schema.optionalKey(
    Schema.Array(ComvectaraStatusSchema).annotate({
      description: 'Potentially multiple warnings.',
    }),
  ),
})

export type ServingResponseSet = Schema.Schema.Type<typeof ServingResponseSetSchema>

export const ServingBatchQueryResponseSchema = Schema.Struct({
  metrics: Schema.optionalKey(ServingPerformanceMetricsSchema),
  responseSet: Schema.optionalKey(Schema.Array(ServingResponseSetSchema)),
  status: Schema.optionalKey(Schema.Array(ComvectaraStatusSchema)),
})

export type ServingBatchQueryResponse = Schema.Schema.Type<typeof ServingBatchQueryResponseSchema>

export const VectaraDeleteDocumentRequestSchema = Schema.Struct({
  corpusId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Corpus ID that contains the document.' }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Customer ID to issue the request for.' }),
  ),
  documentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Document ID to be deleted.' }),
  ),
}).annotate({ description: 'Request to delete a document from an index.' })

export type VectaraDeleteDocumentRequest = Schema.Schema.Type<
  typeof VectaraDeleteDocumentRequestSchema
>

export const VectaraDeleteDocumentResponseSchema = Schema.Struct({})

export type VectaraDeleteDocumentResponse = Schema.Schema.Type<
  typeof VectaraDeleteDocumentResponseSchema
>

export const VectaraindexingDocumentSchema = Schema.Struct({
  customDims: Schema.optionalKey(
    Schema.Array(VectaraindexingCustomDimensionSchema).annotate({
      description:
        'A list of custom dimension values that are included in the generated\nrepresentation of all sections.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description for the document.' }),
  ),
  documentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client assigned document ID to this document.' }),
  ),
  metadataJson: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Metadata about the document. This should be a json string, and it can be\nretrieved at query time.',
    }),
  ),
  section: Schema.optionalKey(
    Schema.Array(IndexingSectionSchema).annotate({
      description:
        'The actual content of the document, structured as a repeating list\nof sections.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the document.' })),
}).annotate({ description: 'A document to index.' })

export type VectaraindexingDocument = Schema.Schema.Type<typeof VectaraindexingDocumentSchema>

export const VectaraIndexDocumentRequestSchema = Schema.Struct({
  corpusId: Schema.optionalKey(Schema.String),
  customerId: Schema.optionalKey(Schema.String),
  document: Schema.optionalKey(VectaraindexingDocumentSchema),
})

export type VectaraIndexDocumentRequest = Schema.Schema.Type<
  typeof VectaraIndexDocumentRequestSchema
>

export const VectaraStorageQuotaSchema = Schema.Struct({
  numChars: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of chars from the document that consumed the storage quota.',
    }),
  ),
  numMetadataChars: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of chars in the metadata of the document that consumed the\nstorage quota.',
    }),
  ),
})

export type VectaraStorageQuota = Schema.Schema.Type<typeof VectaraStorageQuotaSchema>

export const VectaraIndexDocumentResponseSchema = Schema.Struct({
  quotaConsumed: Schema.optionalKey(VectaraStorageQuotaSchema),
  status: Schema.optionalKey(ComvectaraStatusSchema),
})

export type VectaraIndexDocumentResponse = Schema.Schema.Type<
  typeof VectaraIndexDocumentResponseSchema
>

export const CustomerIdentifierParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())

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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(AdminCreateCorpusRequestSchema),
  response: Schema.toStandardSchemaV1(AdminCreateCorpusResponseSchema),
})

export const postV1DeleteCorpusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(AdminDeleteCorpusRequestSchema),
  response: Schema.toStandardSchemaV1(AdminDeleteCorpusResponseSchema),
})

export const postV1DeleteDocHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(VectaraDeleteDocumentRequestSchema),
  response: Schema.toStandardSchemaV1(VectaraDeleteDocumentResponseSchema),
})

export const postV1IndexHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(VectaraIndexDocumentRequestSchema),
  response: Schema.toStandardSchemaV1(VectaraIndexDocumentResponseSchema),
})

export const postV1ListCorporaHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(AdminListCorporaRequestSchema),
  response: Schema.toStandardSchemaV1(AdminListCorporaResponseSchema),
})

export const postV1QueryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ServingBatchQueryRequestSchema),
  response: Schema.toStandardSchemaV1(ServingBatchQueryResponseSchema),
})

export const postV1ResetCorpusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(AdminResetCorpusRequestSchema),
  response: Schema.toStandardSchemaV1(AdminResetCorpusResponseSchema),
})

export const postV1StreamQueryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ServingBatchQueryRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      error: Schema.optionalKey(GooglerpcStatusSchema),
      result: Schema.optionalKey(ServingResponseSetSchema),
    }),
  ),
})

export const postV1UploadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      c: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      o: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      d: Schema.optionalKey(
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
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      doc_metadata: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A JSON string of any additional metadata you want attached to the file.',
        }),
      ),
      file: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'The file to be indexed into Vectara.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      response: Schema.optionalKey(
        Schema.Struct({
          quotaConsumed: Schema.optionalKey(
            Schema.Struct({
              numChars: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The number of characters Vectara indexed from the file uploaded.',
                }),
              ),
              numMetadataChars: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The number of metadata characters Vectara indexed from the file uploaded.',
                }),
              ),
            }),
          ),
          status: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    }),
  ),
})
