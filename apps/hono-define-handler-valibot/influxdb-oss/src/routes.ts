import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LanguageRequestSchema = v.pipe(
  v.object({ query: v.pipe(v.string(), v.description('The Flux query script to be analyzed.\n')) }),
  v.description('Flux query to be analyzed.'),
)

export type LanguageRequest = v.InferOutput<typeof LanguageRequestSchema>

export const NodeTypeSchema = v.pipe(v.string(), v.description('Type of AST node'))

export type NodeType = v.InferOutput<typeof NodeTypeSchema>

export const IdentifierSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, name: v.string() })),
  v.description('A valid Flux identifier'),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const PackageClauseSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, name: IdentifierSchema })),
  v.description('Defines a package identifier'),
)

export type PackageClause = v.InferOutput<typeof PackageClauseSchema>

export const StringLiteralSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, value: v.string() })),
  v.description('Expressions begin and end with double quote marks'),
)

export type StringLiteral = v.InferOutput<typeof StringLiteralSchema>

export const ImportDeclarationSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, as: IdentifierSchema, path: StringLiteralSchema })),
  v.description('Declares a package import'),
)

export type ImportDeclaration = v.InferOutput<typeof ImportDeclarationSchema>

export const BadStatementSchema = v.pipe(
  v.partial(
    v.object({ type: NodeTypeSchema, text: v.pipe(v.string(), v.description('Raw source text')) }),
  ),
  v.description('A placeholder for statements for which no correct statement nodes can be created'),
)

export type BadStatement = v.InferOutput<typeof BadStatementSchema>

export const PropertyKeySchema = v.union([IdentifierSchema, StringLiteralSchema])

export type PropertyKey = v.InferOutput<typeof PropertyKeySchema>

export const BooleanLiteralSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, value: v.boolean() })),
  v.description('Represents boolean values'),
)

export type BooleanLiteral = v.InferOutput<typeof BooleanLiteralSchema>

export const DateTimeLiteralSchema = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      value: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description(
    'Represents an instant in time with nanosecond precision in [RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp).',
  ),
)

export type DateTimeLiteral = v.InferOutput<typeof DateTimeLiteralSchema>

export const DurationSchema = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      magnitude: v.pipe(v.number(), v.integer()),
      unit: v.string(),
    }),
  ),
  v.description(
    'A pair consisting of length of time and the unit of time measured. It is the atomic unit from which all duration literals are composed.',
  ),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const DurationLiteralSchema = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      values: v.pipe(v.array(DurationSchema), v.description('Duration values')),
    }),
  ),
  v.description(
    "Represents the elapsed time between two instants as an int64 nanosecond count with syntax of golang's time.Duration",
  ),
)

export type DurationLiteral = v.InferOutput<typeof DurationLiteralSchema>

export const FloatLiteralSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, value: v.number() })),
  v.description(
    'Represents floating point numbers according to the double representations defined by the IEEE-754-1985',
  ),
)

export type FloatLiteral = v.InferOutput<typeof FloatLiteralSchema>

export const IntegerLiteralSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, value: v.string() })),
  v.description('Represents integer numbers'),
)

export type IntegerLiteral = v.InferOutput<typeof IntegerLiteralSchema>

export const PipeLiteralSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema })),
  v.description(
    'Represents a specialized literal value, indicating the left hand value of a pipe expression',
  ),
)

export type PipeLiteral = v.InferOutput<typeof PipeLiteralSchema>

export const RegexpLiteralSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, value: v.string() })),
  v.description(
    'Expressions begin and end with `/` and are regular expressions with syntax accepted by RE2',
  ),
)

export type RegexpLiteral = v.InferOutput<typeof RegexpLiteralSchema>

export const UnsignedIntegerLiteralSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, value: v.string() })),
  v.description('Represents integer numbers'),
)

export type UnsignedIntegerLiteral = v.InferOutput<typeof UnsignedIntegerLiteralSchema>

export const BuiltinStatementSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, id: IdentifierSchema })),
  v.description('Declares a builtin identifier and its type'),
)

export type BuiltinStatement = v.InferOutput<typeof BuiltinStatementSchema>

type StatementType =
  | v.InferOutput<typeof BadStatementSchema>
  | v.InferOutput<typeof VariableAssignmentSchema>
  | v.InferOutput<typeof MemberAssignmentSchema>
  | v.InferOutput<typeof ExpressionStatementSchema>
  | v.InferOutput<typeof ReturnStatementSchema>
  | v.InferOutput<typeof OptionStatementSchema>
  | v.InferOutput<typeof BuiltinStatementSchema>
  | v.InferOutput<typeof TestStatementSchema>

export const StatementSchema: v.GenericSchema<StatementType> = v.union([
  BadStatementSchema,
  v.lazy(() => VariableAssignmentSchema),
  v.lazy(() => MemberAssignmentSchema),
  v.lazy(() => ExpressionStatementSchema),
  v.lazy(() => ReturnStatementSchema),
  v.lazy(() => OptionStatementSchema),
  BuiltinStatementSchema,
  v.lazy(() => TestStatementSchema),
])

export type Statement = v.InferOutput<typeof StatementSchema>

type VariableAssignmentType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  id?: v.InferOutput<typeof IdentifierSchema> | undefined
  init?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const VariableAssignmentSchema: v.GenericSchema<VariableAssignmentType> = v.pipe(
  v.partial(
    v.object({ type: NodeTypeSchema, id: IdentifierSchema, init: v.lazy(() => ExpressionSchema) }),
  ),
  v.description('Represents the declaration of a variable'),
)

export type VariableAssignment = v.InferOutput<typeof VariableAssignmentSchema>

type ExpressionType =
  | v.InferOutput<typeof ArrayExpressionSchema>
  | v.InferOutput<typeof DictExpressionSchema>
  | v.InferOutput<typeof FunctionExpressionSchema>
  | v.InferOutput<typeof BinaryExpressionSchema>
  | v.InferOutput<typeof CallExpressionSchema>
  | v.InferOutput<typeof ConditionalExpressionSchema>
  | v.InferOutput<typeof LogicalExpressionSchema>
  | v.InferOutput<typeof MemberExpressionSchema>
  | v.InferOutput<typeof IndexExpressionSchema>
  | v.InferOutput<typeof ObjectExpressionSchema>
  | v.InferOutput<typeof ParenExpressionSchema>
  | v.InferOutput<typeof PipeExpressionSchema>
  | v.InferOutput<typeof UnaryExpressionSchema>
  | v.InferOutput<typeof BooleanLiteralSchema>
  | v.InferOutput<typeof DateTimeLiteralSchema>
  | v.InferOutput<typeof DurationLiteralSchema>
  | v.InferOutput<typeof FloatLiteralSchema>
  | v.InferOutput<typeof IntegerLiteralSchema>
  | v.InferOutput<typeof PipeLiteralSchema>
  | v.InferOutput<typeof RegexpLiteralSchema>
  | v.InferOutput<typeof StringLiteralSchema>
  | v.InferOutput<typeof UnsignedIntegerLiteralSchema>
  | v.InferOutput<typeof IdentifierSchema>

export const ExpressionSchema: v.GenericSchema<ExpressionType> = v.union([
  v.lazy(() => ArrayExpressionSchema),
  v.lazy(() => DictExpressionSchema),
  v.lazy(() => FunctionExpressionSchema),
  v.lazy(() => BinaryExpressionSchema),
  v.lazy(() => CallExpressionSchema),
  v.lazy(() => ConditionalExpressionSchema),
  v.lazy(() => LogicalExpressionSchema),
  v.lazy(() => MemberExpressionSchema),
  v.lazy(() => IndexExpressionSchema),
  v.lazy(() => ObjectExpressionSchema),
  v.lazy(() => ParenExpressionSchema),
  v.lazy(() => PipeExpressionSchema),
  v.lazy(() => UnaryExpressionSchema),
  BooleanLiteralSchema,
  DateTimeLiteralSchema,
  DurationLiteralSchema,
  FloatLiteralSchema,
  IntegerLiteralSchema,
  PipeLiteralSchema,
  RegexpLiteralSchema,
  StringLiteralSchema,
  UnsignedIntegerLiteralSchema,
  IdentifierSchema,
])

export type Expression = v.InferOutput<typeof ExpressionSchema>

type ArrayExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  elements?: v.InferOutput<typeof ExpressionSchema>[] | undefined
}

export const ArrayExpressionSchema: v.GenericSchema<ArrayExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      elements: v.pipe(
        v.array(v.lazy(() => ExpressionSchema)),
        v.description('Elements of the array'),
      ),
    }),
  ),
  v.description('Used to create and directly specify the elements of an array object'),
)

export type ArrayExpression = v.InferOutput<typeof ArrayExpressionSchema>

type DictExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  elements?: v.InferOutput<typeof DictItemSchema>[] | undefined
}

export const DictExpressionSchema: v.GenericSchema<DictExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      elements: v.pipe(
        v.array(v.lazy(() => DictItemSchema)),
        v.description('Elements of the dictionary'),
      ),
    }),
  ),
  v.description('Used to create and directly specify the elements of a dictionary'),
)

export type DictExpression = v.InferOutput<typeof DictExpressionSchema>

type DictItemType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  key?: v.InferOutput<typeof ExpressionSchema> | undefined
  val?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const DictItemSchema: v.GenericSchema<DictItemType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      key: v.lazy(() => ExpressionSchema),
      val: v.lazy(() => ExpressionSchema),
    }),
  ),
  v.description('A key-value pair in a dictionary.'),
)

export type DictItem = v.InferOutput<typeof DictItemSchema>

type FunctionExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  params?: v.InferOutput<typeof PropertySchema>[] | undefined
  body?: v.InferOutput<typeof NodeSchema> | undefined
}

export const FunctionExpressionSchema: v.GenericSchema<FunctionExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      params: v.pipe(v.array(v.lazy(() => PropertySchema)), v.description('Function parameters')),
      body: v.lazy(() => NodeSchema),
    }),
  ),
  v.description('Function expression'),
)

export type FunctionExpression = v.InferOutput<typeof FunctionExpressionSchema>

type PropertyType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  key?: v.InferOutput<typeof PropertyKeySchema> | undefined
  value?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const PropertySchema: v.GenericSchema<PropertyType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      key: PropertyKeySchema,
      value: v.lazy(() => ExpressionSchema),
    }),
  ),
  v.description('The value associated with a key'),
)

export type Property = v.InferOutput<typeof PropertySchema>

type NodeType2 = v.InferOutput<typeof ExpressionSchema> | v.InferOutput<typeof BlockSchema>

export const NodeSchema: v.GenericSchema<NodeType2> = v.union([
  v.lazy(() => ExpressionSchema),
  v.lazy(() => BlockSchema),
])

export type Node = v.InferOutput<typeof NodeSchema>

type BlockType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  body?: v.InferOutput<typeof StatementSchema>[] | undefined
}

export const BlockSchema: v.GenericSchema<BlockType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      body: v.pipe(v.array(v.lazy(() => StatementSchema)), v.description('Block body')),
    }),
  ),
  v.description('A set of statements'),
)

export type Block = v.InferOutput<typeof BlockSchema>

type BinaryExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  operator?: string | undefined
  left?: v.InferOutput<typeof ExpressionSchema> | undefined
  right?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const BinaryExpressionSchema: v.GenericSchema<BinaryExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      operator: v.string(),
      left: v.lazy(() => ExpressionSchema),
      right: v.lazy(() => ExpressionSchema),
    }),
  ),
  v.description('uses binary operators to act on two operands in an expression'),
)

export type BinaryExpression = v.InferOutput<typeof BinaryExpressionSchema>

type CallExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  callee?: v.InferOutput<typeof ExpressionSchema> | undefined
  arguments?: v.InferOutput<typeof ExpressionSchema>[] | undefined
}

export const CallExpressionSchema: v.GenericSchema<CallExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      callee: v.lazy(() => ExpressionSchema),
      arguments: v.pipe(
        v.array(v.lazy(() => ExpressionSchema)),
        v.description('Function arguments'),
      ),
    }),
  ),
  v.description('Represents a function call'),
)

export type CallExpression = v.InferOutput<typeof CallExpressionSchema>

type ConditionalExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  test?: v.InferOutput<typeof ExpressionSchema> | undefined
  alternate?: v.InferOutput<typeof ExpressionSchema> | undefined
  consequent?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const ConditionalExpressionSchema: v.GenericSchema<ConditionalExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      test: v.lazy(() => ExpressionSchema),
      alternate: v.lazy(() => ExpressionSchema),
      consequent: v.lazy(() => ExpressionSchema),
    }),
  ),
  v.description(
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ),
)

export type ConditionalExpression = v.InferOutput<typeof ConditionalExpressionSchema>

type LogicalExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  operator?: string | undefined
  left?: v.InferOutput<typeof ExpressionSchema> | undefined
  right?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const LogicalExpressionSchema: v.GenericSchema<LogicalExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      operator: v.string(),
      left: v.lazy(() => ExpressionSchema),
      right: v.lazy(() => ExpressionSchema),
    }),
  ),
  v.description(
    'Represents the rule conditions that collectively evaluate to either true or false',
  ),
)

export type LogicalExpression = v.InferOutput<typeof LogicalExpressionSchema>

type MemberExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  object?: v.InferOutput<typeof ExpressionSchema> | undefined
  property?: v.InferOutput<typeof PropertyKeySchema> | undefined
}

export const MemberExpressionSchema: v.GenericSchema<MemberExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      object: v.lazy(() => ExpressionSchema),
      property: PropertyKeySchema,
    }),
  ),
  v.description('Represents accessing a property of an object'),
)

export type MemberExpression = v.InferOutput<typeof MemberExpressionSchema>

type IndexExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  array?: v.InferOutput<typeof ExpressionSchema> | undefined
  index?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const IndexExpressionSchema: v.GenericSchema<IndexExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      array: v.lazy(() => ExpressionSchema),
      index: v.lazy(() => ExpressionSchema),
    }),
  ),
  v.description('Represents indexing into an array'),
)

export type IndexExpression = v.InferOutput<typeof IndexExpressionSchema>

type ObjectExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  properties?: v.InferOutput<typeof PropertySchema>[] | undefined
}

export const ObjectExpressionSchema: v.GenericSchema<ObjectExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      properties: v.pipe(v.array(v.lazy(() => PropertySchema)), v.description('Object properties')),
    }),
  ),
  v.description('Allows the declaration of an anonymous object within a declaration'),
)

export type ObjectExpression = v.InferOutput<typeof ObjectExpressionSchema>

type ParenExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  expression?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const ParenExpressionSchema: v.GenericSchema<ParenExpressionType> = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, expression: v.lazy(() => ExpressionSchema) })),
  v.description('Represents an expression wrapped in parenthesis'),
)

export type ParenExpression = v.InferOutput<typeof ParenExpressionSchema>

type PipeExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  argument?: v.InferOutput<typeof ExpressionSchema> | undefined
  call?: v.InferOutput<typeof CallExpressionSchema> | undefined
}

export const PipeExpressionSchema: v.GenericSchema<PipeExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      argument: v.lazy(() => ExpressionSchema),
      call: v.lazy(() => CallExpressionSchema),
    }),
  ),
  v.description('Call expression with pipe argument'),
)

export type PipeExpression = v.InferOutput<typeof PipeExpressionSchema>

type UnaryExpressionType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  operator?: string | undefined
  argument?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const UnaryExpressionSchema: v.GenericSchema<UnaryExpressionType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      operator: v.string(),
      argument: v.lazy(() => ExpressionSchema),
    }),
  ),
  v.description('Uses operators to act on a single operand in an expression'),
)

export type UnaryExpression = v.InferOutput<typeof UnaryExpressionSchema>

type MemberAssignmentType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  member?: v.InferOutput<typeof MemberExpressionSchema> | undefined
  init?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const MemberAssignmentSchema: v.GenericSchema<MemberAssignmentType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      member: v.lazy(() => MemberExpressionSchema),
      init: v.lazy(() => ExpressionSchema),
    }),
  ),
  v.description('Object property assignment'),
)

export type MemberAssignment = v.InferOutput<typeof MemberAssignmentSchema>

type ExpressionStatementType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  expression?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const ExpressionStatementSchema: v.GenericSchema<ExpressionStatementType> = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, expression: v.lazy(() => ExpressionSchema) })),
  v.description(
    "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
  ),
)

export type ExpressionStatement = v.InferOutput<typeof ExpressionStatementSchema>

type ReturnStatementType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  argument?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const ReturnStatementSchema: v.GenericSchema<ReturnStatementType> = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, argument: v.lazy(() => ExpressionSchema) })),
  v.description('Defines an expression to return'),
)

export type ReturnStatement = v.InferOutput<typeof ReturnStatementSchema>

type OptionStatementType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  assignment?:
    | (
        | v.InferOutput<typeof VariableAssignmentSchema>
        | v.InferOutput<typeof MemberAssignmentSchema>
      )
    | undefined
}

export const OptionStatementSchema: v.GenericSchema<OptionStatementType> = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      assignment: v.union([
        v.lazy(() => VariableAssignmentSchema),
        v.lazy(() => MemberAssignmentSchema),
      ]),
    }),
  ),
  v.description('A single variable declaration'),
)

export type OptionStatement = v.InferOutput<typeof OptionStatementSchema>

type TestStatementType = {
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  assignment?: v.InferOutput<typeof VariableAssignmentSchema> | undefined
}

export const TestStatementSchema: v.GenericSchema<TestStatementType> = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, assignment: v.lazy(() => VariableAssignmentSchema) })),
  v.description('Declares a Flux test case'),
)

export type TestStatement = v.InferOutput<typeof TestStatementSchema>

export const FileSchema = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      name: v.pipe(v.string(), v.description('The name of the file.')),
      package: PackageClauseSchema,
      imports: v.pipe(v.array(ImportDeclarationSchema), v.description('A list of package imports')),
      body: v.pipe(v.array(StatementSchema), v.description('List of Flux statements')),
    }),
  ),
  v.description('Represents a source from a single file'),
)

export type File = v.InferOutput<typeof FileSchema>

export const DialectSchema = v.pipe(
  v.object({
    header: v.pipe(
      v.optional(v.boolean(), true),
      v.description('If true, the results contain a header row.'),
    ),
    delimiter: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(1)), ','),
      v.description('The separator used between cells. Default is a comma (`,`).'),
    ),
    annotations: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.picklist(['group', 'datatype', 'default'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'Annotation rows to include in the results.\nAn _annotation_ is metadata associated with an object (column) in the data model.\n\n#### Related guides\n\n- See [Annotated CSV annotations](https://docs.influxdata.com/influxdb/latest/reference/syntax/annotated-csv/#annotations) for examples and more information.\n\nFor more information about **annotations** in tabular data,\nsee [W3 metadata vocabulary for tabular data](https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns).\n',
        ),
      ),
    ),
    commentPrefix: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1)), '#'),
      v.description('The character prefixed to comment strings. Default is a number sign (`#`).'),
    ),
    dateTimeFormat: v.pipe(
      v.optional(v.picklist(['RFC3339', 'RFC3339Nano']), 'RFC3339'),
      v.description(
        'The format for timestamps in results.\nDefault is [`RFC3339` date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp).\nTo include nanoseconds in timestamps, use `RFC3339Nano`.\n\n#### Example formatted date/time values\n\n| Format      | Value                       |\n|:------------|:----------------------------|\n| `RFC3339`    | `"2006-01-02T15:04:05Z07:00"` |\n| `RFC3339Nano` | `"2006-01-02T15:04:05.999999999Z07:00"` |\n',
      ),
    ),
  }),
  v.description(
    'Options for tabular data output.\nDefault output is [annotated CSV](https://docs.influxdata.com/influxdb/latest/reference/syntax/annotated-csv/#csv-response-format) with headers.\n\nFor more information about tabular data **dialect**,\nsee [W3 metadata vocabulary for tabular data](https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions).\n',
  ),
)

export type Dialect = v.InferOutput<typeof DialectSchema>

export const QuerySchema = v.pipe(
  v.object({
    extern: v.optional(FileSchema),
    query: v.pipe(v.string(), v.description('The query script to execute.')),
    type: v.optional(
      v.pipe(v.literal('flux'), v.description('The type of query. Must be "flux".')),
    ),
    params: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Key-value pairs passed as parameters during query execution.\n\nTo use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example:\n\n```json\n  query: "from(bucket: params.mybucket)\\\n              |> range(start: params.rangeStart) |> limit(n:1)"\n```\n\nand pass _`params`_ with the key-value pairs--for example:\n\n```json\n  params: {\n    "mybucket": "environment",\n    "rangeStart": "-30d"\n  }\n```\n\nDuring query execution, InfluxDB passes _`params`_ to your script and substitutes the values.\n\n#### Limitations\n\n- If you use _`params`_, you can\'t use _`extern`_.\n',
        ),
      ),
    ),
    dialect: v.optional(DialectSchema),
    now: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specifies the time that should be reported as `now` in the query.\nDefault is the server `now` time.\n',
        ),
      ),
    ),
  }),
  v.description('Query InfluxDB with the Flux language'),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const PackageSchema = v.pipe(
  v.partial(
    v.object({
      type: NodeTypeSchema,
      path: v.pipe(v.string(), v.description('Package import path')),
      package: v.pipe(v.string(), v.description('Package name')),
      files: v.pipe(v.array(FileSchema), v.description('Package files')),
    }),
  ),
  v.description('Represents a complete package source tree.'),
)

export type Package = v.InferOutput<typeof PackageSchema>

export const DeletePredicateRequestSchema = v.pipe(
  v.object({
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe earliest time to delete from.\n',
      ),
    ),
    stop: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe latest time to delete from.\n',
      ),
    ),
    predicate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An expression in [delete predicate syntax](https://docs.influxdata.com/influxdb/latest/reference/syntax/delete-predicate/).\n',
        ),
        v.metadata({ examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'] }),
      ),
    ),
  }),
  v.description('The delete predicate request.'),
)

