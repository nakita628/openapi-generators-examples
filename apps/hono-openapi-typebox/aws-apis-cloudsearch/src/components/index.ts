import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const FieldNameSchema = Type.String({
  ref: 'FieldName',
  pattern: '[a-z][a-z0-9_]*',
  minLength: 1,
  maxLength: 64,
  description:
    "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
})

export type FieldName = Static<typeof FieldNameSchema>

export const FieldNameListSchema = Type.Array(FieldNameSchema, {
  ref: 'FieldNameList',
  description: 'A list of field names.',
})

export type FieldNameList = Static<typeof FieldNameListSchema>

export const BuildSuggestersResponseSchema = Type.Object(
  { FieldNames: Type.Optional(FieldNameListSchema) },
  {
    ref: 'BuildSuggestersResponse',
    description:
      'The result of a <code>BuildSuggester</code> request. Contains a list of the fields used for suggestions.',
  },
)

export type BuildSuggestersResponse = Static<typeof BuildSuggestersResponseSchema>

export const BaseExceptionSchema = Type.Any({ ref: 'BaseException' })

export type BaseException = Static<typeof BaseExceptionSchema>

export const InternalExceptionSchema = Type.Any({ ref: 'InternalException' })

export type InternalException = Static<typeof InternalExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const DomainIdSchema = Type.String({
  ref: 'DomainId',
  minLength: 1,
  maxLength: 64,
  description: 'An internally generated unique identifier for a domain.',
})

export type DomainId = Static<typeof DomainIdSchema>

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  pattern: '[a-z][a-z0-9\\-]+',
  minLength: 3,
  maxLength: 28,
  description:
    'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
})

export type DomainName = Static<typeof DomainNameSchema>

export const ARNSchema = Type.String({
  ref: 'ARN',
  description:
    'The Amazon Resource Name (ARN) of the search domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
})

export type ARN = Static<typeof ARNSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ServiceUrlSchema = Type.String({
  ref: 'ServiceUrl',
  description:
    'The endpoint to which service requests can be submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code>.',
})

export type ServiceUrl = Static<typeof ServiceUrlSchema>

export const ServiceEndpointSchema = Type.Object(
  { Endpoint: Type.Optional(ServiceUrlSchema) },
  {
    ref: 'ServiceEndpoint',
    description: 'The endpoint to which service requests can be submitted.',
  },
)

export type ServiceEndpoint = Static<typeof ServiceEndpointSchema>

export const SearchInstanceTypeSchema = Type.String({
  ref: 'SearchInstanceType',
  description:
    'The instance type (such as <code>search.m1.small</code>) that is being used to process search requests.',
})

export type SearchInstanceType = Static<typeof SearchInstanceTypeSchema>

export const PartitionCountSchema = Type.Integer({
  ref: 'PartitionCount',
  minimum: 1,
  description: "The number of partitions used to hold the domain's index.",
})

export type PartitionCount = Static<typeof PartitionCountSchema>

export const InstanceCountSchema = Type.Integer({ ref: 'InstanceCount', minimum: 1 })

export type InstanceCount = Static<typeof InstanceCountSchema>

export const MaximumReplicationCountSchema = Type.Integer({
  ref: 'MaximumReplicationCount',
  minimum: 1,
})

export type MaximumReplicationCount = Static<typeof MaximumReplicationCountSchema>

export const MaximumPartitionCountSchema = Type.Integer({
  ref: 'MaximumPartitionCount',
  minimum: 1,
})

export type MaximumPartitionCount = Static<typeof MaximumPartitionCountSchema>

export const LimitsSchema = Type.Object(
  {
    MaximumReplicationCount: MaximumReplicationCountSchema,
    MaximumPartitionCount: MaximumPartitionCountSchema,
  },
  { ref: 'Limits' },
)

export type Limits = Static<typeof LimitsSchema>

export const DomainStatusSchema = Type.Object(
  {
    DomainId: DomainIdSchema,
    DomainName: DomainNameSchema,
    ARN: Type.Optional(ARNSchema),
    Created: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if the search domain is created. It can take several minutes to initialize a domain when <a>CreateDomain</a> is called. Newly created search domains are returned from <a>DescribeDomains</a> with a false value for Created until domain creation is complete.',
        }),
      ]),
    ),
    Deleted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if the search domain has been deleted. The system must clean up resources dedicated to the search domain when <a>DeleteDomain</a> is called. Newly deleted search domains are returned from <a>DescribeDomains</a> with a true value for IsDeleted for several minutes until resource cleanup is complete.',
        }),
      ]),
    ),
    DocService: Type.Optional(
      Type.Intersect([
        ServiceEndpointSchema,
        Type.Any({
          description: 'The service endpoint for updating documents in a search domain.',
        }),
      ]),
    ),
    SearchService: Type.Optional(
      Type.Intersect([
        ServiceEndpointSchema,
        Type.Any({
          description: 'The service endpoint for requesting search results from a search domain.',
        }),
      ]),
    ),
    RequiresIndexDocuments: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'True if <a>IndexDocuments</a> needs to be called to activate the current domain configuration.',
      }),
    ]),
    Processing: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if processing is being done to activate the current domain configuration.',
        }),
      ]),
    ),
    SearchInstanceType: Type.Optional(
      Type.Intersect([
        SearchInstanceTypeSchema,
        Type.Any({
          description: 'The instance type that is being used to process search requests.',
        }),
      ]),
    ),
    SearchPartitionCount: Type.Optional(
      Type.Intersect([
        PartitionCountSchema,
        Type.Any({
          description: 'The number of partitions across which the search index is spread.',
        }),
      ]),
    ),
    SearchInstanceCount: Type.Optional(
      Type.Intersect([
        InstanceCountSchema,
        Type.Any({
          description:
            'The number of search instances that are available to process search requests.',
        }),
      ]),
    ),
    Limits: Type.Optional(LimitsSchema),
  },
  { ref: 'DomainStatus', description: 'The current status of the search domain.' },
)

export type DomainStatus = Static<typeof DomainStatusSchema>

export const CreateDomainResponseSchema = Type.Object(
  { DomainStatus: Type.Optional(DomainStatusSchema) },
  {
    ref: 'CreateDomainResponse',
    description:
      'The result of a <code>CreateDomainRequest</code>. Contains the status of a newly created domain.',
  },
)

export type CreateDomainResponse = Static<typeof CreateDomainResponseSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const StandardNameSchema = Type.String({
  ref: 'StandardName',
  pattern: '[a-z][a-z0-9_]*',
  minLength: 1,
  maxLength: 64,
  description:
    'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
})

export type StandardName = Static<typeof StandardNameSchema>

