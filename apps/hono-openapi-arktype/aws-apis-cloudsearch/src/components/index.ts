import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FieldNameSchema = type('string')
  .and(/[a-z][a-z0-9_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
  )
  .configure({ ref: 'FieldName' })

export type FieldName = typeof FieldNameSchema.infer

export const FieldNameListSchema = type(FieldNameSchema)
  .array()
  .describe('A list of field names.')
  .configure({ ref: 'FieldNameList' })

export type FieldNameList = typeof FieldNameListSchema.infer

export const BuildSuggestersResponseSchema = type({ 'FieldNames?': FieldNameListSchema })
  .describe(
    'The result of a <code>BuildSuggester</code> request. Contains a list of the fields used for suggestions.',
  )
  .configure({ ref: 'BuildSuggestersResponse' })

export type BuildSuggestersResponse = typeof BuildSuggestersResponseSchema.infer

export const BaseExceptionSchema = type('unknown').configure({ ref: 'BaseException' })

export type BaseException = typeof BaseExceptionSchema.infer

export const InternalExceptionSchema = type('unknown').configure({ ref: 'InternalException' })

export type InternalException = typeof InternalExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const DomainIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('An internally generated unique identifier for a domain.')
  .configure({ ref: 'DomainId' })

export type DomainId = typeof DomainIdSchema.infer

export const DomainNameSchema = type('string')
  .and(/[a-z][a-z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
  .describe(
    'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
  )
  .configure({ ref: 'DomainName' })

export type DomainName = typeof DomainNameSchema.infer

export const ARNSchema = type('string')
  .describe(
    'The Amazon Resource Name (ARN) of the search domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
  )
  .configure({ ref: 'ARN' })

export type ARN = typeof ARNSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const ServiceUrlSchema = type('string')
  .describe(
    'The endpoint to which service requests can be submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code>.',
  )
  .configure({ ref: 'ServiceUrl' })

export type ServiceUrl = typeof ServiceUrlSchema.infer

export const ServiceEndpointSchema = type({ 'Endpoint?': ServiceUrlSchema })
  .describe('The endpoint to which service requests can be submitted.')
  .configure({ ref: 'ServiceEndpoint' })

export type ServiceEndpoint = typeof ServiceEndpointSchema.infer

export const SearchInstanceTypeSchema = type('string')
  .describe(
    'The instance type (such as <code>search.m1.small</code>) that is being used to process search requests.',
  )
  .configure({ ref: 'SearchInstanceType' })

export type SearchInstanceType = typeof SearchInstanceTypeSchema.infer

export const PartitionCountSchema = type('number.integer >= 1')
  .describe("The number of partitions used to hold the domain's index.")
  .configure({ ref: 'PartitionCount' })

export type PartitionCount = typeof PartitionCountSchema.infer

export const InstanceCountSchema = type('number.integer >= 1').configure({ ref: 'InstanceCount' })

export type InstanceCount = typeof InstanceCountSchema.infer

export const MaximumReplicationCountSchema = type('number.integer >= 1').configure({
  ref: 'MaximumReplicationCount',
})

export type MaximumReplicationCount = typeof MaximumReplicationCountSchema.infer

export const MaximumPartitionCountSchema = type('number.integer >= 1').configure({
  ref: 'MaximumPartitionCount',
})

export type MaximumPartitionCount = typeof MaximumPartitionCountSchema.infer

export const LimitsSchema = type({
  MaximumReplicationCount: MaximumReplicationCountSchema,
  MaximumPartitionCount: MaximumPartitionCountSchema,
}).configure({ ref: 'Limits' })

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
})
  .describe('The current status of the search domain.')
  .configure({ ref: 'DomainStatus' })

export type DomainStatus = typeof DomainStatusSchema.infer

export const CreateDomainResponseSchema = type({ 'DomainStatus?': DomainStatusSchema })
  .describe(
    'The result of a <code>CreateDomainRequest</code>. Contains the status of a newly created domain.',
  )
  .configure({ ref: 'CreateDomainResponse' })

export type CreateDomainResponse = typeof CreateDomainResponseSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const StandardNameSchema = type('string')
  .and(/[a-z][a-z0-9_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
  )
  .configure({ ref: 'StandardName' })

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
  .configure({ ref: 'AnalysisSchemeLanguage' })

export type AnalysisSchemeLanguage = typeof AnalysisSchemeLanguageSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const AlgorithmicStemmingSchema = type("'none' | 'minimal' | 'light' | 'full'").configure({
  ref: 'AlgorithmicStemming',
})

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
})
  .describe(
    'Synonyms, stopwords, and stemming options for an analysis scheme. Includes tokenization dictionary for Japanese.',
  )
  .configure({ ref: 'AnalysisOptions' })

export type AnalysisOptions = typeof AnalysisOptionsSchema.infer

export const AnalysisSchemeSchema = type({
  AnalysisSchemeName: StandardNameSchema,
  AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
  'AnalysisOptions?': AnalysisOptionsSchema,
})
  .describe(
    'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
  )
  .configure({ ref: 'AnalysisScheme' })

export type AnalysisScheme = typeof AnalysisSchemeSchema.infer

