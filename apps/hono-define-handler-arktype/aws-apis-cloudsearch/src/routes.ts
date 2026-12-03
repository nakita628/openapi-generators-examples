import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FieldNameSchema = type('string')
  .and(/[a-z][a-z0-9_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
  )

export type FieldName = typeof FieldNameSchema.infer

export const FieldNameListSchema = type(FieldNameSchema).array().describe('A list of field names.')

export type FieldNameList = typeof FieldNameListSchema.infer

export const BuildSuggestersResponseSchema = type({ 'FieldNames?': FieldNameListSchema }).describe(
  'The result of a <code>BuildSuggester</code> request. Contains a list of the fields used for suggestions.',
)

export type BuildSuggestersResponse = typeof BuildSuggestersResponseSchema.infer

export const BaseExceptionSchema = type('unknown')

export type BaseException = typeof BaseExceptionSchema.infer

export const InternalExceptionSchema = type('unknown')

export type InternalException = typeof InternalExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const DomainIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('An internally generated unique identifier for a domain.')

export type DomainId = typeof DomainIdSchema.infer

export const DomainNameSchema = type('string')
  .and(/[a-z][a-z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
  .describe(
    'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
  )

export type DomainName = typeof DomainNameSchema.infer

export const ARNSchema = type('string').describe(
  'The Amazon Resource Name (ARN) of the search domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
)

export type ARN = typeof ARNSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ServiceUrlSchema = type('string').describe(
  'The endpoint to which service requests can be submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code>.',
)

export type ServiceUrl = typeof ServiceUrlSchema.infer

export const ServiceEndpointSchema = type({ 'Endpoint?': ServiceUrlSchema }).describe(
  'The endpoint to which service requests can be submitted.',
)

export type ServiceEndpoint = typeof ServiceEndpointSchema.infer

export const SearchInstanceTypeSchema = type('string').describe(
  'The instance type (such as <code>search.m1.small</code>) that is being used to process search requests.',
)

export type SearchInstanceType = typeof SearchInstanceTypeSchema.infer

export const PartitionCountSchema = type('number.integer >= 1').describe(
  "The number of partitions used to hold the domain's index.",
)

export type PartitionCount = typeof PartitionCountSchema.infer

export const InstanceCountSchema = type('number.integer >= 1')

export type InstanceCount = typeof InstanceCountSchema.infer

export const MaximumReplicationCountSchema = type('number.integer >= 1')

export type MaximumReplicationCount = typeof MaximumReplicationCountSchema.infer

export const MaximumPartitionCountSchema = type('number.integer >= 1')

export type MaximumPartitionCount = typeof MaximumPartitionCountSchema.infer

export const LimitsSchema = type({
  MaximumReplicationCount: MaximumReplicationCountSchema,
  MaximumPartitionCount: MaximumPartitionCountSchema,
})

export type Limits = typeof LimitsSchema.infer

export const DomainStatusSchema = type({
  DomainId: DomainIdSchema,
  DomainName: DomainNameSchema,
  'ARN?': ARNSchema,
  'Created?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if the search domain is created. It can take several minutes to initialize a domain when <a>CreateDomain</a> is called. Newly created search domains are returned from <a>DescribeDomains</a> with a false value for Created until domain creation is complete.',
    ),
  ),
  'Deleted?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if the search domain has been deleted. The system must clean up resources dedicated to the search domain when <a>DeleteDomain</a> is called. Newly deleted search domains are returned from <a>DescribeDomains</a> with a true value for IsDeleted for several minutes until resource cleanup is complete.',
    ),
  ),
  'DocService?': type(ServiceEndpointSchema).and(
    type('unknown').describe('The service endpoint for updating documents in a search domain.'),
  ),
  'SearchService?': type(ServiceEndpointSchema).and(
    type('unknown').describe(
      'The service endpoint for requesting search results from a search domain.',
    ),
  ),
  RequiresIndexDocuments: type(BooleanSchema).and(
    type('unknown').describe(
      'True if <a>IndexDocuments</a> needs to be called to activate the current domain configuration.',
    ),
  ),
  'Processing?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if processing is being done to activate the current domain configuration.',
    ),
  ),
  'SearchInstanceType?': type(SearchInstanceTypeSchema).and(
    type('unknown').describe('The instance type that is being used to process search requests.'),
  ),
  'SearchPartitionCount?': type(PartitionCountSchema).and(
    type('unknown').describe('The number of partitions across which the search index is spread.'),
  ),
  'SearchInstanceCount?': type(InstanceCountSchema).and(
    type('unknown').describe(
      'The number of search instances that are available to process search requests.',
    ),
  ),
  'Limits?': LimitsSchema,
}).describe('The current status of the search domain.')

export type DomainStatus = typeof DomainStatusSchema.infer

export const CreateDomainResponseSchema = type({ 'DomainStatus?': DomainStatusSchema }).describe(
  'The result of a <code>CreateDomainRequest</code>. Contains the status of a newly created domain.',
)