export const AnalysisSchemeLanguageSchema = Type.Union(
  [
    Type.Literal('ar'),
    Type.Literal('bg'),
    Type.Literal('ca'),
    Type.Literal('cs'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('es'),
    Type.Literal('eu'),
    Type.Literal('fa'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('ga'),
    Type.Literal('gl'),
    Type.Literal('he'),
    Type.Literal('hi'),
    Type.Literal('hu'),
    Type.Literal('hy'),
    Type.Literal('id'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('lv'),
    Type.Literal('mul'),
    Type.Literal('nl'),
    Type.Literal('no'),
    Type.Literal('pt'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sv'),
    Type.Literal('th'),
    Type.Literal('tr'),
    Type.Literal('zh-Hans'),
    Type.Literal('zh-Hant'),
  ],
  {
    ref: 'AnalysisSchemeLanguage',
    description:
      'An <a href="http://tools.ietf.org/html/rfc4646" target="_blank">IETF RFC 4646</a> language code or <code>mul</code> for multiple languages.',
  },
)

export type AnalysisSchemeLanguage = Static<typeof AnalysisSchemeLanguageSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AlgorithmicStemmingSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('minimal'), Type.Literal('light'), Type.Literal('full')],
  { ref: 'AlgorithmicStemming' },
)

export type AlgorithmicStemming = Static<typeof AlgorithmicStemmingSchema>

export const AnalysisOptionsSchema = Type.Object(
  {
    Synonyms: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A JSON object that defines synonym groups and aliases. A synonym group is an array of arrays, where each sub-array is a group of terms where each term in the group is considered a synonym of every other term in the group. The aliases value is an object that contains a collection of string:value pairs where the string specifies a term and the array of values specifies each of the aliases for that term. An alias is considered a synonym of the specified term, but the term is not considered a synonym of the alias. For more information about specifying synonyms, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html#synonyms">Synonyms</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
        }),
      ]),
    ),
    Stopwords: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A JSON array of terms to ignore during indexing and searching. For example, <code>["a", "an", "the", "of"]</code>. The stopwords dictionary must explicitly list each word you want to ignore. Wildcards and regular expressions are not supported. ',
        }),
      ]),
    ),
    StemmingDictionary: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A JSON object that contains a collection of string:value pairs that each map a term to its stem. For example, <code>{"term1": "stem1", "term2": "stem2", "term3": "stem3"}</code>. The stemming dictionary is applied in addition to any algorithmic stemming. This enables you to override the results of the algorithmic stemming to correct specific cases of overstemming or understemming. The maximum size of a stemming dictionary is 500 KB.',
        }),
      ]),
    ),
    JapaneseTokenizationDictionary: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A JSON array that contains a collection of terms, tokens, readings and part of speech for Japanese Tokenizaiton. The Japanese tokenization dictionary enables you to override the default tokenization for selected terms. This is only valid for Japanese language fields.',
        }),
      ]),
    ),
    AlgorithmicStemming: Type.Optional(
      Type.Intersect([
        AlgorithmicStemmingSchema,
        Type.Any({
          description:
            'The level of algorithmic stemming to perform: <code>none</code>, <code>minimal</code>, <code>light</code>, or <code>full</code>. The available levels vary depending on the language. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/text-processing.html#text-processing-settings" target="_blank">Language Specific Text Processing Settings</a> in the <i>Amazon CloudSearch Developer Guide</i> ',
        }),
      ]),
    ),
  },
  {
    ref: 'AnalysisOptions',
    description:
      'Synonyms, stopwords, and stemming options for an analysis scheme. Includes tokenization dictionary for Japanese.',
  },
)

export type AnalysisOptions = Static<typeof AnalysisOptionsSchema>

export const AnalysisSchemeSchema = Type.Object(
  {
    AnalysisSchemeName: StandardNameSchema,
    AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
    AnalysisOptions: Type.Optional(AnalysisOptionsSchema),
  },
  {
    ref: 'AnalysisScheme',
    description:
      'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
  },
)

export type AnalysisScheme = Static<typeof AnalysisSchemeSchema>

export const UpdateTimestampSchema = Type.String({ ref: 'UpdateTimestamp', format: 'date-time' })

export type UpdateTimestamp = Static<typeof UpdateTimestampSchema>

export const UIntValueSchema = Type.Integer({ ref: 'UIntValue', minimum: 0 })

export type UIntValue = Static<typeof UIntValueSchema>

export const OptionStateSchema = Type.Union(
  [
    Type.Literal('RequiresIndexDocuments'),
    Type.Literal('Processing'),
    Type.Literal('Active'),
    Type.Literal('FailedToValidate'),
  ],
  {
    ref: 'OptionState',
    description:
      "<p>The state of processing a change to an option. One of:</p> <ul> <li>RequiresIndexDocuments: The option's latest value will not be deployed until <a>IndexDocuments</a> has been called and indexing is complete.</li> <li>Processing: The option's latest value is in the process of being activated.</li> <li>Active: The option's latest value is fully deployed. </li> <li>FailedToValidate: The option value is not compatible with the domain's data and cannot be used to index the data. You must either modify the option value or update or remove the incompatible documents.</li> </ul>",
  },
)

export type OptionState = Static<typeof OptionStateSchema>

export const OptionStatusSchema = Type.Object(
  {
    CreationDate: Type.Intersect([
      UpdateTimestampSchema,
      Type.Any({ description: 'A timestamp for when this option was created.' }),
    ]),
    UpdateDate: Type.Intersect([
      UpdateTimestampSchema,
      Type.Any({ description: 'A timestamp for when this option was last updated.' }),
    ]),
    UpdateVersion: Type.Optional(
      Type.Intersect([
        UIntValueSchema,
        Type.Any({
          description: 'A unique integer that indicates when this option was last updated.',
        }),
      ]),
    ),
    State: Type.Intersect([
      OptionStateSchema,
      Type.Any({
        description:
          "<p>The state of processing a change to an option. Possible values:</p><ul> <li><code>RequiresIndexDocuments</code>: the option's latest value will not be deployed until <a>IndexDocuments</a> has been called and indexing is complete.</li> <li><code>Processing</code>: the option's latest value is in the process of being activated. </li> <li><code>Active</code>: the option's latest value is completely deployed.</li> <li><code>FailedToValidate</code>: the option value is not compatible with the domain's data and cannot be used to index the data. You must either modify the option value or update or remove the incompatible documents.</li> </ul>",
      }),
    ]),
    PendingDeletion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates that the option will be deleted once processing is complete.',
        }),
      ]),
    ),
  },
  { ref: 'OptionStatus', description: 'The status of domain configuration option.' },
)

export type OptionStatus = Static<typeof OptionStatusSchema>

export const AnalysisSchemeStatusSchema = Type.Object(
  { Options: AnalysisSchemeSchema, Status: OptionStatusSchema },
  {
    ref: 'AnalysisSchemeStatus',
    description: 'The status and configuration of an <code>AnalysisScheme</code>.',
  },
)

export type AnalysisSchemeStatus = Static<typeof AnalysisSchemeStatusSchema>

export const DefineAnalysisSchemeResponseSchema = Type.Object(
  { AnalysisScheme: AnalysisSchemeStatusSchema },
  {
    ref: 'DefineAnalysisSchemeResponse',
    description:
      'The result of a <code><a>DefineAnalysisScheme</a></code> request. Contains the status of the newly-configured analysis scheme.',
  },
)

export type DefineAnalysisSchemeResponse = Static<typeof DefineAnalysisSchemeResponseSchema>

export const InvalidTypeExceptionSchema = Type.Any({ ref: 'InvalidTypeException' })

export type InvalidTypeException = Static<typeof InvalidTypeExceptionSchema>

export const ExpressionValueSchema = Type.String({
  ref: 'ExpressionValue',
  minLength: 1,
  maxLength: 10240,
  description:
    'The expression to evaluate for sorting while processing a search request. The <code>Expression</code> syntax is based on JavaScript expressions. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
})

export type ExpressionValue = Static<typeof ExpressionValueSchema>

export const ExpressionSchema = Type.Object(
  { ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema },
  {
    ref: 'Expression',
    description:
      'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
  },
)

export type Expression = Static<typeof ExpressionSchema>

export const ExpressionStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          'The expression that is evaluated for sorting while processing a search request.',
      }),
    ]),
    Status: OptionStatusSchema,
  },
  {
    ref: 'ExpressionStatus',
    description: 'The value of an <code>Expression</code> and its current status.',
  },
)

export type ExpressionStatus = Static<typeof ExpressionStatusSchema>

export const DefineExpressionResponseSchema = Type.Object(
  { Expression: ExpressionStatusSchema },
  {
    ref: 'DefineExpressionResponse',
    description:
      'The result of a <code>DefineExpression</code> request. Contains the status of the newly-configured expression.',
  },
)