export const UpdateTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'UpdateTimestamp' })

export type UpdateTimestamp = typeof UpdateTimestampSchema.infer

export const UIntValueSchema = type('number.integer >= 0').configure({ ref: 'UIntValue' })

export type UIntValue = typeof UIntValueSchema.infer

export const OptionStateSchema = type(
  "'RequiresIndexDocuments' | 'Processing' | 'Active' | 'FailedToValidate'",
)
  .describe(
    "<p>The state of processing a change to an option. One of:</p> <ul> <li>RequiresIndexDocuments: The option's latest value will not be deployed until <a>IndexDocuments</a> has been called and indexing is complete.</li> <li>Processing: The option's latest value is in the process of being activated.</li> <li>Active: The option's latest value is fully deployed. </li> <li>FailedToValidate: The option value is not compatible with the domain's data and cannot be used to index the data. You must either modify the option value or update or remove the incompatible documents.</li> </ul>",
  )
  .configure({ ref: 'OptionState' })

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
})
  .describe('The status of domain configuration option.')
  .configure({ ref: 'OptionStatus' })

export type OptionStatus = typeof OptionStatusSchema.infer

export const AnalysisSchemeStatusSchema = type({
  Options: AnalysisSchemeSchema,
  Status: OptionStatusSchema,
})
  .describe('The status and configuration of an <code>AnalysisScheme</code>.')
  .configure({ ref: 'AnalysisSchemeStatus' })

export type AnalysisSchemeStatus = typeof AnalysisSchemeStatusSchema.infer

export const DefineAnalysisSchemeResponseSchema = type({
  AnalysisScheme: AnalysisSchemeStatusSchema,
})
  .describe(
    'The result of a <code><a>DefineAnalysisScheme</a></code> request. Contains the status of the newly-configured analysis scheme.',
  )
  .configure({ ref: 'DefineAnalysisSchemeResponse' })

export type DefineAnalysisSchemeResponse = typeof DefineAnalysisSchemeResponseSchema.infer

export const InvalidTypeExceptionSchema = type('unknown').configure({ ref: 'InvalidTypeException' })

export type InvalidTypeException = typeof InvalidTypeExceptionSchema.infer

export const ExpressionValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
  .describe(
    'The expression to evaluate for sorting while processing a search request. The <code>Expression</code> syntax is based on JavaScript expressions. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
  )
  .configure({ ref: 'ExpressionValue' })

export type ExpressionValue = typeof ExpressionValueSchema.infer

export const ExpressionSchema = type({
  ExpressionName: StandardNameSchema,
  ExpressionValue: ExpressionValueSchema,
})
  .describe(
    'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
  )
  .configure({ ref: 'Expression' })

export type Expression = typeof ExpressionSchema.infer

export const ExpressionStatusSchema = type({
  Options: type(ExpressionSchema).and(
    type('unknown').describe(
      'The expression that is evaluated for sorting while processing a search request.',
    ),
  ),
  Status: OptionStatusSchema,
})
  .describe('The value of an <code>Expression</code> and its current status.')
  .configure({ ref: 'ExpressionStatus' })

export type ExpressionStatus = typeof ExpressionStatusSchema.infer

export const DefineExpressionResponseSchema = type({ Expression: ExpressionStatusSchema })
  .describe(
    'The result of a <code>DefineExpression</code> request. Contains the status of the newly-configured expression.',
  )
  .configure({ ref: 'DefineExpressionResponse' })

export type DefineExpressionResponse = typeof DefineExpressionResponseSchema.infer

export const DynamicFieldNameSchema = type('string')
  .and(/([a-z][a-z0-9_]*\*?|\*[a-z0-9_]*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'DynamicFieldName' })

export type DynamicFieldName = typeof DynamicFieldNameSchema.infer

export const IndexFieldTypeSchema = type(
  "'int' | 'double' | 'literal' | 'text' | 'date' | 'latlon' | 'int-array' | 'double-array' | 'literal-array' | 'text-array' | 'date-array'",
)
  .describe(
    'The type of field. The valid options for a field depend on the field type. For more information about the supported field types, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
  )
  .configure({ ref: 'IndexFieldType' })

export type IndexFieldType = typeof IndexFieldTypeSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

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
})
  .describe(
    'Options for a 64-bit signed integer field. Present if <code>IndexFieldType</code> specifies the field is of type <code>int</code>. All options are enabled by default.',
  )
  .configure({ ref: 'IntOptions' })

export type IntOptions = typeof IntOptionsSchema.infer

export const DoubleSchema = type('number').configure({ ref: 'Double' })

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
})
  .describe(
    'Options for a double-precision 64-bit floating point field. Present if <code>IndexFieldType</code> specifies the field is of type <code>double</code>. All options are enabled by default.',
  )
  .configure({ ref: 'DoubleOptions' })

export type DoubleOptions = typeof DoubleOptionsSchema.infer

export const FieldValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The value of a field attribute.')
  .configure({ ref: 'FieldValue' })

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
})
  .describe(
    'Options for literal field. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal</code>. All options are enabled by default.',
  )
  .configure({ ref: 'LiteralOptions' })