export type CreateDomainResponse = typeof CreateDomainResponseSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const StandardNameSchema = type('string')
  .and(/[a-z][a-z0-9_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
  )

export type StandardName = typeof StandardNameSchema.infer

export const AnalysisSchemeLanguageSchema = type
  .enumerated(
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
  )
  .describe(
    'An <a href="http://tools.ietf.org/html/rfc4646" target="_blank">IETF RFC 4646</a> language code or <code>mul</code> for multiple languages.',
  )

export type AnalysisSchemeLanguage = typeof AnalysisSchemeLanguageSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AlgorithmicStemmingSchema = type("'none' | 'minimal' | 'light' | 'full'")

export type AlgorithmicStemming = typeof AlgorithmicStemmingSchema.infer

export const AnalysisOptionsSchema = type({
  'Synonyms?': type(StringSchema).and(
    type('unknown').describe(
      'A JSON object that defines synonym groups and aliases. A synonym group is an array of arrays, where each sub-array is a group of terms where each term in the group is considered a synonym of every other term in the group. The aliases value is an object that contains a collection of string:value pairs where the string specifies a term and the array of values specifies each of the aliases for that term. An alias is considered a synonym of the specified term, but the term is not considered a synonym of the alias. For more information about specifying synonyms, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html#synonyms">Synonyms</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    ),
  ),
  'Stopwords?': type(StringSchema).and(
    type('unknown').describe(
      'A JSON array of terms to ignore during indexing and searching. For example, <code>["a", "an", "the", "of"]</code>. The stopwords dictionary must explicitly list each word you want to ignore. Wildcards and regular expressions are not supported. ',
    ),
  ),
  'StemmingDictionary?': type(StringSchema).and(
    type('unknown').describe(
      'A JSON object that contains a collection of string:value pairs that each map a term to its stem. For example, <code>{"term1": "stem1", "term2": "stem2", "term3": "stem3"}</code>. The stemming dictionary is applied in addition to any algorithmic stemming. This enables you to override the results of the algorithmic stemming to correct specific cases of overstemming or understemming. The maximum size of a stemming dictionary is 500 KB.',
    ),
  ),
  'JapaneseTokenizationDictionary?': type(StringSchema).and(
    type('unknown').describe(
      'A JSON array that contains a collection of terms, tokens, readings and part of speech for Japanese Tokenizaiton. The Japanese tokenization dictionary enables you to override the default tokenization for selected terms. This is only valid for Japanese language fields.',
    ),
  ),
  'AlgorithmicStemming?': type(AlgorithmicStemmingSchema).and(
    type('unknown').describe(
      'The level of algorithmic stemming to perform: <code>none</code>, <code>minimal</code>, <code>light</code>, or <code>full</code>. The available levels vary depending on the language. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/text-processing.html#text-processing-settings" target="_blank">Language Specific Text Processing Settings</a> in the <i>Amazon CloudSearch Developer Guide</i> ',
    ),
  ),
}).describe(
  'Synonyms, stopwords, and stemming options for an analysis scheme. Includes tokenization dictionary for Japanese.',
)

export type AnalysisOptions = typeof AnalysisOptionsSchema.infer

export const AnalysisSchemeSchema = type({
  AnalysisSchemeName: StandardNameSchema,
  AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
  'AnalysisOptions?': AnalysisOptionsSchema,
}).describe(
  'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
)

export type AnalysisScheme = typeof AnalysisSchemeSchema.infer

export const UpdateTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type UpdateTimestamp = typeof UpdateTimestampSchema.infer

export const UIntValueSchema = type('number.integer >= 0')

export type UIntValue = typeof UIntValueSchema.infer

export const OptionStateSchema = type(
  "'RequiresIndexDocuments' | 'Processing' | 'Active' | 'FailedToValidate'",
).describe(
  "<p>The state of processing a change to an option. One of:</p> <ul> <li>RequiresIndexDocuments: The option's latest value will not be deployed until <a>IndexDocuments</a> has been called and indexing is complete.</li> <li>Processing: The option's latest value is in the process of being activated.</li> <li>Active: The option's latest value is fully deployed. </li> <li>FailedToValidate: The option value is not compatible with the domain's data and cannot be used to index the data. You must either modify the option value or update or remove the incompatible documents.</li> </ul>",
)

export type OptionState = typeof OptionStateSchema.infer

export const OptionStatusSchema = type({
  CreationDate: type(UpdateTimestampSchema).and(
    type('unknown').describe('A timestamp for when this option was created.'),
  ),
  UpdateDate: type(UpdateTimestampSchema).and(
    type('unknown').describe('A timestamp for when this option was last updated.'),
  ),
  'UpdateVersion?': type(UIntValueSchema).and(
    type('unknown').describe('A unique integer that indicates when this option was last updated.'),
  ),
  State: type(OptionStateSchema).and(
    type('unknown').describe(
      "<p>The state of processing a change to an option. Possible values:</p><ul> <li><code>RequiresIndexDocuments</code>: the option's latest value will not be deployed until <a>IndexDocuments</a> has been called and indexing is complete.</li> <li><code>Processing</code>: the option's latest value is in the process of being activated. </li> <li><code>Active</code>: the option's latest value is completely deployed.</li> <li><code>FailedToValidate</code>: the option value is not compatible with the domain's data and cannot be used to index the data. You must either modify the option value or update or remove the incompatible documents.</li> </ul>",
    ),
  ),
  'PendingDeletion?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that the option will be deleted once processing is complete.',
    ),
  ),
}).describe('The status of domain configuration option.')

export type OptionStatus = typeof OptionStatusSchema.infer

export const AnalysisSchemeStatusSchema = type({
  Options: AnalysisSchemeSchema,
  Status: OptionStatusSchema,
}).describe('The status and configuration of an <code>AnalysisScheme</code>.')

export type AnalysisSchemeStatus = typeof AnalysisSchemeStatusSchema.infer

export const DefineAnalysisSchemeResponseSchema = type({
  AnalysisScheme: AnalysisSchemeStatusSchema,
}).describe(
  'The result of a <code><a>DefineAnalysisScheme</a></code> request. Contains the status of the newly-configured analysis scheme.',
)

export type DefineAnalysisSchemeResponse = typeof DefineAnalysisSchemeResponseSchema.infer

export const InvalidTypeExceptionSchema = type('unknown')

export type InvalidTypeException = typeof InvalidTypeExceptionSchema.infer

export const ExpressionValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
  .describe(
    'The expression to evaluate for sorting while processing a search request. The <code>Expression</code> syntax is based on JavaScript expressions. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
  )

export type ExpressionValue = typeof ExpressionValueSchema.infer

export const ExpressionSchema = type({
  ExpressionName: StandardNameSchema,
  ExpressionValue: ExpressionValueSchema,
}).describe(
  'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
)

export type Expression = typeof ExpressionSchema.infer

export const ExpressionStatusSchema = type({
  Options: type(ExpressionSchema).and(
    type('unknown').describe(
      'The expression that is evaluated for sorting while processing a search request.',
    ),
  ),
  Status: OptionStatusSchema,
}).describe('The value of an <code>Expression</code> and its current status.')

export type ExpressionStatus = typeof ExpressionStatusSchema.infer

export const DefineExpressionResponseSchema = type({ Expression: ExpressionStatusSchema }).describe(
  'The result of a <code>DefineExpression</code> request. Contains the status of the newly-configured expression.',
)

export type DefineExpressionResponse = typeof DefineExpressionResponseSchema.infer

export const DynamicFieldNameSchema = type('string')
  .and(/([a-z][a-z0-9_]*\*?|\*[a-z0-9_]*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DynamicFieldName = typeof DynamicFieldNameSchema.infer

export const IndexFieldTypeSchema = type(
  "'int' | 'double' | 'literal' | 'text' | 'date' | 'latlon' | 'int-array' | 'double-array' | 'literal-array' | 'text-array' | 'date-array'",
).describe(
  'The type of field. The valid options for a field depend on the field type. For more information about the supported field types, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
)

export type IndexFieldType = typeof IndexFieldTypeSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const IntOptionsSchema = type({
  'DefaultValue?': type(LongSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
    ),
  ),
  'SourceField?': type(FieldNameSchema).and(
    type('unknown').describe('The name of the source field to map to the field. '),
  ),
  'FacetEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether facet information can be returned for the field.'),
  ),
  'SearchEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the contents of the field are searchable.'),
  ),
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
  'SortEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the field can be used to sort the search results.'),
  ),
}).describe(
  'Options for a 64-bit signed integer field. Present if <code>IndexFieldType</code> specifies the field is of type <code>int</code>. All options are enabled by default.',
)

export type IntOptions = typeof IntOptionsSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const DoubleOptionsSchema = type({
  'DefaultValue?': type(DoubleSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
    ),
  ),
  'SourceField?': type(FieldNameSchema).and(
    type('unknown').describe('The name of the source field to map to the field. '),
  ),
  'FacetEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether facet information can be returned for the field.'),
  ),
  'SearchEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the contents of the field are searchable.'),
  ),
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
  'SortEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the field can be used to sort the search results.'),
  ),
}).describe(
  'Options for a double-precision 64-bit floating point field. Present if <code>IndexFieldType</code> specifies the field is of type <code>double</code>. All options are enabled by default.',
)

export type DoubleOptions = typeof DoubleOptionsSchema.infer

export const FieldValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The value of a field attribute.')

export type FieldValue = typeof FieldValueSchema.infer

export const LiteralOptionsSchema = type({
  'DefaultValue?': type(FieldValueSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document.",
    ),
  ),
  'SourceField?': FieldNameSchema,
  'FacetEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether facet information can be returned for the field.'),
  ),
  'SearchEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the contents of the field are searchable.'),
  ),
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
  'SortEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the field can be used to sort the search results.'),
  ),
}).describe(
  'Options for literal field. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal</code>. All options are enabled by default.',
)

export type LiteralOptions = typeof LiteralOptionsSchema.infer

export const WordSchema = type('string').and(/[\S]+/)

export type Word = typeof WordSchema.infer

