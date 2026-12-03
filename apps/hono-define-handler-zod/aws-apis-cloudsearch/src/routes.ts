import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FieldNameSchema = z
  .string()
  .regex(/[a-z][a-z0-9_]*/)
  .min(1)
  .max(64)
  .meta({
    description:
      "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
  })

export type FieldName = z.infer<typeof FieldNameSchema>

export const FieldNameListSchema = z
  .array(FieldNameSchema)
  .meta({ description: 'A list of field names.' })

export type FieldNameList = z.infer<typeof FieldNameListSchema>

export const BuildSuggestersResponseSchema = z
  .object({ FieldNames: FieldNameListSchema.exactOptional() })
  .meta({
    description:
      'The result of a <code>BuildSuggester</code> request. Contains a list of the fields used for suggestions.',
  })

export type BuildSuggestersResponse = z.infer<typeof BuildSuggestersResponseSchema>

export const BaseExceptionSchema = z.any()

export type BaseException = z.infer<typeof BaseExceptionSchema>

export const InternalExceptionSchema = z.any()

export type InternalException = z.infer<typeof InternalExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const DomainIdSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({ description: 'An internally generated unique identifier for a domain.' })

export type DomainId = z.infer<typeof DomainIdSchema>

export const DomainNameSchema = z
  .string()
  .regex(/[a-z][a-z0-9\-]+/)
  .min(3)
  .max(28)
  .meta({
    description:
      'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
  })

export type DomainName = z.infer<typeof DomainNameSchema>

export const ARNSchema = z
  .string()
  .meta({
    description:
      'The Amazon Resource Name (ARN) of the search domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
  })

export type ARN = z.infer<typeof ARNSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ServiceUrlSchema = z
  .string()
  .meta({
    description:
      'The endpoint to which service requests can be submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.cloudsearch.amazonaws.com</code>.',
  })

export type ServiceUrl = z.infer<typeof ServiceUrlSchema>

export const ServiceEndpointSchema = z
  .object({ Endpoint: ServiceUrlSchema.exactOptional() })
  .meta({ description: 'The endpoint to which service requests can be submitted.' })

export type ServiceEndpoint = z.infer<typeof ServiceEndpointSchema>

export const SearchInstanceTypeSchema = z
  .string()
  .meta({
    description:
      'The instance type (such as <code>search.m1.small</code>) that is being used to process search requests.',
  })

export type SearchInstanceType = z.infer<typeof SearchInstanceTypeSchema>

export const PartitionCountSchema = z
  .int()
  .min(1)
  .meta({ description: "The number of partitions used to hold the domain's index." })

export type PartitionCount = z.infer<typeof PartitionCountSchema>

export const InstanceCountSchema = z.int().min(1)

export type InstanceCount = z.infer<typeof InstanceCountSchema>

export const MaximumReplicationCountSchema = z.int().min(1)

export type MaximumReplicationCount = z.infer<typeof MaximumReplicationCountSchema>

export const MaximumPartitionCountSchema = z.int().min(1)

export type MaximumPartitionCount = z.infer<typeof MaximumPartitionCountSchema>

export const LimitsSchema = z.object({
  MaximumReplicationCount: MaximumReplicationCountSchema,
  MaximumPartitionCount: MaximumPartitionCountSchema,
})

export type Limits = z.infer<typeof LimitsSchema>

export const DomainStatusSchema = z
  .object({
    DomainId: DomainIdSchema,
    DomainName: DomainNameSchema,
    ARN: ARNSchema.exactOptional(),
    Created: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if the search domain is created. It can take several minutes to initialize a domain when <a>CreateDomain</a> is called. Newly created search domains are returned from <a>DescribeDomains</a> with a false value for Created until domain creation is complete.',
          }),
      )
      .exactOptional(),
    Deleted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if the search domain has been deleted. The system must clean up resources dedicated to the search domain when <a>DeleteDomain</a> is called. Newly deleted search domains are returned from <a>DescribeDomains</a> with a true value for IsDeleted for several minutes until resource cleanup is complete.',
          }),
      )
      .exactOptional(),
    DocService: z
      .intersection(
        ServiceEndpointSchema,
        z
          .any()
          .meta({ description: 'The service endpoint for updating documents in a search domain.' }),
      )
      .exactOptional(),
    SearchService: z
      .intersection(
        ServiceEndpointSchema,
        z
          .any()
          .meta({
            description: 'The service endpoint for requesting search results from a search domain.',
          }),
      )
      .exactOptional(),
    RequiresIndexDocuments: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'True if <a>IndexDocuments</a> needs to be called to activate the current domain configuration.',
        }),
    ),
    Processing: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if processing is being done to activate the current domain configuration.',
          }),
      )
      .exactOptional(),
    SearchInstanceType: z
      .intersection(
        SearchInstanceTypeSchema,
        z
          .any()
          .meta({
            description: 'The instance type that is being used to process search requests.',
          }),
      )
      .exactOptional(),
    SearchPartitionCount: z
      .intersection(
        PartitionCountSchema,
        z
          .any()
          .meta({
            description: 'The number of partitions across which the search index is spread.',
          }),
      )
      .exactOptional(),
    SearchInstanceCount: z
      .intersection(
        InstanceCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of search instances that are available to process search requests.',
          }),
      )
      .exactOptional(),
    Limits: LimitsSchema.exactOptional(),
  })
  .meta({ description: 'The current status of the search domain.' })

export type DomainStatus = z.infer<typeof DomainStatusSchema>

export const CreateDomainResponseSchema = z
  .object({ DomainStatus: DomainStatusSchema.exactOptional() })
  .meta({
    description:
      'The result of a <code>CreateDomainRequest</code>. Contains the status of a newly created domain.',
  })

export type CreateDomainResponse = z.infer<typeof CreateDomainResponseSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const StandardNameSchema = z
  .string()
  .regex(/[a-z][a-z0-9_]*/)
  .min(1)
  .max(64)
  .meta({
    description:
      'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
  })

export type StandardName = z.infer<typeof StandardNameSchema>

export const AnalysisSchemeLanguageSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'An <a href="http://tools.ietf.org/html/rfc4646" target="_blank">IETF RFC 4646</a> language code or <code>mul</code> for multiple languages.',
  })

export type AnalysisSchemeLanguage = z.infer<typeof AnalysisSchemeLanguageSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const AlgorithmicStemmingSchema = z.enum(['none', 'minimal', 'light', 'full'])

export type AlgorithmicStemming = z.infer<typeof AlgorithmicStemmingSchema>