export type LiteralOptions = typeof LiteralOptionsSchema.infer

export const WordSchema = type('string').and(/[\S]+/).configure({ ref: 'Word' })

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
})
  .describe(
    'Options for text field. Present if <code>IndexFieldType</code> specifies the field is of type <code>text</code>. A <code>text</code> field is always searchable. All options are enabled by default.',
  )
  .configure({ ref: 'TextOptions' })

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
})
  .describe(
    'Options for a date field. Dates and times are specified in UTC (Coordinated Universal Time) according to IETF RFC3339: yyyy-mm-ddT00:00:00Z. Present if <code>IndexFieldType</code> specifies the field is of type <code>date</code>. All options are enabled by default.',
  )
  .configure({ ref: 'DateOptions' })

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
})
  .describe(
    'Options for a latlon field. A latlon field contains a location stored as a latitude and longitude value pair. Present if <code>IndexFieldType</code> specifies the field is of type <code>latlon</code>. All options are enabled by default.',
  )
  .configure({ ref: 'LatLonOptions' })

export type LatLonOptions = typeof LatLonOptionsSchema.infer

export const FieldNameCommaListSchema = type('string')
  .and(/\s*[a-z*][a-z0-9_]*\*?\s*(,\s*[a-z*][a-z0-9_]*\*?\s*)*/)
  .configure({ ref: 'FieldNameCommaList' })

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
})
  .describe(
    'Options for a field that contains an array of 64-bit signed integers. Present if <code>IndexFieldType</code> specifies the field is of type <code>int-array</code>. All options are enabled by default.',
  )
  .configure({ ref: 'IntArrayOptions' })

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
})
  .describe(
    'Options for a field that contains an array of double-precision 64-bit floating point values. Present if <code>IndexFieldType</code> specifies the field is of type <code>double-array</code>. All options are enabled by default.',
  )
  .configure({ ref: 'DoubleArrayOptions' })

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
})
  .describe(
    'Options for a field that contains an array of literal strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal-array</code>. All options are enabled by default.',
  )
  .configure({ ref: 'LiteralArrayOptions' })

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
})
  .describe(
    'Options for a field that contains an array of text strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>text-array</code>. A <code>text-array</code> field is always searchable. All options are enabled by default.',
  )
  .configure({ ref: 'TextArrayOptions' })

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
})
  .describe(
    'Options for a field that contains an array of dates. Present if <code>IndexFieldType</code> specifies the field is of type <code>date-array</code>. All options are enabled by default.',
  )
  .configure({ ref: 'DateArrayOptions' })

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
})
  .describe(
    'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
  )
  .configure({ ref: 'IndexField' })

export type IndexField = typeof IndexFieldSchema.infer

export const IndexFieldStatusSchema = type({
  Options: IndexFieldSchema,
  Status: OptionStatusSchema,
})
  .describe('The value of an <code>IndexField</code> and its current status.')
  .configure({ ref: 'IndexFieldStatus' })

export type IndexFieldStatus = typeof IndexFieldStatusSchema.infer

export const DefineIndexFieldResponseSchema = type({ IndexField: IndexFieldStatusSchema })
  .describe(
    'The result of a <code><a>DefineIndexField</a></code> request. Contains the status of the newly-configured index field.',
  )
  .configure({ ref: 'DefineIndexFieldResponse' })

export type DefineIndexFieldResponse = typeof DefineIndexFieldResponseSchema.infer

export const SuggesterFuzzyMatchingSchema = type("'none' | 'low' | 'high'").configure({
  ref: 'SuggesterFuzzyMatching',
})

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
})
  .describe('Options for a search suggester.')
  .configure({ ref: 'DocumentSuggesterOptions' })

export type DocumentSuggesterOptions = typeof DocumentSuggesterOptionsSchema.infer

export const SuggesterSchema = type({
  SuggesterName: StandardNameSchema,
  DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
})
  .describe(
    'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
  )
  .configure({ ref: 'Suggester' })

export type Suggester = typeof SuggesterSchema.infer

export const SuggesterStatusSchema = type({ Options: SuggesterSchema, Status: OptionStatusSchema })
  .describe('The value of a <code>Suggester</code> and its current status.')
  .configure({ ref: 'SuggesterStatus' })

export type SuggesterStatus = typeof SuggesterStatusSchema.infer

export const DefineSuggesterResponseSchema = type({ Suggester: SuggesterStatusSchema })
  .describe(
    'The result of a <code>DefineSuggester</code> request. Contains the status of the newly-configured suggester.',
  )
  .configure({ ref: 'DefineSuggesterResponse' })

export type DefineSuggesterResponse = typeof DefineSuggesterResponseSchema.infer

export const DeleteAnalysisSchemeResponseSchema = type({
  AnalysisScheme: type(AnalysisSchemeStatusSchema).and(
    type('unknown').describe('The status of the analysis scheme being deleted.'),
  ),
})
  .describe(
    'The result of a <code>DeleteAnalysisScheme</code> request. Contains the status of the deleted analysis scheme.',
  )
  .configure({ ref: 'DeleteAnalysisSchemeResponse' })