export type DeletePredicateRequest = v.InferOutput<typeof DeletePredicateRequestSchema>

export const AuthorizationUpdateRequestSchema = v.object({
  status: v.pipe(
    v.optional(v.picklist(['active', 'inactive']), 'active'),
    v.description(
      'Status of the token. If `inactive`, InfluxDB rejects requests that use the token.',
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.description('A description of the token.'))),
})

export type AuthorizationUpdateRequest = v.InferOutput<typeof AuthorizationUpdateRequestSchema>

export const ResourceSchema = v.object({
  type: v.pipe(
    v.picklist([
      'authorizations',
      'buckets',
      'dashboards',
      'orgs',
      'tasks',
      'telegrafs',
      'users',
      'variables',
      'secrets',
      'labels',
      'views',
      'documents',
      'notificationRules',
      'notificationEndpoints',
      'checks',
      'dbrp',
      'annotations',
      'sources',
      'scrapers',
      'notebooks',
      'remotes',
      'replications',
      'instance',
      'flows',
      'functions',
      'subscriptions',
    ]),
    v.description("A resource type.\nIdentifies the API resource's type (or _kind_).\n"),
  ),
  id: v.optional(
    v.pipe(v.string(), v.description('A resource ID.\nIdentifies a specific resource.\n')),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the resource.\n_Note: not all resource types have a `name` property_.\n',
      ),
    ),
  ),
  orgID: v.optional(
    v.pipe(
      v.string(),
      v.description('An organization ID.\nIdentifies the organization that owns the resource.\n'),
    ),
  ),
  org: v.optional(
    v.pipe(
      v.string(),
      v.description('An organization name.\nThe organization that owns the resource.\n'),
    ),
  ),
})

export type Resource = v.InferOutput<typeof ResourceSchema>

export const PermissionSchema = v.object({
  action: v.picklist(['read', 'write']),
  resource: ResourceSchema,
})

export type Permission = v.InferOutput<typeof PermissionSchema>

export const LinkSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('URI of resource.'),
  v.metadata({ readOnly: true }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const AuthorizationSchema = v.intersect([
  AuthorizationUpdateRequestSchema,
  v.partial(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      orgID: v.pipe(
        v.string(),
        v.description(
          'The organization ID.\nSpecifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that the authorization is scoped to.\n',
        ),
      ),
      permissions: v.pipe(
        v.pipe(v.array(PermissionSchema), v.minLength(1)),
        v.description(
          'The list of permissions.\nAn authorization must have at least one permission.\n',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The authorization ID.'),
        v.metadata({ readOnly: true }),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'The API token.\nThe token value is unique to the authorization.\n[API tokens](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) are\nused to authenticate and authorize InfluxDB API requests and `influx`\nCLI commands--after receiving the request, InfluxDB checks that the\ntoken is valid and that the `permissions` allow the requested action(s).\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      userID: v.pipe(
        v.string(),
        v.description(
          'The user ID. Specifies the [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that owns the authorization. If _scoped_, the user that the authorization is scoped to; otherwise, the creator of the authorization.',
        ),
        v.metadata({ readOnly: true }),
      ),
      user: v.pipe(
        v.string(),
        v.description(
          'The user name.\nSpecifies the [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that owns the authorization.\nIf the authorization is _scoped_ to a user, the user;\notherwise, the creator of the authorization.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      org: v.pipe(
        v.string(),
        v.description(
          'The organization name.\nSpecifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization)\nthat the token is scoped to.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      links: v.pipe(
        v.partial(
          v.object({
            self: v.pipe(LinkSchema, v.metadata({ readOnly: true })),
            user: v.pipe(LinkSchema, v.metadata({ readOnly: true })),
          }),
        ),
        v.metadata({
          examples: [{ self: '/api/v2/authorizations/1', user: '/api/v2/users/12' }],
          readOnly: true,
        }),
      ),
    }),
  ),
])

export type Authorization = v.InferOutput<typeof AuthorizationSchema>

export const LinksSchema = v.pipe(
  v.object({ next: v.optional(LinkSchema), self: LinkSchema, prev: v.optional(LinkSchema) }),
  v.description('URI pointers for additional paged results.\n'),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const AuthorizationsSchema = v.partial(
  v.object({
    links: v.pipe(LinksSchema, v.metadata({ readOnly: true })),
    authorizations: v.array(AuthorizationSchema),
  }),
)

export type Authorizations = v.InferOutput<typeof AuthorizationsSchema>

export const AuthorizationPostRequestSchema = v.intersect([
  AuthorizationUpdateRequestSchema,
  v.partial(
    v.object({
      orgID: v.pipe(
        v.string(),
        v.description(
          'An organization ID.\nSpecifies the organization that owns the authorization.\n',
        ),
      ),
      userID: v.pipe(
        v.string(),
        v.description(
          "A user ID.\nSpecifies the user that the authorization is scoped to.\n\nWhen a user authenticates with username and password,\nInfluxDB generates a _user session_ with all the permissions\nspecified by all the user's authorizations.\n",
        ),
      ),
      permissions: v.pipe(
        v.pipe(v.array(PermissionSchema), v.minLength(1)),
        v.description(
          'A list of permissions for an authorization.\nIn the list, provide at least one `permission` object.\n\nIn a `permission`, the `resource.type` property grants access to all\nresources of the specified type.\nTo grant access to only a specific resource, specify the\n`resource.id` property.\n',
        ),
      ),
    }),
  ),
])

export type AuthorizationPostRequest = v.InferOutput<typeof AuthorizationPostRequestSchema>

export const RetentionRuleSchema = v.object({
  type: v.optional(v.literal('expire'), 'expire'),
  everySeconds: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      2592000n,
    ),
    v.description(
      'The duration in seconds for how long data will be kept in the database.\nThe default duration is 2592000 (30 days).\n0 represents infinite retention.\n',
    ),
    v.metadata({ examples: [86400] }),
  ),
  shardGroupDurationSeconds: v.optional(
    v.pipe(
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
      v.description(
        'The shard group duration.\nThe duration or interval (in seconds) that each shard group covers.\n\n#### InfluxDB Cloud\n\n- Does not use `shardGroupDurationsSeconds`.\n\n#### InfluxDB OSS\n\n- Default value depends on the\n[bucket retention period](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/#shard-group-duration).\n',
      ),
    ),
  ),
})

export type RetentionRule = v.InferOutput<typeof RetentionRuleSchema>

export const RetentionRulesSchema = v.pipe(
  v.array(RetentionRuleSchema),
  v.description(
    "Retention rules to expire or retain data.\nThe InfluxDB `/api/v2` API uses `RetentionRules` to configure the [retention period](https://docs.influxdata.com/influxdb/latest/reference/glossary/#retention-period).\n\n#### InfluxDB Cloud\n\n- `retentionRules` is required.\n\n#### InfluxDB OSS\n\n- `retentionRules` isn't required.\n",
  ),
)

export type RetentionRules = v.InferOutput<typeof RetentionRulesSchema>

export const SchemaTypeSchema = v.picklist(['implicit', 'explicit'])

export type SchemaType = v.InferOutput<typeof SchemaTypeSchema>

export const PostBucketRequestSchema = v.object({
  orgID: v.pipe(
    v.string(),
    v.description('The organization ID.\nSpecifies the organization that owns the bucket.\n'),
  ),
  name: v.pipe(v.string(), v.description('The bucket name.\n')),
  description: v.optional(v.pipe(v.string(), v.description('A description of the bucket.\n'))),
  rp: v.pipe(
    v.optional(v.string(), '0'),
    v.description(
      'The retention policy for the bucket.\nFor InfluxDB 1.x, specifies the duration of time that each data point\nin the retention policy persists.\n\nIf you need compatibility with InfluxDB 1.x, specify a value for the `rp` property;\notherwise, see the `retentionRules` property.\n\n[Retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp)\nis an InfluxDB 1.x concept.\nThe InfluxDB 2.x and Cloud equivalent is\n[retention period](https://docs.influxdata.com/influxdb/latest/reference/glossary/#retention-period).\nThe InfluxDB `/api/v2` API uses `RetentionRules` to configure the retention period.\n',
    ),
  ),
  retentionRules: v.optional(RetentionRulesSchema),
  schemaType: v.pipe(
    v.optional(SchemaTypeSchema, 'implicit'),
    v.description(
      "The schema Type. Default is `implicit`.\n\n#### InfluxDB Cloud\n\n- Use `explicit` to enforce column names, tags, fields, and data types for\nyour data.\n\n#### InfluxDB OSS\n\n- Doesn't support `explicit` bucket schemas.\n",
    ),
  ),
})

export type PostBucketRequest = v.InferOutput<typeof PostBucketRequestSchema>

export const LabelSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    orgID: v.pipe(v.string(), v.metadata({ readOnly: true })),
    name: v.string(),
    properties: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Key-value pairs associated with this label.\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
      ),
      v.metadata({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] }),
    ),
  }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const LabelsSchema = v.array(LabelSchema)

export type Labels = v.InferOutput<typeof LabelsSchema>

export const BucketSchema = v.object({
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          labels: v.pipe(LinkSchema, v.description('The URL to retrieve labels for this bucket.')),
          members: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve members that can read this bucket.'),
          ),
          org: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve parent organization for this bucket.'),
          ),
          owners: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve owners that can read and write to this bucket.'),
          ),
          self: v.pipe(LinkSchema, v.description('The URL for this bucket.')),
          write: v.pipe(
            LinkSchema,
            v.description('The URL to write line protocol to this bucket.'),
          ),
        }),
      ),
      v.metadata({
        examples: [
          {
            labels: '/api/v2/buckets/1/labels',
            members: '/api/v2/buckets/1/members',
            org: '/api/v2/orgs/2',
            owners: '/api/v2/buckets/1/owners',
            self: '/api/v2/buckets/1',
            write: '/api/v2/write?org=2&bucket=1',
          },
        ],
        readOnly: true,
      }),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.pipe(v.optional(v.picklist(['user', 'system']), 'user'), v.metadata({ readOnly: true })),
  name: v.string(),
  description: v.optional(v.string()),
  orgID: v.optional(v.string()),
  rp: v.optional(v.string()),
  schemaType: v.optional(SchemaTypeSchema, 'implicit'),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  retentionRules: RetentionRulesSchema,
  labels: v.optional(LabelsSchema),
})

export type Bucket = v.InferOutput<typeof BucketSchema>

export const BucketsSchema = v.partial(
  v.object({
    links: v.pipe(LinksSchema, v.metadata({ readOnly: true })),
    buckets: v.array(BucketSchema),
  }),
)

export type Buckets = v.InferOutput<typeof BucketsSchema>

export const PatchRetentionRuleSchema = v.object({
  type: v.optional(v.literal('expire'), 'expire'),
  everySeconds: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      2592000n,
    ),
    v.description(
      'The number of seconds to keep data.\nDefault duration is `2592000` (30 days).\n`0` represents infinite retention.\n',
    ),
    v.metadata({ examples: [86400] }),
  ),
  shardGroupDurationSeconds: v.optional(
    v.pipe(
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
      v.description(
        "The [shard group duration](https://docs.influxdata.com/influxdb/latest/reference/glossary/#shard).\nThe number of seconds that each shard group covers.\n\n#### InfluxDB Cloud\n\n- Doesn't use `shardGroupDurationsSeconds`.\n\n#### InfluxDB OSS\n\n- Default value depends on the [bucket retention period](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/#shard-group-duration).\n\n#### Related guides\n\n- InfluxDB [shards and shard groups](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/)\n",
      ),
    ),
  ),
})

export type PatchRetentionRule = v.InferOutput<typeof PatchRetentionRuleSchema>

export const PatchRetentionRulesSchema = v.pipe(
  v.array(PatchRetentionRuleSchema),
  v.description('Updates to rules to expire or retain data. No rules means no updates.'),
)

export type PatchRetentionRules = v.InferOutput<typeof PatchRetentionRulesSchema>

export const PatchBucketRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the bucket.\n')),
      description: v.pipe(v.string(), v.description('A description of the bucket.\n')),
      retentionRules: PatchRetentionRulesSchema,
    }),
  ),
  v.description('An object that contains updated bucket properties to apply.\n'),
)

export type PatchBucketRequest = v.InferOutput<typeof PatchBucketRequestSchema>

export const LogEventSchema = v.partial(
  v.object({
    time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time ([RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp)) that the event occurred.',
      ),
      v.metadata({ examples: ['2006-01-02T15:04:05.999999999Z07:00'], readOnly: true }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A description of the event that occurred.'),
      v.metadata({ examples: ['Halt and catch fire'], readOnly: true }),
    ),
    runID: v.pipe(
      v.string(),
      v.description('The ID of the task run that generated the event.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type LogEvent = v.InferOutput<typeof LogEventSchema>

export const LogsSchema = v.partial(
  v.object({ events: v.pipe(v.array(LogEventSchema), v.metadata({ readOnly: true })) }),
)

export type Logs = v.InferOutput<typeof LogsSchema>

export const OrganizationSchema = v.object({
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          self: LinkSchema,
          members: LinkSchema,
          owners: LinkSchema,
          labels: LinkSchema,
          secrets: LinkSchema,
          buckets: LinkSchema,
          tasks: LinkSchema,
          dashboards: LinkSchema,
        }),
      ),
      v.metadata({
        examples: [
          {
            self: '/api/v2/orgs/1',
            members: '/api/v2/orgs/1/members',
            owners: '/api/v2/orgs/1/owners',
            labels: '/api/v2/orgs/1/labels',
            secrets: '/api/v2/orgs/1/secrets',
            buckets: '/api/v2/buckets?org=myorg',
            tasks: '/api/v2/tasks?org=myorg',
            dashboards: '/api/v2/dashboards?org=myorg',
          },
        ],
        readOnly: true,
      }),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  name: v.string(),
  defaultStorageType: v.optional(
    v.pipe(
      v.picklist(['tsm', 'iox']),
      v.description('Discloses whether the organization uses TSM or IOx.'),
    ),
  ),
  description: v.optional(v.string()),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  status: v.pipe(
    v.optional(v.picklist(['active', 'inactive']), 'active'),
    v.description('If inactive, the organization is inactive.'),
  ),
})

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const OrganizationsSchema = v.partial(
  v.object({ links: LinksSchema, orgs: v.array(OrganizationSchema) }),
)

export type Organizations = v.InferOutput<typeof OrganizationsSchema>

export const PostOrganizationRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the organization.\n')),
  description: v.optional(
    v.pipe(v.string(), v.description('The description of the organization.\n')),
  ),
})

export type PostOrganizationRequest = v.InferOutput<typeof PostOrganizationRequestSchema>

export const PatchOrganizationRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the organization.\n')),
      description: v.pipe(v.string(), v.description('The description of the organization.\n')),
    }),
  ),
  v.description('An object that contains updated organization properties to apply.\n'),
)

export type PatchOrganizationRequest = v.InferOutput<typeof PatchOrganizationRequestSchema>

export const TemplateKindSchema = v.picklist([
  'Bucket',
  'Check',
  'CheckDeadman',
  'CheckThreshold',
  'Dashboard',
  'Label',
  'NotificationEndpoint',
  'NotificationEndpointHTTP',
  'NotificationEndpointPagerDuty',
  'NotificationEndpointSlack',
  'NotificationRule',
  'Task',
  'Telegraf',
  'Variable',
])

export type TemplateKind = v.InferOutput<typeof TemplateKindSchema>

export const TemplateSchema = v.array(
  v.pipe(
    v.partial(
      v.object({
        apiVersion: v.pipe(v.string(), v.metadata({ examples: ['influxdata.com/v2alpha1'] })),
        kind: TemplateKindSchema,
        metadata: v.pipe(
          v.partial(v.object({ name: v.string() })),
          v.description(
            'Metadata properties used for the resource when the template is applied.\n',
          ),
        ),
        spec: v.pipe(
          v.object({}),
          v.description(
            'Configuration properties used for the resource when the template is applied.\nKey-value pairs map to the specification for the resource.\n\nThe following code samples show `spec` configurations for template resources:\n\n- A bucket:\n\n```json\n{ "spec": {\n    "name": "iot_center",\n    "retentionRules": [{\n        "everySeconds": 2.592e+06,\n        "type": "expire"\n      }]\n  }\n}\n```\n\n- A variable:\n\n```json\n{ "spec": {\n    "language": "flux",\n    "name": "Node_Service",\n    "query": "import \\"influxdata/influxdb/v1\\"\\r\\nv1.tagValues(bucket: \\"iot_center\\",\n        tag: \\"service\\")",\n    "type": "query"\n  }\n}\n```\n',
          ),
        ),
      }),
    ),
    v.description('A template entry.\nDefines an InfluxDB resource in a template.\n'),
  ),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateApplySchema = v.partial(
  v.object({
    dryRun: v.pipe(
      v.boolean(),
      v.description(
        "Only applies a dry run of the templates passed in the request.\n\n- Validates the template and generates a resource diff and summary.\n- Doesn't install templates or make changes to the InfluxDB instance.\n",
      ),
    ),
    orgID: v.pipe(
      v.string(),
      v.description(
        'Organization ID.\nInfluxDB applies templates to this organization.\nThe organization owns all resources created by the template.\n\nTo find your organization, see how to\n[view organizations](https://docs.influxdata.com/influxdb/latest/organizations/view-orgs/).\n',
      ),
    ),
    stackID: v.pipe(
      v.string(),
      v.description(
        'ID of the stack to update.\n\nTo apply templates to an existing stack in the organization, use the `stackID` parameter.\nIf you apply templates without providing a stack ID,\nInfluxDB initializes a new stack with all new resources.\n\nTo find a stack ID, use the InfluxDB [`/api/v2/stacks` API endpoint](#operation/ListStacks) to list stacks.\n\n#### Related guides\n\n- [Stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/)\n- [View stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/view/)\n',
      ),
    ),
    template: v.pipe(
      v.partial(
        v.object({
          contentType: v.string(),
          sources: v.array(v.string()),
          contents: TemplateSchema,
        }),
      ),
      v.description(
        "A template object to apply.\nA template object has a `contents` property\nwith an array of InfluxDB resource configurations.\n\nPass `template` to apply only one template object.\nIf you use `template`, you can't use the `templates` parameter.\nIf you want to apply multiple template objects, use `templates` instead.\n",
      ),
    ),
    templates: v.pipe(
      v.array(
        v.partial(
          v.object({
            contentType: v.string(),
            sources: v.array(v.string()),
            contents: TemplateSchema,
          }),
        ),
      ),
      v.description(
        "A list of template objects to apply.\nA template object has a `contents` property\nwith an array of InfluxDB resource configurations.\n\nUse the `templates` parameter to apply multiple template objects.\nIf you use `templates`, you can't use the `template` parameter.\n",
      ),
    ),
    envRefs: v.pipe(
      v.record(
        v.string(),
        v.union([v.string(), v.pipe(v.number(), v.integer()), v.number(), v.boolean()]),
      ),
      v.description(
        'An object with key-value pairs that map to **environment references** in templates.\n\nEnvironment references in templates are `envRef` objects with an `envRef.key`\nproperty.\nTo substitute a custom environment reference value when applying templates,\npass `envRefs` with the `envRef.key` and the value.\n\nWhen you apply a template, InfluxDB replaces `envRef` objects in the template\nwith the values that you provide in the `envRefs` parameter.\nFor more examples, see how to [define environment references](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#define-environment-references).\n\nThe following template fields may use environment references:\n\n  - `metadata.name`\n  - `spec.endpointName`\n  - `spec.associations.name`\n\nFor more information about including environment references in template fields, see how to\n[include user-definable resource names](https://docs.influxdata.com/influxdb/latest/influxdb-templates/create/#include-user-definable-resource-names).\n',
      ),
    ),
    secrets: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'An object with key-value pairs that map to **secrets** in queries.\n\nQueries may reference secrets stored in InfluxDB--for example,\nthe following Flux script retrieves `POSTGRES_USERNAME` and `POSTGRES_PASSWORD`\nsecrets and then uses them to connect to a PostgreSQL database:\n\n```js\nimport "sql"\nimport "influxdata/influxdb/secrets"\n\nusername = secrets.get(key: "POSTGRES_USERNAME")\npassword = secrets.get(key: "POSTGRES_PASSWORD")\n\nsql.from(\n  driverName: "postgres",\n  dataSourceName: "postgresql://${username}:${password}@localhost:5432",\n  query: "SELECT * FROM example_table",\n)\n```\n\nTo define secret values in your `/api/v2/templates/apply` request,\npass the `secrets` parameter with key-value pairs--for example:\n\n```json\n{\n  ...\n  "secrets": {\n    "POSTGRES_USERNAME": "pguser",\n    "POSTGRES_PASSWORD": "foo"\n  }\n  ...\n}\n```\n\nInfluxDB stores the key-value pairs as secrets that you can access with `secrets.get()`.\nOnce stored, you can\'t view secret values in InfluxDB.\n\n#### Related guides\n\n- [How to pass secrets when installing a template](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#pass-secrets-when-installing-a-template)\n',
      ),
    ),
    remotes: v.pipe(
      v.array(v.object({ url: v.string(), contentType: v.optional(v.string()) })),
      v.description(
        'A list of URLs for template files.\n\nTo apply a template manifest file located at a URL, pass `remotes`\nwith an array that contains the URL.\n',
      ),
    ),
    actions: v.pipe(
      v.array(
        v.union([
          v.partial(
            v.object({
              action: v.literal('skipKind'),
              properties: v.object({ kind: TemplateKindSchema }),
            }),
          ),
          v.partial(
            v.object({
              action: v.literal('skipResource'),
              properties: v.object({ kind: TemplateKindSchema, resourceTemplateName: v.string() }),
            }),
          ),
        ]),
      ),
      v.description(
        'A list of `action` objects.\nActions let you customize how InfluxDB applies templates in the request.\n\nYou can use the following actions to prevent creating or updating resources:\n\n- A `skipKind` action skips template resources of a specified `kind`.\n- A `skipResource` action skips template resources with a specified `metadata.name`\n  and `kind`.\n',
      ),
    ),
  }),
)