export type DefineExpressionResponse = Static<typeof DefineExpressionResponseSchema>

export const DynamicFieldNameSchema = Type.String({
  ref: 'DynamicFieldName',
  pattern: '([a-z][a-z0-9_]*\\*?|\\*[a-z0-9_]*)',
  minLength: 1,
  maxLength: 64,
})

export type DynamicFieldName = Static<typeof DynamicFieldNameSchema>

export const IndexFieldTypeSchema = Type.Union(
  [
    Type.Literal('int'),
    Type.Literal('double'),
    Type.Literal('literal'),
    Type.Literal('text'),
    Type.Literal('date'),
    Type.Literal('latlon'),
    Type.Literal('int-array'),
    Type.Literal('double-array'),
    Type.Literal('literal-array'),
    Type.Literal('text-array'),
    Type.Literal('date-array'),
  ],
  {
    ref: 'IndexFieldType',
    description:
      'The type of field. The valid options for a field depend on the field type. For more information about the supported field types, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
  },
)

export type IndexFieldType = Static<typeof IndexFieldTypeSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const IntOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
        }),
      ]),
    ),
    SourceField: Type.Optional(
      Type.Intersect([
        FieldNameSchema,
        Type.Any({ description: 'The name of the source field to map to the field. ' }),
      ]),
    ),
    FacetEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether facet information can be returned for the field.' }),
      ]),
    ),
    SearchEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the contents of the field are searchable.' }),
      ]),
    ),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
    SortEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the field can be used to sort the search results.' }),
      ]),
    ),
  },
  {
    ref: 'IntOptions',
    description:
      'Options for a 64-bit signed integer field. Present if <code>IndexFieldType</code> specifies the field is of type <code>int</code>. All options are enabled by default.',
  },
)

export type IntOptions = Static<typeof IntOptionsSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const DoubleOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
        }),
      ]),
    ),
    SourceField: Type.Optional(
      Type.Intersect([
        FieldNameSchema,
        Type.Any({ description: 'The name of the source field to map to the field. ' }),
      ]),
    ),
    FacetEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether facet information can be returned for the field.' }),
      ]),
    ),
    SearchEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the contents of the field are searchable.' }),
      ]),
    ),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
    SortEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the field can be used to sort the search results.' }),
      ]),
    ),
  },
  {
    ref: 'DoubleOptions',
    description:
      'Options for a double-precision 64-bit floating point field. Present if <code>IndexFieldType</code> specifies the field is of type <code>double</code>. All options are enabled by default.',
  },
)

export type DoubleOptions = Static<typeof DoubleOptionsSchema>

export const FieldValueSchema = Type.String({
  ref: 'FieldValue',
  minLength: 0,
  maxLength: 1024,
  description: 'The value of a field attribute.',
})

export type FieldValue = Static<typeof FieldValueSchema>

export const LiteralOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        FieldValueSchema,
        Type.Any({
          description: "A value to use for the field if the field isn't specified for a document.",
        }),
      ]),
    ),
    SourceField: Type.Optional(FieldNameSchema),
    FacetEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether facet information can be returned for the field.' }),
      ]),
    ),
    SearchEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the contents of the field are searchable.' }),
      ]),
    ),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
    SortEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the field can be used to sort the search results.' }),
      ]),
    ),
  },
  {
    ref: 'LiteralOptions',
    description:
      'Options for literal field. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal</code>. All options are enabled by default.',
  },
)

export type LiteralOptions = Static<typeof LiteralOptionsSchema>

export const WordSchema = Type.String({ ref: 'Word', pattern: '[\\S]+' })

export type Word = Static<typeof WordSchema>

export const TextOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        FieldValueSchema,
        Type.Any({
          description: "A value to use for the field if the field isn't specified for a document.",
        }),
      ]),
    ),
    SourceField: Type.Optional(FieldNameSchema),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
    SortEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the field can be used to sort the search results.' }),
      ]),
    ),
    HighlightEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether highlights can be returned for the field.' }),
      ]),
    ),
    AnalysisScheme: Type.Optional(
      Type.Intersect([
        WordSchema,
        Type.Any({ description: 'The name of an analysis scheme for a <code>text</code> field.' }),
      ]),
    ),
  },
  {
    ref: 'TextOptions',
    description:
      'Options for text field. Present if <code>IndexFieldType</code> specifies the field is of type <code>text</code>. A <code>text</code> field is always searchable. All options are enabled by default.',
  },
)

export type TextOptions = Static<typeof TextOptionsSchema>

export const DateOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        FieldValueSchema,
        Type.Any({
          description: "A value to use for the field if the field isn't specified for a document.",
        }),
      ]),
    ),
    SourceField: Type.Optional(FieldNameSchema),
    FacetEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether facet information can be returned for the field.' }),
      ]),
    ),
    SearchEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the contents of the field are searchable.' }),
      ]),
    ),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
    SortEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the field can be used to sort the search results.' }),
      ]),
    ),
  },
  {
    ref: 'DateOptions',
    description:
      'Options for a date field. Dates and times are specified in UTC (Coordinated Universal Time) according to IETF RFC3339: yyyy-mm-ddT00:00:00Z. Present if <code>IndexFieldType</code> specifies the field is of type <code>date</code>. All options are enabled by default.',
  },
)

export type DateOptions = Static<typeof DateOptionsSchema>

export const LatLonOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        FieldValueSchema,
        Type.Any({
          description: "A value to use for the field if the field isn't specified for a document.",
        }),
      ]),
    ),
    SourceField: Type.Optional(FieldNameSchema),
    FacetEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether facet information can be returned for the field.' }),
      ]),
    ),
    SearchEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the contents of the field are searchable.' }),
      ]),
    ),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
    SortEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the field can be used to sort the search results.' }),
      ]),
    ),
  },
  {
    ref: 'LatLonOptions',
    description:
      'Options for a latlon field. A latlon field contains a location stored as a latitude and longitude value pair. Present if <code>IndexFieldType</code> specifies the field is of type <code>latlon</code>. All options are enabled by default.',
  },
)

export type LatLonOptions = Static<typeof LatLonOptionsSchema>

export const FieldNameCommaListSchema = Type.String({
  ref: 'FieldNameCommaList',
  pattern: '\\s*[a-z*][a-z0-9_]*\\*?\\s*(,\\s*[a-z*][a-z0-9_]*\\*?\\s*)*',
})

export type FieldNameCommaList = Static<typeof FieldNameCommaListSchema>

export const IntArrayOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: "A value to use for the field if the field isn't specified for a document.",
        }),
      ]),
    ),
    SourceFields: Type.Optional(
      Type.Intersect([
        FieldNameCommaListSchema,
        Type.Any({ description: 'A list of source fields to map to the field. ' }),
      ]),
    ),
    FacetEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether facet information can be returned for the field.' }),
      ]),
    ),
    SearchEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the contents of the field are searchable.' }),
      ]),
    ),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
  },
  {
    ref: 'IntArrayOptions',
    description:
      'Options for a field that contains an array of 64-bit signed integers. Present if <code>IndexFieldType</code> specifies the field is of type <code>int-array</code>. All options are enabled by default.',
  },
)

export type IntArrayOptions = Static<typeof IntArrayOptionsSchema>

export const DoubleArrayOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: "A value to use for the field if the field isn't specified for a document.",
        }),
      ]),
    ),
    SourceFields: Type.Optional(
      Type.Intersect([
        FieldNameCommaListSchema,
        Type.Any({ description: 'A list of source fields to map to the field. ' }),
      ]),
    ),
    FacetEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether facet information can be returned for the field.' }),
      ]),
    ),
    SearchEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the contents of the field are searchable.' }),
      ]),
    ),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
  },
  {
    ref: 'DoubleArrayOptions',
    description:
      'Options for a field that contains an array of double-precision 64-bit floating point values. Present if <code>IndexFieldType</code> specifies the field is of type <code>double-array</code>. All options are enabled by default.',
  },
)

