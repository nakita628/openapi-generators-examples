import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FieldNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z][a-z0-9_]*/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description(
    "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
  ),
)

export type FieldName = v.InferOutput<typeof FieldNameSchema>

export const FieldNameListSchema = v.pipe(
  v.array(FieldNameSchema),
  v.description('A list of field names.'),
)

export type FieldNameList = v.InferOutput<typeof FieldNameListSchema>

export const BuildSuggestersResponseSchema = v.pipe(
  v.partial(v.object({ FieldNames: FieldNameListSchema })),
  v.description(
    'The result of a <code>BuildSuggester</code> request. Contains a list of the fields used for suggestions.',
  ),
)

export type BuildSuggestersResponse = v.InferOutput<typeof BuildSuggestersResponseSchema>

export const BaseExceptionSchema = v.any()

export type BaseException = v.InferOutput<typeof BaseExceptionSchema>

export const InternalExceptionSchema = v.any()

export type InternalException = v.InferOutput<typeof InternalExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const DomainIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description('An internally generated unique identifier for a domain.'),
)

export type DomainId = v.InferOutput<typeof DomainIdSchema>

export const DomainNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
  v.description(
    'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
  ),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const ARNSchema = v.pipe(
  v.string(),
  v.description(
    'The Amazon Resource Name (ARN) of the search domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
  ),
)

export type ARN = v.InferOutput<typeof ARNSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ServiceUrlSchema = v.pipe(
  v.string(),
  v.description(
    'The endpoint to which service requests can be submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code>.',
  ),
)

export type ServiceUrl = v.InferOutput<typeof ServiceUrlSchema>

export const ServiceEndpointSchema = v.pipe(
  v.partial(v.object({ Endpoint: ServiceUrlSchema })),
  v.description('The endpoint to which service requests can be submitted.'),
)

export type ServiceEndpoint = v.InferOutput<typeof ServiceEndpointSchema>

export const SearchInstanceTypeSchema = v.pipe(
  v.string(),
  v.description(
    'The instance type (such as <code>search.m1.small</code>) that is being used to process search requests.',
  ),
)

export type SearchInstanceType = v.InferOutput<typeof SearchInstanceTypeSchema>

export const PartitionCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.description("The number of partitions used to hold the domain's index."),
)

export type PartitionCount = v.InferOutput<typeof PartitionCountSchema>

export const InstanceCountSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type InstanceCount = v.InferOutput<typeof InstanceCountSchema>

export const MaximumReplicationCountSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaximumReplicationCount = v.InferOutput<typeof MaximumReplicationCountSchema>

export const MaximumPartitionCountSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaximumPartitionCount = v.InferOutput<typeof MaximumPartitionCountSchema>

export const LimitsSchema = v.object({
  MaximumReplicationCount: MaximumReplicationCountSchema,
  MaximumPartitionCount: MaximumPartitionCountSchema,
})

export type Limits = v.InferOutput<typeof LimitsSchema>

export const DomainStatusSchema = v.pipe(
  v.object({
    DomainId: DomainIdSchema,
    DomainName: DomainNameSchema,
    ARN: v.optional(ARNSchema),
    Created: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if the search domain is created. It can take several minutes to initialize a domain when <a>CreateDomain</a> is called. Newly created search domains are returned from <a>DescribeDomains</a> with a false value for Created until domain creation is complete.',
          ),
        ),
      ]),
    ),
    Deleted: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if the search domain has been deleted. The system must clean up resources dedicated to the search domain when <a>DeleteDomain</a> is called. Newly deleted search domains are returned from <a>DescribeDomains</a> with a true value for IsDeleted for several minutes until resource cleanup is complete.',
          ),
        ),
      ]),
    ),
    DocService: v.optional(
      v.intersect([
        ServiceEndpointSchema,
        v.pipe(
          v.any(),
          v.description('The service endpoint for updating documents in a search domain.'),
        ),
      ]),
    ),
    SearchService: v.optional(
      v.intersect([
        ServiceEndpointSchema,
        v.pipe(
          v.any(),
          v.description('The service endpoint for requesting search results from a search domain.'),
        ),
      ]),
    ),
    RequiresIndexDocuments: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'True if <a>IndexDocuments</a> needs to be called to activate the current domain configuration.',
        ),
      ),
    ]),
    Processing: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if processing is being done to activate the current domain configuration.',
          ),
        ),
      ]),
    ),
    SearchInstanceType: v.optional(
      v.intersect([
        SearchInstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The instance type that is being used to process search requests.'),
        ),
      ]),
    ),
    SearchPartitionCount: v.optional(
      v.intersect([
        PartitionCountSchema,
        v.pipe(
          v.any(),
          v.description('The number of partitions across which the search index is spread.'),
        ),
      ]),
    ),
    SearchInstanceCount: v.optional(
      v.intersect([
        InstanceCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of search instances that are available to process search requests.',
          ),
        ),
      ]),
    ),
    Limits: v.optional(LimitsSchema),
  }),
  v.description('The current status of the search domain.'),
)

export type DomainStatus = v.InferOutput<typeof DomainStatusSchema>

export const CreateDomainResponseSchema = v.pipe(
  v.partial(v.object({ DomainStatus: DomainStatusSchema })),
  v.description(
    'The result of a <code>CreateDomainRequest</code>. Contains the status of a newly created domain.',
  ),
)

export type CreateDomainResponse = v.InferOutput<typeof CreateDomainResponseSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const StandardNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z][a-z0-9_]*/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description(
    'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
  ),
)

export type StandardName = v.InferOutput<typeof StandardNameSchema>

export const AnalysisSchemeLanguageSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'An <a href="http://tools.ietf.org/html/rfc4646" target="_blank">IETF RFC 4646</a> language code or <code>mul</code> for multiple languages.',
  ),
)

export type AnalysisSchemeLanguage = v.InferOutput<typeof AnalysisSchemeLanguageSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const AlgorithmicStemmingSchema = v.picklist(['none', 'minimal', 'light', 'full'])

export type AlgorithmicStemming = v.InferOutput<typeof AlgorithmicStemmingSchema>

export const AnalysisOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Synonyms: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON object that defines synonym groups and aliases. A synonym group is an array of arrays, where each sub-array is a group of terms where each term in the group is considered a synonym of every other term in the group. The aliases value is an object that contains a collection of string:value pairs where the string specifies a term and the array of values specifies each of the aliases for that term. An alias is considered a synonym of the specified term, but the term is not considered a synonym of the alias. For more information about specifying synonyms, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html#synonyms">Synonyms</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
          ),
        ),
      ]),
      Stopwords: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON array of terms to ignore during indexing and searching. For example, <code>["a", "an", "the", "of"]</code>. The stopwords dictionary must explicitly list each word you want to ignore. Wildcards and regular expressions are not supported. ',
          ),
        ),
      ]),
      StemmingDictionary: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON object that contains a collection of string:value pairs that each map a term to its stem. For example, <code>{"term1": "stem1", "term2": "stem2", "term3": "stem3"}</code>. The stemming dictionary is applied in addition to any algorithmic stemming. This enables you to override the results of the algorithmic stemming to correct specific cases of overstemming or understemming. The maximum size of a stemming dictionary is 500 KB.',
          ),
        ),
      ]),
      JapaneseTokenizationDictionary: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON array that contains a collection of terms, tokens, readings and part of speech for Japanese Tokenizaiton. The Japanese tokenization dictionary enables you to override the default tokenization for selected terms. This is only valid for Japanese language fields.',
          ),
        ),
      ]),
      AlgorithmicStemming: v.intersect([
        AlgorithmicStemmingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of algorithmic stemming to perform: <code>none</code>, <code>minimal</code>, <code>light</code>, or <code>full</code>. The available levels vary depending on the language. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/text-processing.html#text-processing-settings" target="_blank">Language Specific Text Processing Settings</a> in the <i>Amazon CloudSearch Developer Guide</i> ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Synonyms, stopwords, and stemming options for an analysis scheme. Includes tokenization dictionary for Japanese.',
  ),
)