export type DeleteAnalysisSchemeResponse = typeof DeleteAnalysisSchemeResponseSchema.infer

export const DeleteDomainResponseSchema = type({ 'DomainStatus?': DomainStatusSchema })
  .describe(
    'The result of a <code>DeleteDomain</code> request. Contains the status of a newly deleted domain, or no status if the domain has already been completely deleted.',
  )
  .configure({ ref: 'DeleteDomainResponse' })

export type DeleteDomainResponse = typeof DeleteDomainResponseSchema.infer

export const DeleteExpressionResponseSchema = type({
  Expression: type(ExpressionStatusSchema).and(
    type('unknown').describe('The status of the expression being deleted.'),
  ),
})
  .describe(
    'The result of a <code><a>DeleteExpression</a></code> request. Specifies the expression being deleted.',
  )
  .configure({ ref: 'DeleteExpressionResponse' })

export type DeleteExpressionResponse = typeof DeleteExpressionResponseSchema.infer

export const DeleteIndexFieldResponseSchema = type({
  IndexField: type(IndexFieldStatusSchema).and(
    type('unknown').describe('The status of the index field being deleted.'),
  ),
})
  .describe('The result of a <code><a>DeleteIndexField</a></code> request.')
  .configure({ ref: 'DeleteIndexFieldResponse' })

export type DeleteIndexFieldResponse = typeof DeleteIndexFieldResponseSchema.infer

export const DeleteSuggesterResponseSchema = type({
  Suggester: type(SuggesterStatusSchema).and(
    type('unknown').describe('The status of the suggester being deleted.'),
  ),
})
  .describe(
    'The result of a <code>DeleteSuggester</code> request. Contains the status of the deleted suggester.',
  )
  .configure({ ref: 'DeleteSuggesterResponse' })

export type DeleteSuggesterResponse = typeof DeleteSuggesterResponseSchema.infer

export const AnalysisSchemeStatusListSchema = type(AnalysisSchemeStatusSchema)
  .array()
  .describe('A list of the analysis schemes configured for a domain.')
  .configure({ ref: 'AnalysisSchemeStatusList' })

export type AnalysisSchemeStatusList = typeof AnalysisSchemeStatusListSchema.infer

export const DescribeAnalysisSchemesResponseSchema = type({
  AnalysisSchemes: type(AnalysisSchemeStatusListSchema).and(
    type('unknown').describe('The analysis scheme descriptions.'),
  ),
})
  .describe(
    'The result of a <code>DescribeAnalysisSchemes</code> request. Contains the analysis schemes configured for the domain specified in the request.',
  )
  .configure({ ref: 'DescribeAnalysisSchemesResponse' })

export type DescribeAnalysisSchemesResponse = typeof DescribeAnalysisSchemesResponseSchema.infer

export const MultiAZSchema = type('boolean').configure({ ref: 'MultiAZ' })

export type MultiAZ = typeof MultiAZSchema.infer

export const AvailabilityOptionsStatusSchema = type({
  Options: type(MultiAZSchema).and(
    type('unknown').describe('The availability options configured for the domain.'),
  ),
  Status: OptionStatusSchema,
})
  .describe("The status and configuration of the domain's availability options.")
  .configure({ ref: 'AvailabilityOptionsStatus' })

export type AvailabilityOptionsStatus = typeof AvailabilityOptionsStatusSchema.infer

export const DescribeAvailabilityOptionsResponseSchema = type({
  'AvailabilityOptions?': type(AvailabilityOptionsStatusSchema).and(
    type('unknown').describe(
      'The availability options configured for the domain. Indicates whether Multi-AZ is enabled for the domain. ',
    ),
  ),
})
  .describe(
    'The result of a <code>DescribeAvailabilityOptions</code> request. Indicates whether or not the Multi-AZ option is enabled for the domain specified in the request. ',
  )
  .configure({ ref: 'DescribeAvailabilityOptionsResponse' })

export type DescribeAvailabilityOptionsResponse =
  typeof DescribeAvailabilityOptionsResponseSchema.infer

export const DisabledOperationExceptionSchema = type('unknown').configure({
  ref: 'DisabledOperationException',
})

export type DisabledOperationException = typeof DisabledOperationExceptionSchema.infer

export const TLSSecurityPolicySchema = type(
  "'Policy-Min-TLS-1-0-2019-07' | 'Policy-Min-TLS-1-2-2019-07'",
)
  .describe('The minimum required TLS version.')
  .configure({ ref: 'TLSSecurityPolicy' })

export type TLSSecurityPolicy = typeof TLSSecurityPolicySchema.infer

export const DomainEndpointOptionsSchema = type({
  'EnforceHTTPS?': type(BooleanSchema).and(
    type('unknown').describe('Whether the domain is HTTPS only enabled.'),
  ),
  'TLSSecurityPolicy?': type(TLSSecurityPolicySchema).and(
    type('unknown').describe('The minimum required TLS version'),
  ),
})
  .describe("The domain's endpoint options.")
  .configure({ ref: 'DomainEndpointOptions' })

export type DomainEndpointOptions = typeof DomainEndpointOptionsSchema.infer