export type DoubleArrayOptions = Static<typeof DoubleArrayOptionsSchema>

export const LiteralArrayOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        FieldValueSchema,
        Type.Any({
          description: "A value to use for the field if the field isn't specified for a document.",
        }),
      ]),
    ),
    SourceFields: Type.Optional(
      Type.Intersect([
        FieldNameCommaListSchema,
        Type.Any({ description: 'A list of source fields to map to the field. ' }),
      ]),
    ),
    FacetEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether facet information can be returned for the field.' }),
      ]),
    ),
    SearchEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the contents of the field are searchable.' }),
      ]),
    ),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
  },
  {
    ref: 'LiteralArrayOptions',
    description:
      'Options for a field that contains an array of literal strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal-array</code>. All options are enabled by default.',
  },
)

export type LiteralArrayOptions = Static<typeof LiteralArrayOptionsSchema>

export const TextArrayOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        FieldValueSchema,
        Type.Any({
          description: "A value to use for the field if the field isn't specified for a document.",
        }),
      ]),
    ),
    SourceFields: Type.Optional(
      Type.Intersect([
        FieldNameCommaListSchema,
        Type.Any({ description: 'A list of source fields to map to the field. ' }),
      ]),
    ),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
    HighlightEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether highlights can be returned for the field.' }),
      ]),
    ),
    AnalysisScheme: Type.Optional(
      Type.Intersect([
        WordSchema,
        Type.Any({
          description: 'The name of an analysis scheme for a <code>text-array</code> field.',
        }),
      ]),
    ),
  },
  {
    ref: 'TextArrayOptions',
    description:
      'Options for a field that contains an array of text strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>text-array</code>. A <code>text-array</code> field is always searchable. All options are enabled by default.',
  },
)

export type TextArrayOptions = Static<typeof TextArrayOptionsSchema>

export const DateArrayOptionsSchema = Type.Object(
  {
    DefaultValue: Type.Optional(
      Type.Intersect([
        FieldValueSchema,
        Type.Any({
          description: "A value to use for the field if the field isn't specified for a document.",
        }),
      ]),
    ),
    SourceFields: Type.Optional(
      Type.Intersect([
        FieldNameCommaListSchema,
        Type.Any({ description: 'A list of source fields to map to the field. ' }),
      ]),
    ),
    FacetEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether facet information can be returned for the field.' }),
      ]),
    ),
    SearchEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the contents of the field are searchable.' }),
      ]),
    ),
    ReturnEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the contents of the field can be returned in the search results.',
        }),
      ]),
    ),
  },
  {
    ref: 'DateArrayOptions',
    description:
      'Options for a field that contains an array of dates. Present if <code>IndexFieldType</code> specifies the field is of type <code>date-array</code>. All options are enabled by default.',
  },
)

export type DateArrayOptions = Static<typeof DateArrayOptionsSchema>

export const IndexFieldSchema = Type.Object(
  {
    IndexFieldName: Type.Intersect([
      DynamicFieldNameSchema,
      Type.Any({
        description:
          "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
      }),
    ]),
    IndexFieldType: IndexFieldTypeSchema,
    IntOptions: Type.Optional(IntOptionsSchema),
    DoubleOptions: Type.Optional(DoubleOptionsSchema),
    LiteralOptions: Type.Optional(LiteralOptionsSchema),
    TextOptions: Type.Optional(TextOptionsSchema),
    DateOptions: Type.Optional(DateOptionsSchema),
    LatLonOptions: Type.Optional(LatLonOptionsSchema),
    IntArrayOptions: Type.Optional(IntArrayOptionsSchema),
    DoubleArrayOptions: Type.Optional(DoubleArrayOptionsSchema),
    LiteralArrayOptions: Type.Optional(LiteralArrayOptionsSchema),
    TextArrayOptions: Type.Optional(TextArrayOptionsSchema),
    DateArrayOptions: Type.Optional(DateArrayOptionsSchema),
  },
  {
    ref: 'IndexField',
    description:
      'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
  },
)

export type IndexField = Static<typeof IndexFieldSchema>

export const IndexFieldStatusSchema = Type.Object(
  { Options: IndexFieldSchema, Status: OptionStatusSchema },
  {
    ref: 'IndexFieldStatus',
    description: 'The value of an <code>IndexField</code> and its current status.',
  },
)

export type IndexFieldStatus = Static<typeof IndexFieldStatusSchema>

export const DefineIndexFieldResponseSchema = Type.Object(
  { IndexField: IndexFieldStatusSchema },
  {
    ref: 'DefineIndexFieldResponse',
    description:
      'The result of a <code><a>DefineIndexField</a></code> request. Contains the status of the newly-configured index field.',
  },
)

export type DefineIndexFieldResponse = Static<typeof DefineIndexFieldResponseSchema>

export const SuggesterFuzzyMatchingSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('low'), Type.Literal('high')],
  { ref: 'SuggesterFuzzyMatching' },
)

export type SuggesterFuzzyMatching = Static<typeof SuggesterFuzzyMatchingSchema>

export const DocumentSuggesterOptionsSchema = Type.Object(
  {
    SourceField: Type.Intersect([
      FieldNameSchema,
      Type.Any({ description: 'The name of the index field you want to use for suggestions. ' }),
    ]),
    FuzzyMatching: Type.Optional(
      Type.Intersect([
        SuggesterFuzzyMatchingSchema,
        Type.Any({
          description:
            'The level of fuzziness allowed when suggesting matches for a string: <code>none</code>, <code>low</code>, or <code>high</code>. With none, the specified string is treated as an exact prefix. With low, suggestions must differ from the specified string by no more than one character. With high, suggestions can differ by up to two characters. The default is none. ',
        }),
      ]),
    ),
    SortExpression: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "An expression that computes a score for each suggestion to control how they are sorted. The scores are rounded to the nearest integer, with a floor of 0 and a ceiling of 2^31-1. A document's relevance score is not computed for suggestions, so sort expressions cannot reference the <code>_score</code> value. To sort suggestions using a numeric field or existing expression, simply specify the name of the field or expression. If no expression is configured for the suggester, the suggestions are sorted with the closest matches listed first.",
        }),
      ]),
    ),
  },
  { ref: 'DocumentSuggesterOptions', description: 'Options for a search suggester.' },
)

export type DocumentSuggesterOptions = Static<typeof DocumentSuggesterOptionsSchema>

export const SuggesterSchema = Type.Object(
  { SuggesterName: StandardNameSchema, DocumentSuggesterOptions: DocumentSuggesterOptionsSchema },
  {
    ref: 'Suggester',
    description:
      'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
  },
)

export type Suggester = Static<typeof SuggesterSchema>

export const SuggesterStatusSchema = Type.Object(
  { Options: SuggesterSchema, Status: OptionStatusSchema },
  {
    ref: 'SuggesterStatus',
    description: 'The value of a <code>Suggester</code> and its current status.',
  },
)

export type SuggesterStatus = Static<typeof SuggesterStatusSchema>

export const DefineSuggesterResponseSchema = Type.Object(
  { Suggester: SuggesterStatusSchema },
  {
    ref: 'DefineSuggesterResponse',
    description:
      'The result of a <code>DefineSuggester</code> request. Contains the status of the newly-configured suggester.',
  },
)

export type DefineSuggesterResponse = Static<typeof DefineSuggesterResponseSchema>