export const AnalysisOptionsSchema = z
  .object({
    Synonyms: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A JSON object that defines synonym groups and aliases. A synonym group is an array of arrays, where each sub-array is a group of terms where each term in the group is considered a synonym of every other term in the group. The aliases value is an object that contains a collection of string:value pairs where the string specifies a term and the array of values specifies each of the aliases for that term. An alias is considered a synonym of the specified term, but the term is not considered a synonym of the alias. For more information about specifying synonyms, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html#synonyms">Synonyms</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Stopwords: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A JSON array of terms to ignore during indexing and searching. For example, <code>["a", "an", "the", "of"]</code>. The stopwords dictionary must explicitly list each word you want to ignore. Wildcards and regular expressions are not supported. ',
          }),
      )
      .exactOptional(),
    StemmingDictionary: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A JSON object that contains a collection of string:value pairs that each map a term to its stem. For example, <code>{"term1": "stem1", "term2": "stem2", "term3": "stem3"}</code>. The stemming dictionary is applied in addition to any algorithmic stemming. This enables you to override the results of the algorithmic stemming to correct specific cases of overstemming or understemming. The maximum size of a stemming dictionary is 500 KB.',
          }),
      )
      .exactOptional(),
    JapaneseTokenizationDictionary: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A JSON array that contains a collection of terms, tokens, readings and part of speech for Japanese Tokenizaiton. The Japanese tokenization dictionary enables you to override the default tokenization for selected terms. This is only valid for Japanese language fields.',
          }),
      )
      .exactOptional(),
    AlgorithmicStemming: z
      .intersection(
        AlgorithmicStemmingSchema,
        z
          .any()
          .meta({
            description:
              'The level of algorithmic stemming to perform: <code>none</code>, <code>minimal</code>, <code>light</code>, or <code>full</code>. The available levels vary depending on the language. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/text-processing.html#text-processing-settings" target="_blank">Language Specific Text Processing Settings</a> in the <i>Amazon CloudSearch Developer Guide</i> ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Synonyms, stopwords, and stemming options for an analysis scheme. Includes tokenization dictionary for Japanese.',
  })

export type AnalysisOptions = z.infer<typeof AnalysisOptionsSchema>

export const AnalysisSchemeSchema = z
  .object({
    AnalysisSchemeName: StandardNameSchema,
    AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
    AnalysisOptions: AnalysisOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
  })

export type AnalysisScheme = z.infer<typeof AnalysisSchemeSchema>

export const UpdateTimestampSchema = z.iso.datetime({ offset: true })

export type UpdateTimestamp = z.infer<typeof UpdateTimestampSchema>

export const UIntValueSchema = z.int().min(0)

export type UIntValue = z.infer<typeof UIntValueSchema>

export const OptionStateSchema = z
  .enum(['RequiresIndexDocuments', 'Processing', 'Active', 'FailedToValidate'])
  .meta({
    description:
      "<p>The state of processing a change to an option. One of:</p> <ul> <li>RequiresIndexDocuments: The option's latest value will not be deployed until <a>IndexDocuments</a> has been called and indexing is complete.</li> <li>Processing: The option's latest value is in the process of being activated.</li> <li>Active: The option's latest value is fully deployed. </li> <li>FailedToValidate: The option value is not compatible with the domain's data and cannot be used to index the data. You must either modify the option value or update or remove the incompatible documents.</li> </ul>",
  })

export type OptionState = z.infer<typeof OptionStateSchema>

export const OptionStatusSchema = z
  .object({
    CreationDate: z.intersection(
      UpdateTimestampSchema,
      z.any().meta({ description: 'A timestamp for when this option was created.' }),
    ),
    UpdateDate: z.intersection(
      UpdateTimestampSchema,
      z.any().meta({ description: 'A timestamp for when this option was last updated.' }),
    ),
    UpdateVersion: z
      .intersection(
        UIntValueSchema,
        z
          .any()
          .meta({
            description: 'A unique integer that indicates when this option was last updated.',
          }),
      )
      .exactOptional(),
    State: z.intersection(
      OptionStateSchema,
      z
        .any()
        .meta({
          description:
            "<p>The state of processing a change to an option. Possible values:</p><ul> <li><code>RequiresIndexDocuments</code>: the option's latest value will not be deployed until <a>IndexDocuments</a> has been called and indexing is complete.</li> <li><code>Processing</code>: the option's latest value is in the process of being activated. </li> <li><code>Active</code>: the option's latest value is completely deployed.</li> <li><code>FailedToValidate</code>: the option value is not compatible with the domain's data and cannot be used to index the data. You must either modify the option value or update or remove the incompatible documents.</li> </ul>",
        }),
    ),
    PendingDeletion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates that the option will be deleted once processing is complete.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of domain configuration option.' })

export type OptionStatus = z.infer<typeof OptionStatusSchema>

export const AnalysisSchemeStatusSchema = z
  .object({ Options: AnalysisSchemeSchema, Status: OptionStatusSchema })
  .meta({ description: 'The status and configuration of an <code>AnalysisScheme</code>.' })

export type AnalysisSchemeStatus = z.infer<typeof AnalysisSchemeStatusSchema>

export const DefineAnalysisSchemeResponseSchema = z
  .object({ AnalysisScheme: AnalysisSchemeStatusSchema })
  .meta({
    description:
      'The result of a <code><a>DefineAnalysisScheme</a></code> request. Contains the status of the newly-configured analysis scheme.',
  })

export type DefineAnalysisSchemeResponse = z.infer<typeof DefineAnalysisSchemeResponseSchema>

export const InvalidTypeExceptionSchema = z.any()

export type InvalidTypeException = z.infer<typeof InvalidTypeExceptionSchema>

export const ExpressionValueSchema = z
  .string()
  .min(1)
  .max(10240)
  .meta({
    description:
      'The expression to evaluate for sorting while processing a search request. The <code>Expression</code> syntax is based on JavaScript expressions. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
  })

export type ExpressionValue = z.infer<typeof ExpressionValueSchema>

export const ExpressionSchema = z
  .object({ ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema })
  .meta({
    description:
      'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
  })

export type Expression = z.infer<typeof ExpressionSchema>

export const ExpressionStatusSchema = z
  .object({
    Options: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The expression that is evaluated for sorting while processing a search request.',
        }),
    ),
    Status: OptionStatusSchema,
  })
  .meta({ description: 'The value of an <code>Expression</code> and its current status.' })

export type ExpressionStatus = z.infer<typeof ExpressionStatusSchema>

export const DefineExpressionResponseSchema = z
  .object({ Expression: ExpressionStatusSchema })
  .meta({
    description:
      'The result of a <code>DefineExpression</code> request. Contains the status of the newly-configured expression.',
  })

export type DefineExpressionResponse = z.infer<typeof DefineExpressionResponseSchema>

export const DynamicFieldNameSchema = z
  .string()
  .regex(/([a-z][a-z0-9_]*\*?|\*[a-z0-9_]*)/)
  .min(1)
  .max(64)

export type DynamicFieldName = z.infer<typeof DynamicFieldNameSchema>

export const IndexFieldTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The type of field. The valid options for a field depend on the field type. For more information about the supported field types, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
  })

export type IndexFieldType = z.infer<typeof IndexFieldTypeSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const IntOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
          }),
      )
      .exactOptional(),
    SourceField: z
      .intersection(
        FieldNameSchema,
        z.any().meta({ description: 'The name of the source field to map to the field. ' }),
      )
      .exactOptional(),
    FacetEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether facet information can be returned for the field.' }),
      )
      .exactOptional(),
    SearchEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
      )
      .exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
    SortEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the field can be used to sort the search results.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for a 64-bit signed integer field. Present if <code>IndexFieldType</code> specifies the field is of type <code>int</code>. All options are enabled by default.',
  })

export type IntOptions = z.infer<typeof IntOptionsSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const DoubleOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
          }),
      )
      .exactOptional(),
    SourceField: z
      .intersection(
        FieldNameSchema,
        z.any().meta({ description: 'The name of the source field to map to the field. ' }),
      )
      .exactOptional(),
    FacetEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether facet information can be returned for the field.' }),
      )
      .exactOptional(),
    SearchEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
      )
      .exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
    SortEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the field can be used to sort the search results.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for a double-precision 64-bit floating point field. Present if <code>IndexFieldType</code> specifies the field is of type <code>double</code>. All options are enabled by default.',
  })

export type DoubleOptions = z.infer<typeof DoubleOptionsSchema>

export const FieldValueSchema = z
  .string()
  .min(0)
  .max(1024)
  .meta({ description: 'The value of a field attribute.' })

export type FieldValue = z.infer<typeof FieldValueSchema>

export const LiteralOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        FieldValueSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document.",
          }),
      )
      .exactOptional(),
    SourceField: FieldNameSchema.exactOptional(),
    FacetEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether facet information can be returned for the field.' }),
      )
      .exactOptional(),
    SearchEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
      )
      .exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
    SortEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the field can be used to sort the search results.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for literal field. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal</code>. All options are enabled by default.',
  })

export type LiteralOptions = z.infer<typeof LiteralOptionsSchema>

export const WordSchema = z.string().regex(/[\S]+/)

export type Word = z.infer<typeof WordSchema>

export const TextOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        FieldValueSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document.",
          }),
      )
      .exactOptional(),
    SourceField: FieldNameSchema.exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
    SortEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the field can be used to sort the search results.' }),
      )
      .exactOptional(),
    HighlightEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether highlights can be returned for the field.' }),
      )
      .exactOptional(),
    AnalysisScheme: z
      .intersection(
        WordSchema,
        z
          .any()
          .meta({ description: 'The name of an analysis scheme for a <code>text</code> field.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for text field. Present if <code>IndexFieldType</code> specifies the field is of type <code>text</code>. A <code>text</code> field is always searchable. All options are enabled by default.',
  })

export type TextOptions = z.infer<typeof TextOptionsSchema>

export const DateOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        FieldValueSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document.",
          }),
      )
      .exactOptional(),
    SourceField: FieldNameSchema.exactOptional(),
    FacetEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether facet information can be returned for the field.' }),
      )
      .exactOptional(),
    SearchEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
      )
      .exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
    SortEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the field can be used to sort the search results.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for a date field. Dates and times are specified in UTC (Coordinated Universal Time) according to IETF RFC3339: yyyy-mm-ddT00:00:00Z. Present if <code>IndexFieldType</code> specifies the field is of type <code>date</code>. All options are enabled by default.',
  })