export type AnalysisOptions = v.InferOutput<typeof AnalysisOptionsSchema>

export const AnalysisSchemeSchema = v.pipe(
  v.object({
    AnalysisSchemeName: StandardNameSchema,
    AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
    AnalysisOptions: v.optional(AnalysisOptionsSchema),
  }),
  v.description(
    'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
  ),
)

export type AnalysisScheme = v.InferOutput<typeof AnalysisSchemeSchema>

export const UpdateTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type UpdateTimestamp = v.InferOutput<typeof UpdateTimestampSchema>

export const UIntValueSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type UIntValue = v.InferOutput<typeof UIntValueSchema>

export const OptionStateSchema = v.pipe(
  v.picklist(['RequiresIndexDocuments', 'Processing', 'Active', 'FailedToValidate']),
  v.description(
    "<p>The state of processing a change to an option. One of:</p> <ul> <li>RequiresIndexDocuments: The option's latest value will not be deployed until <a>IndexDocuments</a> has been called and indexing is complete.</li> <li>Processing: The option's latest value is in the process of being activated.</li> <li>Active: The option's latest value is fully deployed. </li> <li>FailedToValidate: The option value is not compatible with the domain's data and cannot be used to index the data. You must either modify the option value or update or remove the incompatible documents.</li> </ul>",
  ),
)

export type OptionState = v.InferOutput<typeof OptionStateSchema>

export const OptionStatusSchema = v.pipe(
  v.object({
    CreationDate: v.intersect([
      UpdateTimestampSchema,
      v.pipe(v.any(), v.description('A timestamp for when this option was created.')),
    ]),
    UpdateDate: v.intersect([
      UpdateTimestampSchema,
      v.pipe(v.any(), v.description('A timestamp for when this option was last updated.')),
    ]),
    UpdateVersion: v.optional(
      v.intersect([
        UIntValueSchema,
        v.pipe(
          v.any(),
          v.description('A unique integer that indicates when this option was last updated.'),
        ),
      ]),
    ),
    State: v.intersect([
      OptionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The state of processing a change to an option. Possible values:</p><ul> <li><code>RequiresIndexDocuments</code>: the option's latest value will not be deployed until <a>IndexDocuments</a> has been called and indexing is complete.</li> <li><code>Processing</code>: the option's latest value is in the process of being activated. </li> <li><code>Active</code>: the option's latest value is completely deployed.</li> <li><code>FailedToValidate</code>: the option value is not compatible with the domain's data and cannot be used to index the data. You must either modify the option value or update or remove the incompatible documents.</li> </ul>",
        ),
      ),
    ]),
    PendingDeletion: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates that the option will be deleted once processing is complete.'),
        ),
      ]),
    ),
  }),
  v.description('The status of domain configuration option.'),
)

export type OptionStatus = v.InferOutput<typeof OptionStatusSchema>

export const AnalysisSchemeStatusSchema = v.pipe(
  v.object({ Options: AnalysisSchemeSchema, Status: OptionStatusSchema }),
  v.description('The status and configuration of an <code>AnalysisScheme</code>.'),
)

export type AnalysisSchemeStatus = v.InferOutput<typeof AnalysisSchemeStatusSchema>

export const DefineAnalysisSchemeResponseSchema = v.pipe(
  v.object({ AnalysisScheme: AnalysisSchemeStatusSchema }),
  v.description(
    'The result of a <code><a>DefineAnalysisScheme</a></code> request. Contains the status of the newly-configured analysis scheme.',
  ),
)

export type DefineAnalysisSchemeResponse = v.InferOutput<typeof DefineAnalysisSchemeResponseSchema>

export const InvalidTypeExceptionSchema = v.any()

export type InvalidTypeException = v.InferOutput<typeof InvalidTypeExceptionSchema>

export const ExpressionValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10240)),
  v.description(
    'The expression to evaluate for sorting while processing a search request. The <code>Expression</code> syntax is based on JavaScript expressions. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
  ),
)

export type ExpressionValue = v.InferOutput<typeof ExpressionValueSchema>

export const ExpressionSchema = v.pipe(
  v.object({ ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema }),
  v.description(
    'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
  ),
)

export type Expression = v.InferOutput<typeof ExpressionSchema>

export const ExpressionStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The expression that is evaluated for sorting while processing a search request.',
        ),
      ),
    ]),
    Status: OptionStatusSchema,
  }),
  v.description('The value of an <code>Expression</code> and its current status.'),
)

export type ExpressionStatus = v.InferOutput<typeof ExpressionStatusSchema>

export const DefineExpressionResponseSchema = v.pipe(
  v.object({ Expression: ExpressionStatusSchema }),
  v.description(
    'The result of a <code>DefineExpression</code> request. Contains the status of the newly-configured expression.',
  ),
)

export type DefineExpressionResponse = v.InferOutput<typeof DefineExpressionResponseSchema>

export const DynamicFieldNameSchema = v.pipe(
  v.string(),
  v.regex(/([a-z][a-z0-9_]*\*?|\*[a-z0-9_]*)/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type DynamicFieldName = v.InferOutput<typeof DynamicFieldNameSchema>

export const IndexFieldTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The type of field. The valid options for a field depend on the field type. For more information about the supported field types, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
  ),
)

export type IndexFieldType = v.InferOutput<typeof IndexFieldTypeSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const IntOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
          ),
        ),
      ]),
      SourceField: v.intersect([
        FieldNameSchema,
        v.pipe(v.any(), v.description('The name of the source field to map to the field. ')),
      ]),
      FacetEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether facet information can be returned for the field.')),
      ]),
      SearchEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the contents of the field are searchable.')),
      ]),
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
      SortEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the field can be used to sort the search results.')),
      ]),
    }),
  ),
  v.description(
    'Options for a 64-bit signed integer field. Present if <code>IndexFieldType</code> specifies the field is of type <code>int</code>. All options are enabled by default.',
  ),
)

export type IntOptions = v.InferOutput<typeof IntOptionsSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const DoubleOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
          ),
        ),
      ]),
      SourceField: v.intersect([
        FieldNameSchema,
        v.pipe(v.any(), v.description('The name of the source field to map to the field. ')),
      ]),
      FacetEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether facet information can be returned for the field.')),
      ]),
      SearchEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the contents of the field are searchable.')),
      ]),
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
      SortEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the field can be used to sort the search results.')),
      ]),
    }),
  ),
  v.description(
    'Options for a double-precision 64-bit floating point field. Present if <code>IndexFieldType</code> specifies the field is of type <code>double</code>. All options are enabled by default.',
  ),
)

export type DoubleOptions = v.InferOutput<typeof DoubleOptionsSchema>

export const FieldValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.description('The value of a field attribute.'),
)

export type FieldValue = v.InferOutput<typeof FieldValueSchema>

export const LiteralOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        FieldValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document.",
          ),
        ),
      ]),
      SourceField: FieldNameSchema,
      FacetEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether facet information can be returned for the field.')),
      ]),
      SearchEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the contents of the field are searchable.')),
      ]),
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
      SortEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the field can be used to sort the search results.')),
      ]),
    }),
  ),
  v.description(
    'Options for literal field. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal</code>. All options are enabled by default.',
  ),
)

export type LiteralOptions = v.InferOutput<typeof LiteralOptionsSchema>

export const WordSchema = v.pipe(v.string(), v.regex(/[\S]+/))

export type Word = v.InferOutput<typeof WordSchema>

