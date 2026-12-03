import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BaseExceptionSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidTypeExceptionSchema,
  DefineIndexFieldResponseSchema,
  DynamicFieldNameSchema,
  IndexFieldTypeSchema,
  FieldValueSchema,
  FieldNameCommaListSchema,
  FieldNameSchema,
  WordSchema,
} from '../components'

export const actionDefineIndexFieldHandler = new Hono()
  .get(
    '/#Action=DefineIndexField',
    describeRoute({
      operationId: 'GET_DefineIndexField',
      description:
        'Configures an <code><a>IndexField</a></code> for the search domain. Used to create new fields and modify existing ones. You must specify the name of the domain you are configuring and an index field configuration. The index field configuration specifies a unique name, the index field type, and the options you want to configure for the field. The options you can specify depend on the <code><a>IndexFieldType</a></code>. If the field exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DefineIndexFieldResponseSchema) } },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(BaseExceptionSchema) } },
        },
        '481': {
          description: 'InternalException',
          content: { 'text/xml': { schema: resolver(InternalExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'InvalidTypeException',
          content: { 'text/xml': { schema: resolver(InvalidTypeExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DefineIndexField',
    describeRoute({
      operationId: 'POST_DefineIndexField',
      description:
        'Configures an <code><a>IndexField</a></code> for the search domain. Used to create new fields and modify existing ones. You must specify the name of the domain you are configuring and an index field configuration. The index field configuration specifies a unique name, the index field type, and the options you want to configure for the field. The options you can specify depend on the <code><a>IndexFieldType</a></code>. If the field exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DefineIndexFieldResponseSchema) } },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(BaseExceptionSchema) } },
        },
        '481': {
          description: 'InternalException',
          content: { 'text/xml': { schema: resolver(InternalExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'InvalidTypeException',
          content: { 'text/xml': { schema: resolver(InvalidTypeExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DefineIndexField'", Version: "'2013-01-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