export const TextOptionsSchema = type({
  'DefaultValue?': type(FieldValueSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document.",
    ),
  ),
  'SourceField?': FieldNameSchema,
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
  'SortEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the field can be used to sort the search results.'),
  ),
  'HighlightEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether highlights can be returned for the field.'),
  ),
  'AnalysisScheme?': type(WordSchema).and(
    type('unknown').describe('The name of an analysis scheme for a <code>text</code> field.'),
  ),
}).describe(
  'Options for text field. Present if <code>IndexFieldType</code> specifies the field is of type <code>text</code>. A <code>text</code> field is always searchable. All options are enabled by default.',
)

export type TextOptions = typeof TextOptionsSchema.infer

export const DateOptionsSchema = type({
  'DefaultValue?': type(FieldValueSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document.",
    ),
  ),
  'SourceField?': FieldNameSchema,
  'FacetEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether facet information can be returned for the field.'),
  ),
  'SearchEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the contents of the field are searchable.'),
  ),
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
  'SortEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the field can be used to sort the search results.'),
  ),
}).describe(
  'Options for a date field. Dates and times are specified in UTC (Coordinated Universal Time) according to IETF RFC3339: yyyy-mm-ddT00:00:00Z. Present if <code>IndexFieldType</code> specifies the field is of type <code>date</code>. All options are enabled by default.',
)

export type DateOptions = typeof DateOptionsSchema.infer

export const LatLonOptionsSchema = type({
  'DefaultValue?': type(FieldValueSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document.",
    ),
  ),
  'SourceField?': FieldNameSchema,
  'FacetEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether facet information can be returned for the field.'),
  ),
  'SearchEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the contents of the field are searchable.'),
  ),
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
  'SortEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the field can be used to sort the search results.'),
  ),
}).describe(
  'Options for a latlon field. A latlon field contains a location stored as a latitude and longitude value pair. Present if <code>IndexFieldType</code> specifies the field is of type <code>latlon</code>. All options are enabled by default.',
)

export type LatLonOptions = typeof LatLonOptionsSchema.infer

export const FieldNameCommaListSchema = type('string').and(
  /\s*[a-z*][a-z0-9_]*\*?\s*(,\s*[a-z*][a-z0-9_]*\*?\s*)*/,
)

export type FieldNameCommaList = typeof FieldNameCommaListSchema.infer

export const IntArrayOptionsSchema = type({
  'DefaultValue?': type(LongSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document.",
    ),
  ),
  'SourceFields?': type(FieldNameCommaListSchema).and(
    type('unknown').describe('A list of source fields to map to the field. '),
  ),
  'FacetEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether facet information can be returned for the field.'),
  ),
  'SearchEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the contents of the field are searchable.'),
  ),
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
}).describe(
  'Options for a field that contains an array of 64-bit signed integers. Present if <code>IndexFieldType</code> specifies the field is of type <code>int-array</code>. All options are enabled by default.',
)

export type IntArrayOptions = typeof IntArrayOptionsSchema.infer

export const DoubleArrayOptionsSchema = type({
  'DefaultValue?': type(DoubleSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document.",
    ),
  ),
  'SourceFields?': type(FieldNameCommaListSchema).and(
    type('unknown').describe('A list of source fields to map to the field. '),
  ),
  'FacetEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether facet information can be returned for the field.'),
  ),
  'SearchEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the contents of the field are searchable.'),
  ),
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
}).describe(
  'Options for a field that contains an array of double-precision 64-bit floating point values. Present if <code>IndexFieldType</code> specifies the field is of type <code>double-array</code>. All options are enabled by default.',
)

export type DoubleArrayOptions = typeof DoubleArrayOptionsSchema.infer

export const LiteralArrayOptionsSchema = type({
  'DefaultValue?': type(FieldValueSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document.",
    ),
  ),
  'SourceFields?': type(FieldNameCommaListSchema).and(
    type('unknown').describe('A list of source fields to map to the field. '),
  ),
  'FacetEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether facet information can be returned for the field.'),
  ),
  'SearchEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the contents of the field are searchable.'),
  ),
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
}).describe(
  'Options for a field that contains an array of literal strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal-array</code>. All options are enabled by default.',
)

export type LiteralArrayOptions = typeof LiteralArrayOptionsSchema.infer

export const TextArrayOptionsSchema = type({
  'DefaultValue?': type(FieldValueSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document.",
    ),
  ),
  'SourceFields?': type(FieldNameCommaListSchema).and(
    type('unknown').describe('A list of source fields to map to the field. '),
  ),
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
  'HighlightEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether highlights can be returned for the field.'),
  ),
  'AnalysisScheme?': type(WordSchema).and(
    type('unknown').describe('The name of an analysis scheme for a <code>text-array</code> field.'),
  ),
}).describe(
  'Options for a field that contains an array of text strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>text-array</code>. A <code>text-array</code> field is always searchable. All options are enabled by default.',
)

export type TextArrayOptions = typeof TextArrayOptionsSchema.infer

export const DateArrayOptionsSchema = type({
  'DefaultValue?': type(FieldValueSchema).and(
    type('unknown').describe(
      "A value to use for the field if the field isn't specified for a document.",
    ),
  ),
  'SourceFields?': type(FieldNameCommaListSchema).and(
    type('unknown').describe('A list of source fields to map to the field. '),
  ),
  'FacetEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether facet information can be returned for the field.'),
  ),
  'SearchEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the contents of the field are searchable.'),
  ),
  'ReturnEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the contents of the field can be returned in the search results.',
    ),
  ),
}).describe(
  'Options for a field that contains an array of dates. Present if <code>IndexFieldType</code> specifies the field is of type <code>date-array</code>. All options are enabled by default.',
)

export type DateArrayOptions = typeof DateArrayOptionsSchema.infer

export const IndexFieldSchema = type({
  IndexFieldName: type(DynamicFieldNameSchema).and(
    type('unknown').describe(
      "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
    ),
  ),
  IndexFieldType: IndexFieldTypeSchema,
  'IntOptions?': IntOptionsSchema,
  'DoubleOptions?': DoubleOptionsSchema,
  'LiteralOptions?': LiteralOptionsSchema,
  'TextOptions?': TextOptionsSchema,
  'DateOptions?': DateOptionsSchema,
  'LatLonOptions?': LatLonOptionsSchema,
  'IntArrayOptions?': IntArrayOptionsSchema,
  'DoubleArrayOptions?': DoubleArrayOptionsSchema,
  'LiteralArrayOptions?': LiteralArrayOptionsSchema,
  'TextArrayOptions?': TextArrayOptionsSchema,
  'DateArrayOptions?': DateArrayOptionsSchema,
}).describe(
  'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
)

export type IndexField = typeof IndexFieldSchema.infer

export const IndexFieldStatusSchema = type({
  Options: IndexFieldSchema,
  Status: OptionStatusSchema,
}).describe('The value of an <code>IndexField</code> and its current status.')

export type IndexFieldStatus = typeof IndexFieldStatusSchema.infer

export const DefineIndexFieldResponseSchema = type({ IndexField: IndexFieldStatusSchema }).describe(
  'The result of a <code><a>DefineIndexField</a></code> request. Contains the status of the newly-configured index field.',
)

export type DefineIndexFieldResponse = typeof DefineIndexFieldResponseSchema.infer

export const SuggesterFuzzyMatchingSchema = type("'none' | 'low' | 'high'")

export type SuggesterFuzzyMatching = typeof SuggesterFuzzyMatchingSchema.infer