export const TextOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        FieldValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document.",
          ),
        ),
      ]),
      SourceField: FieldNameSchema,
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
      SortEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the field can be used to sort the search results.')),
      ]),
      HighlightEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether highlights can be returned for the field.')),
      ]),
      AnalysisScheme: v.intersect([
        WordSchema,
        v.pipe(
          v.any(),
          v.description('The name of an analysis scheme for a <code>text</code> field.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Options for text field. Present if <code>IndexFieldType</code> specifies the field is of type <code>text</code>. A <code>text</code> field is always searchable. All options are enabled by default.',
  ),
)

export type TextOptions = v.InferOutput<typeof TextOptionsSchema>

export const DateOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        FieldValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document.",
          ),
        ),
      ]),
      SourceField: FieldNameSchema,
      FacetEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether facet information can be returned for the field.')),
      ]),
      SearchEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the contents of the field are searchable.')),
      ]),
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
      SortEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the field can be used to sort the search results.')),
      ]),
    }),
  ),
  v.description(
    'Options for a date field. Dates and times are specified in UTC (Coordinated Universal Time) according to IETF RFC3339: yyyy-mm-ddT00:00:00Z. Present if <code>IndexFieldType</code> specifies the field is of type <code>date</code>. All options are enabled by default.',
  ),
)

export type DateOptions = v.InferOutput<typeof DateOptionsSchema>

export const LatLonOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        FieldValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document.",
          ),
        ),
      ]),
      SourceField: FieldNameSchema,
      FacetEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether facet information can be returned for the field.')),
      ]),
      SearchEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the contents of the field are searchable.')),
      ]),
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
      SortEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the field can be used to sort the search results.')),
      ]),
    }),
  ),
  v.description(
    'Options for a latlon field. A latlon field contains a location stored as a latitude and longitude value pair. Present if <code>IndexFieldType</code> specifies the field is of type <code>latlon</code>. All options are enabled by default.',
  ),
)

export type LatLonOptions = v.InferOutput<typeof LatLonOptionsSchema>

export const FieldNameCommaListSchema = v.pipe(
  v.string(),
  v.regex(/\s*[a-z*][a-z0-9_]*\*?\s*(,\s*[a-z*][a-z0-9_]*\*?\s*)*/),
)

export type FieldNameCommaList = v.InferOutput<typeof FieldNameCommaListSchema>

export const IntArrayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document.",
          ),
        ),
      ]),
      SourceFields: v.intersect([
        FieldNameCommaListSchema,
        v.pipe(v.any(), v.description('A list of source fields to map to the field. ')),
      ]),
      FacetEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether facet information can be returned for the field.')),
      ]),
      SearchEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the contents of the field are searchable.')),
      ]),
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Options for a field that contains an array of 64-bit signed integers. Present if <code>IndexFieldType</code> specifies the field is of type <code>int-array</code>. All options are enabled by default.',
  ),
)

export type IntArrayOptions = v.InferOutput<typeof IntArrayOptionsSchema>

export const DoubleArrayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document.",
          ),
        ),
      ]),
      SourceFields: v.intersect([
        FieldNameCommaListSchema,
        v.pipe(v.any(), v.description('A list of source fields to map to the field. ')),
      ]),
      FacetEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether facet information can be returned for the field.')),
      ]),
      SearchEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the contents of the field are searchable.')),
      ]),
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Options for a field that contains an array of double-precision 64-bit floating point values. Present if <code>IndexFieldType</code> specifies the field is of type <code>double-array</code>. All options are enabled by default.',
  ),
)

export type DoubleArrayOptions = v.InferOutput<typeof DoubleArrayOptionsSchema>

export const LiteralArrayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        FieldValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document.",
          ),
        ),
      ]),
      SourceFields: v.intersect([
        FieldNameCommaListSchema,
        v.pipe(v.any(), v.description('A list of source fields to map to the field. ')),
      ]),
      FacetEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether facet information can be returned for the field.')),
      ]),
      SearchEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the contents of the field are searchable.')),
      ]),
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Options for a field that contains an array of literal strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal-array</code>. All options are enabled by default.',
  ),
)

export type LiteralArrayOptions = v.InferOutput<typeof LiteralArrayOptionsSchema>

export const TextArrayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        FieldValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document.",
          ),
        ),
      ]),
      SourceFields: v.intersect([
        FieldNameCommaListSchema,
        v.pipe(v.any(), v.description('A list of source fields to map to the field. ')),
      ]),
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
      HighlightEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether highlights can be returned for the field.')),
      ]),
      AnalysisScheme: v.intersect([
        WordSchema,
        v.pipe(
          v.any(),
          v.description('The name of an analysis scheme for a <code>text-array</code> field.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Options for a field that contains an array of text strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>text-array</code>. A <code>text-array</code> field is always searchable. All options are enabled by default.',
  ),
)

export type TextArrayOptions = v.InferOutput<typeof TextArrayOptionsSchema>

export const DateArrayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DefaultValue: v.intersect([
        FieldValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value to use for the field if the field isn't specified for a document.",
          ),
        ),
      ]),
      SourceFields: v.intersect([
        FieldNameCommaListSchema,
        v.pipe(v.any(), v.description('A list of source fields to map to the field. ')),
      ]),
      FacetEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether facet information can be returned for the field.')),
      ]),
      SearchEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the contents of the field are searchable.')),
      ]),
      ReturnEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the contents of the field can be returned in the search results.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Options for a field that contains an array of dates. Present if <code>IndexFieldType</code> specifies the field is of type <code>date-array</code>. All options are enabled by default.',
  ),
)

export type DateArrayOptions = v.InferOutput<typeof DateArrayOptionsSchema>

export const IndexFieldSchema = v.pipe(
  v.object({
    IndexFieldName: v.intersect([
      DynamicFieldNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
        ),
      ),
    ]),
    IndexFieldType: IndexFieldTypeSchema,
    IntOptions: v.optional(IntOptionsSchema),
    DoubleOptions: v.optional(DoubleOptionsSchema),
    LiteralOptions: v.optional(LiteralOptionsSchema),
    TextOptions: v.optional(TextOptionsSchema),
    DateOptions: v.optional(DateOptionsSchema),
    LatLonOptions: v.optional(LatLonOptionsSchema),
    IntArrayOptions: v.optional(IntArrayOptionsSchema),
    DoubleArrayOptions: v.optional(DoubleArrayOptionsSchema),
    LiteralArrayOptions: v.optional(LiteralArrayOptionsSchema),
    TextArrayOptions: v.optional(TextArrayOptionsSchema),
    DateArrayOptions: v.optional(DateArrayOptionsSchema),
  }),
  v.description(
    'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
  ),
)

export type IndexField = v.InferOutput<typeof IndexFieldSchema>

export const IndexFieldStatusSchema = v.pipe(
  v.object({ Options: IndexFieldSchema, Status: OptionStatusSchema }),
  v.description('The value of an <code>IndexField</code> and its current status.'),
)

export type IndexFieldStatus = v.InferOutput<typeof IndexFieldStatusSchema>

export const DefineIndexFieldResponseSchema = v.pipe(
  v.object({ IndexField: IndexFieldStatusSchema }),
  v.description(
    'The result of a <code><a>DefineIndexField</a></code> request. Contains the status of the newly-configured index field.',
  ),
)

export type DefineIndexFieldResponse = v.InferOutput<typeof DefineIndexFieldResponseSchema>

export const SuggesterFuzzyMatchingSchema = v.picklist(['none', 'low', 'high'])

export type SuggesterFuzzyMatching = v.InferOutput<typeof SuggesterFuzzyMatchingSchema>

export const DocumentSuggesterOptionsSchema = v.pipe(
  v.object({
    SourceField: v.intersect([
      FieldNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the index field you want to use for suggestions. '),
      ),
    ]),
    FuzzyMatching: v.optional(
      v.intersect([
        SuggesterFuzzyMatchingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of fuzziness allowed when suggesting matches for a string: <code>none</code>, <code>low</code>, or <code>high</code>. With none, the specified string is treated as an exact prefix. With low, suggestions must differ from the specified string by no more than one character. With high, suggestions can differ by up to two characters. The default is none. ',
          ),
        ),
      ]),
    ),
    SortExpression: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "An expression that computes a score for each suggestion to control how they are sorted. The scores are rounded to the nearest integer, with a floor of 0 and a ceiling of 2^31-1. A document's relevance score is not computed for suggestions, so sort expressions cannot reference the <code>_score</code> value. To sort suggestions using a numeric field or existing expression, simply specify the name of the field or expression. If no expression is configured for the suggester, the suggestions are sorted with the closest matches listed first.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Options for a search suggester.'),
)