export type DateOptions = z.infer<typeof DateOptionsSchema>

export const LatLonOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        FieldValueSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document.",
          }),
      )
      .exactOptional(),
    SourceField: FieldNameSchema.exactOptional(),
    FacetEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether facet information can be returned for the field.' }),
      )
      .exactOptional(),
    SearchEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
      )
      .exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
    SortEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the field can be used to sort the search results.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for a latlon field. A latlon field contains a location stored as a latitude and longitude value pair. Present if <code>IndexFieldType</code> specifies the field is of type <code>latlon</code>. All options are enabled by default.',
  })

export type LatLonOptions = z.infer<typeof LatLonOptionsSchema>

export const FieldNameCommaListSchema = z
  .string()
  .regex(/\s*[a-z*][a-z0-9_]*\*?\s*(,\s*[a-z*][a-z0-9_]*\*?\s*)*/)

export type FieldNameCommaList = z.infer<typeof FieldNameCommaListSchema>

export const IntArrayOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document.",
          }),
      )
      .exactOptional(),
    SourceFields: z
      .intersection(
        FieldNameCommaListSchema,
        z.any().meta({ description: 'A list of source fields to map to the field. ' }),
      )
      .exactOptional(),
    FacetEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether facet information can be returned for the field.' }),
      )
      .exactOptional(),
    SearchEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
      )
      .exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for a field that contains an array of 64-bit signed integers. Present if <code>IndexFieldType</code> specifies the field is of type <code>int-array</code>. All options are enabled by default.',
  })

export type IntArrayOptions = z.infer<typeof IntArrayOptionsSchema>

export const DoubleArrayOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document.",
          }),
      )
      .exactOptional(),
    SourceFields: z
      .intersection(
        FieldNameCommaListSchema,
        z.any().meta({ description: 'A list of source fields to map to the field. ' }),
      )
      .exactOptional(),
    FacetEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether facet information can be returned for the field.' }),
      )
      .exactOptional(),
    SearchEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
      )
      .exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for a field that contains an array of double-precision 64-bit floating point values. Present if <code>IndexFieldType</code> specifies the field is of type <code>double-array</code>. All options are enabled by default.',
  })

export type DoubleArrayOptions = z.infer<typeof DoubleArrayOptionsSchema>

export const LiteralArrayOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        FieldValueSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document.",
          }),
      )
      .exactOptional(),
    SourceFields: z
      .intersection(
        FieldNameCommaListSchema,
        z.any().meta({ description: 'A list of source fields to map to the field. ' }),
      )
      .exactOptional(),
    FacetEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether facet information can be returned for the field.' }),
      )
      .exactOptional(),
    SearchEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
      )
      .exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for a field that contains an array of literal strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal-array</code>. All options are enabled by default.',
  })

export type LiteralArrayOptions = z.infer<typeof LiteralArrayOptionsSchema>

export const TextArrayOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        FieldValueSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document.",
          }),
      )
      .exactOptional(),
    SourceFields: z
      .intersection(
        FieldNameCommaListSchema,
        z.any().meta({ description: 'A list of source fields to map to the field. ' }),
      )
      .exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
    HighlightEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether highlights can be returned for the field.' }),
      )
      .exactOptional(),
    AnalysisScheme: z
      .intersection(
        WordSchema,
        z
          .any()
          .meta({
            description: 'The name of an analysis scheme for a <code>text-array</code> field.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for a field that contains an array of text strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>text-array</code>. A <code>text-array</code> field is always searchable. All options are enabled by default.',
  })

export type TextArrayOptions = z.infer<typeof TextArrayOptionsSchema>

export const DateArrayOptionsSchema = z
  .object({
    DefaultValue: z
      .intersection(
        FieldValueSchema,
        z
          .any()
          .meta({
            description:
              "A value to use for the field if the field isn't specified for a document.",
          }),
      )
      .exactOptional(),
    SourceFields: z
      .intersection(
        FieldNameCommaListSchema,
        z.any().meta({ description: 'A list of source fields to map to the field. ' }),
      )
      .exactOptional(),
    FacetEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether facet information can be returned for the field.' }),
      )
      .exactOptional(),
    SearchEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
      )
      .exactOptional(),
    ReturnEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the contents of the field can be returned in the search results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options for a field that contains an array of dates. Present if <code>IndexFieldType</code> specifies the field is of type <code>date-array</code>. All options are enabled by default.',
  })

export type DateArrayOptions = z.infer<typeof DateArrayOptionsSchema>

export const IndexFieldSchema = z
  .object({
    IndexFieldName: z.intersection(
      DynamicFieldNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
        }),
    ),
    IndexFieldType: IndexFieldTypeSchema,
    IntOptions: IntOptionsSchema.exactOptional(),
    DoubleOptions: DoubleOptionsSchema.exactOptional(),
    LiteralOptions: LiteralOptionsSchema.exactOptional(),
    TextOptions: TextOptionsSchema.exactOptional(),
    DateOptions: DateOptionsSchema.exactOptional(),
    LatLonOptions: LatLonOptionsSchema.exactOptional(),
    IntArrayOptions: IntArrayOptionsSchema.exactOptional(),
    DoubleArrayOptions: DoubleArrayOptionsSchema.exactOptional(),
    LiteralArrayOptions: LiteralArrayOptionsSchema.exactOptional(),
    TextArrayOptions: TextArrayOptionsSchema.exactOptional(),
    DateArrayOptions: DateArrayOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
  })

export type IndexField = z.infer<typeof IndexFieldSchema>

export const IndexFieldStatusSchema = z
  .object({ Options: IndexFieldSchema, Status: OptionStatusSchema })
  .meta({ description: 'The value of an <code>IndexField</code> and its current status.' })

export type IndexFieldStatus = z.infer<typeof IndexFieldStatusSchema>

export const DefineIndexFieldResponseSchema = z
  .object({ IndexField: IndexFieldStatusSchema })
  .meta({
    description:
      'The result of a <code><a>DefineIndexField</a></code> request. Contains the status of the newly-configured index field.',
  })

export type DefineIndexFieldResponse = z.infer<typeof DefineIndexFieldResponseSchema>

export const SuggesterFuzzyMatchingSchema = z.enum(['none', 'low', 'high'])

export type SuggesterFuzzyMatching = z.infer<typeof SuggesterFuzzyMatchingSchema>