export const DeleteAnalysisSchemeResponseSchema = Type.Object(
  {
    AnalysisScheme: Type.Intersect([
      AnalysisSchemeStatusSchema,
      Type.Any({ description: 'The status of the analysis scheme being deleted.' }),
    ]),
  },
  {
    ref: 'DeleteAnalysisSchemeResponse',
    description:
      'The result of a <code>DeleteAnalysisScheme</code> request. Contains the status of the deleted analysis scheme.',
  },
)

export type DeleteAnalysisSchemeResponse = Static<typeof DeleteAnalysisSchemeResponseSchema>

export const DeleteDomainResponseSchema = Type.Object(
  { DomainStatus: Type.Optional(DomainStatusSchema) },
  {
    ref: 'DeleteDomainResponse',
    description:
      'The result of a <code>DeleteDomain</code> request. Contains the status of a newly deleted domain, or no status if the domain has already been completely deleted.',
  },
)

export type DeleteDomainResponse = Static<typeof DeleteDomainResponseSchema>

export const DeleteExpressionResponseSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ExpressionStatusSchema,
      Type.Any({ description: 'The status of the expression being deleted.' }),
    ]),
  },
  {
    ref: 'DeleteExpressionResponse',
    description:
      'The result of a <code><a>DeleteExpression</a></code> request. Specifies the expression being deleted.',
  },
)

export type DeleteExpressionResponse = Static<typeof DeleteExpressionResponseSchema>

export const DeleteIndexFieldResponseSchema = Type.Object(
  {
    IndexField: Type.Intersect([
      IndexFieldStatusSchema,
      Type.Any({ description: 'The status of the index field being deleted.' }),
    ]),
  },
  {
    ref: 'DeleteIndexFieldResponse',
    description: 'The result of a <code><a>DeleteIndexField</a></code> request.',
  },
)

export type DeleteIndexFieldResponse = Static<typeof DeleteIndexFieldResponseSchema>

export const DeleteSuggesterResponseSchema = Type.Object(
  {
    Suggester: Type.Intersect([
      SuggesterStatusSchema,
      Type.Any({ description: 'The status of the suggester being deleted.' }),
    ]),
  },
  {
    ref: 'DeleteSuggesterResponse',
    description:
      'The result of a <code>DeleteSuggester</code> request. Contains the status of the deleted suggester.',
  },
)

export type DeleteSuggesterResponse = Static<typeof DeleteSuggesterResponseSchema>

export const AnalysisSchemeStatusListSchema = Type.Array(AnalysisSchemeStatusSchema, {
  ref: 'AnalysisSchemeStatusList',
  description: 'A list of the analysis schemes configured for a domain.',
})

export type AnalysisSchemeStatusList = Static<typeof AnalysisSchemeStatusListSchema>

export const DescribeAnalysisSchemesResponseSchema = Type.Object(
  {
    AnalysisSchemes: Type.Intersect([
      AnalysisSchemeStatusListSchema,
      Type.Any({ description: 'The analysis scheme descriptions.' }),
    ]),
  },
  {
    ref: 'DescribeAnalysisSchemesResponse',
    description:
      'The result of a <code>DescribeAnalysisSchemes</code> request. Contains the analysis schemes configured for the domain specified in the request.',
  },
)

export type DescribeAnalysisSchemesResponse = Static<typeof DescribeAnalysisSchemesResponseSchema>

export const MultiAZSchema = Type.Boolean({ ref: 'MultiAZ' })

export type MultiAZ = Static<typeof MultiAZSchema>

export const AvailabilityOptionsStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      MultiAZSchema,
      Type.Any({ description: 'The availability options configured for the domain.' }),
    ]),
    Status: OptionStatusSchema,
  },
  {
    ref: 'AvailabilityOptionsStatus',
    description: "The status and configuration of the domain's availability options.",
  },
)

export type AvailabilityOptionsStatus = Static<typeof AvailabilityOptionsStatusSchema>

export const DescribeAvailabilityOptionsResponseSchema = Type.Object(
  {
    AvailabilityOptions: Type.Optional(
      Type.Intersect([
        AvailabilityOptionsStatusSchema,
        Type.Any({
          description:
            'The availability options configured for the domain. Indicates whether Multi-AZ is enabled for the domain. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAvailabilityOptionsResponse',
    description:
      'The result of a <code>DescribeAvailabilityOptions</code> request. Indicates whether or not the Multi-AZ option is enabled for the domain specified in the request. ',
  },
)

export type DescribeAvailabilityOptionsResponse = Static<
  typeof DescribeAvailabilityOptionsResponseSchema
>

export const DisabledOperationExceptionSchema = Type.Any({ ref: 'DisabledOperationException' })

export type DisabledOperationException = Static<typeof DisabledOperationExceptionSchema>

export const TLSSecurityPolicySchema = Type.Union(
  [Type.Literal('Policy-Min-TLS-1-0-2019-07'), Type.Literal('Policy-Min-TLS-1-2-2019-07')],
  { ref: 'TLSSecurityPolicy', description: 'The minimum required TLS version.' },
)

export type TLSSecurityPolicy = Static<typeof TLSSecurityPolicySchema>

export const DomainEndpointOptionsSchema = Type.Object(
  {
    EnforceHTTPS: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the domain is HTTPS only enabled.' }),
      ]),
    ),
    TLSSecurityPolicy: Type.Optional(
      Type.Intersect([
        TLSSecurityPolicySchema,
        Type.Any({ description: 'The minimum required TLS version' }),
      ]),
    ),
  },
  { ref: 'DomainEndpointOptions', description: "The domain's endpoint options." },
)

export type DomainEndpointOptions = Static<typeof DomainEndpointOptionsSchema>

export const DomainEndpointOptionsStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      DomainEndpointOptionsSchema,
      Type.Any({ description: 'The domain endpoint options configured for the domain.' }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({ description: 'The status of the configured domain endpoint options.' }),
    ]),
  },
  {
    ref: 'DomainEndpointOptionsStatus',
    description: "The configuration and status of the domain's endpoint options.",
  },
)

export type DomainEndpointOptionsStatus = Static<typeof DomainEndpointOptionsStatusSchema>