export type DocumentSuggesterOptions = v.InferOutput<typeof DocumentSuggesterOptionsSchema>

export const SuggesterSchema = v.pipe(
  v.object({
    SuggesterName: StandardNameSchema,
    DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
  }),
  v.description(
    'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
  ),
)

export type Suggester = v.InferOutput<typeof SuggesterSchema>

export const SuggesterStatusSchema = v.pipe(
  v.object({ Options: SuggesterSchema, Status: OptionStatusSchema }),
  v.description('The value of a <code>Suggester</code> and its current status.'),
)

export type SuggesterStatus = v.InferOutput<typeof SuggesterStatusSchema>

export const DefineSuggesterResponseSchema = v.pipe(
  v.object({ Suggester: SuggesterStatusSchema }),
  v.description(
    'The result of a <code>DefineSuggester</code> request. Contains the status of the newly-configured suggester.',
  ),
)

export type DefineSuggesterResponse = v.InferOutput<typeof DefineSuggesterResponseSchema>

export const DeleteAnalysisSchemeResponseSchema = v.pipe(
  v.object({
    AnalysisScheme: v.intersect([
      AnalysisSchemeStatusSchema,
      v.pipe(v.any(), v.description('The status of the analysis scheme being deleted.')),
    ]),
  }),
  v.description(
    'The result of a <code>DeleteAnalysisScheme</code> request. Contains the status of the deleted analysis scheme.',
  ),
)

export type DeleteAnalysisSchemeResponse = v.InferOutput<typeof DeleteAnalysisSchemeResponseSchema>

export const DeleteDomainResponseSchema = v.pipe(
  v.partial(v.object({ DomainStatus: DomainStatusSchema })),
  v.description(
    'The result of a <code>DeleteDomain</code> request. Contains the status of a newly deleted domain, or no status if the domain has already been completely deleted.',
  ),
)

export type DeleteDomainResponse = v.InferOutput<typeof DeleteDomainResponseSchema>

export const DeleteExpressionResponseSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ExpressionStatusSchema,
      v.pipe(v.any(), v.description('The status of the expression being deleted.')),
    ]),
  }),
  v.description(
    'The result of a <code><a>DeleteExpression</a></code> request. Specifies the expression being deleted.',
  ),
)

export type DeleteExpressionResponse = v.InferOutput<typeof DeleteExpressionResponseSchema>

export const DeleteIndexFieldResponseSchema = v.pipe(
  v.object({
    IndexField: v.intersect([
      IndexFieldStatusSchema,
      v.pipe(v.any(), v.description('The status of the index field being deleted.')),
    ]),
  }),
  v.description('The result of a <code><a>DeleteIndexField</a></code> request.'),
)

export type DeleteIndexFieldResponse = v.InferOutput<typeof DeleteIndexFieldResponseSchema>

export const DeleteSuggesterResponseSchema = v.pipe(
  v.object({
    Suggester: v.intersect([
      SuggesterStatusSchema,
      v.pipe(v.any(), v.description('The status of the suggester being deleted.')),
    ]),
  }),
  v.description(
    'The result of a <code>DeleteSuggester</code> request. Contains the status of the deleted suggester.',
  ),
)

export type DeleteSuggesterResponse = v.InferOutput<typeof DeleteSuggesterResponseSchema>

export const AnalysisSchemeStatusListSchema = v.pipe(
  v.array(AnalysisSchemeStatusSchema),
  v.description('A list of the analysis schemes configured for a domain.'),
)

export type AnalysisSchemeStatusList = v.InferOutput<typeof AnalysisSchemeStatusListSchema>

export const DescribeAnalysisSchemesResponseSchema = v.pipe(
  v.object({
    AnalysisSchemes: v.intersect([
      AnalysisSchemeStatusListSchema,
      v.pipe(v.any(), v.description('The analysis scheme descriptions.')),
    ]),
  }),
  v.description(
    'The result of a <code>DescribeAnalysisSchemes</code> request. Contains the analysis schemes configured for the domain specified in the request.',
  ),
)

export type DescribeAnalysisSchemesResponse = v.InferOutput<
  typeof DescribeAnalysisSchemesResponseSchema
>

export const MultiAZSchema = v.boolean()

export type MultiAZ = v.InferOutput<typeof MultiAZSchema>

export const AvailabilityOptionsStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      MultiAZSchema,
      v.pipe(v.any(), v.description('The availability options configured for the domain.')),
    ]),
    Status: OptionStatusSchema,
  }),
  v.description("The status and configuration of the domain's availability options."),
)

export type AvailabilityOptionsStatus = v.InferOutput<typeof AvailabilityOptionsStatusSchema>

export const DescribeAvailabilityOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityOptions: v.intersect([
        AvailabilityOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The availability options configured for the domain. Indicates whether Multi-AZ is enabled for the domain. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code>DescribeAvailabilityOptions</code> request. Indicates whether or not the Multi-AZ option is enabled for the domain specified in the request. ',
  ),
)

export type DescribeAvailabilityOptionsResponse = v.InferOutput<
  typeof DescribeAvailabilityOptionsResponseSchema
>

export const DisabledOperationExceptionSchema = v.any()

export type DisabledOperationException = v.InferOutput<typeof DisabledOperationExceptionSchema>

export const TLSSecurityPolicySchema = v.pipe(
  v.picklist(['Policy-Min-TLS-1-0-2019-07', 'Policy-Min-TLS-1-2-2019-07']),
  v.description('The minimum required TLS version.'),
)

export type TLSSecurityPolicy = v.InferOutput<typeof TLSSecurityPolicySchema>

export const DomainEndpointOptionsSchema = v.pipe(
  v.partial(
    v.object({
      EnforceHTTPS: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the domain is HTTPS only enabled.')),
      ]),
      TLSSecurityPolicy: v.intersect([
        TLSSecurityPolicySchema,
        v.pipe(v.any(), v.description('The minimum required TLS version')),
      ]),
    }),
  ),
  v.description("The domain's endpoint options."),
)

export type DomainEndpointOptions = v.InferOutput<typeof DomainEndpointOptionsSchema>

export const DomainEndpointOptionsStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      DomainEndpointOptionsSchema,
      v.pipe(v.any(), v.description('The domain endpoint options configured for the domain.')),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(v.any(), v.description('The status of the configured domain endpoint options.')),
    ]),
  }),
  v.description("The configuration and status of the domain's endpoint options."),
)

export type DomainEndpointOptionsStatus = v.InferOutput<typeof DomainEndpointOptionsStatusSchema>

export const DescribeDomainEndpointOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainEndpointOptions: v.intersect([
        DomainEndpointOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description("The status and configuration of a search domain's endpoint options."),
        ),
      ]),
    }),
  ),
  v.description(
    "The result of a <code>DescribeDomainEndpointOptions</code> request. Contains the status and configuration of a search domain's endpoint options. ",
  ),
)

export type DescribeDomainEndpointOptionsResponse = v.InferOutput<
  typeof DescribeDomainEndpointOptionsResponseSchema
>

export const DomainStatusListSchema = v.pipe(
  v.array(DomainStatusSchema),
  v.description('A list that contains the status of each requested domain.'),
)

export type DomainStatusList = v.InferOutput<typeof DomainStatusListSchema>

export const DescribeDomainsResponseSchema = v.pipe(
  v.object({ DomainStatusList: DomainStatusListSchema }),
  v.description(
    'The result of a <code>DescribeDomains</code> request. Contains the status of the domains specified in the request or all domains owned by the account.',
  ),
)

export type DescribeDomainsResponse = v.InferOutput<typeof DescribeDomainsResponseSchema>

export const ExpressionStatusListSchema = v.pipe(
  v.array(ExpressionStatusSchema),
  v.description('Contains the status of multiple expressions.'),
)

export type ExpressionStatusList = v.InferOutput<typeof ExpressionStatusListSchema>