export const DomainEndpointOptionsStatusSchema = type({
  Options: type(DomainEndpointOptionsSchema).and(
    type('unknown').describe('The domain endpoint options configured for the domain.'),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe('The status of the configured domain endpoint options.'),
  ),
})
  .describe("The configuration and status of the domain's endpoint options.")
  .configure({ ref: 'DomainEndpointOptionsStatus' })

export type DomainEndpointOptionsStatus = typeof DomainEndpointOptionsStatusSchema.infer

export const DescribeDomainEndpointOptionsResponseSchema = type({
  'DomainEndpointOptions?': type(DomainEndpointOptionsStatusSchema).and(
    type('unknown').describe("The status and configuration of a search domain's endpoint options."),
  ),
})
  .describe(
    "The result of a <code>DescribeDomainEndpointOptions</code> request. Contains the status and configuration of a search domain's endpoint options. ",
  )
  .configure({ ref: 'DescribeDomainEndpointOptionsResponse' })

export type DescribeDomainEndpointOptionsResponse =
  typeof DescribeDomainEndpointOptionsResponseSchema.infer

export const DomainStatusListSchema = type(DomainStatusSchema)
  .array()
  .describe('A list that contains the status of each requested domain.')
  .configure({ ref: 'DomainStatusList' })

export type DomainStatusList = typeof DomainStatusListSchema.infer

export const DescribeDomainsResponseSchema = type({ DomainStatusList: DomainStatusListSchema })
  .describe(
    'The result of a <code>DescribeDomains</code> request. Contains the status of the domains specified in the request or all domains owned by the account.',
  )
  .configure({ ref: 'DescribeDomainsResponse' })

export type DescribeDomainsResponse = typeof DescribeDomainsResponseSchema.infer

export const ExpressionStatusListSchema = type(ExpressionStatusSchema)
  .array()
  .describe('Contains the status of multiple expressions.')
  .configure({ ref: 'ExpressionStatusList' })

export type ExpressionStatusList = typeof ExpressionStatusListSchema.infer

export const DescribeExpressionsResponseSchema = type({
  Expressions: type(ExpressionStatusListSchema).and(
    type('unknown').describe('The expressions configured for the domain.'),
  ),
})
  .describe(
    'The result of a <code>DescribeExpressions</code> request. Contains the expressions configured for the domain specified in the request.',
  )
  .configure({ ref: 'DescribeExpressionsResponse' })

export type DescribeExpressionsResponse = typeof DescribeExpressionsResponseSchema.infer

export const IndexFieldStatusListSchema = type(IndexFieldStatusSchema)
  .array()
  .describe('Contains the status of multiple index fields.')
  .configure({ ref: 'IndexFieldStatusList' })

export type IndexFieldStatusList = typeof IndexFieldStatusListSchema.infer

export const DescribeIndexFieldsResponseSchema = type({
  IndexFields: type(IndexFieldStatusListSchema).and(
    type('unknown').describe('The index fields configured for the domain.'),
  ),
})
  .describe(
    'The result of a <code>DescribeIndexFields</code> request. Contains the index fields configured for the domain specified in the request.',
  )
  .configure({ ref: 'DescribeIndexFieldsResponse' })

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
  .configure({ ref: 'PartitionInstanceType' })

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
})
  .describe('The desired instance type and desired number of replicas of each index partition.')
  .configure({ ref: 'ScalingParameters' })

export type ScalingParameters = typeof ScalingParametersSchema.infer

export const ScalingParametersStatusSchema = type({
  Options: ScalingParametersSchema,
  Status: OptionStatusSchema,
})
  .describe("The status and configuration of a search domain's scaling parameters. ")
  .configure({ ref: 'ScalingParametersStatus' })

export type ScalingParametersStatus = typeof ScalingParametersStatusSchema.infer

export const DescribeScalingParametersResponseSchema = type({
  ScalingParameters: ScalingParametersStatusSchema,
})
  .describe(
    'The result of a <code>DescribeScalingParameters</code> request. Contains the scaling parameters configured for the domain specified in the request.',
  )
  .configure({ ref: 'DescribeScalingParametersResponse' })

export type DescribeScalingParametersResponse = typeof DescribeScalingParametersResponseSchema.infer

export const PolicyDocumentSchema = type('string')
  .describe(
    'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
  )
  .configure({ ref: 'PolicyDocument' })

export type PolicyDocument = typeof PolicyDocumentSchema.infer

export const AccessPoliciesStatusSchema = type({
  Options: PolicyDocumentSchema,
  Status: OptionStatusSchema,
})
  .describe(
    "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
  )
  .configure({ ref: 'AccessPoliciesStatus' })

export type AccessPoliciesStatus = typeof AccessPoliciesStatusSchema.infer

export const DescribeServiceAccessPoliciesResponseSchema = type({
  AccessPolicies: type(AccessPoliciesStatusSchema).and(
    type('unknown').describe(
      'The access rules configured for the domain specified in the request.',
    ),
  ),
})
  .describe('The result of a <code>DescribeServiceAccessPolicies</code> request.')
  .configure({ ref: 'DescribeServiceAccessPoliciesResponse' })

export type DescribeServiceAccessPoliciesResponse =
  typeof DescribeServiceAccessPoliciesResponseSchema.infer