export const DocumentSuggesterOptionsSchema = z
  .object({
    SourceField: z.intersection(
      FieldNameSchema,
      z
        .any()
        .meta({ description: 'The name of the index field you want to use for suggestions. ' }),
    ),
    FuzzyMatching: z
      .intersection(
        SuggesterFuzzyMatchingSchema,
        z
          .any()
          .meta({
            description:
              'The level of fuzziness allowed when suggesting matches for a string: <code>none</code>, <code>low</code>, or <code>high</code>. With none, the specified string is treated as an exact prefix. With low, suggestions must differ from the specified string by no more than one character. With high, suggestions can differ by up to two characters. The default is none. ',
          }),
      )
      .exactOptional(),
    SortExpression: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "An expression that computes a score for each suggestion to control how they are sorted. The scores are rounded to the nearest integer, with a floor of 0 and a ceiling of 2^31-1. A document's relevance score is not computed for suggestions, so sort expressions cannot reference the <code>_score</code> value. To sort suggestions using a numeric field or existing expression, simply specify the name of the field or expression. If no expression is configured for the suggester, the suggestions are sorted with the closest matches listed first.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Options for a search suggester.' })

export type DocumentSuggesterOptions = z.infer<typeof DocumentSuggesterOptionsSchema>

export const SuggesterSchema = z
  .object({
    SuggesterName: StandardNameSchema,
    DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
  })
  .meta({
    description:
      'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
  })

export type Suggester = z.infer<typeof SuggesterSchema>

export const SuggesterStatusSchema = z
  .object({ Options: SuggesterSchema, Status: OptionStatusSchema })
  .meta({ description: 'The value of a <code>Suggester</code> and its current status.' })

export type SuggesterStatus = z.infer<typeof SuggesterStatusSchema>

export const DefineSuggesterResponseSchema = z
  .object({ Suggester: SuggesterStatusSchema })
  .meta({
    description:
      'The result of a <code>DefineSuggester</code> request. Contains the status of the newly-configured suggester.',
  })

export type DefineSuggesterResponse = z.infer<typeof DefineSuggesterResponseSchema>

export const DeleteAnalysisSchemeResponseSchema = z
  .object({
    AnalysisScheme: z.intersection(
      AnalysisSchemeStatusSchema,
      z.any().meta({ description: 'The status of the analysis scheme being deleted.' }),
    ),
  })
  .meta({
    description:
      'The result of a <code>DeleteAnalysisScheme</code> request. Contains the status of the deleted analysis scheme.',
  })

export type DeleteAnalysisSchemeResponse = z.infer<typeof DeleteAnalysisSchemeResponseSchema>

export const DeleteDomainResponseSchema = z
  .object({ DomainStatus: DomainStatusSchema.exactOptional() })
  .meta({
    description:
      'The result of a <code>DeleteDomain</code> request. Contains the status of a newly deleted domain, or no status if the domain has already been completely deleted.',
  })

export type DeleteDomainResponse = z.infer<typeof DeleteDomainResponseSchema>

export const DeleteExpressionResponseSchema = z
  .object({
    Expression: z.intersection(
      ExpressionStatusSchema,
      z.any().meta({ description: 'The status of the expression being deleted.' }),
    ),
  })
  .meta({
    description:
      'The result of a <code><a>DeleteExpression</a></code> request. Specifies the expression being deleted.',
  })

export type DeleteExpressionResponse = z.infer<typeof DeleteExpressionResponseSchema>

export const DeleteIndexFieldResponseSchema = z
  .object({
    IndexField: z.intersection(
      IndexFieldStatusSchema,
      z.any().meta({ description: 'The status of the index field being deleted.' }),
    ),
  })
  .meta({ description: 'The result of a <code><a>DeleteIndexField</a></code> request.' })

export type DeleteIndexFieldResponse = z.infer<typeof DeleteIndexFieldResponseSchema>

export const DeleteSuggesterResponseSchema = z
  .object({
    Suggester: z.intersection(
      SuggesterStatusSchema,
      z.any().meta({ description: 'The status of the suggester being deleted.' }),
    ),
  })
  .meta({
    description:
      'The result of a <code>DeleteSuggester</code> request. Contains the status of the deleted suggester.',
  })

export type DeleteSuggesterResponse = z.infer<typeof DeleteSuggesterResponseSchema>

export const AnalysisSchemeStatusListSchema = z
  .array(AnalysisSchemeStatusSchema)
  .meta({ description: 'A list of the analysis schemes configured for a domain.' })

export type AnalysisSchemeStatusList = z.infer<typeof AnalysisSchemeStatusListSchema>

export const DescribeAnalysisSchemesResponseSchema = z
  .object({
    AnalysisSchemes: z.intersection(
      AnalysisSchemeStatusListSchema,
      z.any().meta({ description: 'The analysis scheme descriptions.' }),
    ),
  })
  .meta({
    description:
      'The result of a <code>DescribeAnalysisSchemes</code> request. Contains the analysis schemes configured for the domain specified in the request.',
  })

export type DescribeAnalysisSchemesResponse = z.infer<typeof DescribeAnalysisSchemesResponseSchema>

export const MultiAZSchema = z.boolean()

export type MultiAZ = z.infer<typeof MultiAZSchema>

export const AvailabilityOptionsStatusSchema = z
  .object({
    Options: z.intersection(
      MultiAZSchema,
      z.any().meta({ description: 'The availability options configured for the domain.' }),
    ),
    Status: OptionStatusSchema,
  })
  .meta({ description: "The status and configuration of the domain's availability options." })

export type AvailabilityOptionsStatus = z.infer<typeof AvailabilityOptionsStatusSchema>

export const DescribeAvailabilityOptionsResponseSchema = z
  .object({
    AvailabilityOptions: z
      .intersection(
        AvailabilityOptionsStatusSchema,
        z
          .any()
          .meta({
            description:
              'The availability options configured for the domain. Indicates whether Multi-AZ is enabled for the domain. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>DescribeAvailabilityOptions</code> request. Indicates whether or not the Multi-AZ option is enabled for the domain specified in the request. ',
  })

export type DescribeAvailabilityOptionsResponse = z.infer<
  typeof DescribeAvailabilityOptionsResponseSchema
>

export const DisabledOperationExceptionSchema = z.any()

export type DisabledOperationException = z.infer<typeof DisabledOperationExceptionSchema>

export const TLSSecurityPolicySchema = z
  .enum(['Policy-Min-TLS-1-0-2019-07', 'Policy-Min-TLS-1-2-2019-07'])
  .meta({ description: 'The minimum required TLS version.' })

export type TLSSecurityPolicy = z.infer<typeof TLSSecurityPolicySchema>

export const DomainEndpointOptionsSchema = z
  .object({
    EnforceHTTPS: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the domain is HTTPS only enabled.' }),
      )
      .exactOptional(),
    TLSSecurityPolicy: z
      .intersection(
        TLSSecurityPolicySchema,
        z.any().meta({ description: 'The minimum required TLS version' }),
      )
      .exactOptional(),
  })
  .meta({ description: "The domain's endpoint options." })

export type DomainEndpointOptions = z.infer<typeof DomainEndpointOptionsSchema>

export const DomainEndpointOptionsStatusSchema = z
  .object({
    Options: z.intersection(
      DomainEndpointOptionsSchema,
      z.any().meta({ description: 'The domain endpoint options configured for the domain.' }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z.any().meta({ description: 'The status of the configured domain endpoint options.' }),
    ),
  })
  .meta({ description: "The configuration and status of the domain's endpoint options." })

export type DomainEndpointOptionsStatus = z.infer<typeof DomainEndpointOptionsStatusSchema>

export const DescribeDomainEndpointOptionsResponseSchema = z
  .object({
    DomainEndpointOptions: z
      .intersection(
        DomainEndpointOptionsStatusSchema,
        z
          .any()
          .meta({
            description: "The status and configuration of a search domain's endpoint options.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The result of a <code>DescribeDomainEndpointOptions</code> request. Contains the status and configuration of a search domain's endpoint options. ",
  })

export type DescribeDomainEndpointOptionsResponse = z.infer<
  typeof DescribeDomainEndpointOptionsResponseSchema
>

export const DomainStatusListSchema = z
  .array(DomainStatusSchema)
  .meta({ description: 'A list that contains the status of each requested domain.' })

export type DomainStatusList = z.infer<typeof DomainStatusListSchema>

export const DescribeDomainsResponseSchema = z
  .object({ DomainStatusList: DomainStatusListSchema })
  .meta({
    description:
      'The result of a <code>DescribeDomains</code> request. Contains the status of the domains specified in the request or all domains owned by the account.',
  })

export type DescribeDomainsResponse = z.infer<typeof DescribeDomainsResponseSchema>

export const ExpressionStatusListSchema = z
  .array(ExpressionStatusSchema)
  .meta({ description: 'Contains the status of multiple expressions.' })

export type ExpressionStatusList = z.infer<typeof ExpressionStatusListSchema>

export const DescribeExpressionsResponseSchema = z
  .object({
    Expressions: z.intersection(
      ExpressionStatusListSchema,
      z.any().meta({ description: 'The expressions configured for the domain.' }),
    ),
  })
  .meta({
    description:
      'The result of a <code>DescribeExpressions</code> request. Contains the expressions configured for the domain specified in the request.',
  })

export type DescribeExpressionsResponse = z.infer<typeof DescribeExpressionsResponseSchema>

export const IndexFieldStatusListSchema = z
  .array(IndexFieldStatusSchema)
  .meta({ description: 'Contains the status of multiple index fields.' })

export type IndexFieldStatusList = z.infer<typeof IndexFieldStatusListSchema>

export const DescribeIndexFieldsResponseSchema = z
  .object({
    IndexFields: z.intersection(
      IndexFieldStatusListSchema,
      z.any().meta({ description: 'The index fields configured for the domain.' }),
    ),
  })
  .meta({
    description:
      'The result of a <code>DescribeIndexFields</code> request. Contains the index fields configured for the domain specified in the request.',
  })

export type DescribeIndexFieldsResponse = z.infer<typeof DescribeIndexFieldsResponseSchema>

export const PartitionInstanceTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The instance type (such as <code>search.m1.small</code>) on which an index partition is hosted.',
  })

export type PartitionInstanceType = z.infer<typeof PartitionInstanceTypeSchema>

export const ScalingParametersSchema = z
  .object({
    DesiredInstanceType: z
      .intersection(
        PartitionInstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
          }),
      )
      .exactOptional(),
    DesiredReplicationCount: z
      .intersection(
        UIntValueSchema,
        z
          .any()
          .meta({
            description:
              'The number of replicas you want to preconfigure for each index partition.',
          }),
      )
      .exactOptional(),
    DesiredPartitionCount: z
      .intersection(
        UIntValueSchema,
        z
          .any()
          .meta({
            description:
              'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The desired instance type and desired number of replicas of each index partition.',
  })

export type ScalingParameters = z.infer<typeof ScalingParametersSchema>

export const ScalingParametersStatusSchema = z
  .object({ Options: ScalingParametersSchema, Status: OptionStatusSchema })
  .meta({ description: "The status and configuration of a search domain's scaling parameters. " })

export type ScalingParametersStatus = z.infer<typeof ScalingParametersStatusSchema>

export const DescribeScalingParametersResponseSchema = z
  .object({ ScalingParameters: ScalingParametersStatusSchema })
  .meta({
    description:
      'The result of a <code>DescribeScalingParameters</code> request. Contains the scaling parameters configured for the domain specified in the request.',
  })

export type DescribeScalingParametersResponse = z.infer<
  typeof DescribeScalingParametersResponseSchema
>

export const PolicyDocumentSchema = z
  .string()
  .meta({
    description:
      'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
  })

export type PolicyDocument = z.infer<typeof PolicyDocumentSchema>

export const AccessPoliciesStatusSchema = z
  .object({ Options: PolicyDocumentSchema, Status: OptionStatusSchema })
  .meta({
    description:
      "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
  })

export type AccessPoliciesStatus = z.infer<typeof AccessPoliciesStatusSchema>

export const DescribeServiceAccessPoliciesResponseSchema = z
  .object({
    AccessPolicies: z.intersection(
      AccessPoliciesStatusSchema,
      z
        .any()
        .meta({
          description: 'The access rules configured for the domain specified in the request.',
        }),
    ),
  })
  .meta({ description: 'The result of a <code>DescribeServiceAccessPolicies</code> request.' })

export type DescribeServiceAccessPoliciesResponse = z.infer<
  typeof DescribeServiceAccessPoliciesResponseSchema
>

export const SuggesterStatusListSchema = z
  .array(SuggesterStatusSchema)
  .meta({ description: 'Contains the status of multiple suggesters.' })

export type SuggesterStatusList = z.infer<typeof SuggesterStatusListSchema>

export const DescribeSuggestersResponseSchema = z
  .object({
    Suggesters: z.intersection(
      SuggesterStatusListSchema,
      z
        .any()
        .meta({
          description: 'The suggesters configured for the domain specified in the request.',
        }),
    ),
  })
  .meta({ description: 'The result of a <code>DescribeSuggesters</code> request.' })

export type DescribeSuggestersResponse = z.infer<typeof DescribeSuggestersResponseSchema>

export const IndexDocumentsResponseSchema = z
  .object({
    FieldNames: z
      .intersection(
        FieldNameListSchema,
        z.any().meta({ description: 'The names of the fields that are currently being indexed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of an <code>IndexDocuments</code> request. Contains the status of the indexing operation, including the fields being indexed.',
  })

export type IndexDocumentsResponse = z.infer<typeof IndexDocumentsResponseSchema>

export const APIVersionSchema = z
  .string()
  .meta({
    description: 'The Amazon CloudSearch API version for a domain: 2011-02-01 or 2013-01-01.',
  })

export type APIVersion = z.infer<typeof APIVersionSchema>

export const DomainNameMapSchema = z
  .record(z.string(), APIVersionSchema)
  .meta({ description: 'A collection of domain names.' })

export type DomainNameMap = z.infer<typeof DomainNameMapSchema>

export const ListDomainNamesResponseSchema = z
  .object({
    DomainNames: z
      .intersection(
        DomainNameMapSchema,
        z.any().meta({ description: 'The names of the search domains owned by an account.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>ListDomainNames</code> request. Contains a list of the domains owned by an account.',
  })

export type ListDomainNamesResponse = z.infer<typeof ListDomainNamesResponseSchema>

export const UpdateAvailabilityOptionsResponseSchema = z
  .object({
    AvailabilityOptions: z
      .intersection(
        AvailabilityOptionsStatusSchema,
        z
          .any()
          .meta({
            description:
              'The newly-configured availability options. Indicates whether Multi-AZ is enabled for the domain. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The result of a <code>UpdateAvailabilityOptions</code> request. Contains the status of the domain's availability options. ",
  })

export type UpdateAvailabilityOptionsResponse = z.infer<
  typeof UpdateAvailabilityOptionsResponseSchema
>

export const UpdateDomainEndpointOptionsResponseSchema = z
  .object({
    DomainEndpointOptions: z
      .intersection(
        DomainEndpointOptionsStatusSchema,
        z.any().meta({ description: 'The newly-configured domain endpoint options.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The result of a <code>UpdateDomainEndpointOptions</code> request. Contains the configuration and status of the domain's endpoint options. ",
  })

export type UpdateDomainEndpointOptionsResponse = z.infer<
  typeof UpdateDomainEndpointOptionsResponseSchema
>

export const UpdateScalingParametersResponseSchema = z
  .object({ ScalingParameters: ScalingParametersStatusSchema })
  .meta({
    description:
      'The result of a <code>UpdateScalingParameters</code> request. Contains the status of the newly-configured scaling parameters.',
  })

export type UpdateScalingParametersResponse = z.infer<typeof UpdateScalingParametersResponseSchema>

export const UpdateServiceAccessPoliciesResponseSchema = z
  .object({
    AccessPolicies: z.intersection(
      AccessPoliciesStatusSchema,
      z.any().meta({ description: 'The access rules configured for the domain.' }),
    ),
  })
  .meta({
    description:
      'The result of an <code>UpdateServiceAccessPolicies</code> request. Contains the new access policies.',
  })

export type UpdateServiceAccessPoliciesResponse = z.infer<
  typeof UpdateServiceAccessPoliciesResponseSchema
>

export const BuildSuggestersRequestSchema = z
  .object({ DomainName: DomainNameSchema })
  .meta({
    description:
      'Container for the parameters to the <code><a>BuildSuggester</a></code> operation. Specifies the name of the domain you want to update.',
  })

export type BuildSuggestersRequest = z.infer<typeof BuildSuggestersRequestSchema>

export const CreateDomainRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'A name for the domain you are creating. Allowed characters are a-z (lower-case letters), 0-9, and hyphen (-). Domain names must start with a letter or number and be at least 3 and no more than 28 characters long.',
        }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>CreateDomain</a></code> operation. Specifies a name for the new search domain.',
  })

export type CreateDomainRequest = z.infer<typeof CreateDomainRequestSchema>

export const DefineAnalysisSchemeRequestSchema = z
  .object({ DomainName: DomainNameSchema, AnalysisScheme: AnalysisSchemeSchema })
  .meta({
    description:
      'Container for the parameters to the <code><a>DefineAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme configuration.',
  })

export type DefineAnalysisSchemeRequest = z.infer<typeof DefineAnalysisSchemeRequestSchema>

export const DefineExpressionRequestSchema = z
  .object({ DomainName: DomainNameSchema, Expression: ExpressionSchema })
  .meta({
    description:
      'Container for the parameters to the <code><a>DefineExpression</a></code> operation. Specifies the name of the domain you want to update and the expression you want to configure.',
  })

export type DefineExpressionRequest = z.infer<typeof DefineExpressionRequestSchema>

export const DefineIndexFieldRequestSchema = z
  .object({
    DomainName: DomainNameSchema,
    IndexField: z.intersection(
      IndexFieldSchema,
      z.any().meta({ description: 'The index field and field options you want to configure. ' }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DefineIndexField</a></code> operation. Specifies the name of the domain you want to update and the index field configuration.',
  })

export type DefineIndexFieldRequest = z.infer<typeof DefineIndexFieldRequestSchema>

export const DefineSuggesterRequestSchema = z
  .object({ DomainName: DomainNameSchema, Suggester: SuggesterSchema })
  .meta({
    description:
      'Container for the parameters to the <code><a>DefineSuggester</a></code> operation. Specifies the name of the domain you want to update and the suggester configuration.',
  })

export type DefineSuggesterRequest = z.infer<typeof DefineSuggesterRequestSchema>

export const DeleteAnalysisSchemeRequestSchema = z
  .object({
    DomainName: DomainNameSchema,
    AnalysisSchemeName: z.intersection(
      StandardNameSchema,
      z.any().meta({ description: 'The name of the analysis scheme you want to delete.' }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DeleteAnalysisScheme</a></code> operation. Specifies the name of the domain you want to update and the analysis scheme you want to delete. ',
  })

export type DeleteAnalysisSchemeRequest = z.infer<typeof DeleteAnalysisSchemeRequestSchema>

export const DeleteDomainRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain you want to permanently delete.' }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DeleteDomain</a></code> operation. Specifies the name of the domain you want to delete.',
  })

export type DeleteDomainRequest = z.infer<typeof DeleteDomainRequestSchema>

export const DeleteExpressionRequestSchema = z
  .object({
    DomainName: DomainNameSchema,
    ExpressionName: z.intersection(
      StandardNameSchema,
      z.any().meta({ description: 'The name of the <code><a>Expression</a></code> to delete.' }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DeleteExpression</a></code> operation. Specifies the name of the domain you want to update and the name of the expression you want to delete.',
  })

export type DeleteExpressionRequest = z.infer<typeof DeleteExpressionRequestSchema>

export const DeleteIndexFieldRequestSchema = z
  .object({
    DomainName: DomainNameSchema,
    IndexFieldName: z.intersection(
      DynamicFieldNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the index field your want to remove from the domain's indexing options.",
        }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DeleteIndexField</a></code> operation. Specifies the name of the domain you want to update and the name of the index field you want to delete.',
  })

export type DeleteIndexFieldRequest = z.infer<typeof DeleteIndexFieldRequestSchema>

export const DeleteSuggesterRequestSchema = z
  .object({
    DomainName: DomainNameSchema,
    SuggesterName: z.intersection(
      StandardNameSchema,
      z.any().meta({ description: 'Specifies the name of the suggester you want to delete.' }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DeleteSuggester</a></code> operation. Specifies the name of the domain you want to update and name of the suggester you want to delete.',
  })

export type DeleteSuggesterRequest = z.infer<typeof DeleteSuggesterRequestSchema>

export const StandardNameListSchema = z.array(StandardNameSchema)

export type StandardNameList = z.infer<typeof StandardNameListSchema>

export const DescribeAnalysisSchemesRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain you want to describe.' }),
    ),
    AnalysisSchemeNames: z
      .intersection(
        StandardNameListSchema,
        z.any().meta({ description: 'The analysis schemes you want to describe.' }),
      )
      .exactOptional(),
    Deployed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeAnalysisSchemes</a></code> operation. Specifies the name of the domain you want to describe. To limit the response to particular analysis schemes, specify the names of the analysis schemes you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>. ',
  })

export type DescribeAnalysisSchemesRequest = z.infer<typeof DescribeAnalysisSchemesRequestSchema>

export const DescribeAvailabilityOptionsRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain you want to describe.' }),
    ),
    Deployed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
  })

export type DescribeAvailabilityOptionsRequest = z.infer<
  typeof DescribeAvailabilityOptionsRequestSchema
>

export const DescribeDomainEndpointOptionsRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'A string that represents the name of a domain.' }),
    ),
    Deployed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to retrieve the latest configuration (which might be in a Processing state) or the current, active configuration. Defaults to <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeDomainEndpointOptions</a></code> operation. Specify the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the Deployed option to <code>true</code>.',
  })

export type DescribeDomainEndpointOptionsRequest = z.infer<
  typeof DescribeDomainEndpointOptionsRequestSchema
>

export const DomainNameListSchema = z
  .array(DomainNameSchema)
  .meta({ description: 'A list of domain names.' })

export type DomainNameList = z.infer<typeof DomainNameListSchema>

export const DescribeDomainsRequestSchema = z
  .object({
    DomainNames: z
      .intersection(
        DomainNameListSchema,
        z
          .any()
          .meta({ description: 'The names of the domains you want to include in the response.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. By default shows the status of all domains. To restrict the response to particular domains, specify the names of the domains you want to describe.',
  })

export type DescribeDomainsRequest = z.infer<typeof DescribeDomainsRequestSchema>

export const DescribeExpressionsRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain you want to describe.' }),
    ),
    ExpressionNames: z
      .intersection(
        StandardNameListSchema,
        z
          .any()
          .meta({
            description:
              'Limits the <code><a>DescribeExpressions</a></code> response to the specified expressions. If not specified, all expressions are shown.',
          }),
      )
      .exactOptional(),
    Deployed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeDomains</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular expressions, specify the names of the expressions you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  })

export type DescribeExpressionsRequest = z.infer<typeof DescribeExpressionsRequestSchema>

export const DynamicFieldNameListSchema = z.array(DynamicFieldNameSchema)

export type DynamicFieldNameList = z.infer<typeof DynamicFieldNameListSchema>

export const DescribeIndexFieldsRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain you want to describe.' }),
    ),
    FieldNames: z
      .intersection(
        DynamicFieldNameListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the index fields you want to describe. If not specified, information is returned for all configured index fields.',
          }),
      )
      .exactOptional(),
    Deployed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeIndexFields</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular index fields, specify the names of the index fields you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  })

export type DescribeIndexFieldsRequest = z.infer<typeof DescribeIndexFieldsRequestSchema>

export const DescribeScalingParametersRequestSchema = z
  .object({ DomainName: DomainNameSchema })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeScalingParameters</a></code> operation. Specifies the name of the domain you want to describe. ',
  })

export type DescribeScalingParametersRequest = z.infer<
  typeof DescribeScalingParametersRequestSchema
>

export const DescribeServiceAccessPoliciesRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain you want to describe.' }),
    ),
    Deployed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  })

export type DescribeServiceAccessPoliciesRequest = z.infer<
  typeof DescribeServiceAccessPoliciesRequestSchema
>

export const DescribeSuggestersRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain you want to describe.' }),
    ),
    SuggesterNames: z
      .intersection(
        StandardNameListSchema,
        z.any().meta({ description: 'The suggesters you want to describe.' }),
      )
      .exactOptional(),
    Deployed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to display the deployed configuration (<code>true</code>) or include any pending changes (<code>false</code>). Defaults to <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeSuggester</a></code> operation. Specifies the name of the domain you want to describe. To restrict the response to particular suggesters, specify the names of the suggesters you want to describe. To show the active configuration and exclude any pending changes, set the <code>Deployed</code> option to <code>true</code>.',
  })