export const DescribeExpressionsResponseSchema = v.pipe(
  v.object({
    Expressions: v.intersect([
      ExpressionStatusListSchema,
      v.pipe(v.any(), v.description('The expressions configured for the domain.')),
    ]),
  }),
  v.description(
    'The result of a <code>DescribeExpressions</code> request. Contains the expressions configured for the domain specified in the request.',
  ),
)

export type DescribeExpressionsResponse = v.InferOutput<typeof DescribeExpressionsResponseSchema>

export const IndexFieldStatusListSchema = v.pipe(
  v.array(IndexFieldStatusSchema),
  v.description('Contains the status of multiple index fields.'),
)

export type IndexFieldStatusList = v.InferOutput<typeof IndexFieldStatusListSchema>

export const DescribeIndexFieldsResponseSchema = v.pipe(
  v.object({
    IndexFields: v.intersect([
      IndexFieldStatusListSchema,
      v.pipe(v.any(), v.description('The index fields configured for the domain.')),
    ]),
  }),
  v.description(
    'The result of a <code>DescribeIndexFields</code> request. Contains the index fields configured for the domain specified in the request.',
  ),
)

export type DescribeIndexFieldsResponse = v.InferOutput<typeof DescribeIndexFieldsResponseSchema>

export const PartitionInstanceTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The instance type (such as <code>search.m1.small</code>) on which an index partition is hosted.',
  ),
)

export type PartitionInstanceType = v.InferOutput<typeof PartitionInstanceTypeSchema>

export const ScalingParametersSchema = v.pipe(
  v.partial(
    v.object({
      DesiredInstanceType: v.intersect([
        PartitionInstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
          ),
        ),
      ]),
      DesiredReplicationCount: v.intersect([
        UIntValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of replicas you want to preconfigure for each index partition.',
          ),
        ),
      ]),
      DesiredPartitionCount: v.intersect([
        UIntValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The desired instance type and desired number of replicas of each index partition.',
  ),
)

export type ScalingParameters = v.InferOutput<typeof ScalingParametersSchema>

export const ScalingParametersStatusSchema = v.pipe(
  v.object({ Options: ScalingParametersSchema, Status: OptionStatusSchema }),
  v.description("The status and configuration of a search domain's scaling parameters. "),
)

export type ScalingParametersStatus = v.InferOutput<typeof ScalingParametersStatusSchema>

export const DescribeScalingParametersResponseSchema = v.pipe(
  v.object({ ScalingParameters: ScalingParametersStatusSchema }),
  v.description(
    'The result of a <code>DescribeScalingParameters</code> request. Contains the scaling parameters configured for the domain specified in the request.',
  ),
)

export type DescribeScalingParametersResponse = v.InferOutput<
  typeof DescribeScalingParametersResponseSchema
>

export const PolicyDocumentSchema = v.pipe(
  v.string(),
  v.description(
    'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
  ),
)

export type PolicyDocument = v.InferOutput<typeof PolicyDocumentSchema>

export const AccessPoliciesStatusSchema = v.pipe(
  v.object({ Options: PolicyDocumentSchema, Status: OptionStatusSchema }),
  v.description(
    "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
  ),
)

export type AccessPoliciesStatus = v.InferOutput<typeof AccessPoliciesStatusSchema>

export const DescribeServiceAccessPoliciesResponseSchema = v.pipe(
  v.object({
    AccessPolicies: v.intersect([
      AccessPoliciesStatusSchema,
      v.pipe(
        v.any(),
        v.description('The access rules configured for the domain specified in the request.'),
      ),
    ]),
  }),
  v.description('The result of a <code>DescribeServiceAccessPolicies</code> request.'),
)

export type DescribeServiceAccessPoliciesResponse = v.InferOutput<
  typeof DescribeServiceAccessPoliciesResponseSchema
>

export const SuggesterStatusListSchema = v.pipe(
  v.array(SuggesterStatusSchema),
  v.description('Contains the status of multiple suggesters.'),
)

export type SuggesterStatusList = v.InferOutput<typeof SuggesterStatusListSchema>

export const DescribeSuggestersResponseSchema = v.pipe(
  v.object({
    Suggesters: v.intersect([
      SuggesterStatusListSchema,
      v.pipe(
        v.any(),
        v.description('The suggesters configured for the domain specified in the request.'),
      ),
    ]),
  }),
  v.description('The result of a <code>DescribeSuggesters</code> request.'),
)

export type DescribeSuggestersResponse = v.InferOutput<typeof DescribeSuggestersResponseSchema>

export const IndexDocumentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      FieldNames: v.intersect([
        FieldNameListSchema,
        v.pipe(v.any(), v.description('The names of the fields that are currently being indexed.')),
      ]),
    }),
  ),
  v.description(
    'The result of an <code>IndexDocuments</code> request. Contains the status of the indexing operation, including the fields being indexed.',
  ),
)

export type IndexDocumentsResponse = v.InferOutput<typeof IndexDocumentsResponseSchema>

export const APIVersionSchema = v.pipe(
  v.string(),
  v.description('The Amazon CloudSearch API version for a domain: 2011-02-01 or 2013-01-01.'),
)

export type APIVersion = v.InferOutput<typeof APIVersionSchema>

export const DomainNameMapSchema = v.pipe(
  v.record(v.string(), APIVersionSchema),
  v.description('A collection of domain names.'),
)

export type DomainNameMap = v.InferOutput<typeof DomainNameMapSchema>

export const ListDomainNamesResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainNames: v.intersect([
        DomainNameMapSchema,
        v.pipe(v.any(), v.description('The names of the search domains owned by an account.')),
      ]),
    }),
  ),
  v.description(
    'The result of a <code>ListDomainNames</code> request. Contains a list of the domains owned by an account.',
  ),
)

export type ListDomainNamesResponse = v.InferOutput<typeof ListDomainNamesResponseSchema>

export const UpdateAvailabilityOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityOptions: v.intersect([
        AvailabilityOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The newly-configured availability options. Indicates whether Multi-AZ is enabled for the domain. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The result of a <code>UpdateAvailabilityOptions</code> request. Contains the status of the domain's availability options. ",
  ),
)

export type UpdateAvailabilityOptionsResponse = v.InferOutput<
  typeof UpdateAvailabilityOptionsResponseSchema
>

export const UpdateDomainEndpointOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainEndpointOptions: v.intersect([
        DomainEndpointOptionsStatusSchema,
        v.pipe(v.any(), v.description('The newly-configured domain endpoint options.')),
      ]),
    }),
  ),
  v.description(
    "The result of a <code>UpdateDomainEndpointOptions</code> request. Contains the configuration and status of the domain's endpoint options. ",
  ),
)

export type UpdateDomainEndpointOptionsResponse = v.InferOutput<
  typeof UpdateDomainEndpointOptionsResponseSchema
>

export const UpdateScalingParametersResponseSchema = v.pipe(
  v.object({ ScalingParameters: ScalingParametersStatusSchema }),
  v.description(
    'The result of a <code>UpdateScalingParameters</code> request. Contains the status of the newly-configured scaling parameters.',
  ),
)

export type UpdateScalingParametersResponse = v.InferOutput<
  typeof UpdateScalingParametersResponseSchema
>

export const UpdateServiceAccessPoliciesResponseSchema = v.pipe(
  v.object({
    AccessPolicies: v.intersect([
      AccessPoliciesStatusSchema,
      v.pipe(v.any(), v.description('The access rules configured for the domain.')),
    ]),
  }),
  v.description(
    'The result of an <code>UpdateServiceAccessPolicies</code> request. Contains the new access policies.',
  ),
)

export type UpdateServiceAccessPoliciesResponse = v.InferOutput<
  typeof UpdateServiceAccessPoliciesResponseSchema
>

export const BuildSuggestersRequestSchema = v.pipe(
  v.object({ DomainName: DomainNameSchema }),
  v.description(
    'Container for the parameters to the <code><a>BuildSuggester</a></code> operation. Specifies the name of the domain you want to update.',
  ),
)

export type BuildSuggestersRequest = v.InferOutput<typeof BuildSuggestersRequestSchema>