export type TemplateApply = v.InferOutput<typeof TemplateApplySchema>

export const TemplateExportByIDSchema = v.partial(
  v.object({
    stackID: v.string(),
    orgIDs: v.array(
      v.partial(
        v.object({
          orgID: v.string(),
          resourceFilters: v.partial(
            v.object({ byLabel: v.array(v.string()), byResourceKind: v.array(TemplateKindSchema) }),
          ),
        }),
      ),
    ),
    resources: v.array(
      v.object({
        id: v.string(),
        kind: TemplateKindSchema,
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'if defined with id, name is used for resource exported by id. if defined independently, resources strictly matching name are exported',
            ),
          ),
        ),
      }),
    ),
  }),
)

export type TemplateExportByID = v.InferOutput<typeof TemplateExportByIDSchema>

export const TemplateExportByNameSchema = v.partial(
  v.object({
    stackID: v.string(),
    orgIDs: v.array(
      v.partial(
        v.object({
          orgID: v.string(),
          resourceFilters: v.partial(
            v.object({ byLabel: v.array(v.string()), byResourceKind: v.array(TemplateKindSchema) }),
          ),
        }),
      ),
    ),
    resources: v.array(v.object({ kind: TemplateKindSchema, name: v.string() })),
  }),
)

export type TemplateExportByName = v.InferOutput<typeof TemplateExportByNameSchema>

export const TemplateEnvReferencesSchema = v.array(
  v.object({
    resourceField: v.pipe(
      v.string(),
      v.description('Field the environment reference corresponds too'),
    ),
    envRefKey: v.pipe(
      v.string(),
      v.description(
        'Key identified as environment reference and is the key identified in the template',
      ),
    ),
    value: v.optional(
      v.pipe(
        v.union([
          v.nullable(v.string()),
          v.nullable(v.pipe(v.number(), v.integer())),
          v.nullable(v.number()),
          v.nullable(v.boolean()),
        ]),
        v.description('Value provided to fulfill reference'),
      ),
    ),
    defaultValue: v.optional(
      v.pipe(
        v.union([
          v.nullable(v.string()),
          v.nullable(v.pipe(v.number(), v.integer())),
          v.nullable(v.number()),
          v.nullable(v.boolean()),
        ]),
        v.description(
          'Default value that will be provided for the reference when no value is provided',
        ),
      ),
    ),
  }),
)

export type TemplateEnvReferences = v.InferOutput<typeof TemplateEnvReferencesSchema>

export const TemplateSummaryLabelSchema = v.partial(
  v.object({
    id: v.string(),
    orgID: v.string(),
    kind: TemplateKindSchema,
    templateMetaName: v.string(),
    name: v.string(),
    properties: v.partial(v.object({ color: v.string(), description: v.string() })),
    envReferences: TemplateEnvReferencesSchema,
  }),
)

export type TemplateSummaryLabel = v.InferOutput<typeof TemplateSummaryLabelSchema>

export const QueryEditModeSchema = v.picklist(['builder', 'advanced'])

export type QueryEditMode = v.InferOutput<typeof QueryEditModeSchema>

export const BuilderAggregateFunctionTypeSchema = v.picklist(['filter', 'group'])

export type BuilderAggregateFunctionType = v.InferOutput<typeof BuilderAggregateFunctionTypeSchema>

export const BuilderTagsTypeSchema = v.partial(
  v.object({
    key: v.string(),
    values: v.array(v.string()),
    aggregateFunctionType: BuilderAggregateFunctionTypeSchema,
  }),
)

export type BuilderTagsType = v.InferOutput<typeof BuilderTagsTypeSchema>

export const BuilderFunctionsTypeSchema = v.partial(v.object({ name: v.string() }))

export type BuilderFunctionsType = v.InferOutput<typeof BuilderFunctionsTypeSchema>

export const BuilderConfigSchema = v.partial(
  v.object({
    buckets: v.array(v.string()),
    tags: v.array(BuilderTagsTypeSchema),
    functions: v.array(BuilderFunctionsTypeSchema),
    aggregateWindow: v.partial(v.object({ period: v.string(), fillValues: v.boolean() })),
  }),
)

export type BuilderConfig = v.InferOutput<typeof BuilderConfigSchema>

export const DashboardQuerySchema = v.partial(
  v.object({
    text: v.pipe(v.string(), v.description('The text of the Flux query.')),
    editMode: QueryEditModeSchema,
    name: v.string(),
    builderConfig: BuilderConfigSchema,
  }),
)

export type DashboardQuery = v.InferOutput<typeof DashboardQuerySchema>

export const TaskStatusTypeSchema = v.pipe(
  v.picklist(['active', 'inactive']),
  v.description('`inactive` cancels scheduled runs and prevents manual runs of the task.\n'),
)

export type TaskStatusType = v.InferOutput<typeof TaskStatusTypeSchema>

export const CheckBaseSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  name: v.string(),
  orgID: v.pipe(v.string(), v.description('The ID of the organization that owns this check.')),
  taskID: v.optional(
    v.pipe(v.string(), v.description('The ID of the task associated with this check.')),
  ),
  ownerID: v.optional(
    v.pipe(
      v.string(),
      v.description('The ID of creator used to create this check.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  query: DashboardQuerySchema,
  status: v.optional(TaskStatusTypeSchema),
  description: v.optional(
    v.pipe(v.string(), v.description('An optional description of the check.')),
  ),
  latestCompleted: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  lastRunStatus: v.optional(
    v.pipe(v.picklist(['failed', 'success', 'canceled']), v.metadata({ readOnly: true })),
  ),
  lastRunError: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  labels: v.optional(LabelsSchema),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          self: v.pipe(LinkSchema, v.description('The URL for this check.')),
          labels: v.pipe(LinkSchema, v.description('The URL to retrieve labels for this check.')),
          members: v.pipe(LinkSchema, v.description('The URL to retrieve members for this check.')),
          owners: v.pipe(LinkSchema, v.description('The URL to retrieve owners for this check.')),
          query: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve the Flux script for this check.'),
          ),
        }),
      ),
      v.metadata({
        examples: [
          {
            self: '/api/v2/checks/1',
            labels: '/api/v2/checks/1/labels',
            members: '/api/v2/checks/1/members',
            owners: '/api/v2/checks/1/owners',
            query: '/api/v2/checks/1/query',
          },
        ],
        readOnly: true,
      }),
    ),
  ),
})

export type CheckBase = v.InferOutput<typeof CheckBaseSchema>

export const CheckStatusLevelSchema = v.pipe(
  v.picklist(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN']),
  v.description('The state to record if check matches a criteria.'),
)

export type CheckStatusLevel = v.InferOutput<typeof CheckStatusLevelSchema>

export const DeadmanCheckSchema = v.intersect([
  CheckBaseSchema,
  v.object({
    type: v.literal('deadman'),
    timeSince: v.optional(
      v.pipe(v.string(), v.description('String duration before deadman triggers.')),
    ),
    staleTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'String duration for time that a series is considered stale and should not trigger deadman.',
        ),
      ),
    ),
    reportZero: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If only zero values reported since time, trigger an alert'),
      ),
    ),
    level: v.optional(CheckStatusLevelSchema),
    every: v.optional(v.pipe(v.string(), v.description('Check repetition interval.'))),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.description('Duration to delay after the schedule, before executing check.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.partial(v.object({ key: v.string(), value: v.string() }))),
        v.description('List of tags to write to each status.'),
      ),
    ),
    statusMessageTemplate: v.optional(
      v.pipe(
        v.string(),
        v.description('The template used to generate and write a status message.'),
      ),
    ),
  }),
])

export type DeadmanCheck = v.InferOutput<typeof DeadmanCheckSchema>

export const ThresholdBaseSchema = v.partial(
  v.object({
    level: CheckStatusLevelSchema,
    allValues: v.pipe(
      v.boolean(),
      v.description('If true, only alert if all values meet threshold.'),
    ),
  }),
)

export type ThresholdBase = v.InferOutput<typeof ThresholdBaseSchema>

export const GreaterThresholdSchema = v.intersect([
  ThresholdBaseSchema,
  v.object({
    type: v.literal('greater'),
    value: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
])

export type GreaterThreshold = v.InferOutput<typeof GreaterThresholdSchema>

export const LesserThresholdSchema = v.intersect([
  ThresholdBaseSchema,
  v.object({
    type: v.literal('lesser'),
    value: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
])

export type LesserThreshold = v.InferOutput<typeof LesserThresholdSchema>

export const RangeThresholdSchema = v.intersect([
  ThresholdBaseSchema,
  v.object({
    type: v.literal('range'),
    min: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    max: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    within: v.boolean(),
  }),
])

export type RangeThreshold = v.InferOutput<typeof RangeThresholdSchema>

export const ThresholdSchema = v.union([
  v.intersect([GreaterThresholdSchema, v.object({ type: v.literal('greater') })]),
  v.intersect([LesserThresholdSchema, v.object({ type: v.literal('lesser') })]),
  v.intersect([RangeThresholdSchema, v.object({ type: v.literal('range') })]),
])

export type Threshold = v.InferOutput<typeof ThresholdSchema>

export const ThresholdCheckSchema = v.intersect([
  CheckBaseSchema,
  v.object({
    type: v.literal('threshold'),
    thresholds: v.optional(v.array(ThresholdSchema)),
    every: v.optional(v.pipe(v.string(), v.description('Check repetition interval.'))),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.description('Duration to delay after the schedule, before executing check.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.partial(v.object({ key: v.string(), value: v.string() }))),
        v.description('List of tags to write to each status.'),
      ),
    ),
    statusMessageTemplate: v.optional(
      v.pipe(
        v.string(),
        v.description('The template used to generate and write a status message.'),
      ),
    ),
  }),
])

export type ThresholdCheck = v.InferOutput<typeof ThresholdCheckSchema>

export const CustomCheckSchema = v.intersect([
  CheckBaseSchema,
  v.object({ type: v.literal('custom') }),
])

export type CustomCheck = v.InferOutput<typeof CustomCheckSchema>

export const CheckDiscriminatorSchema = v.union([
  v.intersect([DeadmanCheckSchema, v.object({ type: v.literal('deadman') })]),
  v.intersect([ThresholdCheckSchema, v.object({ type: v.literal('threshold') })]),
  v.intersect([CustomCheckSchema, v.object({ type: v.literal('custom') })]),
])

export type CheckDiscriminator = v.InferOutput<typeof CheckDiscriminatorSchema>

export const DashboardColorSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique ID of the view color.')),
    type: v.pipe(
      v.picklist(['min', 'max', 'threshold', 'scale', 'text', 'background']),
      v.description('Type is how the color is used.'),
    ),
    hex: v.pipe(v.pipe(v.string(), v.codePoints(7)), v.description('The hex number of the color')),
    name: v.pipe(v.string(), v.description('The user-facing name of the hex color.')),
    value: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The data value mapped to this color.'),
    ),
  }),
  v.description('Defines an encoding of data value into color space.'),
)

export type DashboardColor = v.InferOutput<typeof DashboardColorSchema>

export const AxisScaleSchema = v.pipe(
  v.picklist(['log', 'linear']),
  v.description('Scale is the axis formatting scale. Supported: "log", "linear"'),
)

export type AxisScale = v.InferOutput<typeof AxisScaleSchema>

export const AxisSchema = v.pipe(
  v.partial(
    v.object({
      bounds: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(2)),
        v.description(
          'The extents of the axis in the form [lower, upper]. Clients determine whether bounds are inclusive or exclusive of their limits.',
        ),
      ),
      label: v.pipe(v.string(), v.description('Description of the axis.')),
      prefix: v.pipe(v.string(), v.description('Label prefix for formatting axis values.')),
      suffix: v.pipe(v.string(), v.description('Label suffix for formatting axis values.')),
      base: v.pipe(v.picklist(['', '2', '10']), v.description('Radix for formatting axis values.')),
      scale: AxisScaleSchema,
    }),
  ),
  v.description('Axis used in a visualization.'),
)

export type Axis = v.InferOutput<typeof AxisSchema>

export const AxesSchema = v.pipe(
  v.object({ x: AxisSchema, y: AxisSchema }),
  v.description("The viewport for a View's visualizations"),
)

export type Axes = v.InferOutput<typeof AxesSchema>

export const StaticLegendSchema = v.pipe(
  v.partial(
    v.object({
      colorizeRows: v.boolean(),
      heightRatio: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      show: v.boolean(),
      opacity: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      orientationThreshold: v.pipe(v.number(), v.integer()),
      valueAxis: v.string(),
      widthRatio: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.description('StaticLegend represents the options specific to the static legend'),
)

export type StaticLegend = v.InferOutput<typeof StaticLegendSchema>

export const DecimalPlacesSchema = v.pipe(
  v.partial(
    v.object({
      isEnforced: v.pipe(
        v.boolean(),
        v.description('Indicates whether decimal point setting should be enforced'),
      ),
      digits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of digits after decimal to display'),
      ),
    }),
  ),
  v.description(
    'Indicates whether decimal places should be enforced, and how many digits it should show.',
  ),
)

export type DecimalPlaces = v.InferOutput<typeof DecimalPlacesSchema>

export const LinePlusSingleStatPropertiesSchema = v.object({
  adaptiveZoomHide: v.optional(v.boolean()),
  timeFormat: v.optional(v.string()),
  type: v.literal('line-plus-single-stat'),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  axes: AxesSchema,
  staticLegend: v.optional(StaticLegendSchema),
  xColumn: v.optional(v.string()),
  generateXAxisTicks: v.optional(v.array(v.string())),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yColumn: v.optional(v.string()),
  generateYAxisTicks: v.optional(v.array(v.string())),
  yTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  shadeBelow: v.optional(v.boolean()),
  hoverDimension: v.optional(v.picklist(['auto', 'x', 'y', 'xy'])),
  position: v.picklist(['overlaid', 'stacked']),
  prefix: v.string(),
  suffix: v.string(),
  decimalPlaces: DecimalPlacesSchema,
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
})

export type LinePlusSingleStatProperties = v.InferOutput<typeof LinePlusSingleStatPropertiesSchema>

export const ColorMappingSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description(
    'A color mapping is an object that maps time series data to a UI color scheme to allow the UI to render graphs consistent colors across reloads.',
  ),
  v.metadata({
    examples: [
      {
        series_id_1: '#edf529',
        series_id_2: '#edf529',
        measurement_birdmigration_europe: '#663cd0',
        'configcat_deployments-autopromotionblocker': '#663cd0',
      },
    ],
  }),
)

export type ColorMapping = v.InferOutput<typeof ColorMappingSchema>

export const XYGeomSchema = v.picklist([
  'line',
  'step',
  'stacked',
  'bar',
  'monotoneX',
  'stepBefore',
  'stepAfter',
])

export type XYGeom = v.InferOutput<typeof XYGeomSchema>

export const XYViewPropertiesSchema = v.object({
  adaptiveZoomHide: v.optional(v.boolean()),
  timeFormat: v.optional(v.string()),
  type: v.literal('xy'),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  colorMapping: v.optional(
    v.pipe(
      ColorMappingSchema,
      v.description('An object that contains information about the color mapping'),
    ),
  ),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  axes: AxesSchema,
  staticLegend: v.optional(StaticLegendSchema),
  xColumn: v.optional(v.string()),
  generateXAxisTicks: v.optional(v.array(v.string())),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yColumn: v.optional(v.string()),
  generateYAxisTicks: v.optional(v.array(v.string())),
  yTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  shadeBelow: v.optional(v.boolean()),
  hoverDimension: v.optional(v.picklist(['auto', 'x', 'y', 'xy'])),
  position: v.picklist(['overlaid', 'stacked']),
  geom: XYGeomSchema,
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
})

export type XYViewProperties = v.InferOutput<typeof XYViewPropertiesSchema>

export const SingleStatViewPropertiesSchema = v.object({
  type: v.literal('single-stat'),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  prefix: v.string(),
  tickPrefix: v.string(),
  suffix: v.string(),
  tickSuffix: v.string(),
  staticLegend: v.optional(StaticLegendSchema),
  decimalPlaces: DecimalPlacesSchema,
})

export type SingleStatViewProperties = v.InferOutput<typeof SingleStatViewPropertiesSchema>

export const HistogramViewPropertiesSchema = v.object({
  type: v.literal('histogram'),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  xColumn: v.string(),
  fillColumns: v.array(v.string()),
  xDomain: v.array(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xAxisLabel: v.string(),
  position: v.picklist(['overlaid', 'stacked']),
  binCount: v.pipe(v.number(), v.integer()),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
})

export type HistogramViewProperties = v.InferOutput<typeof HistogramViewPropertiesSchema>

export const GaugeViewPropertiesSchema = v.object({
  type: v.literal('gauge'),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  prefix: v.string(),
  tickPrefix: v.string(),
  suffix: v.string(),
  tickSuffix: v.string(),
  decimalPlaces: DecimalPlacesSchema,
})

export type GaugeViewProperties = v.InferOutput<typeof GaugeViewPropertiesSchema>

export const RenamableFieldSchema = v.pipe(
  v.partial(
    v.object({
      internalName: v.pipe(
        v.string(),
        v.description('The calculated name of a field.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The name that a field is renamed to by the user.'),
      ),
      visible: v.pipe(
        v.boolean(),
        v.description('Indicates whether this field should be visible on the table.'),
      ),
    }),
  ),
  v.description('Describes a field that can be renamed and made visible or invisible.'),
)

export type RenamableField = v.InferOutput<typeof RenamableFieldSchema>

export const TableViewPropertiesSchema = v.object({
  type: v.literal('table'),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  tableOptions: v.partial(
    v.object({
      verticalTimeAxis: v.pipe(
        v.boolean(),
        v.description(
          'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
        ),
      ),
      sortBy: RenamableFieldSchema,
      wrapping: v.pipe(
        v.picklist(['truncate', 'wrap', 'single-line']),
        v.description('Wrapping describes the text wrapping style to be used in table views'),
      ),
      fixFirstColumn: v.pipe(
        v.boolean(),
        v.description(
          'fixFirstColumn indicates whether the first column of the table should be locked',
        ),
      ),
    }),
  ),
  fieldOptions: v.pipe(
    v.array(RenamableFieldSchema),
    v.description(
      'fieldOptions represent the fields retrieved by the query with customization options',
    ),
  ),
  timeFormat: v.pipe(
    v.string(),
    v.description(
      'timeFormat describes the display format for time values according to moment.js date formatting',
    ),
  ),
  decimalPlaces: DecimalPlacesSchema,
})

export type TableViewProperties = v.InferOutput<typeof TableViewPropertiesSchema>

export const SimpleTableViewPropertiesSchema = v.object({
  type: v.literal('simple-table'),
  showAll: v.boolean(),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
})

export type SimpleTableViewProperties = v.InferOutput<typeof SimpleTableViewPropertiesSchema>

export const MarkdownViewPropertiesSchema = v.object({
  type: v.literal('markdown'),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
})

export type MarkdownViewProperties = v.InferOutput<typeof MarkdownViewPropertiesSchema>

export const CheckSchema = CheckDiscriminatorSchema

export type Check = v.InferOutput<typeof CheckSchema>

export const CheckViewPropertiesSchema = v.object({
  adaptiveZoomHide: v.optional(v.boolean()),
  type: v.literal('check'),
  shape: v.literal('chronograf-v2'),
  checkID: v.string(),
  check: v.optional(CheckSchema),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
})

export type CheckViewProperties = v.InferOutput<typeof CheckViewPropertiesSchema>

export const ScatterViewPropertiesSchema = v.object({
  adaptiveZoomHide: v.optional(v.boolean()),
  timeFormat: v.optional(v.string()),
  type: v.literal('scatter'),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(v.string()),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  xColumn: v.string(),
  generateXAxisTicks: v.optional(v.array(v.string())),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yColumn: v.string(),
  generateYAxisTicks: v.optional(v.array(v.string())),
  yTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  fillColumns: v.array(v.string()),
  symbolColumns: v.array(v.string()),
  xDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  yDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  xAxisLabel: v.string(),
  yAxisLabel: v.string(),
  xPrefix: v.string(),
  xSuffix: v.string(),
  yPrefix: v.string(),
  ySuffix: v.string(),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
})

export type ScatterViewProperties = v.InferOutput<typeof ScatterViewPropertiesSchema>

export const HeatmapViewPropertiesSchema = v.object({
  adaptiveZoomHide: v.optional(v.boolean()),
  timeFormat: v.optional(v.string()),
  type: v.literal('heatmap'),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(v.string()),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  xColumn: v.string(),
  generateXAxisTicks: v.optional(v.array(v.string())),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yColumn: v.string(),
  generateYAxisTicks: v.optional(v.array(v.string())),
  yTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  yDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  xAxisLabel: v.string(),
  yAxisLabel: v.string(),
  xPrefix: v.string(),
  xSuffix: v.string(),
  yPrefix: v.string(),
  ySuffix: v.string(),
  binSize: v.number(),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
})

export type HeatmapViewProperties = v.InferOutput<typeof HeatmapViewPropertiesSchema>

export const MosaicViewPropertiesSchema = v.object({
  timeFormat: v.optional(v.string()),
  type: v.literal('mosaic'),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(v.string()),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  xColumn: v.string(),
  generateXAxisTicks: v.optional(v.array(v.string())),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yLabelColumnSeparator: v.optional(v.string()),
  yLabelColumns: v.optional(v.array(v.string())),
  ySeriesColumns: v.array(v.string()),
  fillColumns: v.array(v.string()),
  xDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  yDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  xAxisLabel: v.string(),
  yAxisLabel: v.string(),
  xPrefix: v.string(),
  xSuffix: v.string(),
  yPrefix: v.string(),
  ySuffix: v.string(),
  hoverDimension: v.optional(v.picklist(['auto', 'x', 'y', 'xy'])),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
})

export type MosaicViewProperties = v.InferOutput<typeof MosaicViewPropertiesSchema>

export const BandViewPropertiesSchema = v.object({
  adaptiveZoomHide: v.optional(v.boolean()),
  timeFormat: v.optional(v.string()),
  type: v.literal('band'),
  queries: v.array(DashboardQuerySchema),
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  shape: v.literal('chronograf-v2'),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  axes: AxesSchema,
  staticLegend: v.optional(StaticLegendSchema),
  xColumn: v.optional(v.string()),
  generateXAxisTicks: v.optional(v.array(v.string())),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yColumn: v.optional(v.string()),
  generateYAxisTicks: v.optional(v.array(v.string())),
  yTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  upperColumn: v.optional(v.string()),
  mainColumn: v.optional(v.string()),
  lowerColumn: v.optional(v.string()),
  hoverDimension: v.optional(v.picklist(['auto', 'x', 'y', 'xy'])),
  geom: XYGeomSchema,
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
})

export type BandViewProperties = v.InferOutput<typeof BandViewPropertiesSchema>

export const LatLonColumnSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Key to determine whether the column is tag/field')),
    column: v.pipe(v.string(), v.description('Column to look up Lat/Lon')),
  }),
  v.description('Object type for key and column definitions'),
)

