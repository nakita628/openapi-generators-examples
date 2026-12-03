import { t } from 'elysia'

export const FieldNameSchema = t.String({
  pattern: '[a-z][a-z0-9_]*',
  minLength: 1,
  maxLength: 64,
  description:
    "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
})

export const FieldNameListSchema = t.Array(FieldNameSchema, {
  description: 'A list of field names.',
})

export const BuildSuggestersResponseSchema = t.Object(
  { FieldNames: t.Optional(FieldNameListSchema) },
  {
    description:
      'The result of a <code>BuildSuggester</code> request. Contains a list of the fields used for suggestions.',
  },
)

export const BaseExceptionSchema = t.Unknown()

export const InternalExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const DomainIdSchema = t.String({
  minLength: 1,
  maxLength: 64,
  description: 'An internally generated unique identifier for a domain.',
})

export const DomainNameSchema = t.String({
  pattern: '[a-z][a-z0-9\\-]+',
  minLength: 3,
  maxLength: 28,
  description:
    'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
})

export const ARNSchema = t.String({
  description:
    'The Amazon Resource Name (ARN) of the search domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
})

export const BooleanSchema = t.Boolean()

export const ServiceUrlSchema = t.String({
  description:
    'The endpoint to which service requests can be submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code>.',
})

export const ServiceEndpointSchema = t.Object(
  { Endpoint: t.Optional(ServiceUrlSchema) },
  { description: 'The endpoint to which service requests can be submitted.' },
)

export const SearchInstanceTypeSchema = t.String({
  description:
    'The instance type (such as <code>search.m1.small</code>) that is being used to process search requests.',
})

export const PartitionCountSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  description: "The number of partitions used to hold the domain's index.",
})

export const InstanceCountSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MaximumReplicationCountSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MaximumPartitionCountSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const LimitsSchema = t.Object({
  MaximumReplicationCount: MaximumReplicationCountSchema,
  MaximumPartitionCount: MaximumPartitionCountSchema,
})

export const DomainStatusSchema = t.Object(
  {
    DomainId: DomainIdSchema,
    DomainName: DomainNameSchema,
    ARN: t.Optional(ARNSchema),
    Created: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Deleted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DocService: t.Optional(t.Intersect([ServiceEndpointSchema, t.Unknown()])),
    SearchService: t.Optional(t.Intersect([ServiceEndpointSchema, t.Unknown()])),
    RequiresIndexDocuments: t.Intersect([BooleanSchema, t.Unknown()]),
    Processing: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SearchInstanceType: t.Optional(t.Intersect([SearchInstanceTypeSchema, t.Unknown()])),
    SearchPartitionCount: t.Optional(t.Intersect([PartitionCountSchema, t.Unknown()])),
    SearchInstanceCount: t.Optional(t.Intersect([InstanceCountSchema, t.Unknown()])),
    Limits: t.Optional(LimitsSchema),
  },
  { description: 'The current status of the search domain.' },
)