export const CreateDomainRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name for the domain you are creating. Allowed characters are a-z (lower-case letters), 0-9, and hyphen (-). Domain names must start with a letter or number and be at least 3 and no more than 28 characters long.',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>CreateDomain</a></code> operation. Specifies a name for the new search domain.',
  ),
)

export type CreateDomainRequest = v.InferOutput<typeof CreateDomainRequestSchema>

export const DefineAnalysisSchemeRequestSchema = v.pipe(
  v.object({ DomainName: DomainNameSchema, AnalysisScheme: AnalysisSchemeSchema }),
  v.description(
    'Container for the parameters to the <code><a>DefineAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme configuration.',
  ),
)

export type DefineAnalysisSchemeRequest = v.InferOutput<typeof DefineAnalysisSchemeRequestSchema>

export const DefineExpressionRequestSchema = v.pipe(
  v.object({ DomainName: DomainNameSchema, Expression: ExpressionSchema }),
  v.description(
    'Container for the parameters to the <code><a>DefineExpression</a></code> operation. Specifies the name of the domain you want to update and the expression you want to configure.',
  ),
)

export type DefineExpressionRequest = v.InferOutput<typeof DefineExpressionRequestSchema>

export const DefineIndexFieldRequestSchema = v.pipe(
  v.object({
    DomainName: DomainNameSchema,
    IndexField: v.intersect([
      IndexFieldSchema,
      v.pipe(v.any(), v.description('The index field and field options you want to configure. ')),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>DefineIndexField</a></code> operation. Specifies the name of the domain you want to update and the index field configuration.',
  ),
)

export type DefineIndexFieldRequest = v.InferOutput<typeof DefineIndexFieldRequestSchema>

export const DefineSuggesterRequestSchema = v.pipe(
  v.object({ DomainName: DomainNameSchema, Suggester: SuggesterSchema }),
  v.description(
    'Container for the parameters to the <code><a>DefineSuggester</a></code> operation. Specifies the name of the domain you want to update and the suggester configuration.',
  ),
)

export type DefineSuggesterRequest = v.InferOutput<typeof DefineSuggesterRequestSchema>

export const DeleteAnalysisSchemeRequestSchema = v.pipe(
  v.object({
    DomainName: DomainNameSchema,
    AnalysisSchemeName: v.intersect([
      StandardNameSchema,
      v.pipe(v.any(), v.description('The name of the analysis scheme you want to delete.')),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>DeleteAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme you want to delete. ',
  ),
)

export type DeleteAnalysisSchemeRequest = v.InferOutput<typeof DeleteAnalysisSchemeRequestSchema>

export const DeleteDomainRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain you want to permanently delete.')),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>DeleteDomain</a></code> operation. Specifies the name of the domain you want to delete.',
  ),
)

export type DeleteDomainRequest = v.InferOutput<typeof DeleteDomainRequestSchema>

export const DeleteExpressionRequestSchema = v.pipe(
  v.object({
    DomainName: DomainNameSchema,
    ExpressionName: v.intersect([
      StandardNameSchema,
      v.pipe(v.any(), v.description('The name of the <code><a>Expression</a></code> to delete.')),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>DeleteExpression</a></code> operation. Specifies the name of the domain you want to update and the name of the expression you want to delete.',
  ),
)

export type DeleteExpressionRequest = v.InferOutput<typeof DeleteExpressionRequestSchema>

export const DeleteIndexFieldRequestSchema = v.pipe(
  v.object({
    DomainName: DomainNameSchema,
    IndexFieldName: v.intersect([
      DynamicFieldNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the index field your want to remove from the domain's indexing options.",
        ),
      ),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>DeleteIndexField</a></code> operation. Specifies the name of the domain you want to update and the name of the index field you want to delete.',
  ),
)

export type DeleteIndexFieldRequest = v.InferOutput<typeof DeleteIndexFieldRequestSchema>

export const DeleteSuggesterRequestSchema = v.pipe(
  v.object({
    DomainName: DomainNameSchema,
    SuggesterName: v.intersect([
      StandardNameSchema,
      v.pipe(v.any(), v.description('Specifies the name of the suggester you want to delete.')),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>DeleteSuggester</a></code> operation. Specifies the name of the domain you want to update and name of the suggester you want to delete.',
  ),
)

export type DeleteSuggesterRequest = v.InferOutput<typeof DeleteSuggesterRequestSchema>

export const StandardNameListSchema = v.array(StandardNameSchema)

export type StandardNameList = v.InferOutput<typeof StandardNameListSchema>

export const DescribeAnalysisSchemesRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain you want to describe.')),
    ]),
    AnalysisSchemeNames: v.optional(
      v.intersect([
        StandardNameListSchema,
        v.pipe(v.any(), v.description('The analysis schemes you want to describe.')),
      ]),
    ),
    Deployed: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Container for the parameters to the <code><a>DescribeAnalysisSchemes</a></code> operation. Specifies the name of the domain you want to describe. To limit the response to particular analysis schemes, specify the names of the analysis schemes you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>. ',
  ),
)

export type DescribeAnalysisSchemesRequest = v.InferOutput<
  typeof DescribeAnalysisSchemesRequestSchema
>

export const DescribeAvailabilityOptionsRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain you want to describe.')),
    ]),
    Deployed: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Container for the parameters to the <code><a>DescribeAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
  ),
)

export type DescribeAvailabilityOptionsRequest = v.InferOutput<
  typeof DescribeAvailabilityOptionsRequestSchema
>

export const DescribeDomainEndpointOptionsRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('A string that represents the name of a domain.')),
    ]),
    Deployed: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to retrieve the latest configuration (which might be in a Processing state) or the current, active configuration. Defaults to <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Container for the parameters to the <code><a>DescribeDomainEndpointOptions</a></code> operation. Specify the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
  ),
)

export type DescribeDomainEndpointOptionsRequest = v.InferOutput<
  typeof DescribeDomainEndpointOptionsRequestSchema
>

export const DomainNameListSchema = v.pipe(
  v.array(DomainNameSchema),
  v.description('A list of domain names.'),
)

export type DomainNameList = v.InferOutput<typeof DomainNameListSchema>

export const DescribeDomainsRequestSchema = v.pipe(
  v.partial(
    v.object({
      DomainNames: v.intersect([
        DomainNameListSchema,
        v.pipe(
          v.any(),
          v.description('The names of the domains you want to include in the response.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. By default shows the status of all domains. To restrict the response to particular domains, specify the names of the domains you want to describe.',
  ),
)

export type DescribeDomainsRequest = v.InferOutput<typeof DescribeDomainsRequestSchema>

export const DescribeExpressionsRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain you want to describe.')),
    ]),
    ExpressionNames: v.optional(
      v.intersect([
        StandardNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Limits the <code><a>DescribeExpressions</a></code> response to the specified expressions. If not specified, all expressions are shown.',
          ),
        ),
      ]),
    ),
    Deployed: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular expressions, specify the names of the expressions you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  ),
)

export type DescribeExpressionsRequest = v.InferOutput<typeof DescribeExpressionsRequestSchema>

export const DynamicFieldNameListSchema = v.array(DynamicFieldNameSchema)

export type DynamicFieldNameList = v.InferOutput<typeof DynamicFieldNameListSchema>

export const DescribeIndexFieldsRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain you want to describe.')),
    ]),
    FieldNames: v.optional(
      v.intersect([
        DynamicFieldNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the index fields you want to describe. If not specified, information is returned for all configured index fields.',
          ),
        ),
      ]),
    ),
    Deployed: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Container for the parameters to the <code><a>DescribeIndexFields</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular index fields, specify the names of the index fields you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  ),
)

export type DescribeIndexFieldsRequest = v.InferOutput<typeof DescribeIndexFieldsRequestSchema>

export const DescribeScalingParametersRequestSchema = v.pipe(
  v.object({ DomainName: DomainNameSchema }),
  v.description(
    'Container for the parameters to the <code><a>DescribeScalingParameters</a></code> operation. Specifies the name of the domain you want to describe. ',
  ),
)