export type DescribeSuggestersRequest = z.infer<typeof DescribeSuggestersRequestSchema>

export const IndexDocumentsRequestSchema = z
  .object({ DomainName: DomainNameSchema })
  .meta({
    description:
      'Container for the parameters to the <code><a>IndexDocuments</a></code> operation. Specifies the name of the domain you want to re-index.',
  })

export type IndexDocumentsRequest = z.infer<typeof IndexDocumentsRequestSchema>

export const UpdateAvailabilityOptionsRequestSchema = z
  .object({
    DomainName: DomainNameSchema,
    MultiAZ: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'You expand an existing search domain to a second Availability Zone by setting the Multi-AZ option to true. Similarly, you can turn off the Multi-AZ option to downgrade the domain to a single Availability Zone by setting the Multi-AZ option to <code>false</code>. ',
        }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>UpdateAvailabilityOptions</a></code> operation. Specifies the name of the domain you want to update and the Multi-AZ availability option.',
  })

export type UpdateAvailabilityOptionsRequest = z.infer<
  typeof UpdateAvailabilityOptionsRequestSchema
>

export const UpdateDomainEndpointOptionsRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'A string that represents the name of a domain.' }),
    ),
    DomainEndpointOptions: z.intersection(
      DomainEndpointOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Whether to require that all requests to the domain arrive over HTTPS. We recommend Policy-Min-TLS-1-2-2019-07 for TLSSecurityPolicy. For compatibility with older clients, the default is Policy-Min-TLS-1-0-2019-07. ',
        }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>UpdateDomainEndpointOptions</a></code> operation. Specifies the name of the domain you want to update and the domain endpoint options.',
  })