export const DescribeDomainEndpointOptionsResponseSchema = Type.Object(
  {
    DomainEndpointOptions: Type.Optional(
      Type.Intersect([
        DomainEndpointOptionsStatusSchema,
        Type.Any({
          description: "The status and configuration of a search domain's endpoint options.",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDomainEndpointOptionsResponse',
    description:
      "The result of a <code>DescribeDomainEndpointOptions</code> request. Contains the status and configuration of a search domain's endpoint options. ",
  },
)

export type DescribeDomainEndpointOptionsResponse = Static<
  typeof DescribeDomainEndpointOptionsResponseSchema
>

export const DomainStatusListSchema = Type.Array(DomainStatusSchema, {
  ref: 'DomainStatusList',
  description: 'A list that contains the status of each requested domain.',
})

export type DomainStatusList = Static<typeof DomainStatusListSchema>

export const DescribeDomainsResponseSchema = Type.Object(
  { DomainStatusList: DomainStatusListSchema },
  {
    ref: 'DescribeDomainsResponse',
    description:
      'The result of a <code>DescribeDomains</code> request. Contains the status of the domains specified in the request or all domains owned by the account.',
  },
)

export type DescribeDomainsResponse = Static<typeof DescribeDomainsResponseSchema>

export const ExpressionStatusListSchema = Type.Array(ExpressionStatusSchema, {
  ref: 'ExpressionStatusList',
  description: 'Contains the status of multiple expressions.',
})

export type ExpressionStatusList = Static<typeof ExpressionStatusListSchema>

export const DescribeExpressionsResponseSchema = Type.Object(
  {
    Expressions: Type.Intersect([
      ExpressionStatusListSchema,
      Type.Any({ description: 'The expressions configured for the domain.' }),
    ]),
  },
  {
    ref: 'DescribeExpressionsResponse',
    description:
      'The result of a <code>DescribeExpressions</code> request. Contains the expressions configured for the domain specified in the request.',
  },
)

export type DescribeExpressionsResponse = Static<typeof DescribeExpressionsResponseSchema>

export const IndexFieldStatusListSchema = Type.Array(IndexFieldStatusSchema, {
  ref: 'IndexFieldStatusList',
  description: 'Contains the status of multiple index fields.',
})

export type IndexFieldStatusList = Static<typeof IndexFieldStatusListSchema>

export const DescribeIndexFieldsResponseSchema = Type.Object(
  {
    IndexFields: Type.Intersect([
      IndexFieldStatusListSchema,
      Type.Any({ description: 'The index fields configured for the domain.' }),
    ]),
  },
  {
    ref: 'DescribeIndexFieldsResponse',
    description:
      'The result of a <code>DescribeIndexFields</code> request. Contains the index fields configured for the domain specified in the request.',
  },
)

export type DescribeIndexFieldsResponse = Static<typeof DescribeIndexFieldsResponseSchema>

export const PartitionInstanceTypeSchema = Type.Union(
  [
    Type.Literal('search.m1.small'),
    Type.Literal('search.m1.large'),
    Type.Literal('search.m2.xlarge'),
    Type.Literal('search.m2.2xlarge'),
    Type.Literal('search.m3.medium'),
    Type.Literal('search.m3.large'),
    Type.Literal('search.m3.xlarge'),
    Type.Literal('search.m3.2xlarge'),
    Type.Literal('search.small'),
    Type.Literal('search.medium'),
    Type.Literal('search.large'),
    Type.Literal('search.xlarge'),
    Type.Literal('search.2xlarge'),
    Type.Literal('search.previousgeneration.small'),
    Type.Literal('search.previousgeneration.large'),
    Type.Literal('search.previousgeneration.xlarge'),
    Type.Literal('search.previousgeneration.2xlarge'),
  ],
  {
    ref: 'PartitionInstanceType',
    description:
      'The instance type (such as <code>search.m1.small</code>) on which an index partition is hosted.',
  },
)

export type PartitionInstanceType = Static<typeof PartitionInstanceTypeSchema>

export const ScalingParametersSchema = Type.Object(
  {
    DesiredInstanceType: Type.Optional(
      Type.Intersect([
        PartitionInstanceTypeSchema,
        Type.Any({
          description:
            'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
        }),
      ]),
    ),
    DesiredReplicationCount: Type.Optional(
      Type.Intersect([
        UIntValueSchema,
        Type.Any({
          description: 'The number of replicas you want to preconfigure for each index partition.',
        }),
      ]),
    ),
    DesiredPartitionCount: Type.Optional(
      Type.Intersect([
        UIntValueSchema,
        Type.Any({
          description:
            'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScalingParameters',
    description:
      'The desired instance type and desired number of replicas of each index partition.',
  },
)

export type ScalingParameters = Static<typeof ScalingParametersSchema>

export const ScalingParametersStatusSchema = Type.Object(
  { Options: ScalingParametersSchema, Status: OptionStatusSchema },
  {
    ref: 'ScalingParametersStatus',
    description: "The status and configuration of a search domain's scaling parameters. ",
  },
)

export type ScalingParametersStatus = Static<typeof ScalingParametersStatusSchema>

export const DescribeScalingParametersResponseSchema = Type.Object(
  { ScalingParameters: ScalingParametersStatusSchema },
  {
    ref: 'DescribeScalingParametersResponse',
    description:
      'The result of a <code>DescribeScalingParameters</code> request. Contains the scaling parameters configured for the domain specified in the request.',
  },
)

export type DescribeScalingParametersResponse = Static<
  typeof DescribeScalingParametersResponseSchema
>

export const PolicyDocumentSchema = Type.String({
  ref: 'PolicyDocument',
  description:
    'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
})

export type PolicyDocument = Static<typeof PolicyDocumentSchema>

export const AccessPoliciesStatusSchema = Type.Object(
  { Options: PolicyDocumentSchema, Status: OptionStatusSchema },
  {
    ref: 'AccessPoliciesStatus',
    description:
      "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
  },
)

export type AccessPoliciesStatus = Static<typeof AccessPoliciesStatusSchema>

export const DescribeServiceAccessPoliciesResponseSchema = Type.Object(
  {
    AccessPolicies: Type.Intersect([
      AccessPoliciesStatusSchema,
      Type.Any({
        description: 'The access rules configured for the domain specified in the request.',
      }),
    ]),
  },
  {
    ref: 'DescribeServiceAccessPoliciesResponse',
    description: 'The result of a <code>DescribeServiceAccessPolicies</code> request.',
  },
)

export type DescribeServiceAccessPoliciesResponse = Static<
  typeof DescribeServiceAccessPoliciesResponseSchema
>

export const SuggesterStatusListSchema = Type.Array(SuggesterStatusSchema, {
  ref: 'SuggesterStatusList',
  description: 'Contains the status of multiple suggesters.',
})

export type SuggesterStatusList = Static<typeof SuggesterStatusListSchema>

export const DescribeSuggestersResponseSchema = Type.Object(
  {
    Suggesters: Type.Intersect([
      SuggesterStatusListSchema,
      Type.Any({
        description: 'The suggesters configured for the domain specified in the request.',
      }),
    ]),
  },
  {
    ref: 'DescribeSuggestersResponse',
    description: 'The result of a <code>DescribeSuggesters</code> request.',
  },
)

export type DescribeSuggestersResponse = Static<typeof DescribeSuggestersResponseSchema>

export const IndexDocumentsResponseSchema = Type.Object(
  {
    FieldNames: Type.Optional(
      Type.Intersect([
        FieldNameListSchema,
        Type.Any({ description: 'The names of the fields that are currently being indexed.' }),
      ]),
    ),
  },
  {
    ref: 'IndexDocumentsResponse',
    description:
      'The result of an <code>IndexDocuments</code> request. Contains the status of the indexing operation, including the fields being indexed.',
  },
)

export type IndexDocumentsResponse = Static<typeof IndexDocumentsResponseSchema>

export const APIVersionSchema = Type.String({
  ref: 'APIVersion',
  description: 'The Amazon CloudSearch API version for a domain: 2011-02-01 or 2013-01-01.',
})

export type APIVersion = Static<typeof APIVersionSchema>

export const DomainNameMapSchema = Type.Record(Type.String(), APIVersionSchema, {
  ref: 'DomainNameMap',
  description: 'A collection of domain names.',
})

export type DomainNameMap = Static<typeof DomainNameMapSchema>

export const ListDomainNamesResponseSchema = Type.Object(
  {
    DomainNames: Type.Optional(
      Type.Intersect([
        DomainNameMapSchema,
        Type.Any({ description: 'The names of the search domains owned by an account.' }),
      ]),
    ),
  },
  {
    ref: 'ListDomainNamesResponse',
    description:
      'The result of a <code>ListDomainNames</code> request. Contains a list of the domains owned by an account.',
  },
)

export type ListDomainNamesResponse = Static<typeof ListDomainNamesResponseSchema>

export const UpdateAvailabilityOptionsResponseSchema = Type.Object(
  {
    AvailabilityOptions: Type.Optional(
      Type.Intersect([
        AvailabilityOptionsStatusSchema,
        Type.Any({
          description:
            'The newly-configured availability options. Indicates whether Multi-AZ is enabled for the domain. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateAvailabilityOptionsResponse',
    description:
      "The result of a <code>UpdateAvailabilityOptions</code> request. Contains the status of the domain's availability options. ",
  },
)

export type UpdateAvailabilityOptionsResponse = Static<
  typeof UpdateAvailabilityOptionsResponseSchema
>

export const UpdateDomainEndpointOptionsResponseSchema = Type.Object(
  {
    DomainEndpointOptions: Type.Optional(
      Type.Intersect([
        DomainEndpointOptionsStatusSchema,
        Type.Any({ description: 'The newly-configured domain endpoint options.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateDomainEndpointOptionsResponse',
    description:
      "The result of a <code>UpdateDomainEndpointOptions</code> request. Contains the configuration and status of the domain's endpoint options. ",
  },
)

export type UpdateDomainEndpointOptionsResponse = Static<
  typeof UpdateDomainEndpointOptionsResponseSchema
>

export const UpdateScalingParametersResponseSchema = Type.Object(
  { ScalingParameters: ScalingParametersStatusSchema },
  {
    ref: 'UpdateScalingParametersResponse',
    description:
      'The result of a <code>UpdateScalingParameters</code> request. Contains the status of the newly-configured scaling parameters.',
  },
)

export type UpdateScalingParametersResponse = Static<typeof UpdateScalingParametersResponseSchema>

export const UpdateServiceAccessPoliciesResponseSchema = Type.Object(
  {
    AccessPolicies: Type.Intersect([
      AccessPoliciesStatusSchema,
      Type.Any({ description: 'The access rules configured for the domain.' }),
    ]),
  },
  {
    ref: 'UpdateServiceAccessPoliciesResponse',
    description:
      'The result of an <code>UpdateServiceAccessPolicies</code> request. Contains the new access policies.',
  },
)

export type UpdateServiceAccessPoliciesResponse = Static<
  typeof UpdateServiceAccessPoliciesResponseSchema
>

export const BuildSuggestersRequestSchema = Type.Object(
  { DomainName: DomainNameSchema },
  {
    ref: 'BuildSuggestersRequest',
    description:
      'Container for the parameters to the <code><a>BuildSuggester</a></code> operation. Specifies the name of the domain you want to update.',
  },
)

export type BuildSuggestersRequest = Static<typeof BuildSuggestersRequestSchema>

export const CreateDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'A name for the domain you are creating. Allowed characters are a-z (lower-case letters), 0-9, and hyphen (-). Domain names must start with a letter or number and be at least 3 and no more than 28 characters long.',
      }),
    ]),
  },
  {
    ref: 'CreateDomainRequest',
    description:
      'Container for the parameters to the <code><a>CreateDomain</a></code> operation. Specifies a name for the new search domain.',
  },
)

export type CreateDomainRequest = Static<typeof CreateDomainRequestSchema>

export const DefineAnalysisSchemeRequestSchema = Type.Object(
  { DomainName: DomainNameSchema, AnalysisScheme: AnalysisSchemeSchema },
  {
    ref: 'DefineAnalysisSchemeRequest',
    description:
      'Container for the parameters to the <code><a>DefineAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme configuration.',
  },
)

export type DefineAnalysisSchemeRequest = Static<typeof DefineAnalysisSchemeRequestSchema>

export const DefineExpressionRequestSchema = Type.Object(
  { DomainName: DomainNameSchema, Expression: ExpressionSchema },
  {
    ref: 'DefineExpressionRequest',
    description:
      'Container for the parameters to the <code><a>DefineExpression</a></code> operation. Specifies the name of the domain you want to update and the expression you want to configure.',
  },
)

export type DefineExpressionRequest = Static<typeof DefineExpressionRequestSchema>

export const DefineIndexFieldRequestSchema = Type.Object(
  {
    DomainName: DomainNameSchema,
    IndexField: Type.Intersect([
      IndexFieldSchema,
      Type.Any({ description: 'The index field and field options you want to configure. ' }),
    ]),
  },
  {
    ref: 'DefineIndexFieldRequest',
    description:
      'Container for the parameters to the <code><a>DefineIndexField</a></code> operation. Specifies the name of the domain you want to update and the index field configuration.',
  },
)

export type DefineIndexFieldRequest = Static<typeof DefineIndexFieldRequestSchema>

export const DefineSuggesterRequestSchema = Type.Object(
  { DomainName: DomainNameSchema, Suggester: SuggesterSchema },
  {
    ref: 'DefineSuggesterRequest',
    description:
      'Container for the parameters to the <code><a>DefineSuggester</a></code> operation. Specifies the name of the domain you want to update and the suggester configuration.',
  },
)

export type DefineSuggesterRequest = Static<typeof DefineSuggesterRequestSchema>

export const DeleteAnalysisSchemeRequestSchema = Type.Object(
  {
    DomainName: DomainNameSchema,
    AnalysisSchemeName: Type.Intersect([
      StandardNameSchema,
      Type.Any({ description: 'The name of the analysis scheme you want to delete.' }),
    ]),
  },
  {
    ref: 'DeleteAnalysisSchemeRequest',
    description:
      'Container for the parameters to the <code><a>DeleteAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme you want to delete. ',
  },
)

export type DeleteAnalysisSchemeRequest = Static<typeof DeleteAnalysisSchemeRequestSchema>

export const DeleteDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain you want to permanently delete.' }),
    ]),
  },
  {
    ref: 'DeleteDomainRequest',
    description:
      'Container for the parameters to the <code><a>DeleteDomain</a></code> operation. Specifies the name of the domain you want to delete.',
  },
)

export type DeleteDomainRequest = Static<typeof DeleteDomainRequestSchema>

export const DeleteExpressionRequestSchema = Type.Object(
  {
    DomainName: DomainNameSchema,
    ExpressionName: Type.Intersect([
      StandardNameSchema,
      Type.Any({ description: 'The name of the <code><a>Expression</a></code> to delete.' }),
    ]),
  },
  {
    ref: 'DeleteExpressionRequest',
    description:
      'Container for the parameters to the <code><a>DeleteExpression</a></code> operation. Specifies the name of the domain you want to update and the name of the expression you want to delete.',
  },
)

export type DeleteExpressionRequest = Static<typeof DeleteExpressionRequestSchema>

export const DeleteIndexFieldRequestSchema = Type.Object(
  {
    DomainName: DomainNameSchema,
    IndexFieldName: Type.Intersect([
      DynamicFieldNameSchema,
      Type.Any({
        description:
          "The name of the index field your want to remove from the domain's indexing options.",
      }),
    ]),
  },
  {
    ref: 'DeleteIndexFieldRequest',
    description:
      'Container for the parameters to the <code><a>DeleteIndexField</a></code> operation. Specifies the name of the domain you want to update and the name of the index field you want to delete.',
  },
)

export type DeleteIndexFieldRequest = Static<typeof DeleteIndexFieldRequestSchema>

export const DeleteSuggesterRequestSchema = Type.Object(
  {
    DomainName: DomainNameSchema,
    SuggesterName: Type.Intersect([
      StandardNameSchema,
      Type.Any({ description: 'Specifies the name of the suggester you want to delete.' }),
    ]),
  },
  {
    ref: 'DeleteSuggesterRequest',
    description:
      'Container for the parameters to the <code><a>DeleteSuggester</a></code> operation. Specifies the name of the domain you want to update and name of the suggester you want to delete.',
  },
)

export type DeleteSuggesterRequest = Static<typeof DeleteSuggesterRequestSchema>

export const StandardNameListSchema = Type.Array(StandardNameSchema, { ref: 'StandardNameList' })

export type StandardNameList = Static<typeof StandardNameListSchema>

export const DescribeAnalysisSchemesRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain you want to describe.' }),
    ]),
    AnalysisSchemeNames: Type.Optional(
      Type.Intersect([
        StandardNameListSchema,
        Type.Any({ description: 'The analysis schemes you want to describe.' }),
      ]),
    ),
    Deployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAnalysisSchemesRequest',
    description:
      'Container for the parameters to the <code><a>DescribeAnalysisSchemes</a></code> operation. Specifies the name of the domain you want to describe. To limit the response to particular analysis schemes, specify the names of the analysis schemes you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>. ',
  },
)

export type DescribeAnalysisSchemesRequest = Static<typeof DescribeAnalysisSchemesRequestSchema>

export const DescribeAvailabilityOptionsRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain you want to describe.' }),
    ]),
    Deployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAvailabilityOptionsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
  },
)

export type DescribeAvailabilityOptionsRequest = Static<
  typeof DescribeAvailabilityOptionsRequestSchema
>

export const DescribeDomainEndpointOptionsRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'A string that represents the name of a domain.' }),
    ]),
    Deployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to retrieve the latest configuration (which might be in a Processing state) or the current, active configuration. Defaults to <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDomainEndpointOptionsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeDomainEndpointOptions</a></code> operation. Specify the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
  },
)