export const CreateDomainResponseSchema = t.Object(
  { DomainStatus: t.Optional(DomainStatusSchema) },
  {
    description:
      'The result of a <code>CreateDomainRequest</code>. Contains the status of a newly created domain.',
  },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const StandardNameSchema = t.String({
  pattern: '[a-z][a-z0-9_]*',
  minLength: 1,
  maxLength: 64,
  description:
    'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
})

export const AnalysisSchemeLanguageSchema = t.UnionEnum(
  [
    'ar',
    'bg',
    'ca',
    'cs',
    'da',
    'de',
    'el',
    'en',
    'es',
    'eu',
    'fa',
    'fi',
    'fr',
    'ga',
    'gl',
    'he',
    'hi',
    'hu',
    'hy',
    'id',
    'it',
    'ja',
    'ko',
    'lv',
    'mul',
    'nl',
    'no',
    'pt',
    'ro',
    'ru',
    'sv',
    'th',
    'tr',
    'zh-Hans',
    'zh-Hant',
  ],
  {
    description:
      'An <a href="http://tools.ietf.org/html/rfc4646" target="_blank">IETF RFC 4646</a> language code or <code>mul</code> for multiple languages.',
    default: undefined,
  },
)

export const StringSchema = t.String()

export const AlgorithmicStemmingSchema = t.UnionEnum(['none', 'minimal', 'light', 'full'], {
  default: undefined,
})

export const AnalysisOptionsSchema = t.Object(
  {
    Synonyms: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Stopwords: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StemmingDictionary: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    JapaneseTokenizationDictionary: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AlgorithmicStemming: t.Optional(t.Intersect([AlgorithmicStemmingSchema, t.Unknown()])),
  },
  {
    description:
      'Synonyms, stopwords, and stemming options for an analysis scheme. Includes tokenization dictionary for Japanese.',
  },
)

export const AnalysisSchemeSchema = t.Object(
  {
    AnalysisSchemeName: StandardNameSchema,
    AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
    AnalysisOptions: t.Optional(AnalysisOptionsSchema),
  },
  {
    description:
      'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
  },
)

export const UpdateTimestampSchema = t.Date()

export const UIntValueSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const OptionStateSchema = t.UnionEnum(
  ['RequiresIndexDocuments', 'Processing', 'Active', 'FailedToValidate'],
  {
    description:
      "<p>The state of processing a change to an option. One of:</p> <ul> <li>RequiresIndexDocuments: The option's latest value will not be deployed until <a>IndexDocuments</a> has been called and indexing is complete.</li> <li>Processing: The option's latest value is in the process of being activated.</li> <li>Active: The option's latest value is fully deployed. </li> <li>FailedToValidate: The option value is not compatible with the domain's data and cannot be used to index the data. You must either modify the option value or update or remove the incompatible documents.</li> </ul>",
    default: undefined,
  },
)

export const OptionStatusSchema = t.Object(
  {
    CreationDate: t.Intersect([UpdateTimestampSchema, t.Unknown()]),
    UpdateDate: t.Intersect([UpdateTimestampSchema, t.Unknown()]),
    UpdateVersion: t.Optional(t.Intersect([UIntValueSchema, t.Unknown()])),
    State: t.Intersect([OptionStateSchema, t.Unknown()]),
    PendingDeletion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The status of domain configuration option.' },
)

export const AnalysisSchemeStatusSchema = t.Object(
  { Options: AnalysisSchemeSchema, Status: OptionStatusSchema },
  { description: 'The status and configuration of an <code>AnalysisScheme</code>.' },
)

export const DefineAnalysisSchemeResponseSchema = t.Object(
  { AnalysisScheme: AnalysisSchemeStatusSchema },
  {
    description:
      'The result of a <code><a>DefineAnalysisScheme</a></code> request. Contains the status of the newly-configured analysis scheme.',
  },
)

export const InvalidTypeExceptionSchema = t.Unknown()

export const ExpressionValueSchema = t.String({
  minLength: 1,
  maxLength: 10240,
  description:
    'The expression to evaluate for sorting while processing a search request. The <code>Expression</code> syntax is based on JavaScript expressions. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
})

export const ExpressionSchema = t.Object(
  { ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema },
  {
    description:
      'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
  },
)

export const ExpressionStatusSchema = t.Object(
  { Options: t.Intersect([ExpressionSchema, t.Unknown()]), Status: OptionStatusSchema },
  { description: 'The value of an <code>Expression</code> and its current status.' },
)

export const DefineExpressionResponseSchema = t.Object(
  { Expression: ExpressionStatusSchema },
  {
    description:
      'The result of a <code>DefineExpression</code> request. Contains the status of the newly-configured expression.',
  },
)

export const DynamicFieldNameSchema = t.String({
  pattern: '([a-z][a-z0-9_]*\\*?|\\*[a-z0-9_]*)',
  minLength: 1,
  maxLength: 64,
})

export const IndexFieldTypeSchema = t.UnionEnum(
  [
    'int',
    'double',
    'literal',
    'text',
    'date',
    'latlon',
    'int-array',
    'double-array',
    'literal-array',
    'text-array',
    'date-array',
  ],
  {
    description:
      'The type of field. The valid options for a field depend on the field type. For more information about the supported field types, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    default: undefined,
  },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const IntOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    SourceField: t.Optional(t.Intersect([FieldNameSchema, t.Unknown()])),
    FacetEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SearchEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SortEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Options for a 64-bit signed integer field. Present if <code>IndexFieldType</code> specifies the field is of type <code>int</code>. All options are enabled by default.',
  },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const DoubleOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    SourceField: t.Optional(t.Intersect([FieldNameSchema, t.Unknown()])),
    FacetEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SearchEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SortEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Options for a double-precision 64-bit floating point field. Present if <code>IndexFieldType</code> specifies the field is of type <code>double</code>. All options are enabled by default.',
  },
)