export type LatLonColumn = v.InferOutput<typeof LatLonColumnSchema>

export const LatLonColumnsSchema = v.pipe(
  v.object({ lat: LatLonColumnSchema, lon: LatLonColumnSchema }),
  v.description('Object type to define lat/lon columns'),
)

export type LatLonColumns = v.InferOutput<typeof LatLonColumnsSchema>

export const GeoViewLayerPropertiesSchema = v.object({
  type: v.picklist(['heatmap', 'circleMap', 'pointMap', 'trackMap']),
})

export type GeoViewLayerProperties = v.InferOutput<typeof GeoViewLayerPropertiesSchema>

export const GeoCircleViewLayerSchema = v.intersect([
  GeoViewLayerPropertiesSchema,
  v.object({
    radiusField: v.pipe(v.string(), v.description('Radius field')),
    radiusDimension: AxisSchema,
    colorField: v.pipe(v.string(), v.description('Circle color field')),
    colorDimension: AxisSchema,
    colors: v.pipe(
      v.array(DashboardColorSchema),
      v.description('Colors define color encoding of data into a visualization'),
    ),
    radius: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum radius size in pixels')),
    ),
    interpolateColors: v.optional(
      v.pipe(v.boolean(), v.description('Interpolate circle color based on displayed value')),
    ),
  }),
])

export type GeoCircleViewLayer = v.InferOutput<typeof GeoCircleViewLayerSchema>

export const GeoHeatMapViewLayerSchema = v.intersect([
  GeoViewLayerPropertiesSchema,
  v.object({
    intensityField: v.pipe(v.string(), v.description('Intensity field')),
    intensityDimension: AxisSchema,
    radius: v.pipe(v.pipe(v.number(), v.integer()), v.description('Radius size in pixels')),
    blur: v.pipe(v.pipe(v.number(), v.integer()), v.description('Blur for heatmap points')),
    colors: v.pipe(
      v.array(DashboardColorSchema),
      v.description('Colors define color encoding of data into a visualization'),
    ),
  }),
])

export type GeoHeatMapViewLayer = v.InferOutput<typeof GeoHeatMapViewLayerSchema>

export const GeoPointMapViewLayerSchema = v.intersect([
  GeoViewLayerPropertiesSchema,
  v.object({
    colorField: v.pipe(v.string(), v.description('Marker color field')),
    colorDimension: AxisSchema,
    colors: v.pipe(
      v.array(DashboardColorSchema),
      v.description('Colors define color encoding of data into a visualization'),
    ),
    isClustered: v.optional(v.pipe(v.boolean(), v.description('Cluster close markers together'))),
    tooltipColumns: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('An array for which columns to display in tooltip'),
      ),
    ),
  }),
])

export type GeoPointMapViewLayer = v.InferOutput<typeof GeoPointMapViewLayerSchema>

export const GeoTrackMapViewLayerSchema = v.intersect([
  GeoViewLayerPropertiesSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
      ['trackWidth', 'speed', 'randomColors', 'trackPointVisualization'].every(
        (key) => key in input,
      ),
    ),
  ),
])

export type GeoTrackMapViewLayer = v.InferOutput<typeof GeoTrackMapViewLayerSchema>

export const GeoViewLayerSchema = v.union([
  GeoCircleViewLayerSchema,
  GeoHeatMapViewLayerSchema,
  GeoPointMapViewLayerSchema,
  GeoTrackMapViewLayerSchema,
])

export type GeoViewLayer = v.InferOutput<typeof GeoViewLayerSchema>

export const GeoViewPropertiesSchema = v.object({
  type: v.literal('geo'),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  center: v.pipe(
    v.object({
      lat: v.pipe(v.number(), v.description('Latitude of the center of the map')),
      lon: v.pipe(v.number(), v.description('Longitude of the center of the map')),
    }),
    v.description('Coordinates of the center of the map'),
  ),
  zoom: v.pipe(
    v.pipe(v.number(), v.minValue(1), v.maxValue(28)),
    v.description('Zoom level used for initial display of the map'),
  ),
  allowPanAndZoom: v.pipe(
    v.optional(v.boolean(), true),
    v.description('If true, map zoom and pan controls are enabled on the dashboard view'),
  ),
  detectCoordinateFields: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
    ),
  ),
  useS2CellID: v.optional(
    v.pipe(v.boolean(), v.description('If true, S2 column is used to calculate lat/lon')),
  ),
  s2Column: v.optional(v.pipe(v.string(), v.description('String to define the column'))),
  latLonColumns: v.optional(LatLonColumnsSchema),
  mapStyle: v.optional(
    v.pipe(v.string(), v.description('Define map type - regular, satellite etc.')),
  ),
  note: v.string(),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  colors: v.optional(
    v.pipe(
      v.array(DashboardColorSchema),
      v.description('Colors define color encoding of data into a visualization'),
    ),
  ),
  layers: v.pipe(
    v.array(GeoViewLayerSchema),
    v.description('List of individual layers shown in the map'),
  ),
})

export type GeoViewProperties = v.InferOutput<typeof GeoViewPropertiesSchema>

export const ViewPropertiesSchema = v.union([
  LinePlusSingleStatPropertiesSchema,
  XYViewPropertiesSchema,
  SingleStatViewPropertiesSchema,
  HistogramViewPropertiesSchema,
  GaugeViewPropertiesSchema,
  TableViewPropertiesSchema,
  SimpleTableViewPropertiesSchema,
  MarkdownViewPropertiesSchema,
  CheckViewPropertiesSchema,
  ScatterViewPropertiesSchema,
  HeatmapViewPropertiesSchema,
  MosaicViewPropertiesSchema,
  BandViewPropertiesSchema,
  GeoViewPropertiesSchema,
])

export type ViewProperties = v.InferOutput<typeof ViewPropertiesSchema>

export const TemplateChartSchema = v.partial(
  v.object({
    xPos: v.pipe(v.number(), v.integer()),
    yPos: v.pipe(v.number(), v.integer()),
    height: v.pipe(v.number(), v.integer()),
    width: v.pipe(v.number(), v.integer()),
    properties: ViewPropertiesSchema,
  }),
)

export type TemplateChart = v.InferOutput<typeof TemplateChartSchema>

export const NotificationEndpointTypeSchema = v.picklist(['slack', 'pagerduty', 'http', 'telegram'])

export type NotificationEndpointType = v.InferOutput<typeof NotificationEndpointTypeSchema>

export const NotificationEndpointBaseSchema = v.object({
  id: v.optional(v.string()),
  orgID: v.optional(v.string()),
  userID: v.optional(v.string()),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('An optional description of the notification endpoint.')),
  ),
  name: v.string(),
  status: v.pipe(
    v.optional(v.picklist(['active', 'inactive']), 'active'),
    v.description('The status of the endpoint.'),
  ),
  labels: v.optional(LabelsSchema),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          self: v.pipe(LinkSchema, v.description('The URL for this endpoint.')),
          labels: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve labels for this endpoint.'),
          ),
          members: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve members for this endpoint.'),
          ),
          owners: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve owners for this endpoint.'),
          ),
        }),
      ),
      v.metadata({
        examples: [
          {
            self: '/api/v2/notificationEndpoints/1',
            labels: '/api/v2/notificationEndpoints/1/labels',
            members: '/api/v2/notificationEndpoints/1/members',
            owners: '/api/v2/notificationEndpoints/1/owners',
          },
        ],
        readOnly: true,
      }),
    ),
  ),
  type: NotificationEndpointTypeSchema,
})

export type NotificationEndpointBase = v.InferOutput<typeof NotificationEndpointBaseSchema>

export const SlackNotificationEndpointSchema = v.intersect([
  NotificationEndpointBaseSchema,
  v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.description('Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.'),
      ),
      token: v.pipe(
        v.string(),
        v.description('Specifies the API token string. Specify either `URL` or `Token`.'),
      ),
    }),
  ),
])

export type SlackNotificationEndpoint = v.InferOutput<typeof SlackNotificationEndpointSchema>

export const PagerDutyNotificationEndpointSchema = v.intersect([
  NotificationEndpointBaseSchema,
  v.object({ clientURL: v.optional(v.string()), routingKey: v.string() }),
])

export type PagerDutyNotificationEndpoint = v.InferOutput<
  typeof PagerDutyNotificationEndpointSchema
>

export const HTTPNotificationEndpointSchema = v.intersect([
  NotificationEndpointBaseSchema,
  v.object({
    url: v.string(),
    username: v.optional(v.string()),
    password: v.optional(v.string()),
    token: v.optional(v.string()),
    method: v.picklist(['POST', 'GET', 'PUT']),
    authMethod: v.picklist(['none', 'basic', 'bearer']),
    contentTemplate: v.optional(v.string()),
    headers: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('Customized headers.')),
    ),
  }),
])

export type HTTPNotificationEndpoint = v.InferOutput<typeof HTTPNotificationEndpointSchema>

export const TelegramNotificationEndpointSchema = v.intersect([
  NotificationEndpointBaseSchema,
  v.object({
    token: v.pipe(
      v.string(),
      v.description(
        'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
      ),
    ),
    channel: v.pipe(
      v.string(),
      v.description(
        'The ID of the telegram channel; a chat_id in https://core.telegram.org/bots/api#sendmessage .',
      ),
    ),
  }),
])

export type TelegramNotificationEndpoint = v.InferOutput<typeof TelegramNotificationEndpointSchema>

export const NotificationEndpointDiscriminatorSchema = v.union([
  v.intersect([SlackNotificationEndpointSchema, v.object({ type: v.literal('slack') })]),
  v.intersect([PagerDutyNotificationEndpointSchema, v.object({ type: v.literal('pagerduty') })]),
  v.intersect([HTTPNotificationEndpointSchema, v.object({ type: v.literal('http') })]),
  v.intersect([TelegramNotificationEndpointSchema, v.object({ type: v.literal('telegram') })]),
])

export type NotificationEndpointDiscriminator = v.InferOutput<
  typeof NotificationEndpointDiscriminatorSchema
>

export const TelegrafRequestSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    metadata: v.partial(v.object({ buckets: v.array(v.string()) })),
    config: v.string(),
    orgID: v.string(),
  }),
)

export type TelegrafRequest = v.InferOutput<typeof TelegrafRequestSchema>

export const QueryVariablePropertiesSchema = v.partial(
  v.object({
    type: v.literal('query'),
    values: v.partial(v.object({ query: v.string(), language: v.string() })),
  }),
)

export type QueryVariableProperties = v.InferOutput<typeof QueryVariablePropertiesSchema>

export const ConstantVariablePropertiesSchema = v.partial(
  v.object({ type: v.literal('constant'), values: v.array(v.string()) }),
)

export type ConstantVariableProperties = v.InferOutput<typeof ConstantVariablePropertiesSchema>

export const MapVariablePropertiesSchema = v.partial(
  v.object({ type: v.literal('map'), values: v.record(v.string(), v.string()) }),
)

export type MapVariableProperties = v.InferOutput<typeof MapVariablePropertiesSchema>

export const VariablePropertiesSchema = v.union([
  QueryVariablePropertiesSchema,
  ConstantVariablePropertiesSchema,
  MapVariablePropertiesSchema,
])

export type VariableProperties = v.InferOutput<typeof VariablePropertiesSchema>

export const TemplateSummarySchema = v.partial(
  v.object({
    sources: v.array(v.string()),
    stackID: v.string(),
    summary: v.partial(
      v.object({
        buckets: v.array(
          v.partial(
            v.object({
              id: v.string(),
              orgID: v.string(),
              kind: TemplateKindSchema,
              templateMetaName: v.string(),
              name: v.string(),
              description: v.string(),
              retentionPeriod: v.pipe(v.number(), v.integer()),
              labelAssociations: v.array(TemplateSummaryLabelSchema),
              envReferences: TemplateEnvReferencesSchema,
            }),
          ),
        ),
        checks: v.array(
          v.intersect([
            CheckDiscriminatorSchema,
            v.partial(
              v.object({
                kind: TemplateKindSchema,
                templateMetaName: v.string(),
                labelAssociations: v.array(TemplateSummaryLabelSchema),
                envReferences: TemplateEnvReferencesSchema,
              }),
            ),
          ]),
        ),
        dashboards: v.array(
          v.partial(
            v.object({
              id: v.string(),
              orgID: v.string(),
              kind: TemplateKindSchema,
              templateMetaName: v.string(),
              name: v.string(),
              description: v.string(),
              labelAssociations: v.array(TemplateSummaryLabelSchema),
              charts: v.array(TemplateChartSchema),
              envReferences: TemplateEnvReferencesSchema,
            }),
          ),
        ),
        labels: v.array(TemplateSummaryLabelSchema),
        labelMappings: v.array(
          v.partial(
            v.object({
              status: v.string(),
              resourceTemplateMetaName: v.string(),
              resourceName: v.string(),
              resourceID: v.string(),
              resourceType: v.string(),
              labelTemplateMetaName: v.string(),
              labelName: v.string(),
              labelID: v.string(),
            }),
          ),
        ),
        missingEnvRefs: v.array(v.string()),
        missingSecrets: v.array(v.string()),
        notificationEndpoints: v.array(
          v.intersect([
            NotificationEndpointDiscriminatorSchema,
            v.partial(
              v.object({
                kind: TemplateKindSchema,
                templateMetaName: v.string(),
                labelAssociations: v.array(TemplateSummaryLabelSchema),
                envReferences: TemplateEnvReferencesSchema,
              }),
            ),
          ]),
        ),
        notificationRules: v.array(
          v.partial(
            v.object({
              kind: TemplateKindSchema,
              templateMetaName: v.string(),
              name: v.string(),
              description: v.string(),
              endpointTemplateMetaName: v.string(),
              endpointID: v.string(),
              endpointType: v.string(),
              every: v.string(),
              offset: v.string(),
              messageTemplate: v.string(),
              status: v.string(),
              statusRules: v.array(
                v.partial(v.object({ currentLevel: v.string(), previousLevel: v.string() })),
              ),
              tagRules: v.array(
                v.partial(v.object({ key: v.string(), value: v.string(), operator: v.string() })),
              ),
              labelAssociations: v.array(TemplateSummaryLabelSchema),
              envReferences: TemplateEnvReferencesSchema,
            }),
          ),
        ),
        tasks: v.array(
          v.partial(
            v.object({
              kind: TemplateKindSchema,
              templateMetaName: v.string(),
              id: v.string(),
              name: v.string(),
              cron: v.string(),
              description: v.string(),
              every: v.string(),
              offset: v.string(),
              query: v.string(),
              status: v.string(),
              envReferences: TemplateEnvReferencesSchema,
            }),
          ),
        ),
        telegrafConfigs: v.array(
          v.intersect([
            TelegrafRequestSchema,
            v.partial(
              v.object({
                kind: TemplateKindSchema,
                templateMetaName: v.string(),
                labelAssociations: v.array(TemplateSummaryLabelSchema),
                envReferences: TemplateEnvReferencesSchema,
              }),
            ),
          ]),
        ),
        variables: v.array(
          v.partial(
            v.object({
              kind: TemplateKindSchema,
              templateMetaName: v.string(),
              id: v.string(),
              orgID: v.string(),
              name: v.string(),
              description: v.string(),
              arguments: VariablePropertiesSchema,
              labelAssociations: v.array(TemplateSummaryLabelSchema),
              envReferences: TemplateEnvReferencesSchema,
            }),
          ),
        ),
      }),
    ),
    diff: v.partial(
      v.object({
        buckets: v.array(
          v.partial(
            v.object({
              kind: TemplateKindSchema,
              stateStatus: v.string(),
              id: v.string(),
              templateMetaName: v.string(),
              new: v.partial(
                v.object({
                  name: v.string(),
                  description: v.string(),
                  retentionRules: RetentionRulesSchema,
                }),
              ),
              old: v.partial(
                v.object({
                  name: v.string(),
                  description: v.string(),
                  retentionRules: RetentionRulesSchema,
                }),
              ),
            }),
          ),
        ),
        checks: v.array(
          v.partial(
            v.object({
              kind: TemplateKindSchema,
              stateStatus: v.string(),
              id: v.string(),
              templateMetaName: v.string(),
              new: CheckDiscriminatorSchema,
              old: CheckDiscriminatorSchema,
            }),
          ),
        ),
        dashboards: v.array(
          v.partial(
            v.object({
              stateStatus: v.string(),
              id: v.string(),
              kind: TemplateKindSchema,
              templateMetaName: v.string(),
              new: v.partial(
                v.object({
                  name: v.string(),
                  description: v.string(),
                  charts: v.array(TemplateChartSchema),
                }),
              ),
              old: v.partial(
                v.object({
                  name: v.string(),
                  description: v.string(),
                  charts: v.array(TemplateChartSchema),
                }),
              ),
            }),
          ),
        ),
        labels: v.array(
          v.partial(
            v.object({
              stateStatus: v.string(),
              kind: TemplateKindSchema,
              id: v.string(),
              templateMetaName: v.string(),
              new: v.partial(
                v.object({ name: v.string(), color: v.string(), description: v.string() }),
              ),
              old: v.partial(
                v.object({ name: v.string(), color: v.string(), description: v.string() }),
              ),
            }),
          ),
        ),
        labelMappings: v.array(
          v.partial(
            v.object({
              status: v.string(),
              resourceType: v.string(),
              resourceID: v.string(),
              resourceTemplateMetaName: v.string(),
              resourceName: v.string(),
              labelID: v.string(),
              labelTemplateMetaName: v.string(),
              labelName: v.string(),
            }),
          ),
        ),
        notificationEndpoints: v.array(
          v.partial(
            v.object({
              kind: TemplateKindSchema,
              stateStatus: v.string(),
              id: v.string(),
              templateMetaName: v.string(),
              new: NotificationEndpointDiscriminatorSchema,
              old: NotificationEndpointDiscriminatorSchema,
            }),
          ),
        ),
        notificationRules: v.array(
          v.partial(
            v.object({
              kind: TemplateKindSchema,
              stateStatus: v.string(),
              id: v.string(),
              templateMetaName: v.string(),
              new: v.partial(
                v.object({
                  name: v.string(),
                  description: v.string(),
                  endpointName: v.string(),
                  endpointID: v.string(),
                  endpointType: v.string(),
                  every: v.string(),
                  offset: v.string(),
                  messageTemplate: v.string(),
                  status: v.string(),
                  statusRules: v.array(
                    v.partial(v.object({ currentLevel: v.string(), previousLevel: v.string() })),
                  ),
                  tagRules: v.array(
                    v.partial(
                      v.object({ key: v.string(), value: v.string(), operator: v.string() }),
                    ),
                  ),
                }),
              ),
              old: v.partial(
                v.object({
                  name: v.string(),
                  description: v.string(),
                  endpointName: v.string(),
                  endpointID: v.string(),
                  endpointType: v.string(),
                  every: v.string(),
                  offset: v.string(),
                  messageTemplate: v.string(),
                  status: v.string(),
                  statusRules: v.array(
                    v.partial(v.object({ currentLevel: v.string(), previousLevel: v.string() })),
                  ),
                  tagRules: v.array(
                    v.partial(
                      v.object({ key: v.string(), value: v.string(), operator: v.string() }),
                    ),
                  ),
                }),
              ),
            }),
          ),
        ),
        tasks: v.array(
          v.partial(
            v.object({
              kind: TemplateKindSchema,
              stateStatus: v.string(),
              id: v.string(),
              templateMetaName: v.string(),
              new: v.partial(
                v.object({
                  name: v.string(),
                  cron: v.string(),
                  description: v.string(),
                  every: v.string(),
                  offset: v.string(),
                  query: v.string(),
                  status: v.string(),
                }),
              ),
              old: v.partial(
                v.object({
                  name: v.string(),
                  cron: v.string(),
                  description: v.string(),
                  every: v.string(),
                  offset: v.string(),
                  query: v.string(),
                  status: v.string(),
                }),
              ),
            }),
          ),
        ),
        telegrafConfigs: v.array(
          v.partial(
            v.object({
              kind: TemplateKindSchema,
              stateStatus: v.string(),
              id: v.string(),
              templateMetaName: v.string(),
              new: TelegrafRequestSchema,
              old: TelegrafRequestSchema,
            }),
          ),
        ),
        variables: v.array(
          v.partial(
            v.object({
              kind: TemplateKindSchema,
              stateStatus: v.string(),
              id: v.string(),
              templateMetaName: v.string(),
              new: v.partial(
                v.object({
                  name: v.string(),
                  description: v.string(),
                  args: VariablePropertiesSchema,
                }),
              ),
              old: v.partial(
                v.object({
                  name: v.string(),
                  description: v.string(),
                  args: VariablePropertiesSchema,
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    errors: v.array(
      v.partial(
        v.object({
          kind: TemplateKindSchema,
          reason: v.string(),
          fields: v.array(v.string()),
          indexes: v.array(v.pipe(v.number(), v.integer())),
        }),
      ),
    ),
  }),
)

export type TemplateSummary = v.InferOutput<typeof TemplateSummarySchema>

export const StackSchema = v.partial(
  v.object({
    id: v.string(),
    orgID: v.string(),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    events: v.array(
      v.partial(
        v.object({
          eventType: v.string(),
          name: v.string(),
          description: v.string(),
          sources: v.array(v.string()),
          resources: v.array(
            v.partial(
              v.object({
                apiVersion: v.string(),
                resourceID: v.string(),
                kind: TemplateKindSchema,
                templateMetaName: v.string(),
                associations: v.array(
                  v.partial(v.object({ kind: TemplateKindSchema, metaName: v.string() })),
                ),
                links: v.partial(v.object({ self: v.string() })),
              }),
            ),
          ),
          urls: v.array(v.string()),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    ),
  }),
)

export type Stack = v.InferOutput<typeof StackSchema>

export const RunSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    taskID: v.pipe(v.string(), v.metadata({ readOnly: true })),
    status: v.pipe(
      v.picklist(['scheduled', 'started', 'failed', 'success', 'canceled']),
      v.metadata({ readOnly: true }),
    ),
    scheduledFor: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp) used for the run's `now` option.",
      ),
    ),
    log: v.pipe(
      v.array(LogEventSchema),
      v.description('An array of logs associated with the run.'),
      v.metadata({ readOnly: true }),
    ),
    flux: v.pipe(
      v.string(),
      v.description('Flux used for the task'),
      v.metadata({ readOnly: true }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run started executing.',
      ),
      v.metadata({ examples: ['2006-01-02T15:04:05.999999999Z07:00'], readOnly: true }),
    ),
    finishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run finished executing.',
      ),
      v.metadata({ examples: ['2006-01-02T15:04:05.999999999Z07:00'], readOnly: true }),
    ),
    requestedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time ([RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp)) the run was manually requested.',
      ),
      v.metadata({ examples: ['2006-01-02T15:04:05.999999999Z07:00'], readOnly: true }),
    ),
    links: v.pipe(
      v.partial(
        v.object({
          self: v.pipe(v.string(), v.url()),
          task: v.pipe(v.string(), v.url()),
          retry: v.pipe(v.string(), v.url()),
        }),
      ),
      v.metadata({
        examples: [
          {
            self: '/api/v2/tasks/1/runs/1',
            task: '/api/v2/tasks/1',
            retry: '/api/v2/tasks/1/runs/1/retry',
          },
        ],
        readOnly: true,
      }),
    ),
  }),
)

export type Run = v.InferOutput<typeof RunSchema>

export const RunsSchema = v.partial(v.object({ links: LinksSchema, runs: v.array(RunSchema) }))

export type Runs = v.InferOutput<typeof RunsSchema>

export const RunManuallySchema = v.partial(
  v.object({
    scheduledFor: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)\nused for the run's `now` option.\nDefault is the server _now_ time.\n",
      ),
    ),
  }),
)