export type DescribeDomainEndpointOptionsRequest = Static<
  typeof DescribeDomainEndpointOptionsRequestSchema
>

export const DomainNameListSchema = Type.Array(DomainNameSchema, {
  ref: 'DomainNameList',
  description: 'A list of domain names.',
})

export type DomainNameList = Static<typeof DomainNameListSchema>

export const DescribeDomainsRequestSchema = Type.Object(
  {
    DomainNames: Type.Optional(
      Type.Intersect([
        DomainNameListSchema,
        Type.Any({ description: 'The names of the domains you want to include in the response.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeDomainsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. By default shows the status of all domains. To restrict the response to particular domains, specify the names of the domains you want to describe.',
  },
)

export type DescribeDomainsRequest = Static<typeof DescribeDomainsRequestSchema>

export const DescribeExpressionsRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain you want to describe.' }),
    ]),
    ExpressionNames: Type.Optional(
      Type.Intersect([
        StandardNameListSchema,
        Type.Any({
          description:
            'Limits the <code><a>DescribeExpressions</a></code> response to the specified expressions. If not specified, all expressions are shown.',
        }),
      ]),
    ),
    Deployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeExpressionsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular expressions, specify the names of the expressions you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  },
)

export type DescribeExpressionsRequest = Static<typeof DescribeExpressionsRequestSchema>

export const DynamicFieldNameListSchema = Type.Array(DynamicFieldNameSchema, {
  ref: 'DynamicFieldNameList',
})

export type DynamicFieldNameList = Static<typeof DynamicFieldNameListSchema>

export const DescribeIndexFieldsRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain you want to describe.' }),
    ]),
    FieldNames: Type.Optional(
      Type.Intersect([
        DynamicFieldNameListSchema,
        Type.Any({
          description:
            'A list of the index fields you want to describe. If not specified, information is returned for all configured index fields.',
        }),
      ]),
    ),
    Deployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeIndexFieldsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeIndexFields</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular index fields, specify the names of the index fields you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  },
)