export const FieldValueSchema = t.String({
  minLength: 0,
  maxLength: 1024,
  description: 'The value of a field attribute.',
})

export const LiteralOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([FieldValueSchema, t.Unknown()])),
    SourceField: t.Optional(FieldNameSchema),
    FacetEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SearchEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SortEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Options for literal field. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal</code>. All options are enabled by default.',
  },
)

export const WordSchema = t.String({ pattern: '[\\S]+' })

export const TextOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([FieldValueSchema, t.Unknown()])),
    SourceField: t.Optional(FieldNameSchema),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SortEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HighlightEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AnalysisScheme: t.Optional(t.Intersect([WordSchema, t.Unknown()])),
  },
  {
    description:
      'Options for text field. Present if <code>IndexFieldType</code> specifies the field is of type <code>text</code>. A <code>text</code> field is always searchable. All options are enabled by default.',
  },
)

export const DateOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([FieldValueSchema, t.Unknown()])),
    SourceField: t.Optional(FieldNameSchema),
    FacetEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SearchEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SortEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Options for a date field. Dates and times are specified in UTC (Coordinated Universal Time) according to IETF RFC3339: yyyy-mm-ddT00:00:00Z. Present if <code>IndexFieldType</code> specifies the field is of type <code>date</code>. All options are enabled by default.',
  },
)

export const LatLonOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([FieldValueSchema, t.Unknown()])),
    SourceField: t.Optional(FieldNameSchema),
    FacetEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SearchEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SortEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Options for a latlon field. A latlon field contains a location stored as a latitude and longitude value pair. Present if <code>IndexFieldType</code> specifies the field is of type <code>latlon</code>. All options are enabled by default.',
  },
)

export const FieldNameCommaListSchema = t.String({
  pattern: '\\s*[a-z*][a-z0-9_]*\\*?\\s*(,\\s*[a-z*][a-z0-9_]*\\*?\\s*)*',
})

export const IntArrayOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    SourceFields: t.Optional(t.Intersect([FieldNameCommaListSchema, t.Unknown()])),
    FacetEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SearchEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Options for a field that contains an array of 64-bit signed integers. Present if <code>IndexFieldType</code> specifies the field is of type <code>int-array</code>. All options are enabled by default.',
  },
)

export const DoubleArrayOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    SourceFields: t.Optional(t.Intersect([FieldNameCommaListSchema, t.Unknown()])),
    FacetEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SearchEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Options for a field that contains an array of double-precision 64-bit floating point values. Present if <code>IndexFieldType</code> specifies the field is of type <code>double-array</code>. All options are enabled by default.',
  },
)

export const LiteralArrayOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([FieldValueSchema, t.Unknown()])),
    SourceFields: t.Optional(t.Intersect([FieldNameCommaListSchema, t.Unknown()])),
    FacetEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SearchEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Options for a field that contains an array of literal strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal-array</code>. All options are enabled by default.',
  },
)

export const TextArrayOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([FieldValueSchema, t.Unknown()])),
    SourceFields: t.Optional(t.Intersect([FieldNameCommaListSchema, t.Unknown()])),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HighlightEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AnalysisScheme: t.Optional(t.Intersect([WordSchema, t.Unknown()])),
  },
  {
    description:
      'Options for a field that contains an array of text strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>text-array</code>. A <code>text-array</code> field is always searchable. All options are enabled by default.',
  },
)