export type RunManually = v.InferOutput<typeof RunManuallySchema>

export const UserResponseSchema = v.object({
  id: v.optional(
    v.pipe(v.string(), v.description('The user ID.\n'), v.metadata({ readOnly: true })),
  ),
  name: v.pipe(v.string(), v.description('The user name.\n')),
  status: v.pipe(
    v.optional(v.picklist(['active', 'inactive']), 'active'),
    v.description("The status of a user.\nAn inactive user can't read or write resources.\n"),
  ),
  links: v.optional(
    v.pipe(
      v.partial(v.object({ self: v.pipe(v.string(), v.url()) })),
      v.metadata({ examples: [{ self: '/api/v2/users/1' }], readOnly: true }),
    ),
  ),
})

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const FlagsSchema = v.any()

export type Flags = v.InferOutput<typeof FlagsSchema>

export const ResourceMemberSchema = v.intersect([
  UserResponseSchema,
  v.object({ role: v.optional(v.literal('member'), 'member') }),
])

export type ResourceMember = v.InferOutput<typeof ResourceMemberSchema>

export const ResourceMembersSchema = v.partial(
  v.object({
    links: v.partial(v.object({ self: v.pipe(v.string(), v.url()) })),
    users: v.array(ResourceMemberSchema),
  }),
)

export type ResourceMembers = v.InferOutput<typeof ResourceMembersSchema>

export const ResourceOwnerSchema = v.intersect([
  UserResponseSchema,
  v.object({ role: v.optional(v.literal('owner'), 'owner') }),
])

export type ResourceOwner = v.InferOutput<typeof ResourceOwnerSchema>

export const ResourceOwnersSchema = v.partial(
  v.object({
    links: v.partial(v.object({ self: v.pipe(v.string(), v.url()) })),
    users: v.array(ResourceOwnerSchema),
  }),
)

export type ResourceOwners = v.InferOutput<typeof ResourceOwnersSchema>

export const FluxSuggestionSchema = v.partial(
  v.object({ name: v.string(), params: v.record(v.string(), v.string()) }),
)

export type FluxSuggestion = v.InferOutput<typeof FluxSuggestionSchema>

export const FluxSuggestionsSchema = v.partial(v.object({ funcs: v.array(FluxSuggestionSchema) }))

export type FluxSuggestions = v.InferOutput<typeof FluxSuggestionsSchema>

export const RoutesSchema = v.partial(
  v.object({
    authorizations: v.pipe(v.string(), v.url()),
    backup: v.pipe(v.string(), v.url()),
    buckets: v.pipe(v.string(), v.url()),
    dashboards: v.pipe(v.string(), v.url()),
    external: v.partial(v.object({ statusFeed: v.pipe(v.string(), v.url()) })),
    variables: v.pipe(v.string(), v.url()),
    me: v.pipe(v.string(), v.url()),
    notificationRules: v.pipe(v.string(), v.url()),
    notificationEndpoints: v.pipe(v.string(), v.url()),
    flags: v.pipe(v.string(), v.url()),
    invocableScripts: v.pipe(v.string(), v.url()),
    labels: v.pipe(v.string(), v.url()),
    orgs: v.pipe(v.string(), v.url()),
    query: v.partial(
      v.object({
        self: v.pipe(v.string(), v.url()),
        ast: v.pipe(v.string(), v.url()),
        analyze: v.pipe(v.string(), v.url()),
        suggestions: v.pipe(v.string(), v.url()),
      }),
    ),
    restore: v.pipe(v.string(), v.url()),
    setup: v.pipe(v.string(), v.url()),
    signin: v.pipe(v.string(), v.url()),
    signout: v.pipe(v.string(), v.url()),
    sources: v.pipe(v.string(), v.url()),
    scrapers: v.pipe(v.string(), v.url()),
    swagger: v.pipe(v.string(), v.url()),
    system: v.partial(
      v.object({
        metrics: v.pipe(v.string(), v.url()),
        debug: v.pipe(v.string(), v.url()),
        health: v.pipe(v.string(), v.url()),
        ready: v.pipe(v.string(), v.url()),
      }),
    ),
    tasks: v.pipe(v.string(), v.url()),
    checks: v.pipe(v.string(), v.url()),
    telegraf: v.partial(v.object({ plugins: v.pipe(v.string(), v.url()) })),
    telegrafs: v.pipe(v.string(), v.url()),
    plugins: v.pipe(v.string(), v.url()),
    users: v.pipe(v.string(), v.url()),
    write: v.pipe(v.string(), v.url()),
    delete: v.pipe(v.string(), v.url()),
  }),
)

export type Routes = v.InferOutput<typeof RoutesSchema>

export const ErrorSchema = v.object({
  code: v.pipe(
    v.picklist([
      'internal error',
      'not implemented',
      'not found',
      'conflict',
      'invalid',
      'unprocessable entity',
      'empty value',
      'unavailable',
      'forbidden',
      'too many requests',
      'unauthorized',
      'method not allowed',
      'request too large',
      'unsupported media type',
    ]),
    v.description('code is the machine-readable error code.'),
    v.metadata({ readOnly: true }),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable message.'), v.metadata({ readOnly: true })),
  ),
  op: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Describes the logical code operation when the error occurred. Useful for debugging.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  err: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Stack of errors that occurred during processing of the request. Useful for debugging.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const LineProtocolErrorSchema = v.object({
  code: v.pipe(
    v.picklist([
      'internal error',
      'not found',
      'conflict',
      'invalid',
      'empty value',
      'unavailable',
    ]),
    v.description('Code is the machine-readable error code.'),
    v.metadata({ readOnly: true }),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable message.'), v.metadata({ readOnly: true })),
  ),
  op: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Describes the logical code operation when the error occurred. Useful for debugging.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  err: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Stack of errors that occurred during processing of the request. Useful for debugging.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  line: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('First line in the request body that contains malformed data.'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type LineProtocolError = v.InferOutput<typeof LineProtocolErrorSchema>

export const LineProtocolLengthErrorSchema = v.object({
  code: v.pipe(
    v.literal('invalid'),
    v.description('Code is the machine-readable error code.'),
    v.metadata({ readOnly: true }),
  ),
  message: v.pipe(
    v.string(),
    v.description('Human-readable message.'),
    v.metadata({ readOnly: true }),
  ),
})

export type LineProtocolLengthError = v.InferOutput<typeof LineProtocolLengthErrorSchema>

type FieldType = {
  value?: string | undefined
  type?: 'func' | 'field' | 'integer' | 'number' | 'regex' | 'wildcard' | undefined
  alias?: string | undefined
  args?: FieldType[] | undefined
}

export const FieldSchema: v.GenericSchema<FieldType> = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description(
        'value is the value of the field.  Meaning of the value is implied by the `type` key',
      ),
    ),
    type: v.pipe(
      v.picklist(['func', 'field', 'integer', 'number', 'regex', 'wildcard']),
      v.description(
        '`type` describes the field type. `func` is a function. `field` is a field reference.',
      ),
    ),
    alias: v.pipe(
      v.string(),
      v.description(
        'Alias overrides the field name in the returned response.  Applies only if type is `func`',
      ),
    ),
    args: v.pipe(
      v.array(v.lazy(() => FieldSchema)),
      v.description('Args are the arguments to the function'),
    ),
  }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const ViewSchema = v.object({
  links: v.optional(
    v.pipe(v.partial(v.object({ self: v.string() })), v.metadata({ readOnly: true })),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  name: v.string(),
  properties: ViewPropertiesSchema,
})

export type View = v.InferOutput<typeof ViewSchema>

export const ViewsSchema = v.partial(
  v.object({ links: v.partial(v.object({ self: v.string() })), views: v.array(ViewSchema) }),
)

export type Views = v.InferOutput<typeof ViewsSchema>

export const CellUpdateSchema = v.partial(
  v.object({
    x: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    y: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    w: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    h: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CellUpdate = v.InferOutput<typeof CellUpdateSchema>

export const CreateCellSchema = v.partial(
  v.object({
    name: v.string(),
    x: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    y: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    w: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    h: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    usingView: v.pipe(v.string(), v.description('Makes a copy of the provided view.')),
  }),
)

export type CreateCell = v.InferOutput<typeof CreateCellSchema>

export const AnalyzeQueryResponseSchema = v.partial(
  v.object({
    errors: v.array(
      v.partial(
        v.object({
          line: v.pipe(v.number(), v.integer()),
          column: v.pipe(v.number(), v.integer()),
          character: v.pipe(v.number(), v.integer()),
          message: v.string(),
        }),
      ),
    ),
  }),
)

export type AnalyzeQueryResponse = v.InferOutput<typeof AnalyzeQueryResponseSchema>

export const CellSchema = v.partial(
  v.object({
    id: v.string(),
    links: v.partial(v.object({ self: v.string(), view: v.string() })),
    x: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    y: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    w: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    h: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    viewID: v.pipe(v.string(), v.description('The reference to a view from the views API.')),
  }),
)

export type Cell = v.InferOutput<typeof CellSchema>

export const CellWithViewPropertiesSchema = v.intersect([
  CellSchema,
  v.partial(v.object({ name: v.string(), properties: ViewPropertiesSchema })),
])

export type CellWithViewProperties = v.InferOutput<typeof CellWithViewPropertiesSchema>

export const CellsWithViewPropertiesSchema = v.array(CellWithViewPropertiesSchema)

export type CellsWithViewProperties = v.InferOutput<typeof CellsWithViewPropertiesSchema>

export const CellsSchema = v.array(CellSchema)

export type Cells = v.InferOutput<typeof CellsSchema>

export const SecretsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ examples: [{ apikey: 'abc123xyz' }] }),
)

export type Secrets = v.InferOutput<typeof SecretsSchema>

export const SecretKeysSchema = v.partial(v.object({ secrets: v.array(v.string()) }))

export type SecretKeys = v.InferOutput<typeof SecretKeysSchema>

export const SecretKeysResponseSchema = v.intersect([
  SecretKeysSchema,
  v.partial(
    v.object({
      links: v.pipe(
        v.partial(v.object({ self: v.string(), org: v.string() })),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type SecretKeysResponse = v.InferOutput<typeof SecretKeysResponseSchema>

export const CreateDashboardRequestSchema = v.object({
  orgID: v.pipe(v.string(), v.description('The ID of the organization that owns the dashboard.')),
  name: v.pipe(v.string(), v.description('The user-facing name of the dashboard.')),
  description: v.optional(
    v.pipe(v.string(), v.description('The user-facing description of the dashboard.')),
  ),
})

export type CreateDashboardRequest = v.InferOutput<typeof CreateDashboardRequestSchema>

export const DashboardWithViewPropertiesSchema = v.intersect([
  CreateDashboardRequestSchema,
  v.partial(
    v.object({
      links: v.pipe(
        v.partial(
          v.object({
            self: LinkSchema,
            cells: LinkSchema,
            members: LinkSchema,
            owners: LinkSchema,
            labels: LinkSchema,
            org: LinkSchema,
          }),
        ),
        v.metadata({
          examples: [
            {
              self: '/api/v2/dashboards/1',
              cells: '/api/v2/dashboards/1/cells',
              owners: '/api/v2/dashboards/1/owners',
              members: '/api/v2/dashboards/1/members',
              labels: '/api/v2/dashboards/1/labels',
              org: '/api/v2/labels/1',
            },
          ],
        }),
      ),
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      meta: v.partial(
        v.object({
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      cells: CellsWithViewPropertiesSchema,
      labels: LabelsSchema,
    }),
  ),
])

export type DashboardWithViewProperties = v.InferOutput<typeof DashboardWithViewPropertiesSchema>

export const DashboardSchema = v.intersect([
  CreateDashboardRequestSchema,
  v.partial(
    v.object({
      links: v.pipe(
        v.partial(
          v.object({
            self: LinkSchema,
            cells: LinkSchema,
            members: LinkSchema,
            owners: LinkSchema,
            labels: LinkSchema,
            org: LinkSchema,
          }),
        ),
        v.metadata({
          examples: [
            {
              self: '/api/v2/dashboards/1',
              cells: '/api/v2/dashboards/1/cells',
              owners: '/api/v2/dashboards/1/owners',
              members: '/api/v2/dashboards/1/members',
              labels: '/api/v2/dashboards/1/labels',
              org: '/api/v2/labels/1',
            },
          ],
        }),
      ),
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      meta: v.partial(
        v.object({
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      cells: CellsSchema,
      labels: LabelsSchema,
    }),
  ),
])

export type Dashboard = v.InferOutput<typeof DashboardSchema>

export const DashboardsSchema = v.partial(
  v.object({ links: LinksSchema, dashboards: v.array(DashboardSchema) }),
)

export type Dashboards = v.InferOutput<typeof DashboardsSchema>

export const TelegrafPluginRequestSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    plugins: v.array(
      v.partial(
        v.object({
          type: v.string(),
          name: v.string(),
          alias: v.string(),
          description: v.string(),
          config: v.string(),
        }),
      ),
    ),
    metadata: v.partial(v.object({ buckets: v.array(v.string()) })),
    config: v.string(),
    orgID: v.string(),
  }),
)

export type TelegrafPluginRequest = v.InferOutput<typeof TelegrafPluginRequestSchema>

export const TelegrafSchema = v.intersect([
  TelegrafRequestSchema,
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      links: v.pipe(
        v.partial(
          v.object({
            self: LinkSchema,
            labels: LinkSchema,
            members: LinkSchema,
            owners: LinkSchema,
          }),
        ),
        v.metadata({
          examples: [
            {
              self: '/api/v2/telegrafs/1',
              lables: '/api/v2/telegrafs/1/labels',
              owners: '/api/v2/telegrafs/1/owners',
              members: '/api/v2/telegrafs/1/members',
            },
          ],
          readOnly: true,
        }),
      ),
      labels: v.pipe(LabelsSchema, v.metadata({ readOnly: true })),
    }),
  ),
])

export type Telegraf = v.InferOutput<typeof TelegrafSchema>

export const TelegrafsSchema = v.partial(v.object({ configurations: v.array(TelegrafSchema) }))

export type Telegrafs = v.InferOutput<typeof TelegrafsSchema>

export const TelegrafPluginSchema = v.partial(
  v.object({ type: v.string(), name: v.string(), description: v.string(), config: v.string() }),
)

export type TelegrafPlugin = v.InferOutput<typeof TelegrafPluginSchema>

export const TelegrafPluginsSchema = v.partial(
  v.object({ version: v.string(), os: v.string(), plugins: v.array(TelegrafPluginSchema) }),
)

export type TelegrafPlugins = v.InferOutput<typeof TelegrafPluginsSchema>

export const IsOnboardingSchema = v.partial(
  v.object({
    allowed: v.pipe(
      v.boolean(),
      v.description(
        "If `true`, the InfluxDB instance hasn't had initial setup;\n`false` otherwise.\n",
      ),
    ),
  }),
)

export type IsOnboarding = v.InferOutput<typeof IsOnboardingSchema>

export const PasswordResetBodySchema = v.object({ password: v.string() })

export type PasswordResetBody = v.InferOutput<typeof PasswordResetBodySchema>

export const AddResourceMemberRequestBodySchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
  name: v.optional(
    v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
  ),
})

export type AddResourceMemberRequestBody = v.InferOutput<typeof AddResourceMemberRequestBodySchema>

export const HealthCheckMeasureSchema = v.pipe(
  v.pipe(
    v.looseObject({ unit: v.pipe(v.string(), v.metadata({ examples: ['shards'] })) }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) => ['unit'].includes(key) || v.safeParse(v.number(), value).success,
      ),
    ),
  ),
  v.description(
    'A measure group: one or more numeric values that share a unit.\nDurations are float seconds with `unit: seconds`.\n',
  ),
  v.metadata({ examples: [{ completed: 94, total: 200, unit: 'shards' }] }),
)

export type HealthCheckMeasure = v.InferOutput<typeof HealthCheckMeasureSchema>

type HealthCheckType = {
  name: string
  message?: string | undefined
  checks?: HealthCheckType[] | undefined
  status: 'pass' | 'fail'
  version?: string | undefined
  commit?: string | undefined
  [key: string]: v.InferOutput<typeof HealthCheckMeasureSchema>
}

export const HealthCheckSchema: v.GenericSchema<HealthCheckType> = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.string(),
      message: v.optional(
        v.pipe(
          v.string(),
          v.description('Status detail. For a failing check, may contain the raw error text.\n'),
        ),
      ),
      checks: v.optional(v.array(v.lazy(() => HealthCheckSchema))),
      status: v.picklist(['pass', 'fail']),
      version: v.optional(
        v.pipe(v.string(), v.description('Build version. Returned only at the top level.')),
      ),
      commit: v.optional(
        v.pipe(v.string(), v.description('Build commit. Returned only at the top level.')),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['name', 'message', 'checks', 'status', 'version', 'commit'].includes(key) ||
          v.safeParse(HealthCheckMeasureSchema, value).success,
      ),
    ),
  ),
  v.description(
    'A health check.\nA check can also report measure groups, such as `progress` or `failures`.\nEach key other than `name`, `status`, `message`, and `checks` whose value\nis an object is a measure group.\n',
  ),
)

export type HealthCheck = v.InferOutput<typeof HealthCheckSchema>

export const ReadySchema = v.partial(
  v.object({
    status: v.picklist(['ready', 'starting']),
    started: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2019-03-13T10:09:33.891196-04:00'] }),
    ),
    up: v.pipe(v.string(), v.metadata({ examples: ['14m45.911966424s'] })),
    uptime: v.pipe(
      HealthCheckMeasureSchema,
      v.description('Time since `started`, in float seconds.'),
    ),
    checks: v.pipe(
      v.array(HealthCheckSchema),
      v.description("Ready gates that haven't passed.\nOmitted when `status` is `ready`.\n"),
    ),
  }),
)

export type Ready = v.InferOutput<typeof ReadySchema>

export const LabelCreateRequestSchema = v.object({
  orgID: v.string(),
  name: v.string(),
  properties: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
      ),
      v.metadata({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] }),
    ),
  ),
})

export type LabelCreateRequest = v.InferOutput<typeof LabelCreateRequestSchema>

export const LabelUpdateSchema = v.partial(
  v.object({
    name: v.string(),
    properties: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description(
            'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
          ),
        ),
      ),
      v.metadata({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] }),
    ),
  }),
)

export type LabelUpdate = v.InferOutput<typeof LabelUpdateSchema>

export const LabelMappingSchema = v.pipe(
  v.object({
    labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
  }),
  v.description('A _label mapping_ contains a `label` ID to attach to a resource.'),
)

export type LabelMapping = v.InferOutput<typeof LabelMappingSchema>

export const LabelsResponseSchema = v.partial(
  v.object({ labels: LabelsSchema, links: LinksSchema }),
)