export const SuggesterStatusListSchema = type(SuggesterStatusSchema)
  .array()
  .describe('Contains the status of multiple suggesters.')
  .configure({ ref: 'SuggesterStatusList' })

export type SuggesterStatusList = typeof SuggesterStatusListSchema.infer

export const DescribeSuggestersResponseSchema = type({
  Suggesters: type(SuggesterStatusListSchema).and(
    type('unknown').describe('The suggesters configured for the domain specified in the request.'),
  ),
})
  .describe('The result of a <code>DescribeSuggesters</code> request.')
  .configure({ ref: 'DescribeSuggestersResponse' })

export type DescribeSuggestersResponse = typeof DescribeSuggestersResponseSchema.infer

export const IndexDocumentsResponseSchema = type({
  'FieldNames?': type(FieldNameListSchema).and(
    type('unknown').describe('The names of the fields that are currently being indexed.'),
  ),
})
  .describe(
    'The result of an <code>IndexDocuments</code> request. Contains the status of the indexing operation, including the fields being indexed.',
  )
  .configure({ ref: 'IndexDocumentsResponse' })

export type IndexDocumentsResponse = typeof IndexDocumentsResponseSchema.infer

export const APIVersionSchema = type('string')
  .describe('The Amazon CloudSearch API version for a domain: 2011-02-01 or 2013-01-01.')
  .configure({ ref: 'APIVersion' })

export type APIVersion = typeof APIVersionSchema.infer

export const DomainNameMapSchema = type({ '[string]': APIVersionSchema })
  .describe('A collection of domain names.')
  .configure({ ref: 'DomainNameMap' })

export type DomainNameMap = typeof DomainNameMapSchema.infer

export const ListDomainNamesResponseSchema = type({
  'DomainNames?': type(DomainNameMapSchema).and(
    type('unknown').describe('The names of the search domains owned by an account.'),
  ),
})
  .describe(
    'The result of a <code>ListDomainNames</code> request. Contains a list of the domains owned by an account.',
  )
  .configure({ ref: 'ListDomainNamesResponse' })

export type ListDomainNamesResponse = typeof ListDomainNamesResponseSchema.infer

export const UpdateAvailabilityOptionsResponseSchema = type({
  'AvailabilityOptions?': type(AvailabilityOptionsStatusSchema).and(
    type('unknown').describe(
      'The newly-configured availability options. Indicates whether Multi-AZ is enabled for the domain. ',
    ),
  ),
})
  .describe(
    "The result of a <code>UpdateAvailabilityOptions</code> request. Contains the status of the domain's availability options. ",
  )
  .configure({ ref: 'UpdateAvailabilityOptionsResponse' })

export type UpdateAvailabilityOptionsResponse = typeof UpdateAvailabilityOptionsResponseSchema.infer

export const UpdateDomainEndpointOptionsResponseSchema = type({
  'DomainEndpointOptions?': type(DomainEndpointOptionsStatusSchema).and(
    type('unknown').describe('The newly-configured domain endpoint options.'),
  ),
})
  .describe(
    "The result of a <code>UpdateDomainEndpointOptions</code> request. Contains the configuration and status of the domain's endpoint options. ",
  )
  .configure({ ref: 'UpdateDomainEndpointOptionsResponse' })

export type UpdateDomainEndpointOptionsResponse =
  typeof UpdateDomainEndpointOptionsResponseSchema.infer

export const UpdateScalingParametersResponseSchema = type({
  ScalingParameters: ScalingParametersStatusSchema,
})
  .describe(
    'The result of a <code>UpdateScalingParameters</code> request. Contains the status of the newly-configured scaling parameters.',
  )
  .configure({ ref: 'UpdateScalingParametersResponse' })

export type UpdateScalingParametersResponse = typeof UpdateScalingParametersResponseSchema.infer

export const UpdateServiceAccessPoliciesResponseSchema = type({
  AccessPolicies: type(AccessPoliciesStatusSchema).and(
    type('unknown').describe('The access rules configured for the domain.'),
  ),
})
  .describe(
    'The result of an <code>UpdateServiceAccessPolicies</code> request. Contains the new access policies.',
  )
  .configure({ ref: 'UpdateServiceAccessPoliciesResponse' })

export type UpdateServiceAccessPoliciesResponse =
  typeof UpdateServiceAccessPoliciesResponseSchema.infer

export const BuildSuggestersRequestSchema = type({ DomainName: DomainNameSchema })
  .describe(
    'Container for the parameters to the <code><a>BuildSuggester</a></code> operation. Specifies the name of the domain you want to update.',
  )
  .configure({ ref: 'BuildSuggestersRequest' })

export type BuildSuggestersRequest = typeof BuildSuggestersRequestSchema.infer

export const CreateDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'A name for the domain you are creating. Allowed characters are a-z (lower-case letters), 0-9, and hyphen (-). Domain names must start with a letter or number and be at least 3 and no more than 28 characters long.',
    ),
  ),
})
  .describe(
    'Container for the parameters to the <code><a>CreateDomain</a></code> operation. Specifies a name for the new search domain.',
  )
  .configure({ ref: 'CreateDomainRequest' })