export const DocumentSuggesterOptionsSchema = type({
  SourceField: type(FieldNameSchema).and(
    type('unknown').describe('The name of the index field you want to use for suggestions. '),
  ),
  'FuzzyMatching?': type(SuggesterFuzzyMatchingSchema).and(
    type('unknown').describe(
      'The level of fuzziness allowed when suggesting matches for a string: <code>none</code>, <code>low</code>, or <code>high</code>. With none, the specified string is treated as an exact prefix. With low, suggestions must differ from the specified string by no more than one character. With high, suggestions can differ by up to two characters. The default is none. ',
    ),
  ),
  'SortExpression?': type(StringSchema).and(
    type('unknown').describe(
      "An expression that computes a score for each suggestion to control how they are sorted. The scores are rounded to the nearest integer, with a floor of 0 and a ceiling of 2^31-1. A document's relevance score is not computed for suggestions, so sort expressions cannot reference the <code>_score</code> value. To sort suggestions using a numeric field or existing expression, simply specify the name of the field or expression. If no expression is configured for the suggester, the suggestions are sorted with the closest matches listed first.",
    ),
  ),
}).describe('Options for a search suggester.')

export type DocumentSuggesterOptions = typeof DocumentSuggesterOptionsSchema.infer

export const SuggesterSchema = type({
  SuggesterName: StandardNameSchema,
  DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
}).describe(
  'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
)

export type Suggester = typeof SuggesterSchema.infer

export const SuggesterStatusSchema = type({
  Options: SuggesterSchema,
  Status: OptionStatusSchema,
}).describe('The value of a <code>Suggester</code> and its current status.')

export type SuggesterStatus = typeof SuggesterStatusSchema.infer

export const DefineSuggesterResponseSchema = type({ Suggester: SuggesterStatusSchema }).describe(
  'The result of a <code>DefineSuggester</code> request. Contains the status of the newly-configured suggester.',
)

export type DefineSuggesterResponse = typeof DefineSuggesterResponseSchema.infer

export const DeleteAnalysisSchemeResponseSchema = type({
  AnalysisScheme: type(AnalysisSchemeStatusSchema).and(
    type('unknown').describe('The status of the analysis scheme being deleted.'),
  ),
}).describe(
  'The result of a <code>DeleteAnalysisScheme</code> request. Contains the status of the deleted analysis scheme.',
)

export type DeleteAnalysisSchemeResponse = typeof DeleteAnalysisSchemeResponseSchema.infer

export const DeleteDomainResponseSchema = type({ 'DomainStatus?': DomainStatusSchema }).describe(
  'The result of a <code>DeleteDomain</code> request. Contains the status of a newly deleted domain, or no status if the domain has already been completely deleted.',
)

export type DeleteDomainResponse = typeof DeleteDomainResponseSchema.infer

export const DeleteExpressionResponseSchema = type({
  Expression: type(ExpressionStatusSchema).and(
    type('unknown').describe('The status of the expression being deleted.'),
  ),
}).describe(
  'The result of a <code><a>DeleteExpression</a></code> request. Specifies the expression being deleted.',
)

export type DeleteExpressionResponse = typeof DeleteExpressionResponseSchema.infer

export const DeleteIndexFieldResponseSchema = type({
  IndexField: type(IndexFieldStatusSchema).and(
    type('unknown').describe('The status of the index field being deleted.'),
  ),
}).describe('The result of a <code><a>DeleteIndexField</a></code> request.')

export type DeleteIndexFieldResponse = typeof DeleteIndexFieldResponseSchema.infer

export const DeleteSuggesterResponseSchema = type({
  Suggester: type(SuggesterStatusSchema).and(
    type('unknown').describe('The status of the suggester being deleted.'),
  ),
}).describe(
  'The result of a <code>DeleteSuggester</code> request. Contains the status of the deleted suggester.',
)

export type DeleteSuggesterResponse = typeof DeleteSuggesterResponseSchema.infer

export const AnalysisSchemeStatusListSchema = type(AnalysisSchemeStatusSchema)
  .array()
  .describe('A list of the analysis schemes configured for a domain.')

export type AnalysisSchemeStatusList = typeof AnalysisSchemeStatusListSchema.infer

export const DescribeAnalysisSchemesResponseSchema = type({
  AnalysisSchemes: type(AnalysisSchemeStatusListSchema).and(
    type('unknown').describe('The analysis scheme descriptions.'),
  ),
}).describe(
  'The result of a <code>DescribeAnalysisSchemes</code> request. Contains the analysis schemes configured for the domain specified in the request.',
)

export type DescribeAnalysisSchemesResponse = typeof DescribeAnalysisSchemesResponseSchema.infer

export const MultiAZSchema = type('boolean')

export type MultiAZ = typeof MultiAZSchema.infer

export const AvailabilityOptionsStatusSchema = type({
  Options: type(MultiAZSchema).and(
    type('unknown').describe('The availability options configured for the domain.'),
  ),
  Status: OptionStatusSchema,
}).describe("The status and configuration of the domain's availability options.")

export type AvailabilityOptionsStatus = typeof AvailabilityOptionsStatusSchema.infer

export const DescribeAvailabilityOptionsResponseSchema = type({
  'AvailabilityOptions?': type(AvailabilityOptionsStatusSchema).and(
    type('unknown').describe(
      'The availability options configured for the domain. Indicates whether Multi-AZ is enabled for the domain. ',
    ),
  ),
}).describe(
  'The result of a <code>DescribeAvailabilityOptions</code> request. Indicates whether or not the Multi-AZ option is enabled for the domain specified in the request. ',
)

export type DescribeAvailabilityOptionsResponse =
  typeof DescribeAvailabilityOptionsResponseSchema.infer

export const DisabledOperationExceptionSchema = type('unknown')

export type DisabledOperationException = typeof DisabledOperationExceptionSchema.infer

export const TLSSecurityPolicySchema = type(
  "'Policy-Min-TLS-1-0-2019-07' | 'Policy-Min-TLS-1-2-2019-07'",
).describe('The minimum required TLS version.')

export type TLSSecurityPolicy = typeof TLSSecurityPolicySchema.infer

export const DomainEndpointOptionsSchema = type({
  'EnforceHTTPS?': type(BooleanSchema).and(
    type('unknown').describe('Whether the domain is HTTPS only enabled.'),
  ),
  'TLSSecurityPolicy?': type(TLSSecurityPolicySchema).and(
    type('unknown').describe('The minimum required TLS version'),
  ),
}).describe("The domain's endpoint options.")

export type DomainEndpointOptions = typeof DomainEndpointOptionsSchema.infer

export const DomainEndpointOptionsStatusSchema = type({
  Options: type(DomainEndpointOptionsSchema).and(
    type('unknown').describe('The domain endpoint options configured for the domain.'),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe('The status of the configured domain endpoint options.'),
  ),
}).describe("The configuration and status of the domain's endpoint options.")

export type DomainEndpointOptionsStatus = typeof DomainEndpointOptionsStatusSchema.infer

export const DescribeDomainEndpointOptionsResponseSchema = type({
  'DomainEndpointOptions?': type(DomainEndpointOptionsStatusSchema).and(
    type('unknown').describe("The status and configuration of a search domain's endpoint options."),
  ),
}).describe(
  "The result of a <code>DescribeDomainEndpointOptions</code> request. Contains the status and configuration of a search domain's endpoint options. ",
)

export type DescribeDomainEndpointOptionsResponse =
  typeof DescribeDomainEndpointOptionsResponseSchema.infer

export const DomainStatusListSchema = type(DomainStatusSchema)
  .array()
  .describe('A list that contains the status of each requested domain.')

export type DomainStatusList = typeof DomainStatusListSchema.infer

export const DescribeDomainsResponseSchema = type({
  DomainStatusList: DomainStatusListSchema,
}).describe(
  'The result of a <code>DescribeDomains</code> request. Contains the status of the domains specified in the request or all domains owned by the account.',
)