export const DateArrayOptionsSchema = t.Object(
  {
    DefaultValue: t.Optional(t.Intersect([FieldValueSchema, t.Unknown()])),
    SourceFields: t.Optional(t.Intersect([FieldNameCommaListSchema, t.Unknown()])),
    FacetEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SearchEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReturnEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Options for a field that contains an array of dates. Present if <code>IndexFieldType</code> specifies the field is of type <code>date-array</code>. All options are enabled by default.',
  },
)

export const IndexFieldSchema = t.Object(
  {
    IndexFieldName: t.Intersect([DynamicFieldNameSchema, t.Unknown()]),
    IndexFieldType: IndexFieldTypeSchema,
    IntOptions: t.Optional(IntOptionsSchema),
    DoubleOptions: t.Optional(DoubleOptionsSchema),
    LiteralOptions: t.Optional(LiteralOptionsSchema),
    TextOptions: t.Optional(TextOptionsSchema),
    DateOptions: t.Optional(DateOptionsSchema),
    LatLonOptions: t.Optional(LatLonOptionsSchema),
    IntArrayOptions: t.Optional(IntArrayOptionsSchema),
    DoubleArrayOptions: t.Optional(DoubleArrayOptionsSchema),
    LiteralArrayOptions: t.Optional(LiteralArrayOptionsSchema),
    TextArrayOptions: t.Optional(TextArrayOptionsSchema),
    DateArrayOptions: t.Optional(DateArrayOptionsSchema),
  },
  {
    description:
      'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
  },
)

export const IndexFieldStatusSchema = t.Object(
  { Options: IndexFieldSchema, Status: OptionStatusSchema },
  { description: 'The value of an <code>IndexField</code> and its current status.' },
)

export const DefineIndexFieldResponseSchema = t.Object(
  { IndexField: IndexFieldStatusSchema },
  {
    description:
      'The result of a <code><a>DefineIndexField</a></code> request. Contains the status of the newly-configured index field.',
  },
)

export const SuggesterFuzzyMatchingSchema = t.UnionEnum(['none', 'low', 'high'], {
  default: undefined,
})