export type UpdateDomainEndpointOptionsRequest = z.infer<
  typeof UpdateDomainEndpointOptionsRequestSchema
>

export const UpdateScalingParametersRequestSchema = z
  .object({ DomainName: DomainNameSchema, ScalingParameters: ScalingParametersSchema })
  .meta({
    description:
      'Container for the parameters to the <code><a>UpdateScalingParameters</a></code> operation. Specifies the name of the domain you want to update and the scaling parameters you want to configure.',
  })

export type UpdateScalingParametersRequest = z.infer<typeof UpdateScalingParametersRequestSchema>

export const UpdateServiceAccessPoliciesRequestSchema = z
  .object({
    DomainName: DomainNameSchema,
    AccessPolicies: z.intersection(
      PolicyDocumentSchema,
      z
        .any()
        .meta({
          description:
            'The access rules you want to configure. These rules replace any existing rules. ',
        }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>UpdateServiceAccessPolicies</a></code> operation. Specifies the name of the domain you want to update and the access rules you want to configure.',
  })

export type UpdateServiceAccessPoliciesRequest = z.infer<
  typeof UpdateServiceAccessPoliciesRequestSchema
>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionBuildSuggestersHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    Action: z.literal('BuildSuggesters'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionBuildSuggestersHandler = defineHandler({
  query: z.object({ Action: z.literal('BuildSuggesters'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateDomainHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    Action: z.literal('CreateDomain'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateDomainHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateDomain'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDefineAnalysisSchemeHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    AnalysisScheme: z
      .object({
        AnalysisSchemeName: StandardNameSchema,
        AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
        AnalysisOptions: AnalysisOptionsSchema.exactOptional(),
      })
      .meta({
        description:
          'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
      }),
    Action: z.literal('DefineAnalysisScheme'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDefineAnalysisSchemeHandler = defineHandler({
  query: z.object({ Action: z.literal('DefineAnalysisScheme'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDefineExpressionHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    Expression: z
      .object({ ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema })
      .meta({
        description:
          'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
      }),
    Action: z.literal('DefineExpression'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDefineExpressionHandler = defineHandler({
  query: z.object({ Action: z.literal('DefineExpression'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDefineIndexFieldHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    IndexField: z
      .object({
        IndexFieldName: z.intersection(
          DynamicFieldNameSchema,
          z
            .any()
            .meta({
              description:
                "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
            }),
        ),
        IndexFieldType: IndexFieldTypeSchema,
        IntOptions: z
          .object({
            DefaultValue: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
                  }),
              )
              .exactOptional(),
            SourceField: z
              .intersection(
                FieldNameSchema,
                z.any().meta({ description: 'The name of the source field to map to the field. ' }),
              )
              .exactOptional(),
            FacetEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether facet information can be returned for the field.',
                  }),
              )
              .exactOptional(),
            SearchEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
              )
              .exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
            SortEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether the field can be used to sort the search results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for a 64-bit signed integer field. Present if <code>IndexFieldType</code> specifies the field is of type <code>int</code>. All options are enabled by default.',
          })
          .exactOptional(),
        DoubleOptions: z
          .object({
            DefaultValue: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document. This can be important if you are using the field in an expression and that field is not present in every document.",
                  }),
              )
              .exactOptional(),
            SourceField: z
              .intersection(
                FieldNameSchema,
                z.any().meta({ description: 'The name of the source field to map to the field. ' }),
              )
              .exactOptional(),
            FacetEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether facet information can be returned for the field.',
                  }),
              )
              .exactOptional(),
            SearchEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
              )
              .exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
            SortEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether the field can be used to sort the search results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for a double-precision 64-bit floating point field. Present if <code>IndexFieldType</code> specifies the field is of type <code>double</code>. All options are enabled by default.',
          })
          .exactOptional(),
        LiteralOptions: z
          .object({
            DefaultValue: z
              .intersection(
                FieldValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document.",
                  }),
              )
              .exactOptional(),
            SourceField: FieldNameSchema.exactOptional(),
            FacetEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether facet information can be returned for the field.',
                  }),
              )
              .exactOptional(),
            SearchEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
              )
              .exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
            SortEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether the field can be used to sort the search results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for literal field. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal</code>. All options are enabled by default.',
          })
          .exactOptional(),
        TextOptions: z
          .object({
            DefaultValue: z
              .intersection(
                FieldValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document.",
                  }),
              )
              .exactOptional(),
            SourceField: FieldNameSchema.exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
            SortEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether the field can be used to sort the search results.',
                  }),
              )
              .exactOptional(),
            HighlightEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether highlights can be returned for the field.' }),
              )
              .exactOptional(),
            AnalysisScheme: z
              .intersection(
                WordSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of an analysis scheme for a <code>text</code> field.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for text field. Present if <code>IndexFieldType</code> specifies the field is of type <code>text</code>. A <code>text</code> field is always searchable. All options are enabled by default.',
          })
          .exactOptional(),
        DateOptions: z
          .object({
            DefaultValue: z
              .intersection(
                FieldValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document.",
                  }),
              )
              .exactOptional(),
            SourceField: FieldNameSchema.exactOptional(),
            FacetEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether facet information can be returned for the field.',
                  }),
              )
              .exactOptional(),
            SearchEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
              )
              .exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
            SortEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether the field can be used to sort the search results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for a date field. Dates and times are specified in UTC (Coordinated Universal Time) according to IETF RFC3339: yyyy-mm-ddT00:00:00Z. Present if <code>IndexFieldType</code> specifies the field is of type <code>date</code>. All options are enabled by default.',
          })
          .exactOptional(),
        LatLonOptions: z
          .object({
            DefaultValue: z
              .intersection(
                FieldValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document.",
                  }),
              )
              .exactOptional(),
            SourceField: FieldNameSchema.exactOptional(),
            FacetEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether facet information can be returned for the field.',
                  }),
              )
              .exactOptional(),
            SearchEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
              )
              .exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
            SortEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether the field can be used to sort the search results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for a latlon field. A latlon field contains a location stored as a latitude and longitude value pair. Present if <code>IndexFieldType</code> specifies the field is of type <code>latlon</code>. All options are enabled by default.',
          })
          .exactOptional(),
        IntArrayOptions: z
          .object({
            DefaultValue: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document.",
                  }),
              )
              .exactOptional(),
            SourceFields: z
              .intersection(
                FieldNameCommaListSchema,
                z.any().meta({ description: 'A list of source fields to map to the field. ' }),
              )
              .exactOptional(),
            FacetEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether facet information can be returned for the field.',
                  }),
              )
              .exactOptional(),
            SearchEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
              )
              .exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for a field that contains an array of 64-bit signed integers. Present if <code>IndexFieldType</code> specifies the field is of type <code>int-array</code>. All options are enabled by default.',
          })
          .exactOptional(),
        DoubleArrayOptions: z
          .object({
            DefaultValue: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document.",
                  }),
              )
              .exactOptional(),
            SourceFields: z
              .intersection(
                FieldNameCommaListSchema,
                z.any().meta({ description: 'A list of source fields to map to the field. ' }),
              )
              .exactOptional(),
            FacetEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether facet information can be returned for the field.',
                  }),
              )
              .exactOptional(),
            SearchEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
              )
              .exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for a field that contains an array of double-precision 64-bit floating point values. Present if <code>IndexFieldType</code> specifies the field is of type <code>double-array</code>. All options are enabled by default.',
          })
          .exactOptional(),
        LiteralArrayOptions: z
          .object({
            DefaultValue: z
              .intersection(
                FieldValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document.",
                  }),
              )
              .exactOptional(),
            SourceFields: z
              .intersection(
                FieldNameCommaListSchema,
                z.any().meta({ description: 'A list of source fields to map to the field. ' }),
              )
              .exactOptional(),
            FacetEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether facet information can be returned for the field.',
                  }),
              )
              .exactOptional(),
            SearchEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
              )
              .exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for a field that contains an array of literal strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>literal-array</code>. All options are enabled by default.',
          })
          .exactOptional(),
        TextArrayOptions: z
          .object({
            DefaultValue: z
              .intersection(
                FieldValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document.",
                  }),
              )
              .exactOptional(),
            SourceFields: z
              .intersection(
                FieldNameCommaListSchema,
                z.any().meta({ description: 'A list of source fields to map to the field. ' }),
              )
              .exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
            HighlightEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether highlights can be returned for the field.' }),
              )
              .exactOptional(),
            AnalysisScheme: z
              .intersection(
                WordSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of an analysis scheme for a <code>text-array</code> field.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for a field that contains an array of text strings. Present if <code>IndexFieldType</code> specifies the field is of type <code>text-array</code>. A <code>text-array</code> field is always searchable. All options are enabled by default.',
          })
          .exactOptional(),
        DateArrayOptions: z
          .object({
            DefaultValue: z
              .intersection(
                FieldValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A value to use for the field if the field isn't specified for a document.",
                  }),
              )
              .exactOptional(),
            SourceFields: z
              .intersection(
                FieldNameCommaListSchema,
                z.any().meta({ description: 'A list of source fields to map to the field. ' }),
              )
              .exactOptional(),
            FacetEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description: 'Whether facet information can be returned for the field.',
                  }),
              )
              .exactOptional(),
            SearchEnabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether the contents of the field are searchable.' }),
              )
              .exactOptional(),
            ReturnEnabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Whether the contents of the field can be returned in the search results.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for a field that contains an array of dates. Present if <code>IndexFieldType</code> specifies the field is of type <code>date-array</code>. All options are enabled by default.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
      }),
    Action: z.literal('DefineIndexField'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDefineIndexFieldHandler = defineHandler({
  query: z.object({ Action: z.literal('DefineIndexField'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDefineSuggesterHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    Suggester: z
      .object({
        SuggesterName: StandardNameSchema,
        DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
      })
      .meta({
        description:
          'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
      }),
    Action: z.literal('DefineSuggester'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDefineSuggesterHandler = defineHandler({
  query: z.object({ Action: z.literal('DefineSuggester'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteAnalysisSchemeHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    AnalysisSchemeName: z
      .string()
      .regex(/[a-z][a-z0-9_]*/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
      }),
    Action: z.literal('DeleteAnalysisScheme'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteAnalysisSchemeHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteAnalysisScheme'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteDomainHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    Action: z.literal('DeleteDomain'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteDomainHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteDomain'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteExpressionHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    ExpressionName: z
      .string()
      .regex(/[a-z][a-z0-9_]*/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
      }),
    Action: z.literal('DeleteExpression'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteExpressionHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteExpression'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteIndexFieldHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    IndexFieldName: z
      .string()
      .regex(/([a-z][a-z0-9_]*\*?|\*[a-z0-9_]*)/)
      .min(1)
      .max(64),
    Action: z.literal('DeleteIndexField'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteIndexFieldHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteIndexField'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteSuggesterHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    SuggesterName: z
      .string()
      .regex(/[a-z][a-z0-9_]*/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
      }),
    Action: z.literal('DeleteSuggester'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteSuggesterHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteSuggester'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeAnalysisSchemesHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    AnalysisSchemeNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StandardNameSchema),
      )
      .exactOptional(),
    Deployed: z.stringbool().exactOptional(),
    Action: z.literal('DescribeAnalysisSchemes'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeAnalysisSchemesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeAnalysisSchemes'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeAvailabilityOptionsHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    Deployed: z.stringbool().exactOptional(),
    Action: z.literal('DescribeAvailabilityOptions'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeAvailabilityOptionsHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeAvailabilityOptions'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeDomainEndpointOptionsHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    Deployed: z.stringbool().exactOptional(),
    Action: z.literal('DescribeDomainEndpointOptions'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeDomainEndpointOptionsHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeDomainEndpointOptions'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeDomainsHandler = defineHandler({
  query: z.object({
    DomainNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(DomainNameSchema),
      )
      .meta({ description: 'A list of domain names.' })
      .exactOptional(),
    Action: z.literal('DescribeDomains'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeDomainsHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeDomains'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeExpressionsHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    ExpressionNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StandardNameSchema),
      )
      .exactOptional(),
    Deployed: z.stringbool().exactOptional(),
    Action: z.literal('DescribeExpressions'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeExpressionsHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeExpressions'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeIndexFieldsHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    FieldNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(DynamicFieldNameSchema),
      )
      .exactOptional(),
    Deployed: z.stringbool().exactOptional(),
    Action: z.literal('DescribeIndexFields'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeIndexFieldsHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeIndexFields'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeScalingParametersHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    Action: z.literal('DescribeScalingParameters'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeScalingParametersHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeScalingParameters'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeServiceAccessPoliciesHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    Deployed: z.stringbool().exactOptional(),
    Action: z.literal('DescribeServiceAccessPolicies'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeServiceAccessPoliciesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeServiceAccessPolicies'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeSuggestersHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    SuggesterNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StandardNameSchema),
      )
      .exactOptional(),
    Deployed: z.stringbool().exactOptional(),
    Action: z.literal('DescribeSuggesters'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeSuggestersHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeSuggesters'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionIndexDocumentsHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    Action: z.literal('IndexDocuments'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionIndexDocumentsHandler = defineHandler({
  query: z.object({ Action: z.literal('IndexDocuments'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListDomainNamesHandler = defineHandler({
  query: z.object({ Action: z.literal('ListDomainNames'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListDomainNamesHandler = defineHandler({
  query: z.object({ Action: z.literal('ListDomainNames'), Version: z.literal('2013-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateAvailabilityOptionsHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    MultiAZ: z.stringbool(),
    Action: z.literal('UpdateAvailabilityOptions'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateAvailabilityOptionsHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateAvailabilityOptions'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateDomainEndpointOptionsHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    DomainEndpointOptions: z
      .object({
        EnforceHTTPS: z
          .intersection(
            z.stringbool(),
            z.any().meta({ description: 'Whether the domain is HTTPS only enabled.' }),
          )
          .exactOptional(),
        TLSSecurityPolicy: z
          .intersection(
            TLSSecurityPolicySchema,
            z.any().meta({ description: 'The minimum required TLS version' }),
          )
          .exactOptional(),
      })
      .meta({ description: "The domain's endpoint options." }),
    Action: z.literal('UpdateDomainEndpointOptions'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateDomainEndpointOptionsHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateDomainEndpointOptions'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateScalingParametersHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    ScalingParameters: z
      .object({
        DesiredInstanceType: z
          .intersection(
            PartitionInstanceTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
              }),
          )
          .exactOptional(),
        DesiredReplicationCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z
              .any()
              .meta({
                description:
                  'The number of replicas you want to preconfigure for each index partition.',
              }),
          )
          .exactOptional(),
        DesiredPartitionCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z
              .any()
              .meta({
                description:
                  'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The desired instance type and desired number of replicas of each index partition.',
      }),
    Action: z.literal('UpdateScalingParameters'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateScalingParametersHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateScalingParameters'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateServiceAccessPoliciesHandler = defineHandler({
  query: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    AccessPolicies: z
      .string()
      .meta({
        description:
          'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      }),
    Action: z.literal('UpdateServiceAccessPolicies'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateServiceAccessPoliciesHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateServiceAccessPolicies'),
    Version: z.literal('2013-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