export type DescribeScalingParametersRequest = v.InferOutput<
  typeof DescribeScalingParametersRequestSchema
>

export const DescribeServiceAccessPoliciesRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain you want to describe.')),
    ]),
    Deployed: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Container for the parameters to the <code><a>DescribeServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  ),
)

export type DescribeServiceAccessPoliciesRequest = v.InferOutput<
  typeof DescribeServiceAccessPoliciesRequestSchema
>

export const DescribeSuggestersRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain you want to describe.')),
    ]),
    SuggesterNames: v.optional(
      v.intersect([
        StandardNameListSchema,
        v.pipe(v.any(), v.description('The suggesters you want to describe.')),
      ]),
    ),
    Deployed: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Container for the parameters to the <code><a>DescribeSuggester</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular suggesters, specify the names of the suggesters you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  ),
)

export type DescribeSuggestersRequest = v.InferOutput<typeof DescribeSuggestersRequestSchema>

export const IndexDocumentsRequestSchema = v.pipe(
  v.object({ DomainName: DomainNameSchema }),
  v.description(
    'Container for the parameters to the <code><a>IndexDocuments</a></code> operation. Specifies the name of the domain you want to re-index.',
  ),
)

export type IndexDocumentsRequest = v.InferOutput<typeof IndexDocumentsRequestSchema>

export const UpdateAvailabilityOptionsRequestSchema = v.pipe(
  v.object({
    DomainName: DomainNameSchema,
    MultiAZ: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'You expand an existing search domain to a second Availability Zone by setting the Multi-AZ option to true. Similarly, you can turn off the Multi-AZ option to downgrade the domain to a single Availability Zone by setting the Multi-AZ option to <code>false</code>. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>UpdateAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to update and the Multi-AZ availability option.',
  ),
)

export type UpdateAvailabilityOptionsRequest = v.InferOutput<
  typeof UpdateAvailabilityOptionsRequestSchema
>

export const UpdateDomainEndpointOptionsRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('A string that represents the name of a domain.')),
    ]),
    DomainEndpointOptions: v.intersect([
      DomainEndpointOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether to require that all requests to the domain arrive over HTTPS. We recommend Policy-Min-TLS-1-2-2019-07 for TLSSecurityPolicy. For compatibility with older clients, the default is Policy-Min-TLS-1-0-2019-07. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>UpdateDomainEndpointOptions</a></code> operation. Specifies the name of the domain you want to update and the domain endpoint options.',
  ),
)

export type UpdateDomainEndpointOptionsRequest = v.InferOutput<
  typeof UpdateDomainEndpointOptionsRequestSchema
>

export const UpdateScalingParametersRequestSchema = v.pipe(
  v.object({ DomainName: DomainNameSchema, ScalingParameters: ScalingParametersSchema }),
  v.description(
    'Container for the parameters to the <code><a>UpdateScalingParameters</a></code> operation. Specifies the name of the domain you want to update and the scaling parameters you want to configure.',
  ),
)

export type UpdateScalingParametersRequest = v.InferOutput<
  typeof UpdateScalingParametersRequestSchema
>