export const DocumentSuggesterOptionsSchema = t.Object(
  {
    SourceField: t.Intersect([FieldNameSchema, t.Unknown()]),
    FuzzyMatching: t.Optional(t.Intersect([SuggesterFuzzyMatchingSchema, t.Unknown()])),
    SortExpression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Options for a search suggester.' },
)

export const SuggesterSchema = t.Object(
  { SuggesterName: StandardNameSchema, DocumentSuggesterOptions: DocumentSuggesterOptionsSchema },
  {
    description:
      'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
  },
)

export const SuggesterStatusSchema = t.Object(
  { Options: SuggesterSchema, Status: OptionStatusSchema },
  { description: 'The value of a <code>Suggester</code> and its current status.' },
)

export const DefineSuggesterResponseSchema = t.Object(
  { Suggester: SuggesterStatusSchema },
  {
    description:
      'The result of a <code>DefineSuggester</code> request. Contains the status of the newly-configured suggester.',
  },
)

export const DeleteAnalysisSchemeResponseSchema = t.Object(
  { AnalysisScheme: t.Intersect([AnalysisSchemeStatusSchema, t.Unknown()]) },
  {
    description:
      'The result of a <code>DeleteAnalysisScheme</code> request. Contains the status of the deleted analysis scheme.',
  },
)

export const DeleteDomainResponseSchema = t.Object(
  { DomainStatus: t.Optional(DomainStatusSchema) },
  {
    description:
      'The result of a <code>DeleteDomain</code> request. Contains the status of a newly deleted domain, or no status if the domain has already been completely deleted.',
  },
)

export const DeleteExpressionResponseSchema = t.Object(
  { Expression: t.Intersect([ExpressionStatusSchema, t.Unknown()]) },
  {
    description:
      'The result of a <code><a>DeleteExpression</a></code> request. Specifies the expression being deleted.',
  },
)

export const DeleteIndexFieldResponseSchema = t.Object(
  { IndexField: t.Intersect([IndexFieldStatusSchema, t.Unknown()]) },
  { description: 'The result of a <code><a>DeleteIndexField</a></code> request.' },
)

export const DeleteSuggesterResponseSchema = t.Object(
  { Suggester: t.Intersect([SuggesterStatusSchema, t.Unknown()]) },
  {
    description:
      'The result of a <code>DeleteSuggester</code> request. Contains the status of the deleted suggester.',
  },
)

export const AnalysisSchemeStatusListSchema = t.Array(AnalysisSchemeStatusSchema, {
  description: 'A list of the analysis schemes configured for a domain.',
})

export const DescribeAnalysisSchemesResponseSchema = t.Object(
  { AnalysisSchemes: t.Intersect([AnalysisSchemeStatusListSchema, t.Unknown()]) },
  {
    description:
      'The result of a <code>DescribeAnalysisSchemes</code> request. Contains the analysis schemes configured for the domain specified in the request.',
  },
)

export const MultiAZSchema = t.Boolean()

export const AvailabilityOptionsStatusSchema = t.Object(
  { Options: t.Intersect([MultiAZSchema, t.Unknown()]), Status: OptionStatusSchema },
  { description: "The status and configuration of the domain's availability options." },
)

export const DescribeAvailabilityOptionsResponseSchema = t.Object(
  { AvailabilityOptions: t.Optional(t.Intersect([AvailabilityOptionsStatusSchema, t.Unknown()])) },
  {
    description:
      'The result of a <code>DescribeAvailabilityOptions</code> request. Indicates whether or not the Multi-AZ option is enabled for the domain specified in the request. ',
  },
)

export const DisabledOperationExceptionSchema = t.Unknown()

export const TLSSecurityPolicySchema = t.UnionEnum(
  ['Policy-Min-TLS-1-0-2019-07', 'Policy-Min-TLS-1-2-2019-07'],
  { description: 'The minimum required TLS version.', default: undefined },
)

export const DomainEndpointOptionsSchema = t.Object(
  {
    EnforceHTTPS: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TLSSecurityPolicy: t.Optional(t.Intersect([TLSSecurityPolicySchema, t.Unknown()])),
  },
  { description: "The domain's endpoint options." },
)

export const DomainEndpointOptionsStatusSchema = t.Object(
  {
    Options: t.Intersect([DomainEndpointOptionsSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  { description: "The configuration and status of the domain's endpoint options." },
)

export const DescribeDomainEndpointOptionsResponseSchema = t.Object(
  {
    DomainEndpointOptions: t.Optional(
      t.Intersect([DomainEndpointOptionsStatusSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "The result of a <code>DescribeDomainEndpointOptions</code> request. Contains the status and configuration of a search domain's endpoint options. ",
  },
)

export const DomainStatusListSchema = t.Array(DomainStatusSchema, {
  description: 'A list that contains the status of each requested domain.',
})

export const DescribeDomainsResponseSchema = t.Object(
  { DomainStatusList: DomainStatusListSchema },
  {
    description:
      'The result of a <code>DescribeDomains</code> request. Contains the status of the domains specified in the request or all domains owned by the account.',
  },
)

export const ExpressionStatusListSchema = t.Array(ExpressionStatusSchema, {
  description: 'Contains the status of multiple expressions.',
})

export const DescribeExpressionsResponseSchema = t.Object(
  { Expressions: t.Intersect([ExpressionStatusListSchema, t.Unknown()]) },
  {
    description:
      'The result of a <code>DescribeExpressions</code> request. Contains the expressions configured for the domain specified in the request.',
  },
)

export const IndexFieldStatusListSchema = t.Array(IndexFieldStatusSchema, {
  description: 'Contains the status of multiple index fields.',
})

export const DescribeIndexFieldsResponseSchema = t.Object(
  { IndexFields: t.Intersect([IndexFieldStatusListSchema, t.Unknown()]) },
  {
    description:
      'The result of a <code>DescribeIndexFields</code> request. Contains the index fields configured for the domain specified in the request.',
  },
)

export const PartitionInstanceTypeSchema = t.UnionEnum(
  [
    'search.m1.small',
    'search.m1.large',
    'search.m2.xlarge',
    'search.m2.2xlarge',
    'search.m3.medium',
    'search.m3.large',
    'search.m3.xlarge',
    'search.m3.2xlarge',
    'search.small',
    'search.medium',
    'search.large',
    'search.xlarge',
    'search.2xlarge',
    'search.previousgeneration.small',
    'search.previousgeneration.large',
    'search.previousgeneration.xlarge',
    'search.previousgeneration.2xlarge',
  ],
  {
    description:
      'The instance type (such as <code>search.m1.small</code>) on which an index partition is hosted.',
    default: undefined,
  },
)

export const ScalingParametersSchema = t.Object(
  {
    DesiredInstanceType: t.Optional(t.Intersect([PartitionInstanceTypeSchema, t.Unknown()])),
    DesiredReplicationCount: t.Optional(t.Intersect([UIntValueSchema, t.Unknown()])),
    DesiredPartitionCount: t.Optional(t.Intersect([UIntValueSchema, t.Unknown()])),
  },
  {
    description:
      'The desired instance type and desired number of replicas of each index partition.',
  },
)

export const ScalingParametersStatusSchema = t.Object(
  { Options: ScalingParametersSchema, Status: OptionStatusSchema },
  { description: "The status and configuration of a search domain's scaling parameters. " },
)

export const DescribeScalingParametersResponseSchema = t.Object(
  { ScalingParameters: ScalingParametersStatusSchema },
  {
    description:
      'The result of a <code>DescribeScalingParameters</code> request. Contains the scaling parameters configured for the domain specified in the request.',
  },
)

export const PolicyDocumentSchema = t.String({
  description:
    'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
})

export const AccessPoliciesStatusSchema = t.Object(
  { Options: PolicyDocumentSchema, Status: OptionStatusSchema },
  {
    description:
      "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
  },
)

export const DescribeServiceAccessPoliciesResponseSchema = t.Object(
  { AccessPolicies: t.Intersect([AccessPoliciesStatusSchema, t.Unknown()]) },
  { description: 'The result of a <code>DescribeServiceAccessPolicies</code> request.' },
)

export const SuggesterStatusListSchema = t.Array(SuggesterStatusSchema, {
  description: 'Contains the status of multiple suggesters.',
})

export const DescribeSuggestersResponseSchema = t.Object(
  { Suggesters: t.Intersect([SuggesterStatusListSchema, t.Unknown()]) },
  { description: 'The result of a <code>DescribeSuggesters</code> request.' },
)

export const IndexDocumentsResponseSchema = t.Object(
  { FieldNames: t.Optional(t.Intersect([FieldNameListSchema, t.Unknown()])) },
  {
    description:
      'The result of an <code>IndexDocuments</code> request. Contains the status of the indexing operation, including the fields being indexed.',
  },
)

export const APIVersionSchema = t.String({
  description: 'The Amazon CloudSearch API version for a domain: 2011-02-01 or 2013-01-01.',
})

export const DomainNameMapSchema = t.Record(t.String(), APIVersionSchema, {
  description: 'A collection of domain names.',
})

export const ListDomainNamesResponseSchema = t.Object(
  { DomainNames: t.Optional(t.Intersect([DomainNameMapSchema, t.Unknown()])) },
  {
    description:
      'The result of a <code>ListDomainNames</code> request. Contains a list of the domains owned by an account.',
  },
)

export const UpdateAvailabilityOptionsResponseSchema = t.Object(
  { AvailabilityOptions: t.Optional(t.Intersect([AvailabilityOptionsStatusSchema, t.Unknown()])) },
  {
    description:
      "The result of a <code>UpdateAvailabilityOptions</code> request. Contains the status of the domain's availability options. ",
  },
)

export const UpdateDomainEndpointOptionsResponseSchema = t.Object(
  {
    DomainEndpointOptions: t.Optional(
      t.Intersect([DomainEndpointOptionsStatusSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "The result of a <code>UpdateDomainEndpointOptions</code> request. Contains the configuration and status of the domain's endpoint options. ",
  },
)

export const UpdateScalingParametersResponseSchema = t.Object(
  { ScalingParameters: ScalingParametersStatusSchema },
  {
    description:
      'The result of a <code>UpdateScalingParameters</code> request. Contains the status of the newly-configured scaling parameters.',
  },
)

export const UpdateServiceAccessPoliciesResponseSchema = t.Object(
  { AccessPolicies: t.Intersect([AccessPoliciesStatusSchema, t.Unknown()]) },
  {
    description:
      'The result of an <code>UpdateServiceAccessPolicies</code> request. Contains the new access policies.',
  },
)

export const BuildSuggestersRequestSchema = t.Object(
  { DomainName: DomainNameSchema },
  {
    title: 'BuildSuggestersRequest',
    description:
      'Container for the parameters to the <code><a>BuildSuggester</a></code> operation. Specifies the name of the domain you want to update.',
  },
)

export const CreateDomainRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'CreateDomainRequest',
    description:
      'Container for the parameters to the <code><a>CreateDomain</a></code> operation. Specifies a name for the new search domain.',
  },
)

export const DefineAnalysisSchemeRequestSchema = t.Object(
  { DomainName: DomainNameSchema, AnalysisScheme: AnalysisSchemeSchema },
  {
    title: 'DefineAnalysisSchemeRequest',
    description:
      'Container for the parameters to the <code><a>DefineAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme configuration.',
  },
)

export const DefineExpressionRequestSchema = t.Object(
  { DomainName: DomainNameSchema, Expression: ExpressionSchema },
  {
    title: 'DefineExpressionRequest',
    description:
      'Container for the parameters to the <code><a>DefineExpression</a></code> operation. Specifies the name of the domain you want to update and the expression you want to configure.',
  },
)

export const DefineIndexFieldRequestSchema = t.Object(
  { DomainName: DomainNameSchema, IndexField: t.Intersect([IndexFieldSchema, t.Unknown()]) },
  {
    title: 'DefineIndexFieldRequest',
    description:
      'Container for the parameters to the <code><a>DefineIndexField</a></code> operation. Specifies the name of the domain you want to update and the index field configuration.',
  },
)

export const DefineSuggesterRequestSchema = t.Object(
  { DomainName: DomainNameSchema, Suggester: SuggesterSchema },
  {
    title: 'DefineSuggesterRequest',
    description:
      'Container for the parameters to the <code><a>DefineSuggester</a></code> operation. Specifies the name of the domain you want to update and the suggester configuration.',
  },
)

export const DeleteAnalysisSchemeRequestSchema = t.Object(
  {
    DomainName: DomainNameSchema,
    AnalysisSchemeName: t.Intersect([StandardNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteAnalysisSchemeRequest',
    description:
      'Container for the parameters to the <code><a>DeleteAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme you want to delete. ',
  },
)

export const DeleteDomainRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'DeleteDomainRequest',
    description:
      'Container for the parameters to the <code><a>DeleteDomain</a></code> operation. Specifies the name of the domain you want to delete.',
  },
)

export const DeleteExpressionRequestSchema = t.Object(
  { DomainName: DomainNameSchema, ExpressionName: t.Intersect([StandardNameSchema, t.Unknown()]) },
  {
    title: 'DeleteExpressionRequest',
    description:
      'Container for the parameters to the <code><a>DeleteExpression</a></code> operation. Specifies the name of the domain you want to update and the name of the expression you want to delete.',
  },
)

export const DeleteIndexFieldRequestSchema = t.Object(
  {
    DomainName: DomainNameSchema,
    IndexFieldName: t.Intersect([DynamicFieldNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteIndexFieldRequest',
    description:
      'Container for the parameters to the <code><a>DeleteIndexField</a></code> operation. Specifies the name of the domain you want to update and the name of the index field you want to delete.',
  },
)

export const DeleteSuggesterRequestSchema = t.Object(
  { DomainName: DomainNameSchema, SuggesterName: t.Intersect([StandardNameSchema, t.Unknown()]) },
  {
    title: 'DeleteSuggesterRequest',
    description:
      'Container for the parameters to the <code><a>DeleteSuggester</a></code> operation. Specifies the name of the domain you want to update and name of the suggester you want to delete.',
  },
)

export const StandardNameListSchema = t.Array(StandardNameSchema)

export const DescribeAnalysisSchemesRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    AnalysisSchemeNames: t.Optional(t.Intersect([StandardNameListSchema, t.Unknown()])),
    Deployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeAnalysisSchemesRequest',
    description:
      'Container for the parameters to the <code><a>DescribeAnalysisSchemes</a></code> operation. Specifies the name of the domain you want to describe. To limit the response to particular analysis schemes, specify the names of the analysis schemes you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>. ',
  },
)

export const DescribeAvailabilityOptionsRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    Deployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeAvailabilityOptionsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
  },
)

export const DescribeDomainEndpointOptionsRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    Deployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeDomainEndpointOptionsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeDomainEndpointOptions</a></code> operation. Specify the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
  },
)

export const DomainNameListSchema = t.Array(DomainNameSchema, {
  description: 'A list of domain names.',
})

export const DescribeDomainsRequestSchema = t.Object(
  { DomainNames: t.Optional(t.Intersect([DomainNameListSchema, t.Unknown()])) },
  {
    title: 'DescribeDomainsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. By default shows the status of all domains. To restrict the response to particular domains, specify the names of the domains you want to describe.',
  },
)

export const DescribeExpressionsRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    ExpressionNames: t.Optional(t.Intersect([StandardNameListSchema, t.Unknown()])),
    Deployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeExpressionsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular expressions, specify the names of the expressions you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  },
)

export const DynamicFieldNameListSchema = t.Array(DynamicFieldNameSchema)

export const DescribeIndexFieldsRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    FieldNames: t.Optional(t.Intersect([DynamicFieldNameListSchema, t.Unknown()])),
    Deployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeIndexFieldsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeIndexFields</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular index fields, specify the names of the index fields you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  },
)