export type LabelsResponse = v.InferOutput<typeof LabelsResponseSchema>

export const LabelResponseSchema = v.partial(v.object({ label: LabelSchema, links: LinksSchema }))

export type LabelResponse = v.InferOutput<typeof LabelResponseSchema>

export const ASTResponseSchema = v.pipe(
  v.partial(v.object({ ast: PackageSchema })),
  v.description('Contains the AST for the supplied Flux query'),
)

export type ASTResponse = v.InferOutput<typeof ASTResponseSchema>

export const WritePrecisionSchema = v.picklist(['ms', 's', 'us', 'ns'])

export type WritePrecision = v.InferOutput<typeof WritePrecisionSchema>

export const FluxResponseSchema = v.pipe(
  v.partial(v.object({ flux: v.string() })),
  v.description('Rendered flux that backs the check or notification.'),
)

export type FluxResponse = v.InferOutput<typeof FluxResponseSchema>

export const CheckPatchSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    status: v.picklist(['active', 'inactive']),
  }),
)

export type CheckPatch = v.InferOutput<typeof CheckPatchSchema>

export const PostCheckSchema = CheckDiscriminatorSchema

export type PostCheck = v.InferOutput<typeof PostCheckSchema>

export const ChecksSchema = v.partial(
  v.object({ checks: v.array(CheckSchema), links: LinksSchema }),
)

export type Checks = v.InferOutput<typeof ChecksSchema>

export const RuleStatusLevelSchema = v.pipe(
  v.picklist(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN', 'ANY']),
  v.description('The state to record if check matches a criteria.'),
)

export type RuleStatusLevel = v.InferOutput<typeof RuleStatusLevelSchema>

export const NotificationRuleUpdateSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    status: v.picklist(['active', 'inactive']),
  }),
)

export type NotificationRuleUpdate = v.InferOutput<typeof NotificationRuleUpdateSchema>

export const TagRuleSchema = v.partial(
  v.object({
    key: v.string(),
    value: v.string(),
    operator: v.picklist(['equal', 'notequal', 'equalregex', 'notequalregex']),
  }),
)

export type TagRule = v.InferOutput<typeof TagRuleSchema>

export const StatusRuleSchema = v.partial(
  v.object({
    currentLevel: RuleStatusLevelSchema,
    previousLevel: RuleStatusLevelSchema,
    count: v.pipe(v.number(), v.integer()),
    period: v.string(),
  }),
)

export type StatusRule = v.InferOutput<typeof StatusRuleSchema>

export const NotificationRuleBaseSchema = v.object({
  latestCompleted: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  lastRunStatus: v.optional(
    v.pipe(v.picklist(['failed', 'success', 'canceled']), v.metadata({ readOnly: true })),
  ),
  lastRunError: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  endpointID: v.string(),
  orgID: v.pipe(
    v.string(),
    v.description('The ID of the organization that owns this notification rule.'),
  ),
  taskID: v.optional(
    v.pipe(v.string(), v.description('The ID of the task associated with this notification rule.')),
  ),
  ownerID: v.optional(
    v.pipe(
      v.string(),
      v.description('The ID of creator used to create this notification rule.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  status: TaskStatusTypeSchema,
  name: v.pipe(v.string(), v.description('Human-readable name describing the notification rule.')),
  sleepUntil: v.optional(v.string()),
  every: v.optional(v.pipe(v.string(), v.description('The notification repetition interval.'))),
  offset: v.optional(
    v.pipe(
      v.string(),
      v.description('Duration to delay after the schedule, before executing check.'),
    ),
  ),
  runbookLink: v.optional(v.string()),
  limitEvery: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Don't notify me more than <limit> times every <limitEvery> seconds. If set, limit cannot be empty.",
      ),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Don't notify me more than <limit> times every <limitEvery> seconds. If set, limitEvery cannot be empty.",
      ),
    ),
  ),
  tagRules: v.optional(
    v.pipe(
      v.array(TagRuleSchema),
      v.description('List of tag rules the notification rule attempts to match.'),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('An optional description of the notification rule.')),
  ),
  statusRules: v.pipe(
    v.pipe(v.array(StatusRuleSchema), v.minLength(1)),
    v.description('List of status rules the notification rule attempts to match.'),
  ),
  labels: v.optional(LabelsSchema),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          self: v.pipe(LinkSchema, v.description('The URL for this endpoint.')),
          labels: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve labels for this notification rule.'),
          ),
          members: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve members for this notification rule.'),
          ),
          owners: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve owners for this notification rule.'),
          ),
          query: v.pipe(
            LinkSchema,
            v.description('The URL to retrieve the Flux script for this notification rule.'),
          ),
        }),
      ),
      v.metadata({
        examples: [
          {
            self: '/api/v2/notificationRules/1',
            labels: '/api/v2/notificationRules/1/labels',
            members: '/api/v2/notificationRules/1/members',
            owners: '/api/v2/notificationRules/1/owners',
            query: '/api/v2/notificationRules/1/query',
          },
        ],
        readOnly: true,
      }),
    ),
  ),
})

export type NotificationRuleBase = v.InferOutput<typeof NotificationRuleBaseSchema>

export const SlackNotificationRuleBaseSchema = v.object({
  type: v.literal('slack'),
  channel: v.optional(v.string()),
  messageTemplate: v.string(),
})

export type SlackNotificationRuleBase = v.InferOutput<typeof SlackNotificationRuleBaseSchema>

export const SlackNotificationRuleSchema = v.intersect([
  NotificationRuleBaseSchema,
  SlackNotificationRuleBaseSchema,
])

export type SlackNotificationRule = v.InferOutput<typeof SlackNotificationRuleSchema>

export const SMTPNotificationRuleBaseSchema = v.object({
  type: v.literal('smtp'),
  subjectTemplate: v.string(),
  bodyTemplate: v.optional(v.string()),
  to: v.string(),
})

export type SMTPNotificationRuleBase = v.InferOutput<typeof SMTPNotificationRuleBaseSchema>

export const SMTPNotificationRuleSchema = v.intersect([
  NotificationRuleBaseSchema,
  SMTPNotificationRuleBaseSchema,
])

export type SMTPNotificationRule = v.InferOutput<typeof SMTPNotificationRuleSchema>

export const PagerDutyNotificationRuleBaseSchema = v.object({
  type: v.literal('pagerduty'),
  messageTemplate: v.string(),
})

export type PagerDutyNotificationRuleBase = v.InferOutput<
  typeof PagerDutyNotificationRuleBaseSchema
>

export const PagerDutyNotificationRuleSchema = v.intersect([
  NotificationRuleBaseSchema,
  PagerDutyNotificationRuleBaseSchema,
])

export type PagerDutyNotificationRule = v.InferOutput<typeof PagerDutyNotificationRuleSchema>

export const HTTPNotificationRuleBaseSchema = v.object({
  type: v.literal('http'),
  url: v.optional(v.string()),
})

export type HTTPNotificationRuleBase = v.InferOutput<typeof HTTPNotificationRuleBaseSchema>

export const HTTPNotificationRuleSchema = v.intersect([
  NotificationRuleBaseSchema,
  HTTPNotificationRuleBaseSchema,
])

export type HTTPNotificationRule = v.InferOutput<typeof HTTPNotificationRuleSchema>

export const TelegramNotificationRuleBaseSchema = v.pipe(
  v.looseObject({
    type: v.pipe(
      v.literal('telegram'),
      v.description('The discriminator between other types of notification rules is "telegram".'),
    ),
    messageTemplate: v.pipe(
      v.string(),
      v.description('The message template as a flux interpolated string.'),
    ),
    parseMode: v.optional(
      v.pipe(
        v.picklist(['MarkdownV2', 'HTML', 'Markdown']),
        v.description(
          'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options. Defaults to "MarkdownV2".',
        ),
      ),
    ),
    disableWebPagePreview: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Disables preview of web links in the sent messages when "true". Defaults to "false".',
        ),
      ),
    ),
  }),
  v.check((input) => ['channel'].every((key) => key in input)),
)

export type TelegramNotificationRuleBase = v.InferOutput<typeof TelegramNotificationRuleBaseSchema>

export const TelegramNotificationRuleSchema = v.intersect([
  NotificationRuleBaseSchema,
  TelegramNotificationRuleBaseSchema,
])

export type TelegramNotificationRule = v.InferOutput<typeof TelegramNotificationRuleSchema>

export const NotificationRuleDiscriminatorSchema = v.union([
  v.intersect([SlackNotificationRuleSchema, v.object({ type: v.literal('slack') })]),
  v.intersect([SMTPNotificationRuleSchema, v.object({ type: v.literal('smtp') })]),
  v.intersect([PagerDutyNotificationRuleSchema, v.object({ type: v.literal('pagerduty') })]),
  v.intersect([HTTPNotificationRuleSchema, v.object({ type: v.literal('http') })]),
  v.intersect([TelegramNotificationRuleSchema, v.object({ type: v.literal('telegram') })]),
])

export type NotificationRuleDiscriminator = v.InferOutput<
  typeof NotificationRuleDiscriminatorSchema
>

export const NotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type NotificationRule = v.InferOutput<typeof NotificationRuleSchema>

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type PostNotificationRule = v.InferOutput<typeof PostNotificationRuleSchema>

export const NotificationRulesSchema = v.partial(
  v.object({ notificationRules: v.array(NotificationRuleSchema), links: LinksSchema }),
)

export type NotificationRules = v.InferOutput<typeof NotificationRulesSchema>

export const NotificationEndpointUpdateSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    status: v.picklist(['active', 'inactive']),
  }),
)

export type NotificationEndpointUpdate = v.InferOutput<typeof NotificationEndpointUpdateSchema>

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type NotificationEndpoint = v.InferOutput<typeof NotificationEndpointSchema>

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type PostNotificationEndpoint = v.InferOutput<typeof PostNotificationEndpointSchema>

export const NotificationEndpointsSchema = v.partial(
  v.object({ notificationEndpoints: v.array(NotificationEndpointSchema), links: LinksSchema }),
)

export type NotificationEndpoints = v.InferOutput<typeof NotificationEndpointsSchema>

export const DBRPSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description(
      'The resource ID that InfluxDB uses to uniquely identify the database retention policy (DBRP) mapping.\n',
    ),
    v.metadata({ readOnly: true }),
  ),
  orgID: v.pipe(
    v.string(),
    v.description(
      'An organization ID.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
    ),
  ),
  bucketID: v.pipe(
    v.string(),
    v.description('A bucket ID.\nIdentifies the bucket used as the target for the translation.\n'),
  ),
  database: v.pipe(
    v.string(),
    v.description('A database name.\nIdentifies the InfluxDB v1 database.\n'),
  ),
  retention_policy: v.pipe(
    v.string(),
    v.description(
      'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
    ),
  ),
  default: v.pipe(
    v.boolean(),
    v.description(
      "If set to `true`, this DBRP mapping is the default retention policy\nfor the database (specified by the `database` property's value).\n",
    ),
  ),
  virtual: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates an autogenerated, virtual mapping based on the bucket name. Currently only available in OSS.',
      ),
    ),
  ),
  links: v.optional(LinksSchema),
})

export type DBRP = v.InferOutput<typeof DBRPSchema>

export const DBRPsSchema = v.partial(v.object({ content: v.array(DBRPSchema) }))

export type DBRPs = v.InferOutput<typeof DBRPsSchema>

export const DBRPUpdateSchema = v.partial(
  v.object({
    retention_policy: v.pipe(
      v.string(),
      v.description(
        'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
      ),
    ),
    default: v.pipe(
      v.boolean(),
      v.description(
        "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\nTo remove the default mapping, set to `false`.\n",
      ),
    ),
  }),
)

export type DBRPUpdate = v.InferOutput<typeof DBRPUpdateSchema>

export const DBRPCreateSchema = v.object({
  org: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An organization name.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
      ),
    ),
  ),
  orgID: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An organization ID.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
      ),
    ),
  ),
  bucketID: v.pipe(
    v.string(),
    v.description('A bucket ID.\nIdentifies the bucket used as the target for the translation.\n'),
  ),
  database: v.pipe(
    v.string(),
    v.description('A database name.\nIdentifies the InfluxDB v1 database.\n'),
  ),
  retention_policy: v.pipe(
    v.string(),
    v.description(
      'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
    ),
  ),
  default: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\n",
      ),
    ),
  ),
})

export type DBRPCreate = v.InferOutput<typeof DBRPCreateSchema>

export const DBRPGetSchema = v.partial(v.object({ content: DBRPSchema }))

export type DBRPGet = v.InferOutput<typeof DBRPGetSchema>

export const UserSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.description('The user ID.'), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.description('The user name.')),
  status: v.pipe(
    v.optional(v.picklist(['active', 'inactive']), 'active'),
    v.description('If `inactive`, the user is inactive.\nDefault is `active`.\n'),
  ),
})

export type User = v.InferOutput<typeof UserSchema>

export const UsersSchema = v.partial(
  v.object({
    links: v.partial(v.object({ self: v.pipe(v.string(), v.url()) })),
    users: v.array(UserResponseSchema),
  }),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const OnboardingRequestSchema = v.object({
  username: v.string(),
  password: v.optional(v.string()),
  org: v.string(),
  bucket: v.string(),
  retentionPeriodSeconds: v.optional(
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
  ),
  retentionPeriodHrs: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  token: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Authentication token to set on the initial user. If not specified, the server will generate a token.\n',
      ),
    ),
  ),
})

export type OnboardingRequest = v.InferOutput<typeof OnboardingRequestSchema>

export const OnboardingResponseSchema = v.partial(
  v.object({
    user: UserResponseSchema,
    org: OrganizationSchema,
    bucket: BucketSchema,
    auth: AuthorizationSchema,
  }),
)

export type OnboardingResponse = v.InferOutput<typeof OnboardingResponseSchema>

export const VariableSchema = v.object({
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          self: v.pipe(v.string(), v.url()),
          org: v.pipe(v.string(), v.url()),
          labels: v.pipe(v.string(), v.url()),
        }),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  orgID: v.string(),
  name: v.string(),
  description: v.optional(v.string()),
  selected: v.optional(v.array(v.string())),
  labels: v.optional(LabelsSchema),
  arguments: VariablePropertiesSchema,
  createdAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Variable = v.InferOutput<typeof VariableSchema>

export const VariablesSchema = v.pipe(
  v.partial(v.object({ variables: v.array(VariableSchema) })),
  v.metadata({
    examples: [
      {
        variables: [
          {
            id: '1221432',
            name: ':ok:',
            selected: ['hello'],
            arguments: { type: 'constant', values: ['howdy', 'hello', 'hi', 'yo', 'oy'] },
          },
          {
            id: '1221432',
            name: ':ok:',
            selected: ['c'],
            arguments: {
              type: 'map',
              values: {
                a: 'fdjaklfdjkldsfjlkjdsa',
                b: 'dfaksjfkljekfajekdljfas',
                c: 'fdjksajfdkfeawfeea',
              },
            },
          },
          {
            id: '1221432',
            name: ':ok:',
            selected: ['host'],
            arguments: {
              type: 'query',
              query: 'from(bucket: "foo") |> showMeasurements()',
              language: 'flux',
            },
          },
        ],
      },
    ],
  }),
)

export type Variables = v.InferOutput<typeof VariablesSchema>

export const SourceSchema = v.partial(
  v.object({
    links: v.partial(
      v.object({ self: v.string(), query: v.string(), health: v.string(), buckets: v.string() }),
    ),
    id: v.string(),
    orgID: v.string(),
    default: v.boolean(),
    name: v.string(),
    type: v.picklist(['v1', 'v2', 'self']),
    url: v.pipe(v.string(), v.url()),
    insecureSkipVerify: v.boolean(),
    telegraf: v.string(),
    token: v.string(),
    username: v.string(),
    password: v.string(),
    sharedSecret: v.string(),
    metaUrl: v.pipe(v.string(), v.url()),
    defaultRP: v.string(),
    languages: v.pipe(v.array(v.picklist(['flux', 'influxql'])), v.metadata({ readOnly: true })),
  }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const SourcesSchema = v.partial(
  v.object({
    links: v.partial(v.object({ self: v.pipe(v.string(), v.url()) })),
    sources: v.array(SourceSchema),
  }),
)

export type Sources = v.InferOutput<typeof SourcesSchema>

export const ScraperTargetRequestSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('The name of the scraper target.'))),
  type: v.optional(
    v.pipe(v.literal('prometheus'), v.description('The type of the metrics to be parsed.')),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL of the metrics endpoint.'),
      v.metadata({ examples: ['http://localhost:9090/metrics'] }),
    ),
  ),
  orgID: v.optional(v.pipe(v.string(), v.description('The organization ID.'))),
  bucketID: v.optional(v.pipe(v.string(), v.description('The ID of the bucket to write to.'))),
  allowInsecure: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Skip TLS verification on endpoint.'),
  ),
})

export type ScraperTargetRequest = v.InferOutput<typeof ScraperTargetRequestSchema>

export const ScraperTargetResponseSchema = v.intersect([
  ScraperTargetRequestSchema,
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      org: v.pipe(v.string(), v.description('The name of the organization.')),
      bucket: v.pipe(v.string(), v.description('The bucket name.')),
      links: v.pipe(
        v.partial(
          v.object({
            self: LinkSchema,
            members: LinkSchema,
            owners: LinkSchema,
            bucket: LinkSchema,
            organization: LinkSchema,
          }),
        ),
        v.metadata({
          examples: [
            {
              self: '/api/v2/scrapers/1',
              owners: '/api/v2/scrapers/1/owners',
              members: '/api/v2/scrapers/1/members',
              bucket: '/api/v2/buckets/1',
              organization: '/api/v2/orgs/1',
            },
          ],
          readOnly: true,
        }),
      ),
    }),
  ),
])

export type ScraperTargetResponse = v.InferOutput<typeof ScraperTargetResponseSchema>

export const ScraperTargetResponsesSchema = v.partial(
  v.object({ configurations: v.array(ScraperTargetResponseSchema) }),
)

export type ScraperTargetResponses = v.InferOutput<typeof ScraperTargetResponsesSchema>

export const ShardOwnerSchema = v.object({
  nodeID: v.pipe(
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
    v.description('The ID of the node that owns the shard.'),
  ),
})

export type ShardOwner = v.InferOutput<typeof ShardOwnerSchema>

export const ShardOwnersSchema = v.array(ShardOwnerSchema)

export type ShardOwners = v.InferOutput<typeof ShardOwnersSchema>

export const ShardManifestSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  shardOwners: ShardOwnersSchema,
})

export type ShardManifest = v.InferOutput<typeof ShardManifestSchema>

export const ShardManifestsSchema = v.array(ShardManifestSchema)

export type ShardManifests = v.InferOutput<typeof ShardManifestsSchema>

export const ShardGroupManifestSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  startTime: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  endTime: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deletedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  truncatedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  shards: ShardManifestsSchema,
})

export type ShardGroupManifest = v.InferOutput<typeof ShardGroupManifestSchema>

export const ShardGroupManifestsSchema = v.array(ShardGroupManifestSchema)

export type ShardGroupManifests = v.InferOutput<typeof ShardGroupManifestsSchema>

export const SubscriptionManifestSchema = v.object({
  name: v.string(),
  mode: v.string(),
  destinations: v.array(v.string()),
})

export type SubscriptionManifest = v.InferOutput<typeof SubscriptionManifestSchema>

export const SubscriptionManifestsSchema = v.array(SubscriptionManifestSchema)

export type SubscriptionManifests = v.InferOutput<typeof SubscriptionManifestsSchema>

export const RetentionPolicyManifestSchema = v.object({
  name: v.string(),
  replicaN: v.pipe(v.number(), v.integer()),
  duration: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  shardGroupDuration: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  shardGroups: ShardGroupManifestsSchema,
  subscriptions: SubscriptionManifestsSchema,
})

export type RetentionPolicyManifest = v.InferOutput<typeof RetentionPolicyManifestSchema>

export const RetentionPolicyManifestsSchema = v.array(RetentionPolicyManifestSchema)

export type RetentionPolicyManifests = v.InferOutput<typeof RetentionPolicyManifestsSchema>

export const BucketMetadataManifestSchema = v.object({
  organizationID: v.string(),
  organizationName: v.string(),
  bucketID: v.string(),
  bucketName: v.string(),
  description: v.optional(v.string()),
  defaultRetentionPolicy: v.string(),
  retentionPolicies: RetentionPolicyManifestsSchema,
})

export type BucketMetadataManifest = v.InferOutput<typeof BucketMetadataManifestSchema>

export const BucketMetadataManifestsSchema = v.array(BucketMetadataManifestSchema)

export type BucketMetadataManifests = v.InferOutput<typeof BucketMetadataManifestsSchema>

export const MetadataBackupSchema = v.object({
  kv: v.file(),
  sql: v.file(),
  buckets: BucketMetadataManifestsSchema,
})

export type MetadataBackup = v.InferOutput<typeof MetadataBackupSchema>