export type DescribeIndexFieldsRequest = Static<typeof DescribeIndexFieldsRequestSchema>

export const DescribeScalingParametersRequestSchema = Type.Object(
  { DomainName: DomainNameSchema },
  {
    ref: 'DescribeScalingParametersRequest',
    description:
      'Container for the parameters to the <code><a>DescribeScalingParameters</a></code> operation. Specifies the name of the domain you want to describe. ',
  },
)

export type DescribeScalingParametersRequest = Static<typeof DescribeScalingParametersRequestSchema>

export const DescribeServiceAccessPoliciesRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain you want to describe.' }),
    ]),
    Deployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeServiceAccessPoliciesRequest',
    description:
      'Container for the parameters to the <code><a>DescribeServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  },
)

export type DescribeServiceAccessPoliciesRequest = Static<
  typeof DescribeServiceAccessPoliciesRequestSchema
>

export const DescribeSuggestersRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain you want to describe.' }),
    ]),
    SuggesterNames: Type.Optional(
      Type.Intersect([
        StandardNameListSchema,
        Type.Any({ description: 'The suggesters you want to describe.' }),
      ]),
    ),
    Deployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSuggestersRequest',
    description:
      'Container for the parameters to the <code><a>DescribeSuggester</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular suggesters, specify the names of the suggesters you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  },
)

export type DescribeSuggestersRequest = Static<typeof DescribeSuggestersRequestSchema>

export const IndexDocumentsRequestSchema = Type.Object(
  { DomainName: DomainNameSchema },
  {
    ref: 'IndexDocumentsRequest',
    description:
      'Container for the parameters to the <code><a>IndexDocuments</a></code> operation. Specifies the name of the domain you want to re-index.',
  },
)

export type IndexDocumentsRequest = Static<typeof IndexDocumentsRequestSchema>

export const UpdateAvailabilityOptionsRequestSchema = Type.Object(
  {
    DomainName: DomainNameSchema,
    MultiAZ: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'You expand an existing search domain to a second Availability Zone by setting the Multi-AZ option to true. Similarly, you can turn off the Multi-AZ option to downgrade the domain to a single Availability Zone by setting the Multi-AZ option to <code>false</code>. ',
      }),
    ]),
  },
  {
    ref: 'UpdateAvailabilityOptionsRequest',
    description:
      'Container for the parameters to the <code><a>UpdateAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to update and the Multi-AZ availability option.',
  },
)

export type UpdateAvailabilityOptionsRequest = Static<typeof UpdateAvailabilityOptionsRequestSchema>

export const UpdateDomainEndpointOptionsRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'A string that represents the name of a domain.' }),
    ]),
    DomainEndpointOptions: Type.Intersect([
      DomainEndpointOptionsSchema,
      Type.Any({
        description:
          'Whether to require that all requests to the domain arrive over HTTPS. We recommend Policy-Min-TLS-1-2-2019-07 for TLSSecurityPolicy. For compatibility with older clients, the default is Policy-Min-TLS-1-0-2019-07. ',
      }),
    ]),
  },
  {
    ref: 'UpdateDomainEndpointOptionsRequest',
    description:
      'Container for the parameters to the <code><a>UpdateDomainEndpointOptions</a></code> operation. Specifies the name of the domain you want to update and the domain endpoint options.',
  },
)

export type UpdateDomainEndpointOptionsRequest = Static<
  typeof UpdateDomainEndpointOptionsRequestSchema
>

export const UpdateScalingParametersRequestSchema = Type.Object(
  { DomainName: DomainNameSchema, ScalingParameters: ScalingParametersSchema },
  {
    ref: 'UpdateScalingParametersRequest',
    description:
      'Container for the parameters to the <code><a>UpdateScalingParameters</a></code> operation. Specifies the name of the domain you want to update and the scaling parameters you want to configure.',
  },
)

export type UpdateScalingParametersRequest = Static<typeof UpdateScalingParametersRequestSchema>

export const UpdateServiceAccessPoliciesRequestSchema = Type.Object(
  {
    DomainName: DomainNameSchema,
    AccessPolicies: Type.Intersect([
      PolicyDocumentSchema,
      Type.Any({
        description:
          'The access rules you want to configure. These rules replace any existing rules. ',
      }),
    ]),
  },
  {
    ref: 'UpdateServiceAccessPoliciesRequest',
    description:
      'Container for the parameters to the <code><a>UpdateServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to update and the access rules you want to configure.',
  },
)

export type UpdateServiceAccessPoliciesRequest = Static<
  typeof UpdateServiceAccessPoliciesRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