export const DescribeScalingParametersRequestSchema = t.Object(
  { DomainName: DomainNameSchema },
  {
    title: 'DescribeScalingParametersRequest',
    description:
      'Container for the parameters to the <code><a>DescribeScalingParameters</a></code> operation. Specifies the name of the domain you want to describe. ',
  },
)

export const DescribeServiceAccessPoliciesRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    Deployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeServiceAccessPoliciesRequest',
    description:
      'Container for the parameters to the <code><a>DescribeServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  },
)

export const DescribeSuggestersRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    SuggesterNames: t.Optional(t.Intersect([StandardNameListSchema, t.Unknown()])),
    Deployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'DescribeSuggestersRequest',
    description:
      'Container for the parameters to the <code><a>DescribeSuggester</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular suggesters, specify the names of the suggesters you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  },
)

export const IndexDocumentsRequestSchema = t.Object(
  { DomainName: DomainNameSchema },
  {
    title: 'IndexDocumentsRequest',
    description:
      'Container for the parameters to the <code><a>IndexDocuments</a></code> operation. Specifies the name of the domain you want to re-index.',
  },
)

export const UpdateAvailabilityOptionsRequestSchema = t.Object(
  { DomainName: DomainNameSchema, MultiAZ: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    title: 'UpdateAvailabilityOptionsRequest',
    description:
      'Container for the parameters to the <code><a>UpdateAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to update and the Multi-AZ availability option.',
  },
)

export const UpdateDomainEndpointOptionsRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    DomainEndpointOptions: t.Intersect([DomainEndpointOptionsSchema, t.Unknown()]),
  },
  {
    title: 'UpdateDomainEndpointOptionsRequest',
    description:
      'Container for the parameters to the <code><a>UpdateDomainEndpointOptions</a></code> operation. Specifies the name of the domain you want to update and the domain endpoint options.',
  },
)

export const UpdateScalingParametersRequestSchema = t.Object(
  { DomainName: DomainNameSchema, ScalingParameters: ScalingParametersSchema },
  {
    title: 'UpdateScalingParametersRequest',
    description:
      'Container for the parameters to the <code><a>UpdateScalingParameters</a></code> operation. Specifies the name of the domain you want to update and the scaling parameters you want to configure.',
  },
)

export const UpdateServiceAccessPoliciesRequestSchema = t.Object(
  {
    DomainName: DomainNameSchema,
    AccessPolicies: t.Intersect([PolicyDocumentSchema, t.Unknown()]),
  },
  {
    title: 'UpdateServiceAccessPoliciesRequest',
    description:
      'Container for the parameters to the <code><a>UpdateServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to update and the access rules you want to configure.',
  },
)