export type DescribeDomainsResponse = typeof DescribeDomainsResponseSchema.infer

export const ExpressionStatusListSchema = type(ExpressionStatusSchema)
  .array()
  .describe('Contains the status of multiple expressions.')

export type ExpressionStatusList = typeof ExpressionStatusListSchema.infer

export const DescribeExpressionsResponseSchema = type({
  Expressions: type(ExpressionStatusListSchema).and(
    type('unknown').describe('The expressions configured for the domain.'),
  ),
}).describe(
  'The result of a <code>DescribeExpressions</code> request. Contains the expressions configured for the domain specified in the request.',
)

export type DescribeExpressionsResponse = typeof DescribeExpressionsResponseSchema.infer

export const IndexFieldStatusListSchema = type(IndexFieldStatusSchema)
  .array()
  .describe('Contains the status of multiple index fields.')

export type IndexFieldStatusList = typeof IndexFieldStatusListSchema.infer

export const DescribeIndexFieldsResponseSchema = type({
  IndexFields: type(IndexFieldStatusListSchema).and(
    type('unknown').describe('The index fields configured for the domain.'),
  ),
}).describe(
  'The result of a <code>DescribeIndexFields</code> request. Contains the index fields configured for the domain specified in the request.',
)

export type DescribeIndexFieldsResponse = typeof DescribeIndexFieldsResponseSchema.infer

export const PartitionInstanceTypeSchema = type
  .enumerated(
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
  )
  .describe(
    'The instance type (such as <code>search.m1.small</code>) on which an index partition is hosted.',
  )

export type PartitionInstanceType = typeof PartitionInstanceTypeSchema.infer

export const ScalingParametersSchema = type({
  'DesiredInstanceType?': type(PartitionInstanceTypeSchema).and(
    type('unknown').describe(
      'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
    ),
  ),
  'DesiredReplicationCount?': type(UIntValueSchema).and(
    type('unknown').describe(
      'The number of replicas you want to preconfigure for each index partition.',
    ),
  ),
  'DesiredPartitionCount?': type(UIntValueSchema).and(
    type('unknown').describe(
      'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
    ),
  ),
}).describe('The desired instance type and desired number of replicas of each index partition.')

export type ScalingParameters = typeof ScalingParametersSchema.infer

export const ScalingParametersStatusSchema = type({
  Options: ScalingParametersSchema,
  Status: OptionStatusSchema,
}).describe("The status and configuration of a search domain's scaling parameters. ")

export type ScalingParametersStatus = typeof ScalingParametersStatusSchema.infer

export const DescribeScalingParametersResponseSchema = type({
  ScalingParameters: ScalingParametersStatusSchema,
}).describe(
  'The result of a <code>DescribeScalingParameters</code> request. Contains the scaling parameters configured for the domain specified in the request.',
)

export type DescribeScalingParametersResponse = typeof DescribeScalingParametersResponseSchema.infer

export const PolicyDocumentSchema = type('string').describe(
  'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
)

export type PolicyDocument = typeof PolicyDocumentSchema.infer

export const AccessPoliciesStatusSchema = type({
  Options: PolicyDocumentSchema,
  Status: OptionStatusSchema,
}).describe(
  "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
)

export type AccessPoliciesStatus = typeof AccessPoliciesStatusSchema.infer

export const DescribeServiceAccessPoliciesResponseSchema = type({
  AccessPolicies: type(AccessPoliciesStatusSchema).and(
    type('unknown').describe(
      'The access rules configured for the domain specified in the request.',
    ),
  ),
}).describe('The result of a <code>DescribeServiceAccessPolicies</code> request.')

export type DescribeServiceAccessPoliciesResponse =
  typeof DescribeServiceAccessPoliciesResponseSchema.infer

export const SuggesterStatusListSchema = type(SuggesterStatusSchema)
  .array()
  .describe('Contains the status of multiple suggesters.')

export type SuggesterStatusList = typeof SuggesterStatusListSchema.infer

export const DescribeSuggestersResponseSchema = type({
  Suggesters: type(SuggesterStatusListSchema).and(
    type('unknown').describe('The suggesters configured for the domain specified in the request.'),
  ),
}).describe('The result of a <code>DescribeSuggesters</code> request.')

export type DescribeSuggestersResponse = typeof DescribeSuggestersResponseSchema.infer

export const IndexDocumentsResponseSchema = type({
  'FieldNames?': type(FieldNameListSchema).and(
    type('unknown').describe('The names of the fields that are currently being indexed.'),
  ),
}).describe(
  'The result of an <code>IndexDocuments</code> request. Contains the status of the indexing operation, including the fields being indexed.',
)

export type IndexDocumentsResponse = typeof IndexDocumentsResponseSchema.infer

export const APIVersionSchema = type('string').describe(
  'The Amazon CloudSearch API version for a domain: 2011-02-01 or 2013-01-01.',
)

export type APIVersion = typeof APIVersionSchema.infer

export const DomainNameMapSchema = type({ '[string]': APIVersionSchema }).describe(
  'A collection of domain names.',
)

export type DomainNameMap = typeof DomainNameMapSchema.infer

export const ListDomainNamesResponseSchema = type({
  'DomainNames?': type(DomainNameMapSchema).and(
    type('unknown').describe('The names of the search domains owned by an account.'),
  ),
}).describe(
  'The result of a <code>ListDomainNames</code> request. Contains a list of the domains owned by an account.',
)

export type ListDomainNamesResponse = typeof ListDomainNamesResponseSchema.infer

export const UpdateAvailabilityOptionsResponseSchema = type({
  'AvailabilityOptions?': type(AvailabilityOptionsStatusSchema).and(
    type('unknown').describe(
      'The newly-configured availability options. Indicates whether Multi-AZ is enabled for the domain. ',
    ),
  ),
}).describe(
  "The result of a <code>UpdateAvailabilityOptions</code> request. Contains the status of the domain's availability options. ",
)

export type UpdateAvailabilityOptionsResponse = typeof UpdateAvailabilityOptionsResponseSchema.infer

export const UpdateDomainEndpointOptionsResponseSchema = type({
  'DomainEndpointOptions?': type(DomainEndpointOptionsStatusSchema).and(
    type('unknown').describe('The newly-configured domain endpoint options.'),
  ),
}).describe(
  "The result of a <code>UpdateDomainEndpointOptions</code> request. Contains the configuration and status of the domain's endpoint options. ",
)

export type UpdateDomainEndpointOptionsResponse =
  typeof UpdateDomainEndpointOptionsResponseSchema.infer

export const UpdateScalingParametersResponseSchema = type({
  ScalingParameters: ScalingParametersStatusSchema,
}).describe(
  'The result of a <code>UpdateScalingParameters</code> request. Contains the status of the newly-configured scaling parameters.',
)

export type UpdateScalingParametersResponse = typeof UpdateScalingParametersResponseSchema.infer

export const UpdateServiceAccessPoliciesResponseSchema = type({
  AccessPolicies: type(AccessPoliciesStatusSchema).and(
    type('unknown').describe('The access rules configured for the domain.'),
  ),
}).describe(
  'The result of an <code>UpdateServiceAccessPolicies</code> request. Contains the new access policies.',
)

export type UpdateServiceAccessPoliciesResponse =
  typeof UpdateServiceAccessPoliciesResponseSchema.infer

export const BuildSuggestersRequestSchema = type({ DomainName: DomainNameSchema }).describe(
  'Container for the parameters to the <code><a>BuildSuggester</a></code> operation. Specifies the name of the domain you want to update.',
)