export const BucketShardMappingSchema = v.object({
  oldId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  newId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type BucketShardMapping = v.InferOutput<typeof BucketShardMappingSchema>

export const BucketShardMappingsSchema = v.array(BucketShardMappingSchema)

export type BucketShardMappings = v.InferOutput<typeof BucketShardMappingsSchema>

export const RestoredBucketMappingsSchema = v.object({
  id: v.pipe(v.string(), v.description('New ID of the restored bucket')),
  name: v.string(),
  shardMappings: BucketShardMappingsSchema,
})

export type RestoredBucketMappings = v.InferOutput<typeof RestoredBucketMappingsSchema>

export const ConfigSchema = v.partial(v.object({ config: v.object({}) }))

export type Config = v.InferOutput<typeof ConfigSchema>

export const RemoteConnectionSchema = v.object({
  id: v.string(),
  name: v.string(),
  orgID: v.string(),
  description: v.optional(v.string()),
  remoteURL: v.pipe(v.string(), v.url()),
  remoteOrgID: v.optional(v.string()),
  allowInsecureTLS: v.optional(v.boolean(), false),
})

export type RemoteConnection = v.InferOutput<typeof RemoteConnectionSchema>

export const RemoteConnectionsSchema = v.partial(
  v.object({ remotes: v.array(RemoteConnectionSchema) }),
)

export type RemoteConnections = v.InferOutput<typeof RemoteConnectionsSchema>

export const RemoteConnectionCreationRequestSchema = v.object({
  name: v.string(),
  description: v.optional(v.string()),
  orgID: v.string(),
  remoteURL: v.pipe(v.string(), v.url()),
  remoteAPIToken: v.string(),
  remoteOrgID: v.optional(v.string()),
  allowInsecureTLS: v.optional(v.boolean(), false),
})

export type RemoteConnectionCreationRequest = v.InferOutput<
  typeof RemoteConnectionCreationRequestSchema
>

export const RemoteConnectionUpdateRequestSchema = v.object({
  name: v.optional(v.string()),
  description: v.optional(v.string()),
  remoteURL: v.optional(v.pipe(v.string(), v.url())),
  remoteAPIToken: v.optional(v.string()),
  remoteOrgID: v.optional(v.string()),
  allowInsecureTLS: v.optional(v.boolean(), false),
})

export type RemoteConnectionUpdateRequest = v.InferOutput<
  typeof RemoteConnectionUpdateRequestSchema
>

export const ReplicationSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.optional(v.string()),
  orgID: v.string(),
  remoteID: v.string(),
  localBucketID: v.string(),
  remoteBucketID: v.optional(v.string()),
  remoteBucketName: v.optional(v.string()),
  maxQueueSizeBytes: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  currentQueueSizeBytes: v.optional(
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
  ),
  remainingBytesToBeSynced: v.optional(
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
  ),
  latestResponseCode: v.optional(v.pipe(v.number(), v.integer())),
  latestErrorMessage: v.optional(v.string()),
  dropNonRetryableData: v.optional(v.boolean()),
})

export type Replication = v.InferOutput<typeof ReplicationSchema>

export const ReplicationsSchema = v.partial(v.object({ replications: v.array(ReplicationSchema) }))

export type Replications = v.InferOutput<typeof ReplicationsSchema>

export const ReplicationCreationRequestSchema = v.object({
  name: v.string(),
  description: v.optional(v.string()),
  orgID: v.string(),
  remoteID: v.string(),
  localBucketID: v.string(),
  remoteBucketID: v.optional(v.string()),
  remoteBucketName: v.optional(v.string()),
  maxQueueSizeBytes: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(33554430n),
    ),
    67108860n,
  ),
  dropNonRetryableData: v.optional(v.boolean(), false),
  maxAgeSeconds: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
    604800n,
  ),
})

export type ReplicationCreationRequest = v.InferOutput<typeof ReplicationCreationRequestSchema>

export const ReplicationUpdateRequestSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    remoteID: v.string(),
    remoteBucketID: v.string(),
    remoteBucketName: v.string(),
    maxQueueSizeBytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(33554430n),
    ),
    dropNonRetryableData: v.boolean(),
    maxAgeSeconds: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
)

export type ReplicationUpdateRequest = v.InferOutput<typeof ReplicationUpdateRequestSchema>

export const TaskSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ readOnly: true })),
  orgID: v.pipe(
    v.string(),
    v.description(
      'An [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) ID.\nSpecifies the organization that owns the task.\n',
    ),
  ),
  org: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) name.\nSpecifies the organization that owns the task.\n',
      ),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the task.')),
  ownerID: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) ID.\nSpecifies the owner of the task.\n\nTo find a user ID, you can use the\n[`GET /api/v2/users` endpoint](#operation/GetUsers) to\nlist users.\n',
      ),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.description('A description of the task.'))),
  status: v.optional(TaskStatusTypeSchema),
  labels: v.optional(LabelsSchema),
  authorizationID: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An authorization ID.\nSpecifies the authorization used when the task communicates with the query engine.\n\nTo find an authorization ID, use the\n[`GET /api/v2/authorizations` endpoint](#operation/GetAuthorizations) to\nlist authorizations.\n',
      ),
    ),
  ),
  flux: v.pipe(v.string(), v.description('The Flux script that the task executes.')),
  every: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      v.description(
        'The interval ([duration literal](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) at which the task runs. `every` also determines when the task first runs, depending on the specified time.',
      ),
    ),
  ),
  cron: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A [Cron expression](https://en.wikipedia.org/wiki/Cron#Overview) that defines the schedule on which the task runs. InfluxDB uses the system time when evaluating Cron expressions.',
      ),
    ),
  ),
  offset: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      v.description(
        'A [duration](https://docs.influxdata.com/flux/v0.x/spec/lexical-elements/#duration-literals) to delay execution of the task after the scheduled time has elapsed. `0` removes the offset.',
      ),
    ),
  ),
  latestCompleted: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  lastRunStatus: v.optional(
    v.pipe(v.picklist(['failed', 'success', 'canceled']), v.metadata({ readOnly: true })),
  ),
  lastRunError: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          self: LinkSchema,
          owners: LinkSchema,
          members: LinkSchema,
          runs: LinkSchema,
          logs: LinkSchema,
          labels: LinkSchema,
        }),
      ),
      v.metadata({
        examples: [
          {
            self: '/api/v2/tasks/1',
            owners: '/api/v2/tasks/1/owners',
            members: '/api/v2/tasks/1/members',
            labels: '/api/v2/tasks/1/labels',
            runs: '/api/v2/tasks/1/runs',
            logs: '/api/v2/tasks/1/logs',
          },
        ],
        readOnly: true,
      }),
    ),
  ),
})

export type Task = v.InferOutput<typeof TaskSchema>

export const TasksSchema = v.partial(
  v.object({
    links: v.pipe(LinksSchema, v.metadata({ readOnly: true })),
    tasks: v.array(TaskSchema),
  }),
)

export type Tasks = v.InferOutput<typeof TasksSchema>

export const TaskCreateRequestSchema = v.object({
  orgID: v.optional(
    v.pipe(v.string(), v.description('The ID of the organization that owns this Task.')),
  ),
  org: v.optional(
    v.pipe(v.string(), v.description('The name of the organization that owns this Task.')),
  ),
  status: v.optional(TaskStatusTypeSchema),
  flux: v.pipe(v.string(), v.description('The Flux script to run for this task.')),
  description: v.optional(
    v.pipe(v.string(), v.description('An optional description of the task.')),
  ),
})

export type TaskCreateRequest = v.InferOutput<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = v.partial(
  v.object({
    status: TaskStatusTypeSchema,
    flux: v.pipe(v.string(), v.description('The Flux script that the task runs.')),
    name: v.pipe(v.string(), v.description("Update the 'name' option in the flux script.")),
    every: v.pipe(v.string(), v.description("Update the 'every' option in the flux script.")),
    cron: v.pipe(v.string(), v.description("Update the 'cron' option in the flux script.")),
    offset: v.pipe(v.string(), v.description("Update the 'offset' option in the flux script.")),
    description: v.pipe(v.string(), v.description('Update the description of the task.')),
  }),
)

export type TaskUpdateRequest = v.InferOutput<typeof TaskUpdateRequestSchema>

export const TraceSpanParamsSchema = v.string()
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    '20',
  ),
  v.metadata({ default: 20 }),
)
export const DescendingParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const SortByParamsSchema = v.string()
export const AfterParamsSchema = v.string()

export const TokenAuthenticationSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description:
    'Use the [Token authentication](#section/Authentication/TokenAuthentication)\nscheme to authenticate to the InfluxDB API.\n\nIn your API requests, send an `Authorization` header.\nFor the header value, provide the word `Token` followed by a space and an InfluxDB API token.\nThe word `Token` is case-sensitive.\n\n### Syntax\n\n`Authorization: Token INFLUX_API_TOKEN`\n\n### Example\n\n#### Use Token authentication with cURL\n\nThe following example shows how to use cURL to send an API request that uses Token authentication:\n\n```sh\ncurl --request GET "INFLUX_URL/api/v2/buckets" \\\n    --header "Authorization: Token INFLUX_API_TOKEN"\n```\n\nReplace the following:\n\n  - *`INFLUX_URL`*: your InfluxDB URL\n  - *`INFLUX_API_TOKEN`*: your [InfluxDB API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token)\n\n### Related endpoints\n\n- [`/authorizations` endpoints](#tag/Authorizations-(API-tokens))\n\n### Related guides\n\n- [Authorize API requests](https://docs.influxdata.com/influxdb/latest/api-guide/api_intro/#authentication)\n- [Manage API tokens](https://docs.influxdata.com/influxdb/latest/security/tokens/)\n',
}
export const BasicAuthenticationSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    '### Basic authentication scheme\n\nUse the HTTP Basic authentication scheme for InfluxDB `/api/v2` API operations that support it:\n\n### Syntax\n\n`Authorization: Basic BASE64_ENCODED_CREDENTIALS`\n\nTo construct the `BASE64_ENCODED_CREDENTIALS`, combine the username and\nthe password with a colon (`USERNAME:PASSWORD`), and then encode the\nresulting string in [base64](https://developer.mozilla.org/en-US/docs/Glossary/Base64).\nMany HTTP clients encode the credentials for you before sending the\nrequest.\n\n_**Warning**: Base64-encoding can easily be reversed to obtain the original\nusername and password. It is used to keep the data intact and does not provide\nsecurity. You should always use HTTPS when authenticating or sending a request with\nsensitive information._\n\n### Examples\n\nIn the examples, replace the following:\n\n- **`USERNAME`**: InfluxDB username\n- **`PASSWORD`**: InfluxDB [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token)\n- **`INFLUX_URL`**: your InfluxDB URL\n\n#### Encode credentials with cURL\n\nThe following example shows how to use cURL to send an API request that uses Basic authentication.\nWith the `--user` option, cURL encodes the credentials and passes them\nin the `Authorization: Basic` header.\n\n```sh\ncurl --get "INFLUX_URL/api/v2/signin"\n    --user "USERNAME":"PASSWORD"\n```\n\n#### Encode credentials with Flux\n\nThe Flux [`http.basicAuth()` function](https://docs.influxdata.com/flux/v0.x/stdlib/http/basicauth/) returns a Base64-encoded\nbasic authentication header using a specified username and password combination.\n\n#### Encode credentials with JavaScript\n\nThe following example shows how to use the JavaScript `btoa()` function\nto create a Base64-encoded string:\n\n```js\nbtoa(\'USERNAME:PASSWORD\')\n```\n\nThe output is the following:\n\n```js\n\'VVNFUk5BTUU6UEFTU1dPUkQ=\'\n```\n\nOnce you have the Base64-encoded credentials, you can pass them in the\n`Authorization` header--for example:\n\n```sh\ncurl --get "INFLUX_URL/api/v2/signin"\n    --header "Authorization: Basic VVNFUk5BTUU6UEFTU1dPUkQ="\n```\n\nTo learn more about HTTP authentication, see\n[Mozilla Developer Network (MDN) Web Docs, HTTP authentication](https://developer.mozilla.org/en-US/docs/Web/HTTP/Authentication)._\n',
}

export const AuthorizationErrorResponse = {
  description:
    "Unauthorized. The error may indicate one of the following:\n\n  * The `Authorization: Token` header is missing or malformed.\n  * The API token value is missing from the header.\n  * The token doesn't have sufficient permissions to write to this organization and bucket.\n",
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(
            v.literal('unauthorized'),
            v.description('The HTTP status code description. Default is `unauthorized`.\n'),
            v.metadata({ readOnly: true }),
          ),
          message: v.pipe(
            v.string(),
            v.description('A human-readable message that may contain detail about the error.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      examples: {
        tokenNotAuthorized: {
          summary: 'Token is not authorized to access a resource',
          value: { code: 'unauthorized', message: 'unauthorized access' },
        },
      },
    },
  },
}
export const BadRequestErrorResponse = {
  description:
    'Bad request.\nThe response body contains detail about the error.\n\n#### InfluxDB OSS\n\n- Returns this error if an incorrect value is passed in the `org` parameter or `orgID` parameter.\n',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        orgProvidedNotFound: {
          summary: "The org or orgID passed doesn't own the token passed in the header",
          value: {
            code: 'invalid',
            message: 'failed to decode request body: organization not found',
          },
        },
      },
    },
  },
}
export const GeneralServerErrorResponse = {
  description: 'Non 2XX error response from server.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const InternalServerErrorResponse = {
  description: 'Internal server error.\nThe server encountered an unexpected situation.\n',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const ResourceNotFoundErrorResponse = {
  description:
    'Not found.\nA requested resource was not found.\nThe response body contains the requested resource type and the name value\n(if you passed it)--for example:\n\n- `"organization name \\"my-org\\" not found"`\n- `"organization not found"`: indicates you passed an ID that did not match\n   an organization.\n',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        'org-not-found': {
          summary: 'Organization name not found',
          value: { code: 'not found', message: 'organization name "my-org" not found' },
        },
        'bucket-not-found': {
          summary: 'Bucket name not found',
          value: { code: 'not found', message: 'bucket "air_sensor" not found' },
        },
        'orgID-not-found': {
          summary: 'Organization ID not found',
          value: { code: 'not found', message: 'organization not found' },
        },
      },
    },
  },
}

export const AuthorizationPostRequestExample = {
  summary: 'An authorization for a resource type',
  description: 'Creates an authorization.',
  value: {
    orgID: 'INFLUX_ORG_ID',
    description: 'iot_users read buckets',
    permissions: [{ action: 'read', resource: { type: 'buckets' } }],
  },
}
export const AuthorizationWithResourcePostRequestExample = {
  summary: 'An authorization for a resource',
  description: 'Creates an authorization for access to a specific resource.',
  value: {
    orgID: 'INFLUX_ORG_ID',
    description: 'iot_users read buckets',
    permissions: [{ action: 'read', resource: { type: 'buckets', id: 'INFLUX_BUCKET_ID' } }],
  },
}
export const AuthorizationWithUserPostRequestExample = {
  summary: 'An authorization scoped to a user',
  description: 'Creates an authorization scoped to a specific user.',
  value: {
    orgID: 'INFLUX_ORG_ID',
    userID: 'INFLUX_USER_ID',
    description: 'iot_user write to bucket',
    permissions: [{ action: 'write', resource: { type: 'buckets', id: 'INFLUX_BUCKET_ID' } }],
  },
}
export const TaskWithFluxRequestExample = {
  summary: 'A task with Flux',
  description: 'Sets the `flux` property with Flux task options and a query.',
  value: {
    flux: 'option task = {name: "CPU Total 1 Hour New", every: 1h}from(bucket: "telegraf") |> range(start: -1h) |> filter(fn: (r) => (r._measurement == "cpu")) |> filter(fn: (r) =>\n\t\t(r._field == "usage_system")) |> filter(fn: (r) => (r.cpu == "cpu-total")) |> aggregateWindow(every: 1h, fn: max) |> to(bucket: "cpu_usage_user_total_1h", org: "INFLUX_ORG")',
    status: 'active',
    description:
      'This task contains Flux that configures the task schedule and downsamples CPU data every hour.',
  },
}

export const postSigninHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const postSignoutHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getPingHandler = defineHandler({})

export const headPingHandler = defineHandler({})

export const getHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: RoutesSchema,
})