export const UpdateServiceAccessPoliciesRequestSchema = v.pipe(
  v.object({
    DomainName: DomainNameSchema,
    AccessPolicies: v.intersect([
      PolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The access rules you want to configure. These rules replace any existing rules. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>UpdateServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to update and the access rules you want to configure.',
  ),
)

export type UpdateServiceAccessPoliciesRequest = v.InferOutput<
  typeof UpdateServiceAccessPoliciesRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionBuildSuggestersHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    Action: v.literal('BuildSuggesters'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionBuildSuggestersHandler = defineHandler({
  query: v.object({ Action: v.literal('BuildSuggesters'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateDomainHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    Action: v.literal('CreateDomain'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateDomainHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateDomain'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDefineAnalysisSchemeHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    AnalysisScheme: v.pipe(
      v.object({
        AnalysisSchemeName: StandardNameSchema,
        AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
        AnalysisOptions: v.optional(AnalysisOptionsSchema),
      }),
      v.description(
        'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
      ),
    ),
    Action: v.literal('DefineAnalysisScheme'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDefineAnalysisSchemeHandler = defineHandler({
  query: v.object({ Action: v.literal('DefineAnalysisScheme'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDefineExpressionHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    Expression: v.pipe(
      v.object({ ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema }),
      v.description(
        'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
      ),
    ),
    Action: v.literal('DefineExpression'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDefineExpressionHandler = defineHandler({
  query: v.object({ Action: v.literal('DefineExpression'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDefineIndexFieldHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    IndexField: v.pipe(
      v.object({
        IndexFieldName: v.intersect([
          DynamicFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
            ),
          ),
        ]),
        IndexFieldType: IndexFieldTypeSchema,
        IntOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
                    ),
                  ),
                ]),
                SourceField: v.intersect([
                  FieldNameSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the source field to map to the field. '),
                  ),
                ]),
                FacetEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether facet information can be returned for the field.'),
                  ),
                ]),
                SearchEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the contents of the field are searchable.'),
                  ),
                ]),
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
                SortEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the field can be used to sort the search results.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for a 64-bit signed integer field. Present if <code>IndexFieldType</code> specifies the field is of type <code>int</code>. All options are enabled by default.',
            ),
          ),
        ),
        DoubleOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
                    ),
                  ),
                ]),
                SourceField: v.intersect([
                  FieldNameSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the source field to map to the field. '),
                  ),
                ]),
                FacetEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether facet information can be returned for the field.'),
                  ),
                ]),
                SearchEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the contents of the field are searchable.'),
                  ),
                ]),
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
                SortEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the field can be used to sort the search results.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for a double-precision 64-bit floating point field. Present if <code>IndexFieldType</code> specifies the field is of type <code>double</code>. All options are enabled by default.',
            ),
          ),
        ),
        LiteralOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  FieldValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document.",
                    ),
                  ),
                ]),
                SourceField: FieldNameSchema,
                FacetEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether facet information can be returned for the field.'),
                  ),
                ]),
                SearchEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the contents of the field are searchable.'),
                  ),
                ]),
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
                SortEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the field can be used to sort the search results.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for literal field. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal</code>. All options are enabled by default.',
            ),
          ),
        ),
        TextOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  FieldValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document.",
                    ),
                  ),
                ]),
                SourceField: FieldNameSchema,
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
                SortEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the field can be used to sort the search results.'),
                  ),
                ]),
                HighlightEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether highlights can be returned for the field.'),
                  ),
                ]),
                AnalysisScheme: v.intersect([
                  WordSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of an analysis scheme for a <code>text</code> field.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for text field. Present if <code>IndexFieldType</code> specifies the field is of type <code>text</code>. A <code>text</code> field is always searchable. All options are enabled by default.',
            ),
          ),
        ),
        DateOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  FieldValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document.",
                    ),
                  ),
                ]),
                SourceField: FieldNameSchema,
                FacetEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether facet information can be returned for the field.'),
                  ),
                ]),
                SearchEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the contents of the field are searchable.'),
                  ),
                ]),
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
                SortEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the field can be used to sort the search results.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for a date field. Dates and times are specified in UTC (Coordinated Universal Time) according to IETF RFC3339: yyyy-mm-ddT00:00:00Z. Present if <code>IndexFieldType</code> specifies the field is of type <code>date</code>. All options are enabled by default.',
            ),
          ),
        ),
        LatLonOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  FieldValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document.",
                    ),
                  ),
                ]),
                SourceField: FieldNameSchema,
                FacetEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether facet information can be returned for the field.'),
                  ),
                ]),
                SearchEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the contents of the field are searchable.'),
                  ),
                ]),
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
                SortEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the field can be used to sort the search results.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for a latlon field. A latlon field contains a location stored as a latitude and longitude value pair. Present if <code>IndexFieldType</code> specifies the field is of type <code>latlon</code>. All options are enabled by default.',
            ),
          ),
        ),
        IntArrayOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document.",
                    ),
                  ),
                ]),
                SourceFields: v.intersect([
                  FieldNameCommaListSchema,
                  v.pipe(v.any(), v.description('A list of source fields to map to the field. ')),
                ]),
                FacetEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether facet information can be returned for the field.'),
                  ),
                ]),
                SearchEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the contents of the field are searchable.'),
                  ),
                ]),
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for a field that contains an array of 64-bit signed integers. Present if <code>IndexFieldType</code> specifies the field is of type <code>int-array</code>. All options are enabled by default.',
            ),
          ),
        ),
        DoubleArrayOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document.",
                    ),
                  ),
                ]),
                SourceFields: v.intersect([
                  FieldNameCommaListSchema,
                  v.pipe(v.any(), v.description('A list of source fields to map to the field. ')),
                ]),
                FacetEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether facet information can be returned for the field.'),
                  ),
                ]),
                SearchEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the contents of the field are searchable.'),
                  ),
                ]),
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for a field that contains an array of double-precision 64-bit floating point values. Present if <code>IndexFieldType</code> specifies the field is of type <code>double-array</code>. All options are enabled by default.',
            ),
          ),
        ),
        LiteralArrayOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  FieldValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document.",
                    ),
                  ),
                ]),
                SourceFields: v.intersect([
                  FieldNameCommaListSchema,
                  v.pipe(v.any(), v.description('A list of source fields to map to the field. ')),
                ]),
                FacetEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether facet information can be returned for the field.'),
                  ),
                ]),
                SearchEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the contents of the field are searchable.'),
                  ),
                ]),
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for a field that contains an array of literal strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal-array</code>. All options are enabled by default.',
            ),
          ),
        ),
        TextArrayOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  FieldValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document.",
                    ),
                  ),
                ]),
                SourceFields: v.intersect([
                  FieldNameCommaListSchema,
                  v.pipe(v.any(), v.description('A list of source fields to map to the field. ')),
                ]),
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
                HighlightEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether highlights can be returned for the field.'),
                  ),
                ]),
                AnalysisScheme: v.intersect([
                  WordSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of an analysis scheme for a <code>text-array</code> field.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for a field that contains an array of text strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>text-array</code>. A <code>text-array</code> field is always searchable. All options are enabled by default.',
            ),
          ),
        ),
        DateArrayOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DefaultValue: v.intersect([
                  FieldValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A value to use for the field if the field isn't specified for a document.",
                    ),
                  ),
                ]),
                SourceFields: v.intersect([
                  FieldNameCommaListSchema,
                  v.pipe(v.any(), v.description('A list of source fields to map to the field. ')),
                ]),
                FacetEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether facet information can be returned for the field.'),
                  ),
                ]),
                SearchEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Whether the contents of the field are searchable.'),
                  ),
                ]),
                ReturnEnabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether the contents of the field can be returned in the search results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for a field that contains an array of dates. Present if <code>IndexFieldType</code> specifies the field is of type <code>date-array</code>. All options are enabled by default.',
            ),
          ),
        ),
      }),
      v.description(
        'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
      ),
    ),
    Action: v.literal('DefineIndexField'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDefineIndexFieldHandler = defineHandler({
  query: v.object({ Action: v.literal('DefineIndexField'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDefineSuggesterHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    Suggester: v.pipe(
      v.object({
        SuggesterName: StandardNameSchema,
        DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
      }),
      v.description(
        'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
      ),
    ),
    Action: v.literal('DefineSuggester'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDefineSuggesterHandler = defineHandler({
  query: v.object({ Action: v.literal('DefineSuggester'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteAnalysisSchemeHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    AnalysisSchemeName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9_]*/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
      ),
    ),
    Action: v.literal('DeleteAnalysisScheme'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteAnalysisSchemeHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteAnalysisScheme'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteDomainHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    Action: v.literal('DeleteDomain'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteDomainHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteDomain'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteExpressionHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    ExpressionName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9_]*/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
      ),
    ),
    Action: v.literal('DeleteExpression'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteExpressionHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteExpression'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteIndexFieldHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    IndexFieldName: v.pipe(
      v.string(),
      v.regex(/([a-z][a-z0-9_]*\*?|\*[a-z0-9_]*)/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    Action: v.literal('DeleteIndexField'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteIndexFieldHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteIndexField'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteSuggesterHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    SuggesterName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9_]*/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
      ),
    ),
    Action: v.literal('DeleteSuggester'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteSuggesterHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteSuggester'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeAnalysisSchemesHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    AnalysisSchemeNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StandardNameSchema),
      ),
    ),
    Deployed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DescribeAnalysisSchemes'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeAnalysisSchemesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeAnalysisSchemes'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeAvailabilityOptionsHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    Deployed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DescribeAvailabilityOptions'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeAvailabilityOptionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeAvailabilityOptions'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDomainEndpointOptionsHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    Deployed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DescribeDomainEndpointOptions'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDomainEndpointOptionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeDomainEndpointOptions'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDomainsHandler = defineHandler({
  query: v.object({
    DomainNames: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(DomainNameSchema),
        ),
        v.description('A list of domain names.'),
      ),
    ),
    Action: v.literal('DescribeDomains'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDomainsHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeDomains'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeExpressionsHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    ExpressionNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StandardNameSchema),
      ),
    ),
    Deployed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DescribeExpressions'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeExpressionsHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeExpressions'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeIndexFieldsHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    FieldNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DynamicFieldNameSchema),
      ),
    ),
    Deployed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DescribeIndexFields'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeIndexFieldsHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeIndexFields'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeScalingParametersHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    Action: v.literal('DescribeScalingParameters'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeScalingParametersHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeScalingParameters'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeServiceAccessPoliciesHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    Deployed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DescribeServiceAccessPolicies'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeServiceAccessPoliciesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeServiceAccessPolicies'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeSuggestersHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    SuggesterNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StandardNameSchema),
      ),
    ),
    Deployed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DescribeSuggesters'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeSuggestersHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeSuggesters'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionIndexDocumentsHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    Action: v.literal('IndexDocuments'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionIndexDocumentsHandler = defineHandler({
  query: v.object({ Action: v.literal('IndexDocuments'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListDomainNamesHandler = defineHandler({
  query: v.object({ Action: v.literal('ListDomainNames'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListDomainNamesHandler = defineHandler({
  query: v.object({ Action: v.literal('ListDomainNames'), Version: v.literal('2013-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateAvailabilityOptionsHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    MultiAZ: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    Action: v.literal('UpdateAvailabilityOptions'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateAvailabilityOptionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateAvailabilityOptions'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateDomainEndpointOptionsHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    DomainEndpointOptions: v.pipe(
      v.partial(
        v.object({
          EnforceHTTPS: v.intersect([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(v.any(), v.description('Whether the domain is HTTPS only enabled.')),
          ]),
          TLSSecurityPolicy: v.intersect([
            TLSSecurityPolicySchema,
            v.pipe(v.any(), v.description('The minimum required TLS version')),
          ]),
        }),
      ),
      v.description("The domain's endpoint options."),
    ),
    Action: v.literal('UpdateDomainEndpointOptions'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateDomainEndpointOptionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateDomainEndpointOptions'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateScalingParametersHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    ScalingParameters: v.pipe(
      v.partial(
        v.object({
          DesiredInstanceType: v.intersect([
            PartitionInstanceTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
              ),
            ),
          ]),
          DesiredReplicationCount: v.intersect([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The number of replicas you want to preconfigure for each index partition.',
              ),
            ),
          ]),
          DesiredPartitionCount: v.intersect([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'The desired instance type and desired number of replicas of each index partition.',
      ),
    ),
    Action: v.literal('UpdateScalingParameters'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateScalingParametersHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateScalingParameters'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateServiceAccessPoliciesHandler = defineHandler({
  query: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    AccessPolicies: v.pipe(
      v.string(),
      v.description(
        'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      ),
    ),
    Action: v.literal('UpdateServiceAccessPolicies'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateServiceAccessPoliciesHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateServiceAccessPolicies'),
    Version: v.literal('2013-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