export type CreateDomainRequest = typeof CreateDomainRequestSchema.infer

export const DefineAnalysisSchemeRequestSchema = type({
  DomainName: DomainNameSchema,
  AnalysisScheme: AnalysisSchemeSchema,
})
  .describe(
    'Container for the parameters to the <code><a>DefineAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme configuration.',
  )
  .configure({ ref: 'DefineAnalysisSchemeRequest' })

export type DefineAnalysisSchemeRequest = typeof DefineAnalysisSchemeRequestSchema.infer

export const DefineExpressionRequestSchema = type({
  DomainName: DomainNameSchema,
  Expression: ExpressionSchema,
})
  .describe(
    'Container for the parameters to the <code><a>DefineExpression</a></code> operation. Specifies the name of the domain you want to update and the expression you want to configure.',
  )
  .configure({ ref: 'DefineExpressionRequest' })

export type DefineExpressionRequest = typeof DefineExpressionRequestSchema.infer

export const DefineIndexFieldRequestSchema = type({
  DomainName: DomainNameSchema,
  IndexField: type(IndexFieldSchema).and(
    type('unknown').describe('The index field and field options you want to configure. '),
  ),
})
  .describe(
    'Container for the parameters to the <code><a>DefineIndexField</a></code> operation. Specifies the name of the domain you want to update and the index field configuration.',
  )
  .configure({ ref: 'DefineIndexFieldRequest' })

export type DefineIndexFieldRequest = typeof DefineIndexFieldRequestSchema.infer

export const DefineSuggesterRequestSchema = type({
  DomainName: DomainNameSchema,
  Suggester: SuggesterSchema,
})
  .describe(
    'Container for the parameters to the <code><a>DefineSuggester</a></code> operation. Specifies the name of the domain you want to update and the suggester configuration.',
  )
  .configure({ ref: 'DefineSuggesterRequest' })

export type DefineSuggesterRequest = typeof DefineSuggesterRequestSchema.infer

export const DeleteAnalysisSchemeRequestSchema = type({
  DomainName: DomainNameSchema,
  AnalysisSchemeName: type(StandardNameSchema).and(
    type('unknown').describe('The name of the analysis scheme you want to delete.'),
  ),
})
  .describe(
    'Container for the parameters to the <code><a>DeleteAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme you want to delete. ',
  )
  .configure({ ref: 'DeleteAnalysisSchemeRequest' })

export type DeleteAnalysisSchemeRequest = typeof DeleteAnalysisSchemeRequestSchema.infer

export const DeleteDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain you want to permanently delete.'),
  ),
})
  .describe(
    'Container for the parameters to the <code><a>DeleteDomain</a></code> operation. Specifies the name of the domain you want to delete.',
  )
  .configure({ ref: 'DeleteDomainRequest' })

export type DeleteDomainRequest = typeof DeleteDomainRequestSchema.infer

export const DeleteExpressionRequestSchema = type({
  DomainName: DomainNameSchema,
  ExpressionName: type(StandardNameSchema).and(
    type('unknown').describe('The name of the <code><a>Expression</a></code> to delete.'),
  ),
})
  .describe(
    'Container for the parameters to the <code><a>DeleteExpression</a></code> operation. Specifies the name of the domain you want to update and the name of the expression you want to delete.',
  )
  .configure({ ref: 'DeleteExpressionRequest' })

export type DeleteExpressionRequest = typeof DeleteExpressionRequestSchema.infer

export const DeleteIndexFieldRequestSchema = type({
  DomainName: DomainNameSchema,
  IndexFieldName: type(DynamicFieldNameSchema).and(
    type('unknown').describe(
      "The name of the index field your want to remove from the domain's indexing options.",
    ),
  ),
})
  .describe(
    'Container for the parameters to the <code><a>DeleteIndexField</a></code> operation. Specifies the name of the domain you want to update and the name of the index field you want to delete.',
  )
  .configure({ ref: 'DeleteIndexFieldRequest' })

export type DeleteIndexFieldRequest = typeof DeleteIndexFieldRequestSchema.infer

export const DeleteSuggesterRequestSchema = type({
  DomainName: DomainNameSchema,
  SuggesterName: type(StandardNameSchema).and(
    type('unknown').describe('Specifies the name of the suggester you want to delete.'),
  ),
})
  .describe(
    'Container for the parameters to the <code><a>DeleteSuggester</a></code> operation. Specifies the name of the domain you want to update and name of the suggester you want to delete.',
  )
  .configure({ ref: 'DeleteSuggesterRequest' })

export type DeleteSuggesterRequest = typeof DeleteSuggesterRequestSchema.infer

export const StandardNameListSchema = type(StandardNameSchema)
  .array()
  .configure({ ref: 'StandardNameList' })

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
})
  .describe(
    'Container for the parameters to the <code><a>DescribeAnalysisSchemes</a></code> operation. Specifies the name of the domain you want to describe. To limit the response to particular analysis schemes, specify the names of the analysis schemes you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>. ',
  )
  .configure({ ref: 'DescribeAnalysisSchemesRequest' })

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
})
  .describe(
    'Container for the parameters to the <code><a>DescribeAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
  )
  .configure({ ref: 'DescribeAvailabilityOptionsRequest' })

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
})
  .describe(
    'Container for the parameters to the <code><a>DescribeDomainEndpointOptions</a></code> operation. Specify the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
  )
  .configure({ ref: 'DescribeDomainEndpointOptionsRequest' })