export type BuildSuggestersRequest = typeof BuildSuggestersRequestSchema.infer

export const CreateDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'A name for the domain you are creating. Allowed characters are a-z (lower-case letters), 0-9, and hyphen (-). Domain names must start with a letter or number and be at least 3 and no more than 28 characters long.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>CreateDomain</a></code> operation. Specifies a name for the new search domain.',
)

export type CreateDomainRequest = typeof CreateDomainRequestSchema.infer

export const DefineAnalysisSchemeRequestSchema = type({
  DomainName: DomainNameSchema,
  AnalysisScheme: AnalysisSchemeSchema,
}).describe(
  'Container for the parameters to the <code><a>DefineAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme configuration.',
)

export type DefineAnalysisSchemeRequest = typeof DefineAnalysisSchemeRequestSchema.infer

export const DefineExpressionRequestSchema = type({
  DomainName: DomainNameSchema,
  Expression: ExpressionSchema,
}).describe(
  'Container for the parameters to the <code><a>DefineExpression</a></code> operation. Specifies the name of the domain you want to update and the expression you want to configure.',
)

export type DefineExpressionRequest = typeof DefineExpressionRequestSchema.infer

export const DefineIndexFieldRequestSchema = type({
  DomainName: DomainNameSchema,
  IndexField: type(IndexFieldSchema).and(
    type('unknown').describe('The index field and field options you want to configure. '),
  ),
}).describe(
  'Container for the parameters to the <code><a>DefineIndexField</a></code> operation. Specifies the name of the domain you want to update and the index field configuration.',
)

export type DefineIndexFieldRequest = typeof DefineIndexFieldRequestSchema.infer

export const DefineSuggesterRequestSchema = type({
  DomainName: DomainNameSchema,
  Suggester: SuggesterSchema,
}).describe(
  'Container for the parameters to the <code><a>DefineSuggester</a></code> operation. Specifies the name of the domain you want to update and the suggester configuration.',
)

export type DefineSuggesterRequest = typeof DefineSuggesterRequestSchema.infer

export const DeleteAnalysisSchemeRequestSchema = type({
  DomainName: DomainNameSchema,
  AnalysisSchemeName: type(StandardNameSchema).and(
    type('unknown').describe('The name of the analysis scheme you want to delete.'),
  ),
}).describe(
  'Container for the parameters to the <code><a>DeleteAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme you want to delete. ',
)

export type DeleteAnalysisSchemeRequest = typeof DeleteAnalysisSchemeRequestSchema.infer

export const DeleteDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain you want to permanently delete.'),
  ),
}).describe(
  'Container for the parameters to the <code><a>DeleteDomain</a></code> operation. Specifies the name of the domain you want to delete.',
)

export type DeleteDomainRequest = typeof DeleteDomainRequestSchema.infer

export const DeleteExpressionRequestSchema = type({
  DomainName: DomainNameSchema,
  ExpressionName: type(StandardNameSchema).and(
    type('unknown').describe('The name of the <code><a>Expression</a></code> to delete.'),
  ),
}).describe(
  'Container for the parameters to the <code><a>DeleteExpression</a></code> operation. Specifies the name of the domain you want to update and the name of the expression you want to delete.',
)

export type DeleteExpressionRequest = typeof DeleteExpressionRequestSchema.infer

export const DeleteIndexFieldRequestSchema = type({
  DomainName: DomainNameSchema,
  IndexFieldName: type(DynamicFieldNameSchema).and(
    type('unknown').describe(
      "The name of the index field your want to remove from the domain's indexing options.",
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>DeleteIndexField</a></code> operation. Specifies the name of the domain you want to update and the name of the index field you want to delete.',
)

export type DeleteIndexFieldRequest = typeof DeleteIndexFieldRequestSchema.infer

export const DeleteSuggesterRequestSchema = type({
  DomainName: DomainNameSchema,
  SuggesterName: type(StandardNameSchema).and(
    type('unknown').describe('Specifies the name of the suggester you want to delete.'),
  ),
}).describe(
  'Container for the parameters to the <code><a>DeleteSuggester</a></code> operation. Specifies the name of the domain you want to update and name of the suggester you want to delete.',
)

export type DeleteSuggesterRequest = typeof DeleteSuggesterRequestSchema.infer

export const StandardNameListSchema = type(StandardNameSchema).array()

export type StandardNameList = typeof StandardNameListSchema.infer

export const DescribeAnalysisSchemesRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain you want to describe.'),
  ),
  'AnalysisSchemeNames?': type(StandardNameListSchema).and(
    type('unknown').describe('The analysis schemes you want to describe.'),
  ),
  'Deployed?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeAnalysisSchemes</a></code> operation. Specifies the name of the domain you want to describe. To limit the response to particular analysis schemes, specify the names of the analysis schemes you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>. ',
)

export type DescribeAnalysisSchemesRequest = typeof DescribeAnalysisSchemesRequestSchema.infer

export const DescribeAvailabilityOptionsRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain you want to describe.'),
  ),
  'Deployed?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
)

export type DescribeAvailabilityOptionsRequest =
  typeof DescribeAvailabilityOptionsRequestSchema.infer

export const DescribeDomainEndpointOptionsRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('A string that represents the name of a domain.'),
  ),
  'Deployed?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to retrieve the latest configuration (which might be in a Processing state) or the current, active configuration. Defaults to <code>false</code>.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeDomainEndpointOptions</a></code> operation. Specify the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
)

export type DescribeDomainEndpointOptionsRequest =
  typeof DescribeDomainEndpointOptionsRequestSchema.infer

export const DomainNameListSchema = type(DomainNameSchema)
  .array()
  .describe('A list of domain names.')

export type DomainNameList = typeof DomainNameListSchema.infer

export const DescribeDomainsRequestSchema = type({
  'DomainNames?': type(DomainNameListSchema).and(
    type('unknown').describe('The names of the domains you want to include in the response.'),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. By default shows the status of all domains. To restrict the response to particular domains, specify the names of the domains you want to describe.',
)

export type DescribeDomainsRequest = typeof DescribeDomainsRequestSchema.infer

export const DescribeExpressionsRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain you want to describe.'),
  ),
  'ExpressionNames?': type(StandardNameListSchema).and(
    type('unknown').describe(
      'Limits the <code><a>DescribeExpressions</a></code> response to the specified expressions. If not specified, all expressions are shown.',
    ),
  ),
  'Deployed?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular expressions, specify the names of the expressions you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
)

export type DescribeExpressionsRequest = typeof DescribeExpressionsRequestSchema.infer

export const DynamicFieldNameListSchema = type(DynamicFieldNameSchema).array()

export type DynamicFieldNameList = typeof DynamicFieldNameListSchema.infer

export const DescribeIndexFieldsRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain you want to describe.'),
  ),
  'FieldNames?': type(DynamicFieldNameListSchema).and(
    type('unknown').describe(
      'A list of the index fields you want to describe. If not specified, information is returned for all configured index fields.',
    ),
  ),
  'Deployed?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeIndexFields</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular index fields, specify the names of the index fields you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
)

export type DescribeIndexFieldsRequest = typeof DescribeIndexFieldsRequestSchema.infer

export const DescribeScalingParametersRequestSchema = type({
  DomainName: DomainNameSchema,
}).describe(
  'Container for the parameters to the <code><a>DescribeScalingParameters</a></code> operation. Specifies the name of the domain you want to describe. ',
)

export type DescribeScalingParametersRequest = typeof DescribeScalingParametersRequestSchema.infer

export const DescribeServiceAccessPoliciesRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain you want to describe.'),
  ),
  'Deployed?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
)