export const getDbrpsHandler = defineHandler({
  query: v.partial(
    v.object({
      orgID: v.string(),
      org: v.string(),
      id: v.string(),
      bucketID: v.string(),
      default: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      db: v.string(),
      rp: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: DBRPsSchema,
})

export const postDbrpsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: DBRPCreateSchema,
  response: DBRPSchema,
})

export const getDbrpsDbrpIDHandler = defineHandler({
  param: v.object({ dbrpID: v.string() }),
  query: v.partial(v.object({ orgID: v.string(), org: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: DBRPGetSchema,
})

export const deleteDbrpsDbrpIDHandler = defineHandler({
  param: v.object({ dbrpID: v.string() }),
  query: v.partial(v.object({ orgID: v.string(), org: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchDbrpsDbrpIDHandler = defineHandler({
  param: v.object({ dbrpID: v.string() }),
  query: v.partial(v.object({ orgID: v.string(), org: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: DBRPUpdateSchema,
  response: DBRPGetSchema,
})

export const getTelegrafPluginsHandler = defineHandler({
  query: v.partial(v.object({ type: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: TelegrafPluginsSchema,
})

export const getTelegrafsHandler = defineHandler({
  query: v.partial(v.object({ orgID: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: TelegrafsSchema,
})

export const postTelegrafsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: TelegrafPluginRequestSchema,
  response: TelegrafSchema,
})

export const getTelegrafsTelegrafIDHandler = defineHandler({
  param: v.object({ telegrafID: v.string() }),
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    accept: v.optional(
      v.picklist(['application/toml', 'application/json', 'application/octet-stream']),
      'application/toml',
    ),
  }),
  response: TelegrafSchema,
})

export const putTelegrafsTelegrafIDHandler = defineHandler({
  param: v.object({ telegrafID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: TelegrafPluginRequestSchema,
  response: TelegrafSchema,
})

export const deleteTelegrafsTelegrafIDHandler = defineHandler({
  param: v.object({ telegrafID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getTelegrafsTelegrafIDLabelsHandler = defineHandler({
  param: v.object({ telegrafID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postTelegrafsTelegrafIDLabelsHandler = defineHandler({
  param: v.object({ telegrafID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteTelegrafsTelegrafIDLabelsLabelIDHandler = defineHandler({
  param: v.object({ telegrafID: v.string(), labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getTelegrafsTelegrafIDMembersHandler = defineHandler({
  param: v.object({ telegrafID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceMembersSchema,
})

export const postTelegrafsTelegrafIDMembersHandler = defineHandler({
  param: v.object({ telegrafID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteTelegrafsTelegrafIDMembersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), telegrafID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getTelegrafsTelegrafIDOwnersHandler = defineHandler({
  param: v.object({ telegrafID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceOwnersSchema,
})

export const postTelegrafsTelegrafIDOwnersHandler = defineHandler({
  param: v.object({ telegrafID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteTelegrafsTelegrafIDOwnersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), telegrafID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getVariablesVariableIDLabelsHandler = defineHandler({
  param: v.object({ variableID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postVariablesVariableIDLabelsHandler = defineHandler({
  param: v.object({ variableID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteVariablesVariableIDLabelsLabelIDHandler = defineHandler({
  param: v.object({ variableID: v.string(), labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getVariablesHandler = defineHandler({
  query: v.partial(v.object({ org: v.string(), orgID: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: VariablesSchema,
})

export const postVariablesHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: VariableSchema,
  response: VariableSchema,
})

export const getVariablesVariableIDHandler = defineHandler({
  param: v.object({ variableID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: VariableSchema,
})

export const putVariablesVariableIDHandler = defineHandler({
  param: v.object({ variableID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: VariableSchema,
  response: VariableSchema,
})

export const deleteVariablesVariableIDHandler = defineHandler({
  param: v.object({ variableID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchVariablesVariableIDHandler = defineHandler({
  param: v.object({ variableID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: VariableSchema,
  response: VariableSchema,
})

export const postWriteHandler = defineHandler({
  query: v.object({
    org: v.pipe(v.string(), v.description('The organization name or ID.')),
    orgID: v.optional(v.string()),
    bucket: v.pipe(v.string(), v.description('The bucket name or ID.')),
    precision: v.optional(WritePrecisionSchema),
  }),
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    'content-encoding': v.pipe(
      v.optional(v.picklist(['gzip', 'identity']), 'identity'),
      v.description(
        'Content coding.\nUse `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
      ),
    ),
    'content-type': v.pipe(
      v.optional(
        v.picklist(['text/plain', 'text/plain; charset=utf-8']),
        'text/plain; charset=utf-8',
      ),
      v.description(
        '`text/plain` is the content type for line protocol. `UTF-8` is the default character set.\n',
      ),
    ),
    'content-length': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The length in decimal number of octets.'),
      ),
    ),
    accept: v.pipe(
      v.optional(v.literal('application/json'), 'application/json'),
      v.description('Error content type.'),
    ),
  }),
})

export const postDeleteHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.pipe(v.string(), v.description('The organization name or ID.')),
      bucket: v.pipe(v.string(), v.description('The bucket name or ID.')),
      orgID: v.pipe(v.string(), v.description('The organization ID.')),
      bucketID: v.pipe(v.string(), v.description('The bucket ID.')),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: DeletePredicateRequestSchema,
})

export const getLabelsHandler = defineHandler({
  query: v.partial(v.object({ orgID: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postLabelsHandler = defineHandler({
  json: LabelCreateRequestSchema,
  response: LabelResponseSchema,
})

export const getLabelsLabelIDHandler = defineHandler({
  param: v.object({ labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelResponseSchema,
})

export const deleteLabelsLabelIDHandler = defineHandler({
  param: v.object({ labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchLabelsLabelIDHandler = defineHandler({
  param: v.object({ labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelUpdateSchema,
  response: LabelResponseSchema,
})

export const getDashboardsDashboardIDHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  query: v.partial(v.object({ include: v.literal('properties') })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: v.union([DashboardSchema, DashboardWithViewPropertiesSchema]),
})

export const deleteDashboardsDashboardIDHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchDashboardsDashboardIDHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('optional, when provided will replace the name')),
      description: v.pipe(
        v.string(),
        v.description('optional, when provided will replace the description'),
      ),
      cells: v.pipe(
        CellWithViewPropertiesSchema,
        v.description(
          'optional, when provided will replace all existing cells with the cells provided',
        ),
      ),
    }),
  ),
  response: DashboardSchema,
})

export const putDashboardsDashboardIDCellsHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: CellsSchema,
  response: DashboardSchema,
})

export const postDashboardsDashboardIDCellsHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: CreateCellSchema,
  response: CellSchema,
})

export const deleteDashboardsDashboardIDCellsCellIDHandler = defineHandler({
  param: v.object({ dashboardID: v.string(), cellID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchDashboardsDashboardIDCellsCellIDHandler = defineHandler({
  param: v.object({ dashboardID: v.string(), cellID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: CellUpdateSchema,
  response: CellSchema,
})

export const getDashboardsDashboardIDCellsCellIDViewHandler = defineHandler({
  param: v.object({ dashboardID: v.string(), cellID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ViewSchema,
})

export const patchDashboardsDashboardIDCellsCellIDViewHandler = defineHandler({
  param: v.object({ dashboardID: v.string(), cellID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: ViewSchema,
  response: ViewSchema,
})

export const getDashboardsDashboardIDLabelsHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postDashboardsDashboardIDLabelsHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteDashboardsDashboardIDLabelsLabelIDHandler = defineHandler({
  param: v.object({ dashboardID: v.string(), labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDashboardsDashboardIDMembersHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceMembersSchema,
})

export const postDashboardsDashboardIDMembersHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteDashboardsDashboardIDMembersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDashboardsDashboardIDOwnersHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceOwnersSchema,
})

export const postDashboardsDashboardIDOwnersHandler = defineHandler({
  param: v.object({ dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteDashboardsDashboardIDOwnersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), dashboardID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDashboardsHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    descending: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    owner: v.optional(v.string()),
    sortBy: v.optional(v.picklist(['ID', 'CreatedAt', 'UpdatedAt'])),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    orgID: v.optional(v.string()),
    org: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: DashboardsSchema,
})

export const postDashboardsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: CreateDashboardRequestSchema,
  response: v.union([DashboardSchema, DashboardWithViewPropertiesSchema]),
})

export const postQueryAstHandler = defineHandler({
  header: v.partial(
    v.object({ 'zap-trace-span': v.string(), 'content-type': v.literal('application/json') }),
  ),
  json: LanguageRequestSchema,
  response: ASTResponseSchema,
})

export const getQuerySuggestionsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: FluxSuggestionsSchema,
})

export const getQuerySuggestionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: FluxSuggestionSchema,
})

export const postQueryAnalyzeHandler = defineHandler({
  header: v.partial(
    v.object({ 'zap-trace-span': v.string(), 'content-type': v.literal('application/json') }),
  ),
  json: QuerySchema,
  response: AnalyzeQueryResponseSchema,
})

export const postQueryHandler = defineHandler({
  query: v.partial(v.object({ org: v.string(), orgID: v.string() })),
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    'accept-encoding': v.pipe(
      v.optional(v.picklist(['gzip', 'identity']), 'identity'),
      v.description(
        'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
      ),
    ),
    'content-type': v.optional(v.picklist(['application/json', 'application/vnd.flux'])),
  }),
  json: QuerySchema,
})

export const getBucketsHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    after: v.optional(v.string()),
    org: v.optional(v.string()),
    orgID: v.optional(v.string()),
    name: v.optional(v.string()),
    id: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: BucketsSchema,
})

export const postBucketsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: PostBucketRequestSchema,
  response: BucketSchema,
})

export const getBucketsBucketIDHandler = defineHandler({
  param: v.object({ bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: BucketSchema,
})

export const deleteBucketsBucketIDHandler = defineHandler({
  param: v.object({ bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchBucketsBucketIDHandler = defineHandler({
  param: v.object({ bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: PatchBucketRequestSchema,
  response: BucketSchema,
})

export const getBucketsBucketIDLabelsHandler = defineHandler({
  param: v.object({ bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postBucketsBucketIDLabelsHandler = defineHandler({
  param: v.object({ bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteBucketsBucketIDLabelsLabelIDHandler = defineHandler({
  param: v.object({ bucketID: v.string(), labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getBucketsBucketIDMembersHandler = defineHandler({
  param: v.object({ bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceMembersSchema,
})

export const postBucketsBucketIDMembersHandler = defineHandler({
  param: v.object({ bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteBucketsBucketIDMembersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getBucketsBucketIDOwnersHandler = defineHandler({
  param: v.object({ bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceOwnersSchema,
})

export const postBucketsBucketIDOwnersHandler = defineHandler({
  param: v.object({ bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteBucketsBucketIDOwnersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), bucketID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getOrgsHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    descending: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    org: v.optional(v.string()),
    orgID: v.optional(v.string()),
    userID: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: OrganizationsSchema,
})

export const postOrgsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: PostOrganizationRequestSchema,
  response: OrganizationSchema,
})

export const getOrgsOrgIDHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: OrganizationSchema,
})

export const deleteOrgsOrgIDHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchOrgsOrgIDHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: PatchOrganizationRequestSchema,
  response: OrganizationSchema,
})

export const getOrgsOrgIDSecretsHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: SecretKeysResponseSchema,
})

export const patchOrgsOrgIDSecretsHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: SecretsSchema,
})

export const getOrgsOrgIDMembersHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceMembersSchema,
})

export const postOrgsOrgIDMembersHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteOrgsOrgIDMembersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getOrgsOrgIDOwnersHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceOwnersSchema,
})

export const postOrgsOrgIDOwnersHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteOrgsOrgIDOwnersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const postOrgsOrgIDSecretsDeleteHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: SecretKeysSchema,
})

export const deleteOrgsOrgIDSecretsSecretIDHandler = defineHandler({
  param: v.object({ orgID: v.string(), secretID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getResourcesHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: v.array(v.string()),
})

export const getStacksHandler = defineHandler({
  query: v.object({
    orgID: v.string(),
    name: v.optional(v.string()),
    stackID: v.optional(v.string()),
  }),
  response: v.partial(v.object({ stacks: v.array(StackSchema) })),
})

export const postStacksHandler = defineHandler({
  json: v.partial(
    v.object({
      orgID: v.string(),
      name: v.string(),
      description: v.string(),
      urls: v.array(v.string()),
    }),
  ),
  response: StackSchema,
})

export const getStacksStackIdHandler = defineHandler({
  param: v.object({ stack_id: v.string() }),
  response: StackSchema,
})

export const deleteStacksStackIdHandler = defineHandler({
  param: v.object({ stack_id: v.string() }),
  query: v.object({ orgID: v.string() }),
})

export const patchStacksStackIdHandler = defineHandler({
  param: v.object({ stack_id: v.string() }),
  json: v.partial(
    v.object({
      name: v.nullable(v.string()),
      description: v.nullable(v.string()),
      templateURLs: v.nullable(v.array(v.string())),
      additionalResources: v.array(
        v.object({
          resourceID: v.string(),
          kind: v.string(),
          templateMetaName: v.optional(v.string()),
        }),
      ),
    }),
  ),
  response: StackSchema,
})

export const postStacksStackIdUninstallHandler = defineHandler({
  param: v.object({ stack_id: v.string() }),
  response: StackSchema,
})

export const postTemplatesApplyHandler = defineHandler({
  json: TemplateApplySchema,
  response: TemplateSummarySchema,
})

export const postTemplatesExportHandler = defineHandler({
  json: v.union([TemplateExportByIDSchema, TemplateExportByNameSchema]),
  response: TemplateSchema,
})

export const getTasksTaskIDRunsHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  query: v.object({
    after: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    afterTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    beforeTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: RunsSchema,
})

export const postTasksTaskIDRunsHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: RunManuallySchema,
  response: RunSchema,
})

export const getTasksTaskIDRunsRunIDHandler = defineHandler({
  param: v.object({ taskID: v.string(), runID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: RunSchema,
})

export const deleteTasksTaskIDRunsRunIDHandler = defineHandler({
  param: v.object({ taskID: v.string(), runID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const postTasksTaskIDRunsRunIDRetryHandler = defineHandler({
  param: v.object({ taskID: v.string(), runID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: RunSchema,
})

export const getTasksTaskIDLogsHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LogsSchema,
})

export const getTasksTaskIDRunsRunIDLogsHandler = defineHandler({
  param: v.object({ taskID: v.string(), runID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LogsSchema,
})

export const getTasksTaskIDLabelsHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postTasksTaskIDLabelsHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteTasksTaskIDLabelsLabelIDHandler = defineHandler({
  param: v.object({ taskID: v.string(), labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getTasksTaskIDMembersHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceMembersSchema,
})

export const postTasksTaskIDMembersHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteTasksTaskIDMembersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getTasksTaskIDOwnersHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceOwnersSchema,
})

export const postTasksTaskIDOwnersHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteTasksTaskIDOwnersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getTasksHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    after: v.optional(v.string()),
    user: v.optional(v.string()),
    org: v.optional(v.string()),
    orgID: v.optional(v.string()),
    status: v.optional(v.picklist(['active', 'inactive'])),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    type: v.optional(v.picklist(['basic', 'system'])),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: TasksSchema,
})

export const postTasksHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: TaskCreateRequestSchema,
  response: TaskSchema,
})

export const getTasksTaskIDHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: TaskSchema,
})

export const deleteTasksTaskIDHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchTasksTaskIDHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: TaskUpdateRequestSchema,
  response: TaskSchema,
})

export const getFlagsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: FlagsSchema,
})

export const getMeHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: UserResponseSchema,
})

export const putMePasswordHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  cookie: v.object({ 'influxdb-oss-session': v.string() }),
  json: PasswordResetBodySchema,
})

export const putUsersUserIDPasswordHandler = defineHandler({
  param: v.object({ userID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: PasswordResetBodySchema,
})

export const postUsersUserIDPasswordHandler = defineHandler({
  param: v.object({ userID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: PasswordResetBodySchema,
})

export const getUsersHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    after: v.optional(v.string()),
    name: v.optional(v.string()),
    id: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: UsersSchema,
})

export const postUsersHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: UserSchema,
  response: UserResponseSchema,
})

export const getUsersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: UserResponseSchema,
})

export const deleteUsersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchUsersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: UserSchema,
  response: UserResponseSchema,
})

export const getChecksHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    orgID: v.string(),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ChecksSchema,
})

export const postChecksHandler = defineHandler({ json: PostCheckSchema, response: CheckSchema })

export const getChecksCheckIDHandler = defineHandler({
  param: v.object({ checkID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: CheckSchema,
})

export const putChecksCheckIDHandler = defineHandler({
  param: v.object({ checkID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: CheckSchema,
  response: CheckSchema,
})

export const deleteChecksCheckIDHandler = defineHandler({
  param: v.object({ checkID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchChecksCheckIDHandler = defineHandler({
  param: v.object({ checkID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: CheckPatchSchema,
  response: CheckSchema,
})

export const getChecksCheckIDLabelsHandler = defineHandler({
  param: v.object({ checkID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postChecksCheckIDLabelsHandler = defineHandler({
  param: v.object({ checkID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteChecksCheckIDLabelsLabelIDHandler = defineHandler({
  param: v.object({ checkID: v.string(), labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getChecksCheckIDQueryHandler = defineHandler({
  param: v.object({ checkID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: FluxResponseSchema,
})

export const getNotificationRulesHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    orgID: v.string(),
    checkID: v.optional(v.string()),
    tag: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)),
        v.metadata({ examples: ['env:prod'] }),
      ),
    ),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: NotificationRulesSchema,
})

export const postNotificationRulesHandler = defineHandler({
  json: PostNotificationRuleSchema,
  response: NotificationRuleSchema,
})

export const getNotificationRulesRuleIDHandler = defineHandler({
  param: v.object({ ruleID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: NotificationRuleSchema,
})

export const putNotificationRulesRuleIDHandler = defineHandler({
  param: v.object({ ruleID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: NotificationRuleSchema,
  response: NotificationRuleSchema,
})

export const deleteNotificationRulesRuleIDHandler = defineHandler({
  param: v.object({ ruleID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchNotificationRulesRuleIDHandler = defineHandler({
  param: v.object({ ruleID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: NotificationRuleUpdateSchema,
  response: NotificationRuleSchema,
})

export const getNotificationRulesRuleIDLabelsHandler = defineHandler({
  param: v.object({ ruleID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postNotificationRulesRuleIDLabelsHandler = defineHandler({
  param: v.object({ ruleID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteNotificationRulesRuleIDLabelsLabelIDHandler = defineHandler({
  param: v.object({ ruleID: v.string(), labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getNotificationRulesRuleIDQueryHandler = defineHandler({
  param: v.object({ ruleID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: FluxResponseSchema,
})

export const getNotificationEndpointsHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    orgID: v.string(),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: NotificationEndpointsSchema,
})

export const postNotificationEndpointsHandler = defineHandler({
  json: PostNotificationEndpointSchema,
  response: NotificationEndpointSchema,
})

export const getNotificationEndpointsEndpointIDHandler = defineHandler({
  param: v.object({ endpointID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: NotificationEndpointSchema,
})

export const putNotificationEndpointsEndpointIDHandler = defineHandler({
  param: v.object({ endpointID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: NotificationEndpointSchema,
  response: NotificationEndpointSchema,
})

export const deleteNotificationEndpointsEndpointIDHandler = defineHandler({
  param: v.object({ endpointID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchNotificationEndpointsEndpointIDHandler = defineHandler({
  param: v.object({ endpointID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: NotificationEndpointUpdateSchema,
  response: NotificationEndpointSchema,
})

export const getNotificationEndpointsEndpointIDLabelsHandler = defineHandler({
  param: v.object({ endpointID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postNotificationEndpointsEndpointIDLabelsHandler = defineHandler({
  param: v.object({ endpointID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteNotificationEndpointsEndpointIDLabelsLabelIDHandler = defineHandler({
  param: v.object({ endpointID: v.string(), labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getAuthorizationsHandler = defineHandler({
  query: v.partial(
    v.object({
      userID: v.string(),
      user: v.string(),
      orgID: v.string(),
      org: v.string(),
      token: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: AuthorizationsSchema,
})

export const postAuthorizationsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AuthorizationPostRequestSchema,
  response: AuthorizationSchema,
})

export const getAuthorizationsAuthIDHandler = defineHandler({
  param: v.object({ authID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: AuthorizationSchema,
})

export const deleteAuthorizationsAuthIDHandler = defineHandler({
  param: v.object({ authID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchAuthorizationsAuthIDHandler = defineHandler({
  param: v.object({ authID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AuthorizationUpdateRequestSchema,
  response: AuthorizationSchema,
})

export const getDebugPprofAllHandler = defineHandler({
  query: v.partial(
    v.object({
      cpu: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
        v.metadata({
          externalDocs: {
            description: 'InfluxDB duration',
            url: 'https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration',
          },
        }),
      ),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDebugPprofAllocsHandler = defineHandler({
  query: v.partial(
    v.object({
      debug: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      seconds: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDebugPprofBlockHandler = defineHandler({
  query: v.partial(
    v.object({
      debug: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      seconds: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDebugPprofCmdlineHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDebugPprofGoroutineHandler = defineHandler({
  query: v.partial(
    v.object({
      debug: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      seconds: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDebugPprofHeapHandler = defineHandler({
  query: v.partial(
    v.object({
      debug: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      seconds: v.string(),
      gc: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDebugPprofMutexHandler = defineHandler({
  query: v.partial(
    v.object({
      debug: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      seconds: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDebugPprofProfileHandler = defineHandler({
  query: v.partial(v.object({ seconds: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDebugPprofThreadcreateHandler = defineHandler({
  query: v.partial(
    v.object({
      debug: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      seconds: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDebugPprofTraceHandler = defineHandler({
  query: v.partial(v.object({ seconds: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getHealthHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: HealthCheckSchema,
})

export const getMetricsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getReadyHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ReadySchema,
})

export const getSetupHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: IsOnboardingSchema,
})

export const postSetupHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: OnboardingRequestSchema,
  response: OnboardingResponseSchema,
})

export const getSourcesHandler = defineHandler({
  query: v.partial(v.object({ org: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: SourcesSchema,
})

export const postSourcesHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: SourceSchema,
  response: SourceSchema,
})

export const getSourcesSourceIDHandler = defineHandler({
  param: v.object({ sourceID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: SourceSchema,
})

export const deleteSourcesSourceIDHandler = defineHandler({
  param: v.object({ sourceID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchSourcesSourceIDHandler = defineHandler({
  param: v.object({ sourceID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: SourceSchema,
  response: SourceSchema,
})

export const getSourcesSourceIDHealthHandler = defineHandler({
  param: v.object({ sourceID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: HealthCheckSchema,
})

export const getSourcesSourceIDBucketsHandler = defineHandler({
  param: v.object({ sourceID: v.string() }),
  query: v.partial(v.object({ org: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: BucketsSchema,
})

export const getScrapersHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      orgID: v.string(),
      org: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ScraperTargetResponsesSchema,
})

export const postScrapersHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: ScraperTargetRequestSchema,
  response: ScraperTargetResponseSchema,
})

export const getScrapersScraperTargetIDHandler = defineHandler({
  param: v.object({ scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ScraperTargetResponseSchema,
})

export const deleteScrapersScraperTargetIDHandler = defineHandler({
  param: v.object({ scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchScrapersScraperTargetIDHandler = defineHandler({
  param: v.object({ scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: ScraperTargetRequestSchema,
  response: ScraperTargetResponseSchema,
})

export const getScrapersScraperTargetIDLabelsHandler = defineHandler({
  param: v.object({ scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postScrapersScraperTargetIDLabelsHandler = defineHandler({
  param: v.object({ scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteScrapersScraperTargetIDLabelsLabelIDHandler = defineHandler({
  param: v.object({ scraperTargetID: v.string(), labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getScrapersScraperTargetIDMembersHandler = defineHandler({
  param: v.object({ scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceMembersSchema,
})

export const postScrapersScraperTargetIDMembersHandler = defineHandler({
  param: v.object({ scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteScrapersScraperTargetIDMembersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getScrapersScraperTargetIDOwnersHandler = defineHandler({
  param: v.object({ scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ResourceOwnersSchema,
})

export const postScrapersScraperTargetIDOwnersHandler = defineHandler({
  param: v.object({ scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteScrapersScraperTargetIDOwnersUserIDHandler = defineHandler({
  param: v.object({ userID: v.string(), scraperTargetID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getBackupKvHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getBackupMetadataHandler = defineHandler({
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    'accept-encoding': v.pipe(
      v.optional(v.picklist(['gzip', 'identity']), 'identity'),
      v.description(
        'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
      ),
    ),
  }),
})

export const getBackupShardsShardIDHandler = defineHandler({
  param: v.object({
    shardID: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    'accept-encoding': v.pipe(
      v.optional(v.picklist(['gzip', 'identity']), 'identity'),
      v.description(
        'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
      ),
    ),
    'gzip-compression-level': v.optional(v.picklist(['none', 'default', 'speedy', 'full'])),
  }),
})

export const postRestoreKvHandler = defineHandler({
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    'content-encoding': v.pipe(
      v.optional(v.picklist(['gzip', 'identity']), 'identity'),
      v.description(
        'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
      ),
    ),
    'content-type': v.optional(v.literal('application/octet-stream'), 'application/octet-stream'),
  }),
  response: v.partial(
    v.object({
      token: v.pipe(
        v.string(),
        v.description(
          'token is the root token for the instance after restore (this is overwritten during the restore)',
        ),
      ),
    }),
  ),
})

export const postRestoreSqlHandler = defineHandler({
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    'content-encoding': v.pipe(
      v.optional(v.picklist(['gzip', 'identity']), 'identity'),
      v.description(
        'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
      ),
    ),
    'content-type': v.optional(v.literal('application/octet-stream'), 'application/octet-stream'),
  }),
})

export const postRestoreBucketBucketIDHandler = defineHandler({
  param: v.object({ bucketID: v.string() }),
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    'content-type': v.optional(v.literal('application/octet-stream'), 'application/octet-stream'),
  }),
  response: v.string(),
})

export const postRestoreBucketMetadataHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: BucketMetadataManifestSchema,
  response: RestoredBucketMappingsSchema,
})

export const postRestoreShardsShardIDHandler = defineHandler({
  param: v.object({ shardID: v.string() }),
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    'content-encoding': v.pipe(
      v.optional(v.picklist(['gzip', 'identity']), 'identity'),
      v.description(
        'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
      ),
    ),
    'content-type': v.optional(v.literal('application/octet-stream'), 'application/octet-stream'),
  }),
})

export const getConfigHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ConfigSchema,
})

export const getRemotesHandler = defineHandler({
  query: v.object({
    orgID: v.string(),
    name: v.optional(v.string()),
    remoteURL: v.optional(v.pipe(v.string(), v.url())),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: RemoteConnectionsSchema,
})

export const postRemotesHandler = defineHandler({
  json: RemoteConnectionCreationRequestSchema,
  response: RemoteConnectionSchema,
})

export const getRemotesRemoteIDHandler = defineHandler({
  param: v.object({ remoteID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: RemoteConnectionSchema,
})

export const deleteRemotesRemoteIDHandler = defineHandler({
  param: v.object({ remoteID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchRemotesRemoteIDHandler = defineHandler({
  param: v.object({ remoteID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: RemoteConnectionUpdateRequestSchema,
  response: RemoteConnectionSchema,
})

export const getReplicationsHandler = defineHandler({
  query: v.object({
    orgID: v.string(),
    name: v.optional(v.string()),
    remoteID: v.optional(v.string()),
    localBucketID: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ReplicationsSchema,
})

export const postReplicationsHandler = defineHandler({
  query: v.object({
    validate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: ReplicationCreationRequestSchema,
  response: ReplicationSchema,
})

export const getReplicationsReplicationIDHandler = defineHandler({
  param: v.object({ replicationID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ReplicationSchema,
})

export const deleteReplicationsReplicationIDHandler = defineHandler({
  param: v.object({ replicationID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchReplicationsReplicationIDHandler = defineHandler({
  param: v.object({ replicationID: v.string() }),
  query: v.object({
    validate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: ReplicationUpdateRequestSchema,
  response: ReplicationSchema,
})

export const postReplicationsReplicationIDValidateHandler = defineHandler({
  param: v.object({ replicationID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})