export type DescribeDomainEndpointOptionsRequest =
  typeof DescribeDomainEndpointOptionsRequestSchema.infer

export const DomainNameListSchema = type(DomainNameSchema)
  .array()
  .describe('A list of domain names.')
  .configure({ ref: 'DomainNameList' })

export type DomainNameList = typeof DomainNameListSchema.infer

export const DescribeDomainsRequestSchema = type({
  'DomainNames?': type(DomainNameListSchema).and(
    type('unknown').describe('The names of the domains you want to include in the response.'),
  ),
})
  .describe(
    'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. By default shows the status of all domains. To restrict the response to particular domains, specify the names of the domains you want to describe.',
  )
  .configure({ ref: 'DescribeDomainsRequest' })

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
})
  .describe(
    'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular expressions, specify the names of the expressions you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  )
  .configure({ ref: 'DescribeExpressionsRequest' })

export type DescribeExpressionsRequest = typeof DescribeExpressionsRequestSchema.infer

export const DynamicFieldNameListSchema = type(DynamicFieldNameSchema)
  .array()
  .configure({ ref: 'DynamicFieldNameList' })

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
})
  .describe(
    'Container for the parameters to the <code><a>DescribeIndexFields</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular index fields, specify the names of the index fields you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  )
  .configure({ ref: 'DescribeIndexFieldsRequest' })

export type DescribeIndexFieldsRequest = typeof DescribeIndexFieldsRequestSchema.infer

export const DescribeScalingParametersRequestSchema = type({ DomainName: DomainNameSchema })
  .describe(
    'Container for the parameters to the <code><a>DescribeScalingParameters</a></code> operation. Specifies the name of the domain you want to describe. ',
  )
  .configure({ ref: 'DescribeScalingParametersRequest' })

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
})
  .describe(
    'Container for the parameters to the <code><a>DescribeServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  )
  .configure({ ref: 'DescribeServiceAccessPoliciesRequest' })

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
})
  .describe(
    'Container for the parameters to the <code><a>DescribeSuggester</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular suggesters, specify the names of the suggesters you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  )
  .configure({ ref: 'DescribeSuggestersRequest' })

export type DescribeSuggestersRequest = typeof DescribeSuggestersRequestSchema.infer

export const IndexDocumentsRequestSchema = type({ DomainName: DomainNameSchema })
  .describe(
    'Container for the parameters to the <code><a>IndexDocuments</a></code> operation. Specifies the name of the domain you want to re-index.',
  )
  .configure({ ref: 'IndexDocumentsRequest' })

export type IndexDocumentsRequest = typeof IndexDocumentsRequestSchema.infer

export const UpdateAvailabilityOptionsRequestSchema = type({
  DomainName: DomainNameSchema,
  MultiAZ: type(BooleanSchema).and(
    type('unknown').describe(
      'You expand an existing search domain to a second Availability Zone by setting the Multi-AZ option to true. Similarly, you can turn off the Multi-AZ option to downgrade the domain to a single Availability Zone by setting the Multi-AZ option to <code>false</code>. ',
    ),
  ),
})
  .describe(
    'Container for the parameters to the <code><a>UpdateAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to update and the Multi-AZ availability option.',
  )
  .configure({ ref: 'UpdateAvailabilityOptionsRequest' })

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
})
  .describe(
    'Container for the parameters to the <code><a>UpdateDomainEndpointOptions</a></code> operation. Specifies the name of the domain you want to update and the domain endpoint options.',
  )
  .configure({ ref: 'UpdateDomainEndpointOptionsRequest' })

export type UpdateDomainEndpointOptionsRequest =
  typeof UpdateDomainEndpointOptionsRequestSchema.infer

export const UpdateScalingParametersRequestSchema = type({
  DomainName: DomainNameSchema,
  ScalingParameters: ScalingParametersSchema,
})
  .describe(
    'Container for the parameters to the <code><a>UpdateScalingParameters</a></code> operation. Specifies the name of the domain you want to update and the scaling parameters you want to configure.',
  )
  .configure({ ref: 'UpdateScalingParametersRequest' })

export type UpdateScalingParametersRequest = typeof UpdateScalingParametersRequestSchema.infer

export const UpdateServiceAccessPoliciesRequestSchema = type({
  DomainName: DomainNameSchema,
  AccessPolicies: type(PolicyDocumentSchema).and(
    type('unknown').describe(
      'The access rules you want to configure. These rules replace any existing rules. ',
    ),
  ),
})
  .describe(
    'Container for the parameters to the <code><a>UpdateServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to update and the access rules you want to configure.',
  )
  .configure({ ref: 'UpdateServiceAccessPoliciesRequest' })

export type UpdateServiceAccessPoliciesRequest =
  typeof UpdateServiceAccessPoliciesRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