export type DescribeServiceAccessPoliciesRequest =
  typeof DescribeServiceAccessPoliciesRequestSchema.infer

export const DescribeSuggestersRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain you want to describe.'),
  ),
  'SuggesterNames?': type(StandardNameListSchema).and(
    type('unknown').describe('The suggesters you want to describe.'),
  ),
  'Deployed?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeSuggester</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular suggesters, specify the names of the suggesters you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
)

export type DescribeSuggestersRequest = typeof DescribeSuggestersRequestSchema.infer

export const IndexDocumentsRequestSchema = type({ DomainName: DomainNameSchema }).describe(
  'Container for the parameters to the <code><a>IndexDocuments</a></code> operation. Specifies the name of the domain you want to re-index.',
)

export type IndexDocumentsRequest = typeof IndexDocumentsRequestSchema.infer

export const UpdateAvailabilityOptionsRequestSchema = type({
  DomainName: DomainNameSchema,
  MultiAZ: type(BooleanSchema).and(
    type('unknown').describe(
      'You expand an existing search domain to a second Availability Zone by setting the Multi-AZ option to true. Similarly, you can turn off the Multi-AZ option to downgrade the domain to a single Availability Zone by setting the Multi-AZ option to <code>false</code>. ',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>UpdateAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to update and the Multi-AZ availability option.',
)

export type UpdateAvailabilityOptionsRequest = typeof UpdateAvailabilityOptionsRequestSchema.infer

export const UpdateDomainEndpointOptionsRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('A string that represents the name of a domain.'),
  ),
  DomainEndpointOptions: type(DomainEndpointOptionsSchema).and(
    type('unknown').describe(
      'Whether to require that all requests to the domain arrive over HTTPS. We recommend Policy-Min-TLS-1-2-2019-07 for TLSSecurityPolicy. For compatibility with older clients, the default is Policy-Min-TLS-1-0-2019-07. ',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>UpdateDomainEndpointOptions</a></code> operation. Specifies the name of the domain you want to update and the domain endpoint options.',
)

export type UpdateDomainEndpointOptionsRequest =
  typeof UpdateDomainEndpointOptionsRequestSchema.infer

export const UpdateScalingParametersRequestSchema = type({
  DomainName: DomainNameSchema,
  ScalingParameters: ScalingParametersSchema,
}).describe(
  'Container for the parameters to the <code><a>UpdateScalingParameters</a></code> operation. Specifies the name of the domain you want to update and the scaling parameters you want to configure.',
)

export type UpdateScalingParametersRequest = typeof UpdateScalingParametersRequestSchema.infer

export const UpdateServiceAccessPoliciesRequestSchema = type({
  DomainName: DomainNameSchema,
  AccessPolicies: type(PolicyDocumentSchema).and(
    type('unknown').describe(
      'The access rules you want to configure. These rules replace any existing rules. ',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>UpdateServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to update and the access rules you want to configure.',
)

export type UpdateServiceAccessPoliciesRequest =
  typeof UpdateServiceAccessPoliciesRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionBuildSuggestersHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      Action: "'BuildSuggesters'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionBuildSuggestersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'BuildSuggesters'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateDomainHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      Action: "'CreateDomain'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateDomainHandler = defineHandler({
  query: { '~standard': type({ Action: "'CreateDomain'", Version: "'2013-01-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDefineAnalysisSchemeHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      AnalysisScheme: type({
        AnalysisSchemeName: StandardNameSchema,
        AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
        'AnalysisOptions?': AnalysisOptionsSchema,
      }).describe(
        'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
      ),
      Action: "'DefineAnalysisScheme'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDefineAnalysisSchemeHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DefineAnalysisScheme'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDefineExpressionHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      Expression: type({
        ExpressionName: StandardNameSchema,
        ExpressionValue: ExpressionValueSchema,
      }).describe(
        'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
      ),
      Action: "'DefineExpression'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDefineExpressionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DefineExpression'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDefineIndexFieldHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      IndexField: type({
        IndexFieldName: type(DynamicFieldNameSchema).and(
          type('unknown').describe(
            "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
          ),
        ),
        IndexFieldType: IndexFieldTypeSchema,
        'IntOptions?': type({
          'DefaultValue?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
            ),
          ),
          'SourceField?': type(FieldNameSchema).and(
            type('unknown').describe('The name of the source field to map to the field. '),
          ),
          'FacetEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether facet information can be returned for the field.'),
          ),
          'SearchEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether the contents of the field are searchable.')),
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
          'SortEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether the field can be used to sort the search results.'),
          ),
        }).describe(
          'Options for a 64-bit signed integer field. Present if <code>IndexFieldType</code> specifies the field is of type <code>int</code>. All options are enabled by default.',
        ),
        'DoubleOptions?': type({
          'DefaultValue?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
            ),
          ),
          'SourceField?': type(FieldNameSchema).and(
            type('unknown').describe('The name of the source field to map to the field. '),
          ),
          'FacetEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether facet information can be returned for the field.'),
          ),
          'SearchEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether the contents of the field are searchable.')),
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
          'SortEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether the field can be used to sort the search results.'),
          ),
        }).describe(
          'Options for a double-precision 64-bit floating point field. Present if <code>IndexFieldType</code> specifies the field is of type <code>double</code>. All options are enabled by default.',
        ),
        'LiteralOptions?': type({
          'DefaultValue?': type(FieldValueSchema).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document.",
            ),
          ),
          'SourceField?': FieldNameSchema,
          'FacetEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether facet information can be returned for the field.'),
          ),
          'SearchEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether the contents of the field are searchable.')),
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
          'SortEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether the field can be used to sort the search results.'),
          ),
        }).describe(
          'Options for literal field. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal</code>. All options are enabled by default.',
        ),
        'TextOptions?': type({
          'DefaultValue?': type(FieldValueSchema).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document.",
            ),
          ),
          'SourceField?': FieldNameSchema,
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
          'SortEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether the field can be used to sort the search results.'),
          ),
          'HighlightEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether highlights can be returned for the field.')),
          'AnalysisScheme?': type(WordSchema).and(
            type('unknown').describe(
              'The name of an analysis scheme for a <code>text</code> field.',
            ),
          ),
        }).describe(
          'Options for text field. Present if <code>IndexFieldType</code> specifies the field is of type <code>text</code>. A <code>text</code> field is always searchable. All options are enabled by default.',
        ),
        'DateOptions?': type({
          'DefaultValue?': type(FieldValueSchema).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document.",
            ),
          ),
          'SourceField?': FieldNameSchema,
          'FacetEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether facet information can be returned for the field.'),
          ),
          'SearchEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether the contents of the field are searchable.')),
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
          'SortEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether the field can be used to sort the search results.'),
          ),
        }).describe(
          'Options for a date field. Dates and times are specified in UTC (Coordinated Universal Time) according to IETF RFC3339: yyyy-mm-ddT00:00:00Z. Present if <code>IndexFieldType</code> specifies the field is of type <code>date</code>. All options are enabled by default.',
        ),
        'LatLonOptions?': type({
          'DefaultValue?': type(FieldValueSchema).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document.",
            ),
          ),
          'SourceField?': FieldNameSchema,
          'FacetEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether facet information can be returned for the field.'),
          ),
          'SearchEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether the contents of the field are searchable.')),
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
          'SortEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether the field can be used to sort the search results.'),
          ),
        }).describe(
          'Options for a latlon field. A latlon field contains a location stored as a latitude and longitude value pair. Present if <code>IndexFieldType</code> specifies the field is of type <code>latlon</code>. All options are enabled by default.',
        ),
        'IntArrayOptions?': type({
          'DefaultValue?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document.",
            ),
          ),
          'SourceFields?': type(FieldNameCommaListSchema).and(
            type('unknown').describe('A list of source fields to map to the field. '),
          ),
          'FacetEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether facet information can be returned for the field.'),
          ),
          'SearchEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether the contents of the field are searchable.')),
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
        }).describe(
          'Options for a field that contains an array of 64-bit signed integers. Present if <code>IndexFieldType</code> specifies the field is of type <code>int-array</code>. All options are enabled by default.',
        ),
        'DoubleArrayOptions?': type({
          'DefaultValue?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document.",
            ),
          ),
          'SourceFields?': type(FieldNameCommaListSchema).and(
            type('unknown').describe('A list of source fields to map to the field. '),
          ),
          'FacetEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether facet information can be returned for the field.'),
          ),
          'SearchEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether the contents of the field are searchable.')),
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
        }).describe(
          'Options for a field that contains an array of double-precision 64-bit floating point values. Present if <code>IndexFieldType</code> specifies the field is of type <code>double-array</code>. All options are enabled by default.',
        ),
        'LiteralArrayOptions?': type({
          'DefaultValue?': type(FieldValueSchema).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document.",
            ),
          ),
          'SourceFields?': type(FieldNameCommaListSchema).and(
            type('unknown').describe('A list of source fields to map to the field. '),
          ),
          'FacetEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether facet information can be returned for the field.'),
          ),
          'SearchEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether the contents of the field are searchable.')),
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
        }).describe(
          'Options for a field that contains an array of literal strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal-array</code>. All options are enabled by default.',
        ),
        'TextArrayOptions?': type({
          'DefaultValue?': type(FieldValueSchema).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document.",
            ),
          ),
          'SourceFields?': type(FieldNameCommaListSchema).and(
            type('unknown').describe('A list of source fields to map to the field. '),
          ),
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
          'HighlightEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether highlights can be returned for the field.')),
          'AnalysisScheme?': type(WordSchema).and(
            type('unknown').describe(
              'The name of an analysis scheme for a <code>text-array</code> field.',
            ),
          ),
        }).describe(
          'Options for a field that contains an array of text strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>text-array</code>. A <code>text-array</code> field is always searchable. All options are enabled by default.',
        ),
        'DateArrayOptions?': type({
          'DefaultValue?': type(FieldValueSchema).and(
            type('unknown').describe(
              "A value to use for the field if the field isn't specified for a document.",
            ),
          ),
          'SourceFields?': type(FieldNameCommaListSchema).and(
            type('unknown').describe('A list of source fields to map to the field. '),
          ),
          'FacetEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Whether facet information can be returned for the field.'),
          ),
          'SearchEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether the contents of the field are searchable.')),
          'ReturnEnabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Whether the contents of the field can be returned in the search results.',
            ),
          ),
        }).describe(
          'Options for a field that contains an array of dates. Present if <code>IndexFieldType</code> specifies the field is of type <code>date-array</code>. All options are enabled by default.',
        ),
      }).describe(
        'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
      ),
      Action: "'DefineIndexField'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDefineIndexFieldHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DefineIndexField'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDefineSuggesterHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      Suggester: type({
        SuggesterName: StandardNameSchema,
        DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
      }).describe(
        'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
      ),
      Action: "'DefineSuggester'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDefineSuggesterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DefineSuggester'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteAnalysisSchemeHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      AnalysisSchemeName: type('string')
        .and(/[a-z][a-z0-9_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
        ),
      Action: "'DeleteAnalysisScheme'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteAnalysisSchemeHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteAnalysisScheme'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteDomainHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      Action: "'DeleteDomain'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteDomainHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeleteDomain'", Version: "'2013-01-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteExpressionHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      ExpressionName: type('string')
        .and(/[a-z][a-z0-9_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
        ),
      Action: "'DeleteExpression'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteExpressionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteExpression'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteIndexFieldHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      IndexFieldName: type('string')
        .and(/([a-z][a-z0-9_]*\*?|\*[a-z0-9_]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'DeleteIndexField'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteIndexFieldHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteIndexField'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteSuggesterHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      SuggesterName: type('string')
        .and(/[a-z][a-z0-9_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
        ),
      Action: "'DeleteSuggester'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteSuggesterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteSuggester'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeAnalysisSchemesHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'AnalysisSchemeNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StandardNameSchema).array(),
      ),
      'Deployed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeAnalysisSchemes'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeAnalysisSchemesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeAnalysisSchemes'", Version: "'2013-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeAvailabilityOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'Deployed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeAvailabilityOptions'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeAvailabilityOptionsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeAvailabilityOptions'", Version: "'2013-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeDomainEndpointOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'Deployed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeDomainEndpointOptions'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeDomainEndpointOptionsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeDomainEndpointOptions'", Version: "'2013-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeDomainsHandler = defineHandler({
  query: {
    '~standard': type({
      'DomainNames?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DomainNameSchema).array(),
        )
        .describe('A list of domain names.'),
      Action: "'DescribeDomains'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeDomainsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeDomains'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeExpressionsHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'ExpressionNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StandardNameSchema).array(),
      ),
      'Deployed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeExpressions'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeExpressionsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeExpressions'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeIndexFieldsHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'FieldNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DynamicFieldNameSchema).array(),
      ),
      'Deployed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeIndexFields'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeIndexFieldsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeIndexFields'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeScalingParametersHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      Action: "'DescribeScalingParameters'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeScalingParametersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeScalingParameters'", Version: "'2013-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeServiceAccessPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'Deployed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeServiceAccessPolicies'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeServiceAccessPoliciesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeServiceAccessPolicies'", Version: "'2013-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeSuggestersHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'SuggesterNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StandardNameSchema).array(),
      ),
      'Deployed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DescribeSuggesters'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeSuggestersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeSuggesters'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionIndexDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      Action: "'IndexDocuments'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionIndexDocumentsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'IndexDocuments'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListDomainNamesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListDomainNames'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListDomainNamesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListDomainNames'", Version: "'2013-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateAvailabilityOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      MultiAZ: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'UpdateAvailabilityOptions'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateAvailabilityOptionsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateAvailabilityOptions'", Version: "'2013-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateDomainEndpointOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      DomainEndpointOptions: type({
        'EnforceHTTPS?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(type('unknown').describe('Whether the domain is HTTPS only enabled.')),
        'TLSSecurityPolicy?': type(TLSSecurityPolicySchema).and(
          type('unknown').describe('The minimum required TLS version'),
        ),
      }).describe("The domain's endpoint options."),
      Action: "'UpdateDomainEndpointOptions'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateDomainEndpointOptionsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateDomainEndpointOptions'", Version: "'2013-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateScalingParametersHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      ScalingParameters: type({
        'DesiredInstanceType?': type(PartitionInstanceTypeSchema).and(
          type('unknown').describe(
            'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
          ),
        ),
        'DesiredReplicationCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).and(
          type('unknown').describe(
            'The number of replicas you want to preconfigure for each index partition.',
          ),
        ),
        'DesiredPartitionCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).and(
          type('unknown').describe(
            'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
          ),
        ),
      }).describe(
        'The desired instance type and desired number of replicas of each index partition.',
      ),
      Action: "'UpdateScalingParameters'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateScalingParametersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateScalingParameters'", Version: "'2013-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateServiceAccessPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      AccessPolicies: type('string').describe(
        'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      ),
      Action: "'UpdateServiceAccessPolicies'",
      Version: "'2013-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateServiceAccessPoliciesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateServiceAccessPolicies'", Version: "'2013-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
