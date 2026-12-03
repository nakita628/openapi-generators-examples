import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LanguageRequestSchema = z
  .object({ query: z.string().meta({ description: 'The Flux query script to be analyzed.\n' }) })
  .meta({ description: 'Flux query to be analyzed.' })

export type LanguageRequest = z.infer<typeof LanguageRequestSchema>

export const NodeTypeSchema = z.string().meta({ description: 'Type of AST node' })

export type NodeType = z.infer<typeof NodeTypeSchema>

export const IdentifierSchema = z
  .object({ type: NodeTypeSchema.exactOptional(), name: z.string().exactOptional() })
  .meta({ description: 'A valid Flux identifier' })

export type Identifier = z.infer<typeof IdentifierSchema>

export const PackageClauseSchema = z
  .object({ type: NodeTypeSchema.exactOptional(), name: IdentifierSchema.exactOptional() })
  .meta({ description: 'Defines a package identifier' })

export type PackageClause = z.infer<typeof PackageClauseSchema>

export const StringLiteralSchema = z
  .object({ type: NodeTypeSchema.exactOptional(), value: z.string().exactOptional() })
  .meta({ description: 'Expressions begin and end with double quote marks' })

export type StringLiteral = z.infer<typeof StringLiteralSchema>

export const ImportDeclarationSchema = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    as: IdentifierSchema.exactOptional(),
    path: StringLiteralSchema.exactOptional(),
  })
  .meta({ description: 'Declares a package import' })

export type ImportDeclaration = z.infer<typeof ImportDeclarationSchema>

export const BadStatementSchema = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    text: z.string().meta({ description: 'Raw source text' }).exactOptional(),
  })
  .meta({
    description: 'A placeholder for statements for which no correct statement nodes can be created',
  })

export type BadStatement = z.infer<typeof BadStatementSchema>

export const PropertyKeySchema = z.xor([IdentifierSchema, StringLiteralSchema])

export type PropertyKey = z.infer<typeof PropertyKeySchema>

export const BooleanLiteralSchema = z
  .object({ type: NodeTypeSchema.exactOptional(), value: z.boolean().exactOptional() })
  .meta({ description: 'Represents boolean values' })

export type BooleanLiteral = z.infer<typeof BooleanLiteralSchema>

export const DateTimeLiteralSchema = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    value: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    description:
      'Represents an instant in time with nanosecond precision in [RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp).',
  })

export type DateTimeLiteral = z.infer<typeof DateTimeLiteralSchema>

export const DurationSchema = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    magnitude: z.int().exactOptional(),
    unit: z.string().exactOptional(),
  })
  .meta({
    description:
      'A pair consisting of length of time and the unit of time measured. It is the atomic unit from which all duration literals are composed.',
  })

export type Duration = z.infer<typeof DurationSchema>

export const DurationLiteralSchema = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    values: z.array(DurationSchema).meta({ description: 'Duration values' }).exactOptional(),
  })
  .meta({
    description:
      "Represents the elapsed time between two instants as an int64 nanosecond count with syntax of golang's time.Duration",
  })

export type DurationLiteral = z.infer<typeof DurationLiteralSchema>

export const FloatLiteralSchema = z
  .object({ type: NodeTypeSchema.exactOptional(), value: z.number().exactOptional() })
  .meta({
    description:
      'Represents floating point numbers according to the double representations defined by the IEEE-754-1985',
  })

export type FloatLiteral = z.infer<typeof FloatLiteralSchema>

export const IntegerLiteralSchema = z
  .object({ type: NodeTypeSchema.exactOptional(), value: z.string().exactOptional() })
  .meta({ description: 'Represents integer numbers' })

export type IntegerLiteral = z.infer<typeof IntegerLiteralSchema>

export const PipeLiteralSchema = z
  .object({ type: NodeTypeSchema.exactOptional() })
  .meta({
    description:
      'Represents a specialized literal value, indicating the left hand value of a pipe expression',
  })

export type PipeLiteral = z.infer<typeof PipeLiteralSchema>

export const RegexpLiteralSchema = z
  .object({ type: NodeTypeSchema.exactOptional(), value: z.string().exactOptional() })
  .meta({
    description:
      'Expressions begin and end with `/` and are regular expressions with syntax accepted by RE2',
  })

export type RegexpLiteral = z.infer<typeof RegexpLiteralSchema>

export const UnsignedIntegerLiteralSchema = z
  .object({ type: NodeTypeSchema.exactOptional(), value: z.string().exactOptional() })
  .meta({ description: 'Represents integer numbers' })

export type UnsignedIntegerLiteral = z.infer<typeof UnsignedIntegerLiteralSchema>

export const BuiltinStatementSchema = z
  .object({ type: NodeTypeSchema.exactOptional(), id: IdentifierSchema.exactOptional() })
  .meta({ description: 'Declares a builtin identifier and its type' })

export type BuiltinStatement = z.infer<typeof BuiltinStatementSchema>

type StatementType =
  | z.infer<typeof BadStatementSchema>
  | z.infer<typeof VariableAssignmentSchema>
  | z.infer<typeof MemberAssignmentSchema>
  | z.infer<typeof ExpressionStatementSchema>
  | z.infer<typeof ReturnStatementSchema>
  | z.infer<typeof OptionStatementSchema>
  | z.infer<typeof BuiltinStatementSchema>
  | z.infer<typeof TestStatementSchema>

export const StatementSchema: z.ZodType<StatementType> = z.xor([
  BadStatementSchema,
  z.lazy(() => VariableAssignmentSchema),
  z.lazy(() => MemberAssignmentSchema),
  z.lazy(() => ExpressionStatementSchema),
  z.lazy(() => ReturnStatementSchema),
  z.lazy(() => OptionStatementSchema),
  BuiltinStatementSchema,
  z.lazy(() => TestStatementSchema),
])

export type Statement = z.infer<typeof StatementSchema>

type VariableAssignmentType = {
  type?: z.infer<typeof NodeTypeSchema>
  id?: z.infer<typeof IdentifierSchema>
  init?: z.infer<typeof ExpressionSchema>
}

export const VariableAssignmentSchema: z.ZodType<VariableAssignmentType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    id: IdentifierSchema.exactOptional(),
    init: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'Represents the declaration of a variable' })

export type VariableAssignment = z.infer<typeof VariableAssignmentSchema>

type ExpressionType =
  | z.infer<typeof ArrayExpressionSchema>
  | z.infer<typeof DictExpressionSchema>
  | z.infer<typeof FunctionExpressionSchema>
  | z.infer<typeof BinaryExpressionSchema>
  | z.infer<typeof CallExpressionSchema>
  | z.infer<typeof ConditionalExpressionSchema>
  | z.infer<typeof LogicalExpressionSchema>
  | z.infer<typeof MemberExpressionSchema>
  | z.infer<typeof IndexExpressionSchema>
  | z.infer<typeof ObjectExpressionSchema>
  | z.infer<typeof ParenExpressionSchema>
  | z.infer<typeof PipeExpressionSchema>
  | z.infer<typeof UnaryExpressionSchema>
  | z.infer<typeof BooleanLiteralSchema>
  | z.infer<typeof DateTimeLiteralSchema>
  | z.infer<typeof DurationLiteralSchema>
  | z.infer<typeof FloatLiteralSchema>
  | z.infer<typeof IntegerLiteralSchema>
  | z.infer<typeof PipeLiteralSchema>
  | z.infer<typeof RegexpLiteralSchema>
  | z.infer<typeof StringLiteralSchema>
  | z.infer<typeof UnsignedIntegerLiteralSchema>
  | z.infer<typeof IdentifierSchema>

export const ExpressionSchema: z.ZodType<ExpressionType> = z.xor([
  z.lazy(() => ArrayExpressionSchema),
  z.lazy(() => DictExpressionSchema),
  z.lazy(() => FunctionExpressionSchema),
  z.lazy(() => BinaryExpressionSchema),
  z.lazy(() => CallExpressionSchema),
  z.lazy(() => ConditionalExpressionSchema),
  z.lazy(() => LogicalExpressionSchema),
  z.lazy(() => MemberExpressionSchema),
  z.lazy(() => IndexExpressionSchema),
  z.lazy(() => ObjectExpressionSchema),
  z.lazy(() => ParenExpressionSchema),
  z.lazy(() => PipeExpressionSchema),
  z.lazy(() => UnaryExpressionSchema),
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

export type Expression = z.infer<typeof ExpressionSchema>

type ArrayExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  elements?: z.infer<typeof ExpressionSchema>[]
}

export const ArrayExpressionSchema: z.ZodType<ArrayExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    elements: z
      .array(z.lazy(() => ExpressionSchema))
      .meta({ description: 'Elements of the array' })
      .exactOptional(),
  })
  .meta({ description: 'Used to create and directly specify the elements of an array object' })

export type ArrayExpression = z.infer<typeof ArrayExpressionSchema>

type DictExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  elements?: z.infer<typeof DictItemSchema>[]
}

export const DictExpressionSchema: z.ZodType<DictExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    elements: z
      .array(z.lazy(() => DictItemSchema))
      .meta({ description: 'Elements of the dictionary' })
      .exactOptional(),
  })
  .meta({ description: 'Used to create and directly specify the elements of a dictionary' })

export type DictExpression = z.infer<typeof DictExpressionSchema>

type DictItemType = {
  type?: z.infer<typeof NodeTypeSchema>
  key?: z.infer<typeof ExpressionSchema>
  val?: z.infer<typeof ExpressionSchema>
}

export const DictItemSchema: z.ZodType<DictItemType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    key: z.lazy(() => ExpressionSchema).exactOptional(),
    val: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'A key-value pair in a dictionary.' })

export type DictItem = z.infer<typeof DictItemSchema>

type FunctionExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  params?: z.infer<typeof PropertySchema>[]
  body?: z.infer<typeof NodeSchema>
}

export const FunctionExpressionSchema: z.ZodType<FunctionExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    params: z
      .array(z.lazy(() => PropertySchema))
      .meta({ description: 'Function parameters' })
      .exactOptional(),
    body: z.lazy(() => NodeSchema).exactOptional(),
  })
  .meta({ description: 'Function expression' })

export type FunctionExpression = z.infer<typeof FunctionExpressionSchema>

type PropertyType = {
  type?: z.infer<typeof NodeTypeSchema>
  key?: z.infer<typeof PropertyKeySchema>
  value?: z.infer<typeof ExpressionSchema>
}

export const PropertySchema: z.ZodType<PropertyType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    key: PropertyKeySchema.exactOptional(),
    value: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'The value associated with a key' })

export type Property = z.infer<typeof PropertySchema>

type NodeType2 = z.infer<typeof ExpressionSchema> | z.infer<typeof BlockSchema>

export const NodeSchema: z.ZodType<NodeType2> = z.xor([
  z.lazy(() => ExpressionSchema),
  z.lazy(() => BlockSchema),
])

export type Node = z.infer<typeof NodeSchema>

type BlockType = { type?: z.infer<typeof NodeTypeSchema>; body?: z.infer<typeof StatementSchema>[] }

export const BlockSchema: z.ZodType<BlockType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    body: z
      .array(z.lazy(() => StatementSchema))
      .meta({ description: 'Block body' })
      .exactOptional(),
  })
  .meta({ description: 'A set of statements' })

export type Block = z.infer<typeof BlockSchema>

type BinaryExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  operator?: string
  left?: z.infer<typeof ExpressionSchema>
  right?: z.infer<typeof ExpressionSchema>
}

export const BinaryExpressionSchema: z.ZodType<BinaryExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    operator: z.string().exactOptional(),
    left: z.lazy(() => ExpressionSchema).exactOptional(),
    right: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'uses binary operators to act on two operands in an expression' })

export type BinaryExpression = z.infer<typeof BinaryExpressionSchema>

type CallExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  callee?: z.infer<typeof ExpressionSchema>
  arguments?: z.infer<typeof ExpressionSchema>[]
}

export const CallExpressionSchema: z.ZodType<CallExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    callee: z.lazy(() => ExpressionSchema).exactOptional(),
    arguments: z
      .array(z.lazy(() => ExpressionSchema))
      .meta({ description: 'Function arguments' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a function call' })

export type CallExpression = z.infer<typeof CallExpressionSchema>

type ConditionalExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  test?: z.infer<typeof ExpressionSchema>
  alternate?: z.infer<typeof ExpressionSchema>
  consequent?: z.infer<typeof ExpressionSchema>
}

export const ConditionalExpressionSchema: z.ZodType<ConditionalExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    test: z.lazy(() => ExpressionSchema).exactOptional(),
    alternate: z.lazy(() => ExpressionSchema).exactOptional(),
    consequent: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({
    description:
      'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  })

export type ConditionalExpression = z.infer<typeof ConditionalExpressionSchema>

type LogicalExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  operator?: string
  left?: z.infer<typeof ExpressionSchema>
  right?: z.infer<typeof ExpressionSchema>
}

export const LogicalExpressionSchema: z.ZodType<LogicalExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    operator: z.string().exactOptional(),
    left: z.lazy(() => ExpressionSchema).exactOptional(),
    right: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({
    description:
      'Represents the rule conditions that collectively evaluate to either true or false',
  })

export type LogicalExpression = z.infer<typeof LogicalExpressionSchema>

type MemberExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  object?: z.infer<typeof ExpressionSchema>
  property?: z.infer<typeof PropertyKeySchema>
}

export const MemberExpressionSchema: z.ZodType<MemberExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    object: z.lazy(() => ExpressionSchema).exactOptional(),
    property: PropertyKeySchema.exactOptional(),
  })
  .meta({ description: 'Represents accessing a property of an object' })

export type MemberExpression = z.infer<typeof MemberExpressionSchema>

type IndexExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  array?: z.infer<typeof ExpressionSchema>
  index?: z.infer<typeof ExpressionSchema>
}

export const IndexExpressionSchema: z.ZodType<IndexExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    array: z.lazy(() => ExpressionSchema).exactOptional(),
    index: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'Represents indexing into an array' })

export type IndexExpression = z.infer<typeof IndexExpressionSchema>

type ObjectExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  properties?: z.infer<typeof PropertySchema>[]
}

export const ObjectExpressionSchema: z.ZodType<ObjectExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    properties: z
      .array(z.lazy(() => PropertySchema))
      .meta({ description: 'Object properties' })
      .exactOptional(),
  })
  .meta({ description: 'Allows the declaration of an anonymous object within a declaration' })

export type ObjectExpression = z.infer<typeof ObjectExpressionSchema>

type ParenExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  expression?: z.infer<typeof ExpressionSchema>
}

export const ParenExpressionSchema: z.ZodType<ParenExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    expression: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'Represents an expression wrapped in parenthesis' })

export type ParenExpression = z.infer<typeof ParenExpressionSchema>

type PipeExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  argument?: z.infer<typeof ExpressionSchema>
  call?: z.infer<typeof CallExpressionSchema>
}

export const PipeExpressionSchema: z.ZodType<PipeExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    argument: z.lazy(() => ExpressionSchema).exactOptional(),
    call: z.lazy(() => CallExpressionSchema).exactOptional(),
  })
  .meta({ description: 'Call expression with pipe argument' })

export type PipeExpression = z.infer<typeof PipeExpressionSchema>

type UnaryExpressionType = {
  type?: z.infer<typeof NodeTypeSchema>
  operator?: string
  argument?: z.infer<typeof ExpressionSchema>
}

export const UnaryExpressionSchema: z.ZodType<UnaryExpressionType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    operator: z.string().exactOptional(),
    argument: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'Uses operators to act on a single operand in an expression' })

export type UnaryExpression = z.infer<typeof UnaryExpressionSchema>

type MemberAssignmentType = {
  type?: z.infer<typeof NodeTypeSchema>
  member?: z.infer<typeof MemberExpressionSchema>
  init?: z.infer<typeof ExpressionSchema>
}

export const MemberAssignmentSchema: z.ZodType<MemberAssignmentType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    member: z.lazy(() => MemberExpressionSchema).exactOptional(),
    init: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'Object property assignment' })

export type MemberAssignment = z.infer<typeof MemberAssignmentSchema>

type ExpressionStatementType = {
  type?: z.infer<typeof NodeTypeSchema>
  expression?: z.infer<typeof ExpressionSchema>
}

export const ExpressionStatementSchema: z.ZodType<ExpressionStatementType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    expression: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({
    description:
      "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
  })

export type ExpressionStatement = z.infer<typeof ExpressionStatementSchema>

type ReturnStatementType = {
  type?: z.infer<typeof NodeTypeSchema>
  argument?: z.infer<typeof ExpressionSchema>
}

export const ReturnStatementSchema: z.ZodType<ReturnStatementType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    argument: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'Defines an expression to return' })

export type ReturnStatement = z.infer<typeof ReturnStatementSchema>

type OptionStatementType = {
  type?: z.infer<typeof NodeTypeSchema>
  assignment?: z.infer<typeof VariableAssignmentSchema> | z.infer<typeof MemberAssignmentSchema>
}

export const OptionStatementSchema: z.ZodType<OptionStatementType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    assignment: z
      .xor([z.lazy(() => VariableAssignmentSchema), z.lazy(() => MemberAssignmentSchema)])
      .exactOptional(),
  })
  .meta({ description: 'A single variable declaration' })

export type OptionStatement = z.infer<typeof OptionStatementSchema>

type TestStatementType = {
  type?: z.infer<typeof NodeTypeSchema>
  assignment?: z.infer<typeof VariableAssignmentSchema>
}

export const TestStatementSchema: z.ZodType<TestStatementType> = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    assignment: z.lazy(() => VariableAssignmentSchema).exactOptional(),
  })
  .meta({ description: 'Declares a Flux test case' })

export type TestStatement = z.infer<typeof TestStatementSchema>

export const FileSchema = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    name: z.string().meta({ description: 'The name of the file.' }).exactOptional(),
    package: PackageClauseSchema.exactOptional(),
    imports: z
      .array(ImportDeclarationSchema)
      .meta({ description: 'A list of package imports' })
      .exactOptional(),
    body: z.array(StatementSchema).meta({ description: 'List of Flux statements' }).exactOptional(),
  })
  .meta({ description: 'Represents a source from a single file' })

export type File = z.infer<typeof FileSchema>

export const DialectSchema = z
  .object({
    header: z
      .boolean()
      .default(true)
      .meta({ description: 'If true, the results contain a header row.' })
      .exactOptional(),
    delimiter: z
      .string()
      .length(1)
      .default(',')
      .meta({ description: 'The separator used between cells. Default is a comma (`,`).' })
      .exactOptional(),
    annotations: z
      .array(z.enum(['group', 'datatype', 'default']))
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Annotation rows to include in the results.\nAn _annotation_ is metadata associated with an object (column) in the data model.\n\n#### Related guides\n\n- See [Annotated CSV annotations](https://docs.influxdata.com/influxdb/latest/reference/syntax/annotated-csv/#annotations) for examples and more information.\n\nFor more information about **annotations** in tabular data,\nsee [W3 metadata vocabulary for tabular data](https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns).\n',
      })
      .exactOptional(),
    commentPrefix: z
      .string()
      .min(0)
      .max(1)
      .default('#')
      .meta({
        description: 'The character prefixed to comment strings. Default is a number sign (`#`).',
      })
      .exactOptional(),
    dateTimeFormat: z
      .enum(['RFC3339', 'RFC3339Nano'])
      .default('RFC3339')
      .meta({
        description:
          'The format for timestamps in results.\nDefault is [`RFC3339` date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp).\nTo include nanoseconds in timestamps, use `RFC3339Nano`.\n\n#### Example formatted date/time values\n\n| Format      | Value                       |\n|:------------|:----------------------------|\n| `RFC3339`    | `"2006-01-02T15:04:05Z07:00"` |\n| `RFC3339Nano` | `"2006-01-02T15:04:05.999999999Z07:00"` |\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Options for tabular data output.\nDefault output is [annotated CSV](https://docs.influxdata.com/influxdb/latest/reference/syntax/annotated-csv/#csv-response-format) with headers.\n\nFor more information about tabular data **dialect**,\nsee [W3 metadata vocabulary for tabular data](https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions).\n',
  })

export type Dialect = z.infer<typeof DialectSchema>

export const QuerySchema = z
  .object({
    extern: FileSchema.exactOptional(),
    query: z.string().meta({ description: 'The query script to execute.' }),
    type: z
      .literal('flux')
      .meta({ description: 'The type of query. Must be "flux".' })
      .exactOptional(),
    params: z
      .any()
      .meta({
        description:
          'Key-value pairs passed as parameters during query execution.\n\nTo use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example:\n\n```json\n  query: "from(bucket: params.mybucket)\\\n              |> range(start: params.rangeStart) |> limit(n:1)"\n```\n\nand pass _`params`_ with the key-value pairs--for example:\n\n```json\n  params: {\n    "mybucket": "environment",\n    "rangeStart": "-30d"\n  }\n```\n\nDuring query execution, InfluxDB passes _`params`_ to your script and substitutes the values.\n\n#### Limitations\n\n- If you use _`params`_, you can\'t use _`extern`_.\n',
      })
      .exactOptional(),
    dialect: DialectSchema.exactOptional(),
    now: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Specifies the time that should be reported as `now` in the query.\nDefault is the server `now` time.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Query InfluxDB with the Flux language' })

export type Query = z.infer<typeof QuerySchema>

export const PackageSchema = z
  .object({
    type: NodeTypeSchema.exactOptional(),
    path: z.string().meta({ description: 'Package import path' }).exactOptional(),
    package: z.string().meta({ description: 'Package name' }).exactOptional(),
    files: z.array(FileSchema).meta({ description: 'Package files' }).exactOptional(),
  })
  .meta({ description: 'Represents a complete package source tree.' })

export type Package = z.infer<typeof PackageSchema>

export const DeletePredicateRequestSchema = z
  .object({
    start: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe earliest time to delete from.\n',
      }),
    stop: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe latest time to delete from.\n',
      }),
    predicate: z
      .string()
      .meta({
        description:
          'An expression in [delete predicate syntax](https://docs.influxdata.com/influxdb/latest/reference/syntax/delete-predicate/).\n',
        examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The delete predicate request.' })

export type DeletePredicateRequest = z.infer<typeof DeletePredicateRequestSchema>

export const AuthorizationUpdateRequestSchema = z.object({
  status: z
    .enum(['active', 'inactive'])
    .default('active')
    .meta({
      description:
        'Status of the token. If `inactive`, InfluxDB rejects requests that use the token.',
    })
    .exactOptional(),
  description: z.string().meta({ description: 'A description of the token.' }).exactOptional(),
})

export type AuthorizationUpdateRequest = z.infer<typeof AuthorizationUpdateRequestSchema>

export const ResourceSchema = z.object({
  type: z
    .enum([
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
    ])
    .meta({ description: "A resource type.\nIdentifies the API resource's type (or _kind_).\n" }),
  id: z
    .string()
    .meta({ description: 'A resource ID.\nIdentifies a specific resource.\n' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the resource.\n_Note: not all resource types have a `name` property_.\n',
    })
    .exactOptional(),
  orgID: z
    .string()
    .meta({
      description: 'An organization ID.\nIdentifies the organization that owns the resource.\n',
    })
    .exactOptional(),
  org: z
    .string()
    .meta({ description: 'An organization name.\nThe organization that owns the resource.\n' })
    .exactOptional(),
})

export type Resource = z.infer<typeof ResourceSchema>

export const PermissionSchema = z.object({
  action: z.enum(['read', 'write']),
  resource: ResourceSchema,
})

export type Permission = z.infer<typeof PermissionSchema>

export const LinkSchema = z.url().meta({ description: 'URI of resource.', readOnly: true })

export type Link = z.infer<typeof LinkSchema>

export const AuthorizationSchema = z.intersection(
  AuthorizationUpdateRequestSchema,
  z.object({
    createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    orgID: z
      .string()
      .meta({
        description:
          'The organization ID.\nSpecifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that the authorization is scoped to.\n',
      })
      .exactOptional(),
    permissions: z
      .array(PermissionSchema)
      .min(1)
      .meta({
        description:
          'The list of permissions.\nAn authorization must have at least one permission.\n',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The authorization ID.', readOnly: true }).exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'The API token.\nThe token value is unique to the authorization.\n[API tokens](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) are\nused to authenticate and authorize InfluxDB API requests and `influx`\nCLI commands--after receiving the request, InfluxDB checks that the\ntoken is valid and that the `permissions` allow the requested action(s).\n',
        readOnly: true,
      })
      .exactOptional(),
    userID: z
      .string()
      .meta({
        description:
          'The user ID. Specifies the [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that owns the authorization. If _scoped_, the user that the authorization is scoped to; otherwise, the creator of the authorization.',
        readOnly: true,
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description:
          'The user name.\nSpecifies the [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that owns the authorization.\nIf the authorization is _scoped_ to a user, the user;\notherwise, the creator of the authorization.\n',
        readOnly: true,
      })
      .exactOptional(),
    org: z
      .string()
      .meta({
        description:
          'The organization name.\nSpecifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization)\nthat the token is scoped to.\n',
        readOnly: true,
      })
      .exactOptional(),
    links: z
      .object({
        self: LinkSchema.meta({ readOnly: true }).exactOptional(),
        user: LinkSchema.meta({ readOnly: true }).exactOptional(),
      })
      .meta({
        examples: [{ self: '/api/v2/authorizations/1', user: '/api/v2/users/12' }],
        readOnly: true,
      })
      .exactOptional(),
  }),
)

export type Authorization = z.infer<typeof AuthorizationSchema>

export const LinksSchema = z
  .object({ next: LinkSchema.exactOptional(), self: LinkSchema, prev: LinkSchema.exactOptional() })
  .meta({ description: 'URI pointers for additional paged results.\n' })

export type Links = z.infer<typeof LinksSchema>

export const AuthorizationsSchema = z.object({
  links: LinksSchema.meta({ readOnly: true }).exactOptional(),
  authorizations: z.array(AuthorizationSchema).exactOptional(),
})

export type Authorizations = z.infer<typeof AuthorizationsSchema>

export const AuthorizationPostRequestSchema = z.intersection(
  AuthorizationUpdateRequestSchema,
  z.object({
    orgID: z
      .string()
      .meta({
        description:
          'An organization ID.\nSpecifies the organization that owns the authorization.\n',
      })
      .exactOptional(),
    userID: z
      .string()
      .meta({
        description:
          "A user ID.\nSpecifies the user that the authorization is scoped to.\n\nWhen a user authenticates with username and password,\nInfluxDB generates a _user session_ with all the permissions\nspecified by all the user's authorizations.\n",
      })
      .exactOptional(),
    permissions: z
      .array(PermissionSchema)
      .min(1)
      .meta({
        description:
          'A list of permissions for an authorization.\nIn the list, provide at least one `permission` object.\n\nIn a `permission`, the `resource.type` property grants access to all\nresources of the specified type.\nTo grant access to only a specific resource, specify the\n`resource.id` property.\n',
      })
      .exactOptional(),
  }),
)

export type AuthorizationPostRequest = z.infer<typeof AuthorizationPostRequestSchema>

export const RetentionRuleSchema = z.object({
  type: z.literal('expire').default('expire').exactOptional(),
  everySeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .default(2592000n)
    .meta({
      description:
        'The duration in seconds for how long data will be kept in the database.\nThe default duration is 2592000 (30 days).\n0 represents infinite retention.\n',
      examples: [86400],
    }),
  shardGroupDurationSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The shard group duration.\nThe duration or interval (in seconds) that each shard group covers.\n\n#### InfluxDB Cloud\n\n- Does not use `shardGroupDurationsSeconds`.\n\n#### InfluxDB OSS\n\n- Default value depends on the\n[bucket retention period](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/#shard-group-duration).\n',
    })
    .exactOptional(),
})

export type RetentionRule = z.infer<typeof RetentionRuleSchema>

export const RetentionRulesSchema = z
  .array(RetentionRuleSchema)
  .meta({
    description:
      "Retention rules to expire or retain data.\nThe InfluxDB `/api/v2` API uses `RetentionRules` to configure the [retention period](https://docs.influxdata.com/influxdb/latest/reference/glossary/#retention-period).\n\n#### InfluxDB Cloud\n\n- `retentionRules` is required.\n\n#### InfluxDB OSS\n\n- `retentionRules` isn't required.\n",
  })

export type RetentionRules = z.infer<typeof RetentionRulesSchema>

export const SchemaTypeSchema = z.enum(['implicit', 'explicit'])

export type SchemaType = z.infer<typeof SchemaTypeSchema>

export const PostBucketRequestSchema = z.object({
  orgID: z
    .string()
    .meta({
      description: 'The organization ID.\nSpecifies the organization that owns the bucket.\n',
    }),
  name: z.string().meta({ description: 'The bucket name.\n' }),
  description: z.string().meta({ description: 'A description of the bucket.\n' }).exactOptional(),
  rp: z
    .string()
    .default('0')
    .meta({
      description:
        'The retention policy for the bucket.\nFor InfluxDB 1.x, specifies the duration of time that each data point\nin the retention policy persists.\n\nIf you need compatibility with InfluxDB 1.x, specify a value for the `rp` property;\notherwise, see the `retentionRules` property.\n\n[Retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp)\nis an InfluxDB 1.x concept.\nThe InfluxDB 2.x and Cloud equivalent is\n[retention period](https://docs.influxdata.com/influxdb/latest/reference/glossary/#retention-period).\nThe InfluxDB `/api/v2` API uses `RetentionRules` to configure the retention period.\n',
    })
    .exactOptional(),
  retentionRules: RetentionRulesSchema.exactOptional(),
  schemaType: SchemaTypeSchema.default('implicit')
    .meta({
      description:
        "The schema Type. Default is `implicit`.\n\n#### InfluxDB Cloud\n\n- Use `explicit` to enforce column names, tags, fields, and data types for\nyour data.\n\n#### InfluxDB OSS\n\n- Doesn't support `explicit` bucket schemas.\n",
    })
    .exactOptional(),
})

export type PostBucketRequest = z.infer<typeof PostBucketRequestSchema>

export const LabelSchema = z.object({
  id: z.string().meta({ readOnly: true }).exactOptional(),
  orgID: z.string().meta({ readOnly: true }).exactOptional(),
  name: z.string().exactOptional(),
  properties: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Key-value pairs associated with this label.\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
      examples: [{ color: 'ffb3b3', description: 'this is a description' }],
    })
    .exactOptional(),
})

export type Label = z.infer<typeof LabelSchema>

export const LabelsSchema = z.array(LabelSchema)

export type Labels = z.infer<typeof LabelsSchema>

export const BucketSchema = z.object({
  links: z
    .object({
      labels: LinkSchema.meta({
        description: 'The URL to retrieve labels for this bucket.',
      }).exactOptional(),
      members: LinkSchema.meta({
        description: 'The URL to retrieve members that can read this bucket.',
      }).exactOptional(),
      org: LinkSchema.meta({
        description: 'The URL to retrieve parent organization for this bucket.',
      }).exactOptional(),
      owners: LinkSchema.meta({
        description: 'The URL to retrieve owners that can read and write to this bucket.',
      }).exactOptional(),
      self: LinkSchema.meta({ description: 'The URL for this bucket.' }).exactOptional(),
      write: LinkSchema.meta({
        description: 'The URL to write line protocol to this bucket.',
      }).exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  type: z.enum(['user', 'system']).default('user').meta({ readOnly: true }).exactOptional(),
  name: z.string(),
  description: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
  rp: z.string().exactOptional(),
  schemaType: SchemaTypeSchema.default('implicit').exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  retentionRules: RetentionRulesSchema,
  labels: LabelsSchema.exactOptional(),
})

export type Bucket = z.infer<typeof BucketSchema>

export const BucketsSchema = z.object({
  links: LinksSchema.meta({ readOnly: true }).exactOptional(),
  buckets: z.array(BucketSchema).exactOptional(),
})

export type Buckets = z.infer<typeof BucketsSchema>

export const PatchRetentionRuleSchema = z.object({
  type: z.literal('expire').default('expire').exactOptional(),
  everySeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .default(2592000n)
    .meta({
      description:
        'The number of seconds to keep data.\nDefault duration is `2592000` (30 days).\n`0` represents infinite retention.\n',
      examples: [86400],
    }),
  shardGroupDurationSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        "The [shard group duration](https://docs.influxdata.com/influxdb/latest/reference/glossary/#shard).\nThe number of seconds that each shard group covers.\n\n#### InfluxDB Cloud\n\n- Doesn't use `shardGroupDurationsSeconds`.\n\n#### InfluxDB OSS\n\n- Default value depends on the [bucket retention period](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/#shard-group-duration).\n\n#### Related guides\n\n- InfluxDB [shards and shard groups](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/)\n",
    })
    .exactOptional(),
})

export type PatchRetentionRule = z.infer<typeof PatchRetentionRuleSchema>

export const PatchRetentionRulesSchema = z
  .array(PatchRetentionRuleSchema)
  .meta({ description: 'Updates to rules to expire or retain data. No rules means no updates.' })

export type PatchRetentionRules = z.infer<typeof PatchRetentionRulesSchema>

export const PatchBucketRequestSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the bucket.\n' }).exactOptional(),
    description: z.string().meta({ description: 'A description of the bucket.\n' }).exactOptional(),
    retentionRules: PatchRetentionRulesSchema.exactOptional(),
  })
  .meta({ description: 'An object that contains updated bucket properties to apply.\n' })

export type PatchBucketRequest = z.infer<typeof PatchBucketRequestSchema>

export const LogEventSchema = z.object({
  time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time ([RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp)) that the event occurred.',
      examples: ['2006-01-02T15:04:05.999999999Z07:00'],
      readOnly: true,
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A description of the event that occurred.',
      examples: ['Halt and catch fire'],
      readOnly: true,
    })
    .exactOptional(),
  runID: z
    .string()
    .meta({ description: 'The ID of the task run that generated the event.', readOnly: true })
    .exactOptional(),
})

export type LogEvent = z.infer<typeof LogEventSchema>

export const LogsSchema = z.object({
  events: z.array(LogEventSchema).meta({ readOnly: true }).exactOptional(),
})

export type Logs = z.infer<typeof LogsSchema>

export const OrganizationSchema = z.object({
  links: z
    .object({
      self: LinkSchema.exactOptional(),
      members: LinkSchema.exactOptional(),
      owners: LinkSchema.exactOptional(),
      labels: LinkSchema.exactOptional(),
      secrets: LinkSchema.exactOptional(),
      buckets: LinkSchema.exactOptional(),
      tasks: LinkSchema.exactOptional(),
      dashboards: LinkSchema.exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  name: z.string(),
  defaultStorageType: z
    .enum(['tsm', 'iox'])
    .meta({ description: 'Discloses whether the organization uses TSM or IOx.' })
    .exactOptional(),
  description: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .default('active')
    .meta({ description: 'If inactive, the organization is inactive.' })
    .exactOptional(),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const OrganizationsSchema = z.object({
  links: LinksSchema.exactOptional(),
  orgs: z.array(OrganizationSchema).exactOptional(),
})

export type Organizations = z.infer<typeof OrganizationsSchema>

export const PostOrganizationRequestSchema = z.object({
  name: z.string().meta({ description: 'The name of the organization.\n' }),
  description: z
    .string()
    .meta({ description: 'The description of the organization.\n' })
    .exactOptional(),
})

export type PostOrganizationRequest = z.infer<typeof PostOrganizationRequestSchema>

export const PatchOrganizationRequestSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the organization.\n' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the organization.\n' })
      .exactOptional(),
  })
  .meta({ description: 'An object that contains updated organization properties to apply.\n' })

export type PatchOrganizationRequest = z.infer<typeof PatchOrganizationRequestSchema>

export const TemplateKindSchema = z.enum([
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

export type TemplateKind = z.infer<typeof TemplateKindSchema>

export const TemplateSchema = z.array(
  z
    .object({
      apiVersion: z
        .string()
        .meta({ examples: ['influxdata.com/v2alpha1'] })
        .exactOptional(),
      kind: TemplateKindSchema.exactOptional(),
      metadata: z
        .object({ name: z.string().exactOptional() })
        .meta({
          description: 'Metadata properties used for the resource when the template is applied.\n',
        })
        .exactOptional(),
      spec: z
        .object({})
        .meta({
          description:
            'Configuration properties used for the resource when the template is applied.\nKey-value pairs map to the specification for the resource.\n\nThe following code samples show `spec` configurations for template resources:\n\n- A bucket:\n\n```json\n{ "spec": {\n    "name": "iot_center",\n    "retentionRules": [{\n        "everySeconds": 2.592e+06,\n        "type": "expire"\n      }]\n  }\n}\n```\n\n- A variable:\n\n```json\n{ "spec": {\n    "language": "flux",\n    "name": "Node_Service",\n    "query": "import \\"influxdata/influxdb/v1\\"\\r\\nv1.tagValues(bucket: \\"iot_center\\",\n        tag: \\"service\\")",\n    "type": "query"\n  }\n}\n```\n',
        })
        .exactOptional(),
    })
    .meta({ description: 'A template entry.\nDefines an InfluxDB resource in a template.\n' }),
)

export type Template = z.infer<typeof TemplateSchema>

export const TemplateApplySchema = z.object({
  dryRun: z
    .boolean()
    .meta({
      description:
        "Only applies a dry run of the templates passed in the request.\n\n- Validates the template and generates a resource diff and summary.\n- Doesn't install templates or make changes to the InfluxDB instance.\n",
    })
    .exactOptional(),
  orgID: z
    .string()
    .meta({
      description:
        'Organization ID.\nInfluxDB applies templates to this organization.\nThe organization owns all resources created by the template.\n\nTo find your organization, see how to\n[view organizations](https://docs.influxdata.com/influxdb/latest/organizations/view-orgs/).\n',
    })
    .exactOptional(),
  stackID: z
    .string()
    .meta({
      description:
        'ID of the stack to update.\n\nTo apply templates to an existing stack in the organization, use the `stackID` parameter.\nIf you apply templates without providing a stack ID,\nInfluxDB initializes a new stack with all new resources.\n\nTo find a stack ID, use the InfluxDB [`/api/v2/stacks` API endpoint](#operation/ListStacks) to list stacks.\n\n#### Related guides\n\n- [Stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/)\n- [View stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/view/)\n',
    })
    .exactOptional(),
  template: z
    .object({
      contentType: z.string().exactOptional(),
      sources: z.array(z.string()).exactOptional(),
      contents: TemplateSchema.exactOptional(),
    })
    .meta({
      description:
        "A template object to apply.\nA template object has a `contents` property\nwith an array of InfluxDB resource configurations.\n\nPass `template` to apply only one template object.\nIf you use `template`, you can't use the `templates` parameter.\nIf you want to apply multiple template objects, use `templates` instead.\n",
    })
    .exactOptional(),
  templates: z
    .array(
      z.object({
        contentType: z.string().exactOptional(),
        sources: z.array(z.string()).exactOptional(),
        contents: TemplateSchema.exactOptional(),
      }),
    )
    .meta({
      description:
        "A list of template objects to apply.\nA template object has a `contents` property\nwith an array of InfluxDB resource configurations.\n\nUse the `templates` parameter to apply multiple template objects.\nIf you use `templates`, you can't use the `template` parameter.\n",
    })
    .exactOptional(),
  envRefs: z
    .record(z.string(), z.xor([z.string(), z.int(), z.number(), z.boolean()]))
    .meta({
      description:
        'An object with key-value pairs that map to **environment references** in templates.\n\nEnvironment references in templates are `envRef` objects with an `envRef.key`\nproperty.\nTo substitute a custom environment reference value when applying templates,\npass `envRefs` with the `envRef.key` and the value.\n\nWhen you apply a template, InfluxDB replaces `envRef` objects in the template\nwith the values that you provide in the `envRefs` parameter.\nFor more examples, see how to [define environment references](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#define-environment-references).\n\nThe following template fields may use environment references:\n\n  - `metadata.name`\n  - `spec.endpointName`\n  - `spec.associations.name`\n\nFor more information about including environment references in template fields, see how to\n[include user-definable resource names](https://docs.influxdata.com/influxdb/latest/influxdb-templates/create/#include-user-definable-resource-names).\n',
    })
    .exactOptional(),
  secrets: z
    .record(z.string(), z.string())
    .meta({
      description:
        'An object with key-value pairs that map to **secrets** in queries.\n\nQueries may reference secrets stored in InfluxDB--for example,\nthe following Flux script retrieves `POSTGRES_USERNAME` and `POSTGRES_PASSWORD`\nsecrets and then uses them to connect to a PostgreSQL database:\n\n```js\nimport "sql"\nimport "influxdata/influxdb/secrets"\n\nusername = secrets.get(key: "POSTGRES_USERNAME")\npassword = secrets.get(key: "POSTGRES_PASSWORD")\n\nsql.from(\n  driverName: "postgres",\n  dataSourceName: "postgresql://${username}:${password}@localhost:5432",\n  query: "SELECT * FROM example_table",\n)\n```\n\nTo define secret values in your `/api/v2/templates/apply` request,\npass the `secrets` parameter with key-value pairs--for example:\n\n```json\n{\n  ...\n  "secrets": {\n    "POSTGRES_USERNAME": "pguser",\n    "POSTGRES_PASSWORD": "foo"\n  }\n  ...\n}\n```\n\nInfluxDB stores the key-value pairs as secrets that you can access with `secrets.get()`.\nOnce stored, you can\'t view secret values in InfluxDB.\n\n#### Related guides\n\n- [How to pass secrets when installing a template](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#pass-secrets-when-installing-a-template)\n',
    })
    .exactOptional(),
  remotes: z
    .array(z.object({ url: z.string(), contentType: z.string().exactOptional() }))
    .meta({
      description:
        'A list of URLs for template files.\n\nTo apply a template manifest file located at a URL, pass `remotes`\nwith an array that contains the URL.\n',
    })
    .exactOptional(),
  actions: z
    .array(
      z.xor([
        z.object({
          action: z.literal('skipKind').exactOptional(),
          properties: z.object({ kind: TemplateKindSchema }).exactOptional(),
        }),
        z.object({
          action: z.literal('skipResource').exactOptional(),
          properties: z
            .object({ kind: TemplateKindSchema, resourceTemplateName: z.string() })
            .exactOptional(),
        }),
      ]),
    )
    .meta({
      description:
        'A list of `action` objects.\nActions let you customize how InfluxDB applies templates in the request.\n\nYou can use the following actions to prevent creating or updating resources:\n\n- A `skipKind` action skips template resources of a specified `kind`.\n- A `skipResource` action skips template resources with a specified `metadata.name`\n  and `kind`.\n',
    })
    .exactOptional(),
})

export type TemplateApply = z.infer<typeof TemplateApplySchema>

export const TemplateExportByIDSchema = z.object({
  stackID: z.string().exactOptional(),
  orgIDs: z
    .array(
      z.object({
        orgID: z.string().exactOptional(),
        resourceFilters: z
          .object({
            byLabel: z.array(z.string()).exactOptional(),
            byResourceKind: z.array(TemplateKindSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  resources: z
    .array(
      z.object({
        id: z.string(),
        kind: TemplateKindSchema,
        name: z
          .string()
          .meta({
            description:
              'if defined with id, name is used for resource exported by id. if defined independently, resources strictly matching name are exported',
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type TemplateExportByID = z.infer<typeof TemplateExportByIDSchema>

export const TemplateExportByNameSchema = z.object({
  stackID: z.string().exactOptional(),
  orgIDs: z
    .array(
      z.object({
        orgID: z.string().exactOptional(),
        resourceFilters: z
          .object({
            byLabel: z.array(z.string()).exactOptional(),
            byResourceKind: z.array(TemplateKindSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  resources: z.array(z.object({ kind: TemplateKindSchema, name: z.string() })).exactOptional(),
})

export type TemplateExportByName = z.infer<typeof TemplateExportByNameSchema>

export const TemplateEnvReferencesSchema = z.array(
  z.object({
    resourceField: z
      .string()
      .meta({ description: 'Field the environment reference corresponds too' }),
    envRefKey: z
      .string()
      .meta({
        description:
          'Key identified as environment reference and is the key identified in the template',
      }),
    value: z
      .xor([
        z.string().nullable(),
        z.int().nullable(),
        z.number().nullable(),
        z.boolean().nullable(),
      ])
      .meta({ description: 'Value provided to fulfill reference' })
      .exactOptional(),
    defaultValue: z
      .xor([
        z.string().nullable(),
        z.int().nullable(),
        z.number().nullable(),
        z.boolean().nullable(),
      ])
      .meta({
        description:
          'Default value that will be provided for the reference when no value is provided',
      })
      .exactOptional(),
  }),
)

export type TemplateEnvReferences = z.infer<typeof TemplateEnvReferencesSchema>

export const TemplateSummaryLabelSchema = z.object({
  id: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
  kind: TemplateKindSchema.exactOptional(),
  templateMetaName: z.string().exactOptional(),
  name: z.string().exactOptional(),
  properties: z
    .object({ color: z.string().exactOptional(), description: z.string().exactOptional() })
    .exactOptional(),
  envReferences: TemplateEnvReferencesSchema.exactOptional(),
})

export type TemplateSummaryLabel = z.infer<typeof TemplateSummaryLabelSchema>

export const QueryEditModeSchema = z.enum(['builder', 'advanced'])

export type QueryEditMode = z.infer<typeof QueryEditModeSchema>

export const BuilderAggregateFunctionTypeSchema = z.enum(['filter', 'group'])

export type BuilderAggregateFunctionType = z.infer<typeof BuilderAggregateFunctionTypeSchema>

export const BuilderTagsTypeSchema = z.object({
  key: z.string().exactOptional(),
  values: z.array(z.string()).exactOptional(),
  aggregateFunctionType: BuilderAggregateFunctionTypeSchema.exactOptional(),
})

export type BuilderTagsType = z.infer<typeof BuilderTagsTypeSchema>

export const BuilderFunctionsTypeSchema = z.object({ name: z.string().exactOptional() })

export type BuilderFunctionsType = z.infer<typeof BuilderFunctionsTypeSchema>

export const BuilderConfigSchema = z.object({
  buckets: z.array(z.string()).exactOptional(),
  tags: z.array(BuilderTagsTypeSchema).exactOptional(),
  functions: z.array(BuilderFunctionsTypeSchema).exactOptional(),
  aggregateWindow: z
    .object({ period: z.string().exactOptional(), fillValues: z.boolean().exactOptional() })
    .exactOptional(),
})

export type BuilderConfig = z.infer<typeof BuilderConfigSchema>

export const DashboardQuerySchema = z.object({
  text: z.string().meta({ description: 'The text of the Flux query.' }).exactOptional(),
  editMode: QueryEditModeSchema.exactOptional(),
  name: z.string().exactOptional(),
  builderConfig: BuilderConfigSchema.exactOptional(),
})

export type DashboardQuery = z.infer<typeof DashboardQuerySchema>

export const TaskStatusTypeSchema = z
  .enum(['active', 'inactive'])
  .meta({
    description: '`inactive` cancels scheduled runs and prevents manual runs of the task.\n',
  })

export type TaskStatusType = z.infer<typeof TaskStatusTypeSchema>

export const CheckBaseSchema = z.object({
  id: z.string().meta({ readOnly: true }).exactOptional(),
  name: z.string(),
  orgID: z.string().meta({ description: 'The ID of the organization that owns this check.' }),
  taskID: z
    .string()
    .meta({ description: 'The ID of the task associated with this check.' })
    .exactOptional(),
  ownerID: z
    .string()
    .meta({ description: 'The ID of creator used to create this check.', readOnly: true })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  query: DashboardQuerySchema,
  status: TaskStatusTypeSchema.exactOptional(),
  description: z
    .string()
    .meta({ description: 'An optional description of the check.' })
    .exactOptional(),
  latestCompleted: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      readOnly: true,
    })
    .exactOptional(),
  lastRunStatus: z.enum(['failed', 'success', 'canceled']).meta({ readOnly: true }).exactOptional(),
  lastRunError: z.string().meta({ readOnly: true }).exactOptional(),
  labels: LabelsSchema.exactOptional(),
  links: z
    .object({
      self: LinkSchema.meta({ description: 'The URL for this check.' }).exactOptional(),
      labels: LinkSchema.meta({
        description: 'The URL to retrieve labels for this check.',
      }).exactOptional(),
      members: LinkSchema.meta({
        description: 'The URL to retrieve members for this check.',
      }).exactOptional(),
      owners: LinkSchema.meta({
        description: 'The URL to retrieve owners for this check.',
      }).exactOptional(),
      query: LinkSchema.meta({
        description: 'The URL to retrieve the Flux script for this check.',
      }).exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
})

export type CheckBase = z.infer<typeof CheckBaseSchema>

export const CheckStatusLevelSchema = z
  .enum(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN'])
  .meta({ description: 'The state to record if check matches a criteria.' })

export type CheckStatusLevel = z.infer<typeof CheckStatusLevelSchema>

export const DeadmanCheckSchema = z.intersection(
  CheckBaseSchema,
  z.object({
    type: z.literal('deadman'),
    timeSince: z
      .string()
      .meta({ description: 'String duration before deadman triggers.' })
      .exactOptional(),
    staleTime: z
      .string()
      .meta({
        description:
          'String duration for time that a series is considered stale and should not trigger deadman.',
      })
      .exactOptional(),
    reportZero: z
      .boolean()
      .meta({ description: 'If only zero values reported since time, trigger an alert' })
      .exactOptional(),
    level: CheckStatusLevelSchema.exactOptional(),
    every: z.string().meta({ description: 'Check repetition interval.' }).exactOptional(),
    offset: z
      .string()
      .meta({ description: 'Duration to delay after the schedule, before executing check.' })
      .exactOptional(),
    tags: z
      .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
      .meta({ description: 'List of tags to write to each status.' })
      .exactOptional(),
    statusMessageTemplate: z
      .string()
      .meta({ description: 'The template used to generate and write a status message.' })
      .exactOptional(),
  }),
)

export type DeadmanCheck = z.infer<typeof DeadmanCheckSchema>

export const ThresholdBaseSchema = z.object({
  level: CheckStatusLevelSchema.exactOptional(),
  allValues: z
    .boolean()
    .meta({ description: 'If true, only alert if all values meet threshold.' })
    .exactOptional(),
})

export type ThresholdBase = z.infer<typeof ThresholdBaseSchema>

export const GreaterThresholdSchema = z.intersection(
  ThresholdBaseSchema,
  z.object({ type: z.literal('greater'), value: z.float32() }),
)

export type GreaterThreshold = z.infer<typeof GreaterThresholdSchema>

export const LesserThresholdSchema = z.intersection(
  ThresholdBaseSchema,
  z.object({ type: z.literal('lesser'), value: z.float32() }),
)

export type LesserThreshold = z.infer<typeof LesserThresholdSchema>

export const RangeThresholdSchema = z.intersection(
  ThresholdBaseSchema,
  z.object({ type: z.literal('range'), min: z.float32(), max: z.float32(), within: z.boolean() }),
)

export type RangeThreshold = z.infer<typeof RangeThresholdSchema>

export const ThresholdSchema = z.xor([
  z.intersection(GreaterThresholdSchema, z.object({ type: z.literal('greater') })),
  z.intersection(LesserThresholdSchema, z.object({ type: z.literal('lesser') })),
  z.intersection(RangeThresholdSchema, z.object({ type: z.literal('range') })),
])

export type Threshold = z.infer<typeof ThresholdSchema>

export const ThresholdCheckSchema = z.intersection(
  CheckBaseSchema,
  z.object({
    type: z.literal('threshold'),
    thresholds: z.array(ThresholdSchema).exactOptional(),
    every: z.string().meta({ description: 'Check repetition interval.' }).exactOptional(),
    offset: z
      .string()
      .meta({ description: 'Duration to delay after the schedule, before executing check.' })
      .exactOptional(),
    tags: z
      .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
      .meta({ description: 'List of tags to write to each status.' })
      .exactOptional(),
    statusMessageTemplate: z
      .string()
      .meta({ description: 'The template used to generate and write a status message.' })
      .exactOptional(),
  }),
)

export type ThresholdCheck = z.infer<typeof ThresholdCheckSchema>

export const CustomCheckSchema = z.intersection(
  CheckBaseSchema,
  z.object({ type: z.literal('custom') }),
)

export type CustomCheck = z.infer<typeof CustomCheckSchema>

export const CheckDiscriminatorSchema = z.xor([
  z.intersection(DeadmanCheckSchema, z.object({ type: z.literal('deadman') })),
  z.intersection(ThresholdCheckSchema, z.object({ type: z.literal('threshold') })),
  z.intersection(CustomCheckSchema, z.object({ type: z.literal('custom') })),
])

export type CheckDiscriminator = z.infer<typeof CheckDiscriminatorSchema>

export const DashboardColorSchema = z
  .object({
    id: z.string().meta({ description: 'The unique ID of the view color.' }),
    type: z
      .enum(['min', 'max', 'threshold', 'scale', 'text', 'background'])
      .meta({ description: 'Type is how the color is used.' }),
    hex: z.string().length(7).meta({ description: 'The hex number of the color' }),
    name: z.string().meta({ description: 'The user-facing name of the hex color.' }),
    value: z.float32().meta({ description: 'The data value mapped to this color.' }),
  })
  .meta({ description: 'Defines an encoding of data value into color space.' })

export type DashboardColor = z.infer<typeof DashboardColorSchema>

export const AxisScaleSchema = z
  .enum(['log', 'linear'])
  .meta({ description: 'Scale is the axis formatting scale. Supported: "log", "linear"' })

export type AxisScale = z.infer<typeof AxisScaleSchema>

export const AxisSchema = z
  .object({
    bounds: z
      .array(z.string())
      .min(0)
      .max(2)
      .meta({
        description:
          'The extents of the axis in the form [lower, upper]. Clients determine whether bounds are inclusive or exclusive of their limits.',
      })
      .exactOptional(),
    label: z.string().meta({ description: 'Description of the axis.' }).exactOptional(),
    prefix: z
      .string()
      .meta({ description: 'Label prefix for formatting axis values.' })
      .exactOptional(),
    suffix: z
      .string()
      .meta({ description: 'Label suffix for formatting axis values.' })
      .exactOptional(),
    base: z
      .enum(['', '2', '10'])
      .meta({ description: 'Radix for formatting axis values.' })
      .exactOptional(),
    scale: AxisScaleSchema.exactOptional(),
  })
  .meta({ description: 'Axis used in a visualization.' })

export type Axis = z.infer<typeof AxisSchema>

export const AxesSchema = z
  .object({ x: AxisSchema, y: AxisSchema })
  .meta({ description: "The viewport for a View's visualizations" })

export type Axes = z.infer<typeof AxesSchema>

export const StaticLegendSchema = z
  .object({
    colorizeRows: z.boolean().exactOptional(),
    heightRatio: z.float32().exactOptional(),
    show: z.boolean().exactOptional(),
    opacity: z.float32().exactOptional(),
    orientationThreshold: z.int().exactOptional(),
    valueAxis: z.string().exactOptional(),
    widthRatio: z.float32().exactOptional(),
  })
  .meta({ description: 'StaticLegend represents the options specific to the static legend' })

export type StaticLegend = z.infer<typeof StaticLegendSchema>

export const DecimalPlacesSchema = z
  .object({
    isEnforced: z
      .boolean()
      .meta({ description: 'Indicates whether decimal point setting should be enforced' })
      .exactOptional(),
    digits: z
      .int32()
      .meta({ description: 'The number of digits after decimal to display' })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether decimal places should be enforced, and how many digits it should show.',
  })

export type DecimalPlaces = z.infer<typeof DecimalPlacesSchema>

export const LinePlusSingleStatPropertiesSchema = z.object({
  adaptiveZoomHide: z.boolean().exactOptional(),
  timeFormat: z.string().exactOptional(),
  type: z.literal('line-plus-single-stat'),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  axes: AxesSchema,
  staticLegend: StaticLegendSchema.exactOptional(),
  xColumn: z.string().exactOptional(),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  yColumn: z.string().exactOptional(),
  generateYAxisTicks: z.array(z.string()).exactOptional(),
  yTotalTicks: z.int().exactOptional(),
  yTickStart: z.float32().exactOptional(),
  yTickStep: z.float32().exactOptional(),
  shadeBelow: z.boolean().exactOptional(),
  hoverDimension: z.enum(['auto', 'x', 'y', 'xy']).exactOptional(),
  position: z.enum(['overlaid', 'stacked']),
  prefix: z.string(),
  suffix: z.string(),
  decimalPlaces: DecimalPlacesSchema,
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
})

export type LinePlusSingleStatProperties = z.infer<typeof LinePlusSingleStatPropertiesSchema>

export const ColorMappingSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'A color mapping is an object that maps time series data to a UI color scheme to allow the UI to render graphs consistent colors across reloads.',
    examples: [
      {
        series_id_1: '#edf529',
        series_id_2: '#edf529',
        measurement_birdmigration_europe: '#663cd0',
        'configcat_deployments-autopromotionblocker': '#663cd0',
      },
    ],
  })

export type ColorMapping = z.infer<typeof ColorMappingSchema>

export const XYGeomSchema = z.enum([
  'line',
  'step',
  'stacked',
  'bar',
  'monotoneX',
  'stepBefore',
  'stepAfter',
])

export type XYGeom = z.infer<typeof XYGeomSchema>

export const XYViewPropertiesSchema = z.object({
  adaptiveZoomHide: z.boolean().exactOptional(),
  timeFormat: z.string().exactOptional(),
  type: z.literal('xy'),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  colorMapping: ColorMappingSchema.meta({
    description: 'An object that contains information about the color mapping',
  }).exactOptional(),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  axes: AxesSchema,
  staticLegend: StaticLegendSchema.exactOptional(),
  xColumn: z.string().exactOptional(),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  yColumn: z.string().exactOptional(),
  generateYAxisTicks: z.array(z.string()).exactOptional(),
  yTotalTicks: z.int().exactOptional(),
  yTickStart: z.float32().exactOptional(),
  yTickStep: z.float32().exactOptional(),
  shadeBelow: z.boolean().exactOptional(),
  hoverDimension: z.enum(['auto', 'x', 'y', 'xy']).exactOptional(),
  position: z.enum(['overlaid', 'stacked']),
  geom: XYGeomSchema,
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
})

export type XYViewProperties = z.infer<typeof XYViewPropertiesSchema>

export const SingleStatViewPropertiesSchema = z.object({
  type: z.literal('single-stat'),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  prefix: z.string(),
  tickPrefix: z.string(),
  suffix: z.string(),
  tickSuffix: z.string(),
  staticLegend: StaticLegendSchema.exactOptional(),
  decimalPlaces: DecimalPlacesSchema,
})

export type SingleStatViewProperties = z.infer<typeof SingleStatViewPropertiesSchema>

export const HistogramViewPropertiesSchema = z.object({
  type: z.literal('histogram'),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  xColumn: z.string(),
  fillColumns: z.array(z.string()),
  xDomain: z.array(z.float32()),
  xAxisLabel: z.string(),
  position: z.enum(['overlaid', 'stacked']),
  binCount: z.int(),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
})

export type HistogramViewProperties = z.infer<typeof HistogramViewPropertiesSchema>

export const GaugeViewPropertiesSchema = z.object({
  type: z.literal('gauge'),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  prefix: z.string(),
  tickPrefix: z.string(),
  suffix: z.string(),
  tickSuffix: z.string(),
  decimalPlaces: DecimalPlacesSchema,
})

export type GaugeViewProperties = z.infer<typeof GaugeViewPropertiesSchema>

export const RenamableFieldSchema = z
  .object({
    internalName: z
      .string()
      .meta({ description: 'The calculated name of a field.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The name that a field is renamed to by the user.' })
      .exactOptional(),
    visible: z
      .boolean()
      .meta({ description: 'Indicates whether this field should be visible on the table.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes a field that can be renamed and made visible or invisible.' })

export type RenamableField = z.infer<typeof RenamableFieldSchema>

export const TableViewPropertiesSchema = z.object({
  type: z.literal('table'),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  tableOptions: z.object({
    verticalTimeAxis: z
      .boolean()
      .meta({
        description:
          'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
      })
      .exactOptional(),
    sortBy: RenamableFieldSchema.exactOptional(),
    wrapping: z
      .enum(['truncate', 'wrap', 'single-line'])
      .meta({ description: 'Wrapping describes the text wrapping style to be used in table views' })
      .exactOptional(),
    fixFirstColumn: z
      .boolean()
      .meta({
        description:
          'fixFirstColumn indicates whether the first column of the table should be locked',
      })
      .exactOptional(),
  }),
  fieldOptions: z
    .array(RenamableFieldSchema)
    .meta({
      description:
        'fieldOptions represent the fields retrieved by the query with customization options',
    }),
  timeFormat: z
    .string()
    .meta({
      description:
        'timeFormat describes the display format for time values according to moment.js date formatting',
    }),
  decimalPlaces: DecimalPlacesSchema,
})

export type TableViewProperties = z.infer<typeof TableViewPropertiesSchema>

export const SimpleTableViewPropertiesSchema = z.object({
  type: z.literal('simple-table'),
  showAll: z.boolean(),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
})

export type SimpleTableViewProperties = z.infer<typeof SimpleTableViewPropertiesSchema>

export const MarkdownViewPropertiesSchema = z.object({
  type: z.literal('markdown'),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
})

export type MarkdownViewProperties = z.infer<typeof MarkdownViewPropertiesSchema>

export const CheckSchema = CheckDiscriminatorSchema

export type Check = z.infer<typeof CheckSchema>

export const CheckViewPropertiesSchema = z.object({
  adaptiveZoomHide: z.boolean().exactOptional(),
  type: z.literal('check'),
  shape: z.literal('chronograf-v2'),
  checkID: z.string(),
  check: CheckSchema.exactOptional(),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
})

export type CheckViewProperties = z.infer<typeof CheckViewPropertiesSchema>

export const ScatterViewPropertiesSchema = z.object({
  adaptiveZoomHide: z.boolean().exactOptional(),
  timeFormat: z.string().exactOptional(),
  type: z.literal('scatter'),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(z.string())
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  xColumn: z.string(),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  yColumn: z.string(),
  generateYAxisTicks: z.array(z.string()).exactOptional(),
  yTotalTicks: z.int().exactOptional(),
  yTickStart: z.float32().exactOptional(),
  yTickStep: z.float32().exactOptional(),
  fillColumns: z.array(z.string()),
  symbolColumns: z.array(z.string()),
  xDomain: z.array(z.number()).max(2),
  yDomain: z.array(z.number()).max(2),
  xAxisLabel: z.string(),
  yAxisLabel: z.string(),
  xPrefix: z.string(),
  xSuffix: z.string(),
  yPrefix: z.string(),
  ySuffix: z.string(),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
})

export type ScatterViewProperties = z.infer<typeof ScatterViewPropertiesSchema>

export const HeatmapViewPropertiesSchema = z.object({
  adaptiveZoomHide: z.boolean().exactOptional(),
  timeFormat: z.string().exactOptional(),
  type: z.literal('heatmap'),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(z.string())
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  xColumn: z.string(),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  yColumn: z.string(),
  generateYAxisTicks: z.array(z.string()).exactOptional(),
  yTotalTicks: z.int().exactOptional(),
  yTickStart: z.float32().exactOptional(),
  yTickStep: z.float32().exactOptional(),
  xDomain: z.array(z.number()).max(2),
  yDomain: z.array(z.number()).max(2),
  xAxisLabel: z.string(),
  yAxisLabel: z.string(),
  xPrefix: z.string(),
  xSuffix: z.string(),
  yPrefix: z.string(),
  ySuffix: z.string(),
  binSize: z.number(),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
})

export type HeatmapViewProperties = z.infer<typeof HeatmapViewPropertiesSchema>

export const MosaicViewPropertiesSchema = z.object({
  timeFormat: z.string().exactOptional(),
  type: z.literal('mosaic'),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(z.string())
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  xColumn: z.string(),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  yLabelColumnSeparator: z.string().exactOptional(),
  yLabelColumns: z.array(z.string()).exactOptional(),
  ySeriesColumns: z.array(z.string()),
  fillColumns: z.array(z.string()),
  xDomain: z.array(z.number()).max(2),
  yDomain: z.array(z.number()).max(2),
  xAxisLabel: z.string(),
  yAxisLabel: z.string(),
  xPrefix: z.string(),
  xSuffix: z.string(),
  yPrefix: z.string(),
  ySuffix: z.string(),
  hoverDimension: z.enum(['auto', 'x', 'y', 'xy']).exactOptional(),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
})

export type MosaicViewProperties = z.infer<typeof MosaicViewPropertiesSchema>

export const BandViewPropertiesSchema = z.object({
  adaptiveZoomHide: z.boolean().exactOptional(),
  timeFormat: z.string().exactOptional(),
  type: z.literal('band'),
  queries: z.array(DashboardQuerySchema),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  shape: z.literal('chronograf-v2'),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  axes: AxesSchema,
  staticLegend: StaticLegendSchema.exactOptional(),
  xColumn: z.string().exactOptional(),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  yColumn: z.string().exactOptional(),
  generateYAxisTicks: z.array(z.string()).exactOptional(),
  yTotalTicks: z.int().exactOptional(),
  yTickStart: z.float32().exactOptional(),
  yTickStep: z.float32().exactOptional(),
  upperColumn: z.string().exactOptional(),
  mainColumn: z.string().exactOptional(),
  lowerColumn: z.string().exactOptional(),
  hoverDimension: z.enum(['auto', 'x', 'y', 'xy']).exactOptional(),
  geom: XYGeomSchema,
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
})

export type BandViewProperties = z.infer<typeof BandViewPropertiesSchema>

export const LatLonColumnSchema = z
  .object({
    key: z.string().meta({ description: 'Key to determine whether the column is tag/field' }),
    column: z.string().meta({ description: 'Column to look up Lat/Lon' }),
  })
  .meta({ description: 'Object type for key and column definitions' })

export type LatLonColumn = z.infer<typeof LatLonColumnSchema>

export const LatLonColumnsSchema = z
  .object({ lat: LatLonColumnSchema, lon: LatLonColumnSchema })
  .meta({ description: 'Object type to define lat/lon columns' })

export type LatLonColumns = z.infer<typeof LatLonColumnsSchema>

export const GeoViewLayerPropertiesSchema = z.object({
  type: z.enum(['heatmap', 'circleMap', 'pointMap', 'trackMap']),
})

export type GeoViewLayerProperties = z.infer<typeof GeoViewLayerPropertiesSchema>

export const GeoCircleViewLayerSchema = z.intersection(
  GeoViewLayerPropertiesSchema,
  z.object({
    radiusField: z.string().meta({ description: 'Radius field' }),
    radiusDimension: AxisSchema,
    colorField: z.string().meta({ description: 'Circle color field' }),
    colorDimension: AxisSchema,
    colors: z
      .array(DashboardColorSchema)
      .meta({ description: 'Colors define color encoding of data into a visualization' }),
    radius: z.int().meta({ description: 'Maximum radius size in pixels' }).exactOptional(),
    interpolateColors: z
      .boolean()
      .meta({ description: 'Interpolate circle color based on displayed value' })
      .exactOptional(),
  }),
)

export type GeoCircleViewLayer = z.infer<typeof GeoCircleViewLayerSchema>

export const GeoHeatMapViewLayerSchema = z.intersection(
  GeoViewLayerPropertiesSchema,
  z.object({
    intensityField: z.string().meta({ description: 'Intensity field' }),
    intensityDimension: AxisSchema,
    radius: z.int().meta({ description: 'Radius size in pixels' }),
    blur: z.int().meta({ description: 'Blur for heatmap points' }),
    colors: z
      .array(DashboardColorSchema)
      .meta({ description: 'Colors define color encoding of data into a visualization' }),
  }),
)

export type GeoHeatMapViewLayer = z.infer<typeof GeoHeatMapViewLayerSchema>

export const GeoPointMapViewLayerSchema = z.intersection(
  GeoViewLayerPropertiesSchema,
  z.object({
    colorField: z.string().meta({ description: 'Marker color field' }),
    colorDimension: AxisSchema,
    colors: z
      .array(DashboardColorSchema)
      .meta({ description: 'Colors define color encoding of data into a visualization' }),
    isClustered: z
      .boolean()
      .meta({ description: 'Cluster close markers together' })
      .exactOptional(),
    tooltipColumns: z
      .array(z.string())
      .meta({ description: 'An array for which columns to display in tooltip' })
      .exactOptional(),
  }),
)

export type GeoPointMapViewLayer = z.infer<typeof GeoPointMapViewLayerSchema>

export const GeoTrackMapViewLayerSchema = z.intersection(
  GeoViewLayerPropertiesSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['trackWidth', 'speed', 'randomColors', 'trackPointVisualization'].every((key) => key in val),
    ),
)

export type GeoTrackMapViewLayer = z.infer<typeof GeoTrackMapViewLayerSchema>

export const GeoViewLayerSchema = z.xor([
  GeoCircleViewLayerSchema,
  GeoHeatMapViewLayerSchema,
  GeoPointMapViewLayerSchema,
  GeoTrackMapViewLayerSchema,
])

export type GeoViewLayer = z.infer<typeof GeoViewLayerSchema>

export const GeoViewPropertiesSchema = z.object({
  type: z.literal('geo'),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  center: z
    .object({
      lat: z.number().meta({ description: 'Latitude of the center of the map' }),
      lon: z.number().meta({ description: 'Longitude of the center of the map' }),
    })
    .meta({ description: 'Coordinates of the center of the map' }),
  zoom: z
    .number()
    .min(1)
    .max(28)
    .meta({ description: 'Zoom level used for initial display of the map' }),
  allowPanAndZoom: z
    .boolean()
    .default(true)
    .meta({ description: 'If true, map zoom and pan controls are enabled on the dashboard view' }),
  detectCoordinateFields: z
    .boolean()
    .default(true)
    .meta({
      description:
        'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
    }),
  useS2CellID: z
    .boolean()
    .meta({ description: 'If true, S2 column is used to calculate lat/lon' })
    .exactOptional(),
  s2Column: z.string().meta({ description: 'String to define the column' }).exactOptional(),
  latLonColumns: LatLonColumnsSchema.exactOptional(),
  mapStyle: z
    .string()
    .meta({ description: 'Define map type - regular, satellite etc.' })
    .exactOptional(),
  note: z.string(),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' })
    .exactOptional(),
  layers: z
    .array(GeoViewLayerSchema)
    .meta({ description: 'List of individual layers shown in the map' }),
})

export type GeoViewProperties = z.infer<typeof GeoViewPropertiesSchema>

export const ViewPropertiesSchema = z.xor([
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

export type ViewProperties = z.infer<typeof ViewPropertiesSchema>

export const TemplateChartSchema = z.object({
  xPos: z.int().exactOptional(),
  yPos: z.int().exactOptional(),
  height: z.int().exactOptional(),
  width: z.int().exactOptional(),
  properties: ViewPropertiesSchema.exactOptional(),
})

export type TemplateChart = z.infer<typeof TemplateChartSchema>

export const NotificationEndpointTypeSchema = z.enum(['slack', 'pagerduty', 'http', 'telegram'])

export type NotificationEndpointType = z.infer<typeof NotificationEndpointTypeSchema>

export const NotificationEndpointBaseSchema = z.object({
  id: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
  userID: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'An optional description of the notification endpoint.' })
    .exactOptional(),
  name: z.string(),
  status: z
    .enum(['active', 'inactive'])
    .default('active')
    .meta({ description: 'The status of the endpoint.' })
    .exactOptional(),
  labels: LabelsSchema.exactOptional(),
  links: z
    .object({
      self: LinkSchema.meta({ description: 'The URL for this endpoint.' }).exactOptional(),
      labels: LinkSchema.meta({
        description: 'The URL to retrieve labels for this endpoint.',
      }).exactOptional(),
      members: LinkSchema.meta({
        description: 'The URL to retrieve members for this endpoint.',
      }).exactOptional(),
      owners: LinkSchema.meta({
        description: 'The URL to retrieve owners for this endpoint.',
      }).exactOptional(),
    })
    .meta({
      examples: [
        {
          self: '/api/v2/notificationEndpoints/1',
          labels: '/api/v2/notificationEndpoints/1/labels',
          members: '/api/v2/notificationEndpoints/1/members',
          owners: '/api/v2/notificationEndpoints/1/owners',
        },
      ],
      readOnly: true,
    })
    .exactOptional(),
  type: NotificationEndpointTypeSchema,
})

export type NotificationEndpointBase = z.infer<typeof NotificationEndpointBaseSchema>

export const SlackNotificationEndpointSchema = z.intersection(
  NotificationEndpointBaseSchema,
  z.object({
    url: z
      .string()
      .meta({
        description: 'Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: 'Specifies the API token string. Specify either `URL` or `Token`.' })
      .exactOptional(),
  }),
)

export type SlackNotificationEndpoint = z.infer<typeof SlackNotificationEndpointSchema>

export const PagerDutyNotificationEndpointSchema = z.intersection(
  NotificationEndpointBaseSchema,
  z.object({ clientURL: z.string().exactOptional(), routingKey: z.string() }),
)

export type PagerDutyNotificationEndpoint = z.infer<typeof PagerDutyNotificationEndpointSchema>

export const HTTPNotificationEndpointSchema = z.intersection(
  NotificationEndpointBaseSchema,
  z.object({
    url: z.string(),
    username: z.string().exactOptional(),
    password: z.string().exactOptional(),
    token: z.string().exactOptional(),
    method: z.enum(['POST', 'GET', 'PUT']),
    authMethod: z.enum(['none', 'basic', 'bearer']),
    contentTemplate: z.string().exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Customized headers.' })
      .exactOptional(),
  }),
)

export type HTTPNotificationEndpoint = z.infer<typeof HTTPNotificationEndpointSchema>

export const TelegramNotificationEndpointSchema = z.intersection(
  NotificationEndpointBaseSchema,
  z.object({
    token: z
      .string()
      .meta({
        description:
          'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
      }),
    channel: z
      .string()
      .meta({
        description:
          'The ID of the telegram channel; a chat_id in https://core.telegram.org/bots/api#sendmessage .',
      }),
  }),
)

export type TelegramNotificationEndpoint = z.infer<typeof TelegramNotificationEndpointSchema>

export const NotificationEndpointDiscriminatorSchema = z.xor([
  z.intersection(SlackNotificationEndpointSchema, z.object({ type: z.literal('slack') })),
  z.intersection(PagerDutyNotificationEndpointSchema, z.object({ type: z.literal('pagerduty') })),
  z.intersection(HTTPNotificationEndpointSchema, z.object({ type: z.literal('http') })),
  z.intersection(TelegramNotificationEndpointSchema, z.object({ type: z.literal('telegram') })),
])

export type NotificationEndpointDiscriminator = z.infer<
  typeof NotificationEndpointDiscriminatorSchema
>

export const TelegrafRequestSchema = z.object({
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  metadata: z.object({ buckets: z.array(z.string()).exactOptional() }).exactOptional(),
  config: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
})

export type TelegrafRequest = z.infer<typeof TelegrafRequestSchema>

export const QueryVariablePropertiesSchema = z.object({
  type: z.literal('query').exactOptional(),
  values: z
    .object({ query: z.string().exactOptional(), language: z.string().exactOptional() })
    .exactOptional(),
})

export type QueryVariableProperties = z.infer<typeof QueryVariablePropertiesSchema>

export const ConstantVariablePropertiesSchema = z.object({
  type: z.literal('constant').exactOptional(),
  values: z.array(z.string()).exactOptional(),
})

export type ConstantVariableProperties = z.infer<typeof ConstantVariablePropertiesSchema>

export const MapVariablePropertiesSchema = z.object({
  type: z.literal('map').exactOptional(),
  values: z.record(z.string(), z.string()).exactOptional(),
})

export type MapVariableProperties = z.infer<typeof MapVariablePropertiesSchema>

export const VariablePropertiesSchema = z.xor([
  QueryVariablePropertiesSchema,
  ConstantVariablePropertiesSchema,
  MapVariablePropertiesSchema,
])

export type VariableProperties = z.infer<typeof VariablePropertiesSchema>

export const TemplateSummarySchema = z.object({
  sources: z.array(z.string()).exactOptional(),
  stackID: z.string().exactOptional(),
  summary: z
    .object({
      buckets: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            orgID: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            templateMetaName: z.string().exactOptional(),
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            retentionPeriod: z.int().exactOptional(),
            labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
            envReferences: TemplateEnvReferencesSchema.exactOptional(),
          }),
        )
        .exactOptional(),
      checks: z
        .array(
          z.intersection(
            CheckDiscriminatorSchema,
            z.object({
              kind: TemplateKindSchema.exactOptional(),
              templateMetaName: z.string().exactOptional(),
              labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
              envReferences: TemplateEnvReferencesSchema.exactOptional(),
            }),
          ),
        )
        .exactOptional(),
      dashboards: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            orgID: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            templateMetaName: z.string().exactOptional(),
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
            charts: z.array(TemplateChartSchema).exactOptional(),
            envReferences: TemplateEnvReferencesSchema.exactOptional(),
          }),
        )
        .exactOptional(),
      labels: z.array(TemplateSummaryLabelSchema).exactOptional(),
      labelMappings: z
        .array(
          z.object({
            status: z.string().exactOptional(),
            resourceTemplateMetaName: z.string().exactOptional(),
            resourceName: z.string().exactOptional(),
            resourceID: z.string().exactOptional(),
            resourceType: z.string().exactOptional(),
            labelTemplateMetaName: z.string().exactOptional(),
            labelName: z.string().exactOptional(),
            labelID: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      missingEnvRefs: z.array(z.string()).exactOptional(),
      missingSecrets: z.array(z.string()).exactOptional(),
      notificationEndpoints: z
        .array(
          z.intersection(
            NotificationEndpointDiscriminatorSchema,
            z.object({
              kind: TemplateKindSchema.exactOptional(),
              templateMetaName: z.string().exactOptional(),
              labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
              envReferences: TemplateEnvReferencesSchema.exactOptional(),
            }),
          ),
        )
        .exactOptional(),
      notificationRules: z
        .array(
          z.object({
            kind: TemplateKindSchema.exactOptional(),
            templateMetaName: z.string().exactOptional(),
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            endpointTemplateMetaName: z.string().exactOptional(),
            endpointID: z.string().exactOptional(),
            endpointType: z.string().exactOptional(),
            every: z.string().exactOptional(),
            offset: z.string().exactOptional(),
            messageTemplate: z.string().exactOptional(),
            status: z.string().exactOptional(),
            statusRules: z
              .array(
                z.object({
                  currentLevel: z.string().exactOptional(),
                  previousLevel: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            tagRules: z
              .array(
                z.object({
                  key: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  operator: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
            envReferences: TemplateEnvReferencesSchema.exactOptional(),
          }),
        )
        .exactOptional(),
      tasks: z
        .array(
          z.object({
            kind: TemplateKindSchema.exactOptional(),
            templateMetaName: z.string().exactOptional(),
            id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            cron: z.string().exactOptional(),
            description: z.string().exactOptional(),
            every: z.string().exactOptional(),
            offset: z.string().exactOptional(),
            query: z.string().exactOptional(),
            status: z.string().exactOptional(),
            envReferences: TemplateEnvReferencesSchema.exactOptional(),
          }),
        )
        .exactOptional(),
      telegrafConfigs: z
        .array(
          z.intersection(
            TelegrafRequestSchema,
            z.object({
              kind: TemplateKindSchema.exactOptional(),
              templateMetaName: z.string().exactOptional(),
              labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
              envReferences: TemplateEnvReferencesSchema.exactOptional(),
            }),
          ),
        )
        .exactOptional(),
      variables: z
        .array(
          z.object({
            kind: TemplateKindSchema.exactOptional(),
            templateMetaName: z.string().exactOptional(),
            id: z.string().exactOptional(),
            orgID: z.string().exactOptional(),
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            arguments: VariablePropertiesSchema.exactOptional(),
            labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
            envReferences: TemplateEnvReferencesSchema.exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  diff: z
    .object({
      buckets: z
        .array(
          z.object({
            kind: TemplateKindSchema.exactOptional(),
            stateStatus: z.string().exactOptional(),
            id: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
            new: z
              .object({
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                retentionRules: RetentionRulesSchema.exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                retentionRules: RetentionRulesSchema.exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      checks: z
        .array(
          z.object({
            kind: TemplateKindSchema.exactOptional(),
            stateStatus: z.string().exactOptional(),
            id: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
            new: CheckDiscriminatorSchema.exactOptional(),
            old: CheckDiscriminatorSchema.exactOptional(),
          }),
        )
        .exactOptional(),
      dashboards: z
        .array(
          z.object({
            stateStatus: z.string().exactOptional(),
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            templateMetaName: z.string().exactOptional(),
            new: z
              .object({
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                charts: z.array(TemplateChartSchema).exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                charts: z.array(TemplateChartSchema).exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      labels: z
        .array(
          z.object({
            stateStatus: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            id: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
            new: z
              .object({
                name: z.string().exactOptional(),
                color: z.string().exactOptional(),
                description: z.string().exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                name: z.string().exactOptional(),
                color: z.string().exactOptional(),
                description: z.string().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      labelMappings: z
        .array(
          z.object({
            status: z.string().exactOptional(),
            resourceType: z.string().exactOptional(),
            resourceID: z.string().exactOptional(),
            resourceTemplateMetaName: z.string().exactOptional(),
            resourceName: z.string().exactOptional(),
            labelID: z.string().exactOptional(),
            labelTemplateMetaName: z.string().exactOptional(),
            labelName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      notificationEndpoints: z
        .array(
          z.object({
            kind: TemplateKindSchema.exactOptional(),
            stateStatus: z.string().exactOptional(),
            id: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
            new: NotificationEndpointDiscriminatorSchema.exactOptional(),
            old: NotificationEndpointDiscriminatorSchema.exactOptional(),
          }),
        )
        .exactOptional(),
      notificationRules: z
        .array(
          z.object({
            kind: TemplateKindSchema.exactOptional(),
            stateStatus: z.string().exactOptional(),
            id: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
            new: z
              .object({
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                endpointName: z.string().exactOptional(),
                endpointID: z.string().exactOptional(),
                endpointType: z.string().exactOptional(),
                every: z.string().exactOptional(),
                offset: z.string().exactOptional(),
                messageTemplate: z.string().exactOptional(),
                status: z.string().exactOptional(),
                statusRules: z
                  .array(
                    z.object({
                      currentLevel: z.string().exactOptional(),
                      previousLevel: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                tagRules: z
                  .array(
                    z.object({
                      key: z.string().exactOptional(),
                      value: z.string().exactOptional(),
                      operator: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                endpointName: z.string().exactOptional(),
                endpointID: z.string().exactOptional(),
                endpointType: z.string().exactOptional(),
                every: z.string().exactOptional(),
                offset: z.string().exactOptional(),
                messageTemplate: z.string().exactOptional(),
                status: z.string().exactOptional(),
                statusRules: z
                  .array(
                    z.object({
                      currentLevel: z.string().exactOptional(),
                      previousLevel: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                tagRules: z
                  .array(
                    z.object({
                      key: z.string().exactOptional(),
                      value: z.string().exactOptional(),
                      operator: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      tasks: z
        .array(
          z.object({
            kind: TemplateKindSchema.exactOptional(),
            stateStatus: z.string().exactOptional(),
            id: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
            new: z
              .object({
                name: z.string().exactOptional(),
                cron: z.string().exactOptional(),
                description: z.string().exactOptional(),
                every: z.string().exactOptional(),
                offset: z.string().exactOptional(),
                query: z.string().exactOptional(),
                status: z.string().exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                name: z.string().exactOptional(),
                cron: z.string().exactOptional(),
                description: z.string().exactOptional(),
                every: z.string().exactOptional(),
                offset: z.string().exactOptional(),
                query: z.string().exactOptional(),
                status: z.string().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      telegrafConfigs: z
        .array(
          z.object({
            kind: TemplateKindSchema.exactOptional(),
            stateStatus: z.string().exactOptional(),
            id: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
            new: TelegrafRequestSchema.exactOptional(),
            old: TelegrafRequestSchema.exactOptional(),
          }),
        )
        .exactOptional(),
      variables: z
        .array(
          z.object({
            kind: TemplateKindSchema.exactOptional(),
            stateStatus: z.string().exactOptional(),
            id: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
            new: z
              .object({
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                args: VariablePropertiesSchema.exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                name: z.string().exactOptional(),
                description: z.string().exactOptional(),
                args: VariablePropertiesSchema.exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  errors: z
    .array(
      z.object({
        kind: TemplateKindSchema.exactOptional(),
        reason: z.string().exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        indexes: z.array(z.int()).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type TemplateSummary = z.infer<typeof TemplateSummarySchema>

export const StackSchema = z.object({
  id: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  events: z
    .array(
      z.object({
        eventType: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        sources: z.array(z.string()).exactOptional(),
        resources: z
          .array(
            z.object({
              apiVersion: z.string().exactOptional(),
              resourceID: z.string().exactOptional(),
              kind: TemplateKindSchema.exactOptional(),
              templateMetaName: z.string().exactOptional(),
              associations: z
                .array(
                  z.object({
                    kind: TemplateKindSchema.exactOptional(),
                    metaName: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              links: z.object({ self: z.string().exactOptional() }).exactOptional(),
            }),
          )
          .exactOptional(),
        urls: z.array(z.string()).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Stack = z.infer<typeof StackSchema>

export const RunSchema = z.object({
  id: z.string().meta({ readOnly: true }).exactOptional(),
  taskID: z.string().meta({ readOnly: true }).exactOptional(),
  status: z
    .enum(['scheduled', 'started', 'failed', 'success', 'canceled'])
    .meta({ readOnly: true })
    .exactOptional(),
  scheduledFor: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp) used for the run's `now` option.",
    })
    .exactOptional(),
  log: z
    .array(LogEventSchema)
    .meta({ description: 'An array of logs associated with the run.', readOnly: true })
    .exactOptional(),
  flux: z.string().meta({ description: 'Flux used for the task', readOnly: true }).exactOptional(),
  startedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run started executing.',
      examples: ['2006-01-02T15:04:05.999999999Z07:00'],
      readOnly: true,
    })
    .exactOptional(),
  finishedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run finished executing.',
      examples: ['2006-01-02T15:04:05.999999999Z07:00'],
      readOnly: true,
    })
    .exactOptional(),
  requestedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time ([RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp)) the run was manually requested.',
      examples: ['2006-01-02T15:04:05.999999999Z07:00'],
      readOnly: true,
    })
    .exactOptional(),
  links: z
    .object({
      self: z.url().exactOptional(),
      task: z.url().exactOptional(),
      retry: z.url().exactOptional(),
    })
    .meta({
      examples: [
        {
          self: '/api/v2/tasks/1/runs/1',
          task: '/api/v2/tasks/1',
          retry: '/api/v2/tasks/1/runs/1/retry',
        },
      ],
      readOnly: true,
    })
    .exactOptional(),
})

export type Run = z.infer<typeof RunSchema>

export const RunsSchema = z.object({
  links: LinksSchema.exactOptional(),
  runs: z.array(RunSchema).exactOptional(),
})

export type Runs = z.infer<typeof RunsSchema>

export const RunManuallySchema = z.object({
  scheduledFor: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)\nused for the run's `now` option.\nDefault is the server _now_ time.\n",
    })
    .exactOptional(),
})

export type RunManually = z.infer<typeof RunManuallySchema>

export const UserResponseSchema = z.object({
  id: z.string().meta({ description: 'The user ID.\n', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: 'The user name.\n' }),
  status: z
    .enum(['active', 'inactive'])
    .default('active')
    .meta({
      description: "The status of a user.\nAn inactive user can't read or write resources.\n",
    })
    .exactOptional(),
  links: z
    .object({ self: z.url().exactOptional() })
    .meta({ examples: [{ self: '/api/v2/users/1' }], readOnly: true })
    .exactOptional(),
})

export type UserResponse = z.infer<typeof UserResponseSchema>

export const FlagsSchema = z.any()

export type Flags = z.infer<typeof FlagsSchema>

export const ResourceMemberSchema = z.intersection(
  UserResponseSchema,
  z.object({ role: z.literal('member').default('member').exactOptional() }),
)

export type ResourceMember = z.infer<typeof ResourceMemberSchema>

export const ResourceMembersSchema = z.object({
  links: z.object({ self: z.url().exactOptional() }).exactOptional(),
  users: z.array(ResourceMemberSchema).exactOptional(),
})

export type ResourceMembers = z.infer<typeof ResourceMembersSchema>

export const ResourceOwnerSchema = z.intersection(
  UserResponseSchema,
  z.object({ role: z.literal('owner').default('owner').exactOptional() }),
)

export type ResourceOwner = z.infer<typeof ResourceOwnerSchema>

export const ResourceOwnersSchema = z.object({
  links: z.object({ self: z.url().exactOptional() }).exactOptional(),
  users: z.array(ResourceOwnerSchema).exactOptional(),
})

export type ResourceOwners = z.infer<typeof ResourceOwnersSchema>

export const FluxSuggestionSchema = z.object({
  name: z.string().exactOptional(),
  params: z.record(z.string(), z.string()).exactOptional(),
})

export type FluxSuggestion = z.infer<typeof FluxSuggestionSchema>

export const FluxSuggestionsSchema = z.object({
  funcs: z.array(FluxSuggestionSchema).exactOptional(),
})

export type FluxSuggestions = z.infer<typeof FluxSuggestionsSchema>

export const RoutesSchema = z.object({
  authorizations: z.url().exactOptional(),
  backup: z.url().exactOptional(),
  buckets: z.url().exactOptional(),
  dashboards: z.url().exactOptional(),
  external: z.object({ statusFeed: z.url().exactOptional() }).exactOptional(),
  variables: z.url().exactOptional(),
  me: z.url().exactOptional(),
  notificationRules: z.url().exactOptional(),
  notificationEndpoints: z.url().exactOptional(),
  flags: z.url().exactOptional(),
  invocableScripts: z.url().exactOptional(),
  labels: z.url().exactOptional(),
  orgs: z.url().exactOptional(),
  query: z
    .object({
      self: z.url().exactOptional(),
      ast: z.url().exactOptional(),
      analyze: z.url().exactOptional(),
      suggestions: z.url().exactOptional(),
    })
    .exactOptional(),
  restore: z.url().exactOptional(),
  setup: z.url().exactOptional(),
  signin: z.url().exactOptional(),
  signout: z.url().exactOptional(),
  sources: z.url().exactOptional(),
  scrapers: z.url().exactOptional(),
  swagger: z.url().exactOptional(),
  system: z
    .object({
      metrics: z.url().exactOptional(),
      debug: z.url().exactOptional(),
      health: z.url().exactOptional(),
      ready: z.url().exactOptional(),
    })
    .exactOptional(),
  tasks: z.url().exactOptional(),
  checks: z.url().exactOptional(),
  telegraf: z.object({ plugins: z.url().exactOptional() }).exactOptional(),
  telegrafs: z.url().exactOptional(),
  plugins: z.url().exactOptional(),
  users: z.url().exactOptional(),
  write: z.url().exactOptional(),
  delete: z.url().exactOptional(),
})

export type Routes = z.infer<typeof RoutesSchema>

export const ErrorSchema = z.object({
  code: z
    .enum([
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
    ])
    .meta({ description: 'code is the machine-readable error code.', readOnly: true }),
  message: z
    .string()
    .meta({ description: 'Human-readable message.', readOnly: true })
    .exactOptional(),
  op: z
    .string()
    .meta({
      description:
        'Describes the logical code operation when the error occurred. Useful for debugging.',
      readOnly: true,
    })
    .exactOptional(),
  err: z
    .string()
    .meta({
      description:
        'Stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const LineProtocolErrorSchema = z.object({
  code: z
    .enum(['internal error', 'not found', 'conflict', 'invalid', 'empty value', 'unavailable'])
    .meta({ description: 'Code is the machine-readable error code.', readOnly: true }),
  message: z
    .string()
    .meta({ description: 'Human-readable message.', readOnly: true })
    .exactOptional(),
  op: z
    .string()
    .meta({
      description:
        'Describes the logical code operation when the error occurred. Useful for debugging.',
      readOnly: true,
    })
    .exactOptional(),
  err: z
    .string()
    .meta({
      description:
        'Stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    })
    .exactOptional(),
  line: z
    .int32()
    .meta({
      description: 'First line in the request body that contains malformed data.',
      readOnly: true,
    })
    .exactOptional(),
})

export type LineProtocolError = z.infer<typeof LineProtocolErrorSchema>

export const LineProtocolLengthErrorSchema = z.object({
  code: z
    .literal('invalid')
    .meta({ description: 'Code is the machine-readable error code.', readOnly: true }),
  message: z.string().meta({ description: 'Human-readable message.', readOnly: true }),
})

export type LineProtocolLengthError = z.infer<typeof LineProtocolLengthErrorSchema>

type FieldType = {
  value?: string
  type?: 'func' | 'field' | 'integer' | 'number' | 'regex' | 'wildcard'
  alias?: string
  args?: FieldType[]
}

export const FieldSchema: z.ZodType<FieldType> = z.object({
  value: z
    .string()
    .meta({
      description:
        'value is the value of the field.  Meaning of the value is implied by the `type` key',
    })
    .exactOptional(),
  type: z
    .enum(['func', 'field', 'integer', 'number', 'regex', 'wildcard'])
    .meta({
      description:
        '`type` describes the field type. `func` is a function. `field` is a field reference.',
    })
    .exactOptional(),
  alias: z
    .string()
    .meta({
      description:
        'Alias overrides the field name in the returned response.  Applies only if type is `func`',
    })
    .exactOptional(),
  args: z
    .array(z.lazy(() => FieldSchema))
    .meta({ description: 'Args are the arguments to the function' })
    .exactOptional(),
})

export type Field = z.infer<typeof FieldSchema>

export const ViewSchema = z.object({
  links: z.object({ self: z.string().exactOptional() }).meta({ readOnly: true }).exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  name: z.string(),
  properties: ViewPropertiesSchema,
})

export type View = z.infer<typeof ViewSchema>

export const ViewsSchema = z.object({
  links: z.object({ self: z.string().exactOptional() }).exactOptional(),
  views: z.array(ViewSchema).exactOptional(),
})

export type Views = z.infer<typeof ViewsSchema>

export const CellUpdateSchema = z.object({
  x: z.int32().exactOptional(),
  y: z.int32().exactOptional(),
  w: z.int32().exactOptional(),
  h: z.int32().exactOptional(),
})

export type CellUpdate = z.infer<typeof CellUpdateSchema>

export const CreateCellSchema = z.object({
  name: z.string().exactOptional(),
  x: z.int32().exactOptional(),
  y: z.int32().exactOptional(),
  w: z.int32().exactOptional(),
  h: z.int32().exactOptional(),
  usingView: z.string().meta({ description: 'Makes a copy of the provided view.' }).exactOptional(),
})

export type CreateCell = z.infer<typeof CreateCellSchema>

export const AnalyzeQueryResponseSchema = z.object({
  errors: z
    .array(
      z.object({
        line: z.int().exactOptional(),
        column: z.int().exactOptional(),
        character: z.int().exactOptional(),
        message: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type AnalyzeQueryResponse = z.infer<typeof AnalyzeQueryResponseSchema>

export const CellSchema = z.object({
  id: z.string().exactOptional(),
  links: z
    .object({ self: z.string().exactOptional(), view: z.string().exactOptional() })
    .exactOptional(),
  x: z.int32().exactOptional(),
  y: z.int32().exactOptional(),
  w: z.int32().exactOptional(),
  h: z.int32().exactOptional(),
  viewID: z
    .string()
    .meta({ description: 'The reference to a view from the views API.' })
    .exactOptional(),
})

export type Cell = z.infer<typeof CellSchema>

export const CellWithViewPropertiesSchema = z.intersection(
  CellSchema,
  z.object({ name: z.string().exactOptional(), properties: ViewPropertiesSchema.exactOptional() }),
)

export type CellWithViewProperties = z.infer<typeof CellWithViewPropertiesSchema>

export const CellsWithViewPropertiesSchema = z.array(CellWithViewPropertiesSchema)

export type CellsWithViewProperties = z.infer<typeof CellsWithViewPropertiesSchema>

export const CellsSchema = z.array(CellSchema)

export type Cells = z.infer<typeof CellsSchema>

export const SecretsSchema = z
  .record(z.string(), z.string())
  .meta({ examples: [{ apikey: 'abc123xyz' }] })

export type Secrets = z.infer<typeof SecretsSchema>

export const SecretKeysSchema = z.object({ secrets: z.array(z.string()).exactOptional() })

export type SecretKeys = z.infer<typeof SecretKeysSchema>

export const SecretKeysResponseSchema = z.intersection(
  SecretKeysSchema,
  z.object({
    links: z
      .object({ self: z.string().exactOptional(), org: z.string().exactOptional() })
      .meta({ readOnly: true })
      .exactOptional(),
  }),
)

export type SecretKeysResponse = z.infer<typeof SecretKeysResponseSchema>

export const CreateDashboardRequestSchema = z.object({
  orgID: z.string().meta({ description: 'The ID of the organization that owns the dashboard.' }),
  name: z.string().meta({ description: 'The user-facing name of the dashboard.' }),
  description: z
    .string()
    .meta({ description: 'The user-facing description of the dashboard.' })
    .exactOptional(),
})

export type CreateDashboardRequest = z.infer<typeof CreateDashboardRequestSchema>

export const DashboardWithViewPropertiesSchema = z.intersection(
  CreateDashboardRequestSchema,
  z.object({
    links: z
      .object({
        self: LinkSchema.exactOptional(),
        cells: LinkSchema.exactOptional(),
        members: LinkSchema.exactOptional(),
        owners: LinkSchema.exactOptional(),
        labels: LinkSchema.exactOptional(),
        org: LinkSchema.exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    meta: z
      .object({
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    cells: CellsWithViewPropertiesSchema.exactOptional(),
    labels: LabelsSchema.exactOptional(),
  }),
)

export type DashboardWithViewProperties = z.infer<typeof DashboardWithViewPropertiesSchema>

export const DashboardSchema = z.intersection(
  CreateDashboardRequestSchema,
  z.object({
    links: z
      .object({
        self: LinkSchema.exactOptional(),
        cells: LinkSchema.exactOptional(),
        members: LinkSchema.exactOptional(),
        owners: LinkSchema.exactOptional(),
        labels: LinkSchema.exactOptional(),
        org: LinkSchema.exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    meta: z
      .object({
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    cells: CellsSchema.exactOptional(),
    labels: LabelsSchema.exactOptional(),
  }),
)

export type Dashboard = z.infer<typeof DashboardSchema>

export const DashboardsSchema = z.object({
  links: LinksSchema.exactOptional(),
  dashboards: z.array(DashboardSchema).exactOptional(),
})

export type Dashboards = z.infer<typeof DashboardsSchema>

export const TelegrafPluginRequestSchema = z.object({
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  plugins: z
    .array(
      z.object({
        type: z.string().exactOptional(),
        name: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        description: z.string().exactOptional(),
        config: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  metadata: z.object({ buckets: z.array(z.string()).exactOptional() }).exactOptional(),
  config: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
})

export type TelegrafPluginRequest = z.infer<typeof TelegrafPluginRequestSchema>

export const TelegrafSchema = z.intersection(
  TelegrafRequestSchema,
  z.object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    links: z
      .object({
        self: LinkSchema.exactOptional(),
        labels: LinkSchema.exactOptional(),
        members: LinkSchema.exactOptional(),
        owners: LinkSchema.exactOptional(),
      })
      .meta({
        examples: [
          {
            self: '/api/v2/telegrafs/1',
            lables: '/api/v2/telegrafs/1/labels',
            owners: '/api/v2/telegrafs/1/owners',
            members: '/api/v2/telegrafs/1/members',
          },
        ],
        readOnly: true,
      })
      .exactOptional(),
    labels: LabelsSchema.meta({ readOnly: true }).exactOptional(),
  }),
)

export type Telegraf = z.infer<typeof TelegrafSchema>

export const TelegrafsSchema = z.object({ configurations: z.array(TelegrafSchema).exactOptional() })

export type Telegrafs = z.infer<typeof TelegrafsSchema>

export const TelegrafPluginSchema = z.object({
  type: z.string().exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  config: z.string().exactOptional(),
})

export type TelegrafPlugin = z.infer<typeof TelegrafPluginSchema>

export const TelegrafPluginsSchema = z.object({
  version: z.string().exactOptional(),
  os: z.string().exactOptional(),
  plugins: z.array(TelegrafPluginSchema).exactOptional(),
})

export type TelegrafPlugins = z.infer<typeof TelegrafPluginsSchema>

export const IsOnboardingSchema = z.object({
  allowed: z
    .boolean()
    .meta({
      description:
        "If `true`, the InfluxDB instance hasn't had initial setup;\n`false` otherwise.\n",
    })
    .exactOptional(),
})

export type IsOnboarding = z.infer<typeof IsOnboardingSchema>

export const PasswordResetBodySchema = z.object({ password: z.string() })

export type PasswordResetBody = z.infer<typeof PasswordResetBodySchema>

export const AddResourceMemberRequestBodySchema = z.object({
  id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
  name: z
    .string()
    .meta({ description: 'The name of the user to add to the resource.\n' })
    .exactOptional(),
})

export type AddResourceMemberRequestBody = z.infer<typeof AddResourceMemberRequestBodySchema>

export const HealthCheckMeasureSchema = z
  .looseObject({ unit: z.string().meta({ examples: ['shards'] }) })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['unit'].includes(key) || z.number().safeParse(value).success,
    ),
  )
  .meta({
    description:
      'A measure group: one or more numeric values that share a unit.\nDurations are float seconds with `unit: seconds`.\n',
    examples: [{ completed: 94, total: 200, unit: 'shards' }],
  })

export type HealthCheckMeasure = z.infer<typeof HealthCheckMeasureSchema>

type HealthCheckType = {
  name: string
  message?: string
  checks?: HealthCheckType[]
  status: 'pass' | 'fail'
  version?: string
  commit?: string
  [key: string]: z.infer<typeof HealthCheckMeasureSchema>
}

export const HealthCheckSchema: z.ZodType<HealthCheckType> = z
  .looseObject({
    name: z.string(),
    message: z
      .string()
      .meta({
        description: 'Status detail. For a failing check, may contain the raw error text.\n',
      })
      .exactOptional(),
    checks: z.array(z.lazy(() => HealthCheckSchema)).exactOptional(),
    status: z.enum(['pass', 'fail']),
    version: z
      .string()
      .meta({ description: 'Build version. Returned only at the top level.' })
      .exactOptional(),
    commit: z
      .string()
      .meta({ description: 'Build commit. Returned only at the top level.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['name', 'message', 'checks', 'status', 'version', 'commit'].includes(key) ||
        HealthCheckMeasureSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      'A health check.\nA check can also report measure groups, such as `progress` or `failures`.\nEach key other than `name`, `status`, `message`, and `checks` whose value\nis an object is a measure group.\n',
  })

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const ReadySchema = z.object({
  status: z.enum(['ready', 'starting']).exactOptional(),
  started: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2019-03-13T10:09:33.891196-04:00'] })
    .exactOptional(),
  up: z
    .string()
    .meta({ examples: ['14m45.911966424s'] })
    .exactOptional(),
  uptime: HealthCheckMeasureSchema.meta({
    description: 'Time since `started`, in float seconds.',
  }).exactOptional(),
  checks: z
    .array(HealthCheckSchema)
    .meta({ description: "Ready gates that haven't passed.\nOmitted when `status` is `ready`.\n" })
    .exactOptional(),
})

export type Ready = z.infer<typeof ReadySchema>

export const LabelCreateRequestSchema = z.object({
  orgID: z.string(),
  name: z.string(),
  properties: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
      examples: [{ color: 'ffb3b3', description: 'this is a description' }],
    })
    .exactOptional(),
})

export type LabelCreateRequest = z.infer<typeof LabelCreateRequestSchema>

export const LabelUpdateSchema = z.object({
  name: z.string().exactOptional(),
  properties: z
    .record(
      z.string(),
      z
        .string()
        .meta({
          description:
            'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
        }),
    )
    .meta({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] })
    .exactOptional(),
})

export type LabelUpdate = z.infer<typeof LabelUpdateSchema>

export const LabelMappingSchema = z
  .object({
    labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
  })
  .meta({ description: 'A _label mapping_ contains a `label` ID to attach to a resource.' })

export type LabelMapping = z.infer<typeof LabelMappingSchema>

export const LabelsResponseSchema = z.object({
  labels: LabelsSchema.exactOptional(),
  links: LinksSchema.exactOptional(),
})

export type LabelsResponse = z.infer<typeof LabelsResponseSchema>

export const LabelResponseSchema = z.object({
  label: LabelSchema.exactOptional(),
  links: LinksSchema.exactOptional(),
})

export type LabelResponse = z.infer<typeof LabelResponseSchema>

export const ASTResponseSchema = z
  .object({ ast: PackageSchema.exactOptional() })
  .meta({ description: 'Contains the AST for the supplied Flux query' })

export type ASTResponse = z.infer<typeof ASTResponseSchema>

export const WritePrecisionSchema = z.enum(['ms', 's', 'us', 'ns'])

export type WritePrecision = z.infer<typeof WritePrecisionSchema>

export const FluxResponseSchema = z
  .object({ flux: z.string().exactOptional() })
  .meta({ description: 'Rendered flux that backs the check or notification.' })

export type FluxResponse = z.infer<typeof FluxResponseSchema>

export const CheckPatchSchema = z.object({
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  status: z.enum(['active', 'inactive']).exactOptional(),
})

export type CheckPatch = z.infer<typeof CheckPatchSchema>

export const PostCheckSchema = CheckDiscriminatorSchema

export type PostCheck = z.infer<typeof PostCheckSchema>

export const ChecksSchema = z.object({
  checks: z.array(CheckSchema).exactOptional(),
  links: LinksSchema.exactOptional(),
})

export type Checks = z.infer<typeof ChecksSchema>

export const RuleStatusLevelSchema = z
  .enum(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN', 'ANY'])
  .meta({ description: 'The state to record if check matches a criteria.' })

export type RuleStatusLevel = z.infer<typeof RuleStatusLevelSchema>

export const NotificationRuleUpdateSchema = z.object({
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  status: z.enum(['active', 'inactive']).exactOptional(),
})

export type NotificationRuleUpdate = z.infer<typeof NotificationRuleUpdateSchema>

export const TagRuleSchema = z.object({
  key: z.string().exactOptional(),
  value: z.string().exactOptional(),
  operator: z.enum(['equal', 'notequal', 'equalregex', 'notequalregex']).exactOptional(),
})

export type TagRule = z.infer<typeof TagRuleSchema>

export const StatusRuleSchema = z.object({
  currentLevel: RuleStatusLevelSchema.exactOptional(),
  previousLevel: RuleStatusLevelSchema.exactOptional(),
  count: z.int().exactOptional(),
  period: z.string().exactOptional(),
})

export type StatusRule = z.infer<typeof StatusRuleSchema>

export const NotificationRuleBaseSchema = z.object({
  latestCompleted: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      readOnly: true,
    })
    .exactOptional(),
  lastRunStatus: z.enum(['failed', 'success', 'canceled']).meta({ readOnly: true }).exactOptional(),
  lastRunError: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  endpointID: z.string(),
  orgID: z
    .string()
    .meta({ description: 'The ID of the organization that owns this notification rule.' }),
  taskID: z
    .string()
    .meta({ description: 'The ID of the task associated with this notification rule.' })
    .exactOptional(),
  ownerID: z
    .string()
    .meta({
      description: 'The ID of creator used to create this notification rule.',
      readOnly: true,
    })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  status: TaskStatusTypeSchema,
  name: z.string().meta({ description: 'Human-readable name describing the notification rule.' }),
  sleepUntil: z.string().exactOptional(),
  every: z.string().meta({ description: 'The notification repetition interval.' }).exactOptional(),
  offset: z
    .string()
    .meta({ description: 'Duration to delay after the schedule, before executing check.' })
    .exactOptional(),
  runbookLink: z.string().exactOptional(),
  limitEvery: z
    .int()
    .meta({
      description:
        "Don't notify me more than <limit> times every <limitEvery> seconds. If set, limit cannot be empty.",
    })
    .exactOptional(),
  limit: z
    .int()
    .meta({
      description:
        "Don't notify me more than <limit> times every <limitEvery> seconds. If set, limitEvery cannot be empty.",
    })
    .exactOptional(),
  tagRules: z
    .array(TagRuleSchema)
    .meta({ description: 'List of tag rules the notification rule attempts to match.' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'An optional description of the notification rule.' })
    .exactOptional(),
  statusRules: z
    .array(StatusRuleSchema)
    .min(1)
    .meta({ description: 'List of status rules the notification rule attempts to match.' }),
  labels: LabelsSchema.exactOptional(),
  links: z
    .object({
      self: LinkSchema.meta({ description: 'The URL for this endpoint.' }).exactOptional(),
      labels: LinkSchema.meta({
        description: 'The URL to retrieve labels for this notification rule.',
      }).exactOptional(),
      members: LinkSchema.meta({
        description: 'The URL to retrieve members for this notification rule.',
      }).exactOptional(),
      owners: LinkSchema.meta({
        description: 'The URL to retrieve owners for this notification rule.',
      }).exactOptional(),
      query: LinkSchema.meta({
        description: 'The URL to retrieve the Flux script for this notification rule.',
      }).exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
})

export type NotificationRuleBase = z.infer<typeof NotificationRuleBaseSchema>

export const SlackNotificationRuleBaseSchema = z.object({
  type: z.literal('slack'),
  channel: z.string().exactOptional(),
  messageTemplate: z.string(),
})

export type SlackNotificationRuleBase = z.infer<typeof SlackNotificationRuleBaseSchema>

export const SlackNotificationRuleSchema = z.intersection(
  NotificationRuleBaseSchema,
  SlackNotificationRuleBaseSchema,
)

export type SlackNotificationRule = z.infer<typeof SlackNotificationRuleSchema>

export const SMTPNotificationRuleBaseSchema = z.object({
  type: z.literal('smtp'),
  subjectTemplate: z.string(),
  bodyTemplate: z.string().exactOptional(),
  to: z.string(),
})

export type SMTPNotificationRuleBase = z.infer<typeof SMTPNotificationRuleBaseSchema>

export const SMTPNotificationRuleSchema = z.intersection(
  NotificationRuleBaseSchema,
  SMTPNotificationRuleBaseSchema,
)

export type SMTPNotificationRule = z.infer<typeof SMTPNotificationRuleSchema>

export const PagerDutyNotificationRuleBaseSchema = z.object({
  type: z.literal('pagerduty'),
  messageTemplate: z.string(),
})

export type PagerDutyNotificationRuleBase = z.infer<typeof PagerDutyNotificationRuleBaseSchema>

export const PagerDutyNotificationRuleSchema = z.intersection(
  NotificationRuleBaseSchema,
  PagerDutyNotificationRuleBaseSchema,
)

export type PagerDutyNotificationRule = z.infer<typeof PagerDutyNotificationRuleSchema>

export const HTTPNotificationRuleBaseSchema = z.object({
  type: z.literal('http'),
  url: z.string().exactOptional(),
})

export type HTTPNotificationRuleBase = z.infer<typeof HTTPNotificationRuleBaseSchema>

export const HTTPNotificationRuleSchema = z.intersection(
  NotificationRuleBaseSchema,
  HTTPNotificationRuleBaseSchema,
)

export type HTTPNotificationRule = z.infer<typeof HTTPNotificationRuleSchema>

export const TelegramNotificationRuleBaseSchema = z
  .looseObject({
    type: z
      .literal('telegram')
      .meta({
        description: 'The discriminator between other types of notification rules is "telegram".',
      }),
    messageTemplate: z
      .string()
      .meta({ description: 'The message template as a flux interpolated string.' }),
    parseMode: z
      .enum(['MarkdownV2', 'HTML', 'Markdown'])
      .meta({
        description:
          'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options. Defaults to "MarkdownV2".',
      })
      .exactOptional(),
    disableWebPagePreview: z
      .boolean()
      .meta({
        description:
          'Disables preview of web links in the sent messages when "true". Defaults to "false".',
      })
      .exactOptional(),
  })
  .refine((val) => ['channel'].every((key) => key in val))

export type TelegramNotificationRuleBase = z.infer<typeof TelegramNotificationRuleBaseSchema>

export const TelegramNotificationRuleSchema = z.intersection(
  NotificationRuleBaseSchema,
  TelegramNotificationRuleBaseSchema,
)

export type TelegramNotificationRule = z.infer<typeof TelegramNotificationRuleSchema>

export const NotificationRuleDiscriminatorSchema = z.xor([
  z.intersection(SlackNotificationRuleSchema, z.object({ type: z.literal('slack') })),
  z.intersection(SMTPNotificationRuleSchema, z.object({ type: z.literal('smtp') })),
  z.intersection(PagerDutyNotificationRuleSchema, z.object({ type: z.literal('pagerduty') })),
  z.intersection(HTTPNotificationRuleSchema, z.object({ type: z.literal('http') })),
  z.intersection(TelegramNotificationRuleSchema, z.object({ type: z.literal('telegram') })),
])

export type NotificationRuleDiscriminator = z.infer<typeof NotificationRuleDiscriminatorSchema>

export const NotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type NotificationRule = z.infer<typeof NotificationRuleSchema>

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type PostNotificationRule = z.infer<typeof PostNotificationRuleSchema>

export const NotificationRulesSchema = z.object({
  notificationRules: z.array(NotificationRuleSchema).exactOptional(),
  links: LinksSchema.exactOptional(),
})

export type NotificationRules = z.infer<typeof NotificationRulesSchema>

export const NotificationEndpointUpdateSchema = z.object({
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  status: z.enum(['active', 'inactive']).exactOptional(),
})

export type NotificationEndpointUpdate = z.infer<typeof NotificationEndpointUpdateSchema>

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type NotificationEndpoint = z.infer<typeof NotificationEndpointSchema>

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type PostNotificationEndpoint = z.infer<typeof PostNotificationEndpointSchema>

export const NotificationEndpointsSchema = z.object({
  notificationEndpoints: z.array(NotificationEndpointSchema).exactOptional(),
  links: LinksSchema.exactOptional(),
})

export type NotificationEndpoints = z.infer<typeof NotificationEndpointsSchema>

export const DBRPSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'The resource ID that InfluxDB uses to uniquely identify the database retention policy (DBRP) mapping.\n',
      readOnly: true,
    }),
  orgID: z
    .string()
    .meta({
      description:
        'An organization ID.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
    }),
  bucketID: z
    .string()
    .meta({
      description: 'A bucket ID.\nIdentifies the bucket used as the target for the translation.\n',
    }),
  database: z
    .string()
    .meta({ description: 'A database name.\nIdentifies the InfluxDB v1 database.\n' }),
  retention_policy: z
    .string()
    .meta({
      description:
        'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
    }),
  default: z
    .boolean()
    .meta({
      description:
        "If set to `true`, this DBRP mapping is the default retention policy\nfor the database (specified by the `database` property's value).\n",
    }),
  virtual: z
    .boolean()
    .meta({
      description:
        'Indicates an autogenerated, virtual mapping based on the bucket name. Currently only available in OSS.',
    })
    .exactOptional(),
  links: LinksSchema.exactOptional(),
})

export type DBRP = z.infer<typeof DBRPSchema>

export const DBRPsSchema = z.object({ content: z.array(DBRPSchema).exactOptional() })

export type DBRPs = z.infer<typeof DBRPsSchema>

export const DBRPUpdateSchema = z.object({
  retention_policy: z
    .string()
    .meta({
      description:
        'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
    })
    .exactOptional(),
  default: z
    .boolean()
    .meta({
      description:
        "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\nTo remove the default mapping, set to `false`.\n",
    })
    .exactOptional(),
})

export type DBRPUpdate = z.infer<typeof DBRPUpdateSchema>

export const DBRPCreateSchema = z.object({
  org: z
    .string()
    .meta({
      description:
        'An organization name.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
    })
    .exactOptional(),
  orgID: z
    .string()
    .meta({
      description:
        'An organization ID.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
    })
    .exactOptional(),
  bucketID: z
    .string()
    .meta({
      description: 'A bucket ID.\nIdentifies the bucket used as the target for the translation.\n',
    }),
  database: z
    .string()
    .meta({ description: 'A database name.\nIdentifies the InfluxDB v1 database.\n' }),
  retention_policy: z
    .string()
    .meta({
      description:
        'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
    }),
  default: z
    .boolean()
    .meta({
      description:
        "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\n",
    })
    .exactOptional(),
})

export type DBRPCreate = z.infer<typeof DBRPCreateSchema>

export const DBRPGetSchema = z.object({ content: DBRPSchema.exactOptional() })

export type DBRPGet = z.infer<typeof DBRPGetSchema>

export const UserSchema = z.object({
  id: z.string().meta({ description: 'The user ID.', readOnly: true }).exactOptional(),
  name: z.string().meta({ description: 'The user name.' }),
  status: z
    .enum(['active', 'inactive'])
    .default('active')
    .meta({ description: 'If `inactive`, the user is inactive.\nDefault is `active`.\n' })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UsersSchema = z.object({
  links: z.object({ self: z.url().exactOptional() }).exactOptional(),
  users: z.array(UserResponseSchema).exactOptional(),
})

export type Users = z.infer<typeof UsersSchema>

export const OnboardingRequestSchema = z.object({
  username: z.string(),
  password: z.string().exactOptional(),
  org: z.string(),
  bucket: z.string(),
  retentionPeriodSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  retentionPeriodHrs: z
    .int()
    .meta({
      description:
        "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
      deprecated: true,
    })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        'Authentication token to set on the initial user. If not specified, the server will generate a token.\n',
    })
    .exactOptional(),
})

export type OnboardingRequest = z.infer<typeof OnboardingRequestSchema>

export const OnboardingResponseSchema = z.object({
  user: UserResponseSchema.exactOptional(),
  org: OrganizationSchema.exactOptional(),
  bucket: BucketSchema.exactOptional(),
  auth: AuthorizationSchema.exactOptional(),
})

export type OnboardingResponse = z.infer<typeof OnboardingResponseSchema>

export const VariableSchema = z.object({
  links: z
    .object({
      self: z.url().exactOptional(),
      org: z.url().exactOptional(),
      labels: z.url().exactOptional(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  orgID: z.string(),
  name: z.string(),
  description: z.string().exactOptional(),
  selected: z.array(z.string()).exactOptional(),
  labels: LabelsSchema.exactOptional(),
  arguments: VariablePropertiesSchema,
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Variable = z.infer<typeof VariableSchema>

export const VariablesSchema = z
  .object({ variables: z.array(VariableSchema).exactOptional() })
  .meta({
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
  })

export type Variables = z.infer<typeof VariablesSchema>

export const SourceSchema = z.object({
  links: z
    .object({
      self: z.string().exactOptional(),
      query: z.string().exactOptional(),
      health: z.string().exactOptional(),
      buckets: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
  default: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  type: z.enum(['v1', 'v2', 'self']).exactOptional(),
  url: z.url().exactOptional(),
  insecureSkipVerify: z.boolean().exactOptional(),
  telegraf: z.string().exactOptional(),
  token: z.string().exactOptional(),
  username: z.string().exactOptional(),
  password: z.string().exactOptional(),
  sharedSecret: z.string().exactOptional(),
  metaUrl: z.url().exactOptional(),
  defaultRP: z.string().exactOptional(),
  languages: z
    .array(z.enum(['flux', 'influxql']))
    .meta({ readOnly: true })
    .exactOptional(),
})

export type Source = z.infer<typeof SourceSchema>

export const SourcesSchema = z.object({
  links: z.object({ self: z.url().exactOptional() }).exactOptional(),
  sources: z.array(SourceSchema).exactOptional(),
})

export type Sources = z.infer<typeof SourcesSchema>

export const ScraperTargetRequestSchema = z.object({
  name: z.string().meta({ description: 'The name of the scraper target.' }).exactOptional(),
  type: z
    .literal('prometheus')
    .meta({ description: 'The type of the metrics to be parsed.' })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'The URL of the metrics endpoint.',
      examples: ['http://localhost:9090/metrics'],
    })
    .exactOptional(),
  orgID: z.string().meta({ description: 'The organization ID.' }).exactOptional(),
  bucketID: z.string().meta({ description: 'The ID of the bucket to write to.' }).exactOptional(),
  allowInsecure: z
    .boolean()
    .default(false)
    .meta({ description: 'Skip TLS verification on endpoint.' })
    .exactOptional(),
})

export type ScraperTargetRequest = z.infer<typeof ScraperTargetRequestSchema>

export const ScraperTargetResponseSchema = z.intersection(
  ScraperTargetRequestSchema,
  z.object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    org: z.string().meta({ description: 'The name of the organization.' }).exactOptional(),
    bucket: z.string().meta({ description: 'The bucket name.' }).exactOptional(),
    links: z
      .object({
        self: LinkSchema.exactOptional(),
        members: LinkSchema.exactOptional(),
        owners: LinkSchema.exactOptional(),
        bucket: LinkSchema.exactOptional(),
        organization: LinkSchema.exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
  }),
)

export type ScraperTargetResponse = z.infer<typeof ScraperTargetResponseSchema>

export const ScraperTargetResponsesSchema = z.object({
  configurations: z.array(ScraperTargetResponseSchema).exactOptional(),
})

export type ScraperTargetResponses = z.infer<typeof ScraperTargetResponsesSchema>

export const ShardOwnerSchema = z.object({
  nodeID: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the node that owns the shard.' }),
})

export type ShardOwner = z.infer<typeof ShardOwnerSchema>

export const ShardOwnersSchema = z.array(ShardOwnerSchema)

export type ShardOwners = z.infer<typeof ShardOwnersSchema>

export const ShardManifestSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  shardOwners: ShardOwnersSchema,
})

export type ShardManifest = z.infer<typeof ShardManifestSchema>

export const ShardManifestsSchema = z.array(ShardManifestSchema)

export type ShardManifests = z.infer<typeof ShardManifestsSchema>

export const ShardGroupManifestSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  startTime: z.iso.datetime({ offset: true }),
  endTime: z.iso.datetime({ offset: true }),
  deletedAt: z.iso.datetime({ offset: true }).exactOptional(),
  truncatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  shards: ShardManifestsSchema,
})

export type ShardGroupManifest = z.infer<typeof ShardGroupManifestSchema>

export const ShardGroupManifestsSchema = z.array(ShardGroupManifestSchema)

export type ShardGroupManifests = z.infer<typeof ShardGroupManifestsSchema>

export const SubscriptionManifestSchema = z.object({
  name: z.string(),
  mode: z.string(),
  destinations: z.array(z.string()),
})

export type SubscriptionManifest = z.infer<typeof SubscriptionManifestSchema>

export const SubscriptionManifestsSchema = z.array(SubscriptionManifestSchema)

export type SubscriptionManifests = z.infer<typeof SubscriptionManifestsSchema>

export const RetentionPolicyManifestSchema = z.object({
  name: z.string(),
  replicaN: z.int(),
  duration: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  shardGroupDuration: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  shardGroups: ShardGroupManifestsSchema,
  subscriptions: SubscriptionManifestsSchema,
})

export type RetentionPolicyManifest = z.infer<typeof RetentionPolicyManifestSchema>

export const RetentionPolicyManifestsSchema = z.array(RetentionPolicyManifestSchema)

export type RetentionPolicyManifests = z.infer<typeof RetentionPolicyManifestsSchema>

export const BucketMetadataManifestSchema = z.object({
  organizationID: z.string(),
  organizationName: z.string(),
  bucketID: z.string(),
  bucketName: z.string(),
  description: z.string().exactOptional(),
  defaultRetentionPolicy: z.string(),
  retentionPolicies: RetentionPolicyManifestsSchema,
})

export type BucketMetadataManifest = z.infer<typeof BucketMetadataManifestSchema>

export const BucketMetadataManifestsSchema = z.array(BucketMetadataManifestSchema)

export type BucketMetadataManifests = z.infer<typeof BucketMetadataManifestsSchema>

export const MetadataBackupSchema = z.object({
  kv: z.file(),
  sql: z.file(),
  buckets: BucketMetadataManifestsSchema,
})

export type MetadataBackup = z.infer<typeof MetadataBackupSchema>

export const BucketShardMappingSchema = z.object({
  oldId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  newId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type BucketShardMapping = z.infer<typeof BucketShardMappingSchema>

export const BucketShardMappingsSchema = z.array(BucketShardMappingSchema)

export type BucketShardMappings = z.infer<typeof BucketShardMappingsSchema>

export const RestoredBucketMappingsSchema = z.object({
  id: z.string().meta({ description: 'New ID of the restored bucket' }),
  name: z.string(),
  shardMappings: BucketShardMappingsSchema,
})

export type RestoredBucketMappings = z.infer<typeof RestoredBucketMappingsSchema>

export const ConfigSchema = z.object({ config: z.object({}).exactOptional() })

export type Config = z.infer<typeof ConfigSchema>

export const RemoteConnectionSchema = z.object({
  id: z.string(),
  name: z.string(),
  orgID: z.string(),
  description: z.string().exactOptional(),
  remoteURL: z.url(),
  remoteOrgID: z.string().exactOptional(),
  allowInsecureTLS: z.boolean().default(false),
})

export type RemoteConnection = z.infer<typeof RemoteConnectionSchema>

export const RemoteConnectionsSchema = z.object({
  remotes: z.array(RemoteConnectionSchema).exactOptional(),
})

export type RemoteConnections = z.infer<typeof RemoteConnectionsSchema>

export const RemoteConnectionCreationRequestSchema = z.object({
  name: z.string(),
  description: z.string().exactOptional(),
  orgID: z.string(),
  remoteURL: z.url(),
  remoteAPIToken: z.string(),
  remoteOrgID: z.string().exactOptional(),
  allowInsecureTLS: z.boolean().default(false),
})

export type RemoteConnectionCreationRequest = z.infer<typeof RemoteConnectionCreationRequestSchema>

export const RemoteConnectionUpdateRequestSchema = z.object({
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  remoteURL: z.url().exactOptional(),
  remoteAPIToken: z.string().exactOptional(),
  remoteOrgID: z.string().exactOptional(),
  allowInsecureTLS: z.boolean().default(false).exactOptional(),
})

export type RemoteConnectionUpdateRequest = z.infer<typeof RemoteConnectionUpdateRequestSchema>

export const ReplicationSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().exactOptional(),
  orgID: z.string(),
  remoteID: z.string(),
  localBucketID: z.string(),
  remoteBucketID: z.string().exactOptional(),
  remoteBucketName: z.string().exactOptional(),
  maxQueueSizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  currentQueueSizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  remainingBytesToBeSynced: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  latestResponseCode: z.int().exactOptional(),
  latestErrorMessage: z.string().exactOptional(),
  dropNonRetryableData: z.boolean().exactOptional(),
})

export type Replication = z.infer<typeof ReplicationSchema>

export const ReplicationsSchema = z.object({
  replications: z.array(ReplicationSchema).exactOptional(),
})

export type Replications = z.infer<typeof ReplicationsSchema>

export const ReplicationCreationRequestSchema = z.object({
  name: z.string(),
  description: z.string().exactOptional(),
  orgID: z.string(),
  remoteID: z.string(),
  localBucketID: z.string(),
  remoteBucketID: z.string().exactOptional(),
  remoteBucketName: z.string().exactOptional(),
  maxQueueSizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(33554430n))
    .default(67108860n),
  dropNonRetryableData: z.boolean().default(false).exactOptional(),
  maxAgeSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .default(604800n),
})

export type ReplicationCreationRequest = z.infer<typeof ReplicationCreationRequestSchema>

export const ReplicationUpdateRequestSchema = z.object({
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  remoteID: z.string().exactOptional(),
  remoteBucketID: z.string().exactOptional(),
  remoteBucketName: z.string().exactOptional(),
  maxQueueSizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(33554430n))
    .exactOptional(),
  dropNonRetryableData: z.boolean().exactOptional(),
  maxAgeSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .exactOptional(),
})

export type ReplicationUpdateRequest = z.infer<typeof ReplicationUpdateRequestSchema>

export const TaskSchema = z.object({
  id: z.string().meta({ readOnly: true }),
  orgID: z
    .string()
    .meta({
      description:
        'An [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) ID.\nSpecifies the organization that owns the task.\n',
    }),
  org: z
    .string()
    .meta({
      description:
        'An [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) name.\nSpecifies the organization that owns the task.\n',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the task.' }),
  ownerID: z
    .string()
    .meta({
      description:
        'A [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) ID.\nSpecifies the owner of the task.\n\nTo find a user ID, you can use the\n[`GET /api/v2/users` endpoint](#operation/GetUsers) to\nlist users.\n',
    })
    .exactOptional(),
  description: z.string().meta({ description: 'A description of the task.' }).exactOptional(),
  status: TaskStatusTypeSchema.exactOptional(),
  labels: LabelsSchema.exactOptional(),
  authorizationID: z
    .string()
    .meta({
      description:
        'An authorization ID.\nSpecifies the authorization used when the task communicates with the query engine.\n\nTo find an authorization ID, use the\n[`GET /api/v2/authorizations` endpoint](#operation/GetAuthorizations) to\nlist authorizations.\n',
    })
    .exactOptional(),
  flux: z.string().meta({ description: 'The Flux script that the task executes.' }),
  every: z.iso
    .duration()
    .meta({
      description:
        'The interval ([duration literal](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) at which the task runs. `every` also determines when the task first runs, depending on the specified time.',
    })
    .exactOptional(),
  cron: z
    .string()
    .meta({
      description:
        'A [Cron expression](https://en.wikipedia.org/wiki/Cron#Overview) that defines the schedule on which the task runs. InfluxDB uses the system time when evaluating Cron expressions.',
    })
    .exactOptional(),
  offset: z.iso
    .duration()
    .meta({
      description:
        'A [duration](https://docs.influxdata.com/flux/v0.x/spec/lexical-elements/#duration-literals) to delay execution of the task after the scheduled time has elapsed. `0` removes the offset.',
    })
    .exactOptional(),
  latestCompleted: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      readOnly: true,
    })
    .exactOptional(),
  lastRunStatus: z.enum(['failed', 'success', 'canceled']).meta({ readOnly: true }).exactOptional(),
  lastRunError: z.string().meta({ readOnly: true }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  links: z
    .object({
      self: LinkSchema.exactOptional(),
      owners: LinkSchema.exactOptional(),
      members: LinkSchema.exactOptional(),
      runs: LinkSchema.exactOptional(),
      logs: LinkSchema.exactOptional(),
      labels: LinkSchema.exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
})

export type Task = z.infer<typeof TaskSchema>

export const TasksSchema = z.object({
  links: LinksSchema.meta({ readOnly: true }).exactOptional(),
  tasks: z.array(TaskSchema).exactOptional(),
})

export type Tasks = z.infer<typeof TasksSchema>

export const TaskCreateRequestSchema = z.object({
  orgID: z
    .string()
    .meta({ description: 'The ID of the organization that owns this Task.' })
    .exactOptional(),
  org: z
    .string()
    .meta({ description: 'The name of the organization that owns this Task.' })
    .exactOptional(),
  status: TaskStatusTypeSchema.exactOptional(),
  flux: z.string().meta({ description: 'The Flux script to run for this task.' }),
  description: z
    .string()
    .meta({ description: 'An optional description of the task.' })
    .exactOptional(),
})

export type TaskCreateRequest = z.infer<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = z.object({
  status: TaskStatusTypeSchema.exactOptional(),
  flux: z.string().meta({ description: 'The Flux script that the task runs.' }).exactOptional(),
  name: z
    .string()
    .meta({ description: "Update the 'name' option in the flux script." })
    .exactOptional(),
  every: z
    .string()
    .meta({ description: "Update the 'every' option in the flux script." })
    .exactOptional(),
  cron: z
    .string()
    .meta({ description: "Update the 'cron' option in the flux script." })
    .exactOptional(),
  offset: z
    .string()
    .meta({ description: "Update the 'offset' option in the flux script." })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Update the description of the task.' })
    .exactOptional(),
})

export type TaskUpdateRequest = z.infer<typeof TaskUpdateRequestSchema>

export const TraceSpanParamsSchema = z.string()
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(20)
export const DescendingParamsSchema = z.stringbool().default(false)
export const SortByParamsSchema = z.string()
export const AfterParamsSchema = z.string()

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
      schema: z.object({
        code: z
          .literal('unauthorized')
          .meta({
            description: 'The HTTP status code description. Default is `unauthorized`.\n',
            readOnly: true,
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description: 'A human-readable message that may contain detail about the error.',
            readOnly: true,
          })
          .exactOptional(),
      }),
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
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const postSignoutHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getPingHandler = defineHandler({})

export const headPingHandler = defineHandler({})

export const getHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: RoutesSchema,
})

export const getDbrpsHandler = defineHandler({
  query: z.object({
    orgID: z.string().exactOptional(),
    org: z.string().exactOptional(),
    id: z.string().exactOptional(),
    bucketID: z.string().exactOptional(),
    default: z.stringbool().exactOptional(),
    db: z.string().exactOptional(),
    rp: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: DBRPsSchema,
})

export const postDbrpsHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: DBRPCreateSchema,
  response: DBRPSchema,
})

export const getDbrpsDbrpIDHandler = defineHandler({
  param: z.object({ dbrpID: z.string() }),
  query: z.object({ orgID: z.string().exactOptional(), org: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: DBRPGetSchema,
})

export const deleteDbrpsDbrpIDHandler = defineHandler({
  param: z.object({ dbrpID: z.string() }),
  query: z.object({ orgID: z.string().exactOptional(), org: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchDbrpsDbrpIDHandler = defineHandler({
  param: z.object({ dbrpID: z.string() }),
  query: z.object({ orgID: z.string().exactOptional(), org: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: DBRPUpdateSchema,
  response: DBRPGetSchema,
})

export const getTelegrafPluginsHandler = defineHandler({
  query: z.object({ type: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: TelegrafPluginsSchema,
})

export const getTelegrafsHandler = defineHandler({
  query: z.object({ orgID: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: TelegrafsSchema,
})

export const postTelegrafsHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: TelegrafPluginRequestSchema,
  response: TelegrafSchema,
})

export const getTelegrafsTelegrafIDHandler = defineHandler({
  param: z.object({ telegrafID: z.string() }),
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    accept: z
      .enum(['application/toml', 'application/json', 'application/octet-stream'])
      .default('application/toml')
      .exactOptional(),
  }),
  response: TelegrafSchema,
})

export const putTelegrafsTelegrafIDHandler = defineHandler({
  param: z.object({ telegrafID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: TelegrafPluginRequestSchema,
  response: TelegrafSchema,
})

export const deleteTelegrafsTelegrafIDHandler = defineHandler({
  param: z.object({ telegrafID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getTelegrafsTelegrafIDLabelsHandler = defineHandler({
  param: z.object({ telegrafID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postTelegrafsTelegrafIDLabelsHandler = defineHandler({
  param: z.object({ telegrafID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteTelegrafsTelegrafIDLabelsLabelIDHandler = defineHandler({
  param: z.object({ telegrafID: z.string(), labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getTelegrafsTelegrafIDMembersHandler = defineHandler({
  param: z.object({ telegrafID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceMembersSchema,
})

export const postTelegrafsTelegrafIDMembersHandler = defineHandler({
  param: z.object({ telegrafID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteTelegrafsTelegrafIDMembersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), telegrafID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getTelegrafsTelegrafIDOwnersHandler = defineHandler({
  param: z.object({ telegrafID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceOwnersSchema,
})

export const postTelegrafsTelegrafIDOwnersHandler = defineHandler({
  param: z.object({ telegrafID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteTelegrafsTelegrafIDOwnersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), telegrafID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getVariablesVariableIDLabelsHandler = defineHandler({
  param: z.object({ variableID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postVariablesVariableIDLabelsHandler = defineHandler({
  param: z.object({ variableID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteVariablesVariableIDLabelsLabelIDHandler = defineHandler({
  param: z.object({ variableID: z.string(), labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getVariablesHandler = defineHandler({
  query: z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: VariablesSchema,
})

export const postVariablesHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: VariableSchema,
  response: VariableSchema,
})

export const getVariablesVariableIDHandler = defineHandler({
  param: z.object({ variableID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: VariableSchema,
})

export const putVariablesVariableIDHandler = defineHandler({
  param: z.object({ variableID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: VariableSchema,
  response: VariableSchema,
})

export const deleteVariablesVariableIDHandler = defineHandler({
  param: z.object({ variableID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchVariablesVariableIDHandler = defineHandler({
  param: z.object({ variableID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: VariableSchema,
  response: VariableSchema,
})

export const postWriteHandler = defineHandler({
  query: z.object({
    org: z.string().meta({ description: 'The organization name or ID.' }),
    orgID: z.string().exactOptional(),
    bucket: z.string().meta({ description: 'The bucket name or ID.' }),
    precision: WritePrecisionSchema.exactOptional(),
  }),
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'content-encoding': z
      .enum(['gzip', 'identity'])
      .default('identity')
      .meta({
        description:
          'Content coding.\nUse `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
      })
      .exactOptional(),
    'content-type': z
      .enum(['text/plain', 'text/plain; charset=utf-8'])
      .default('text/plain; charset=utf-8')
      .meta({
        description:
          '`text/plain` is the content type for line protocol. `UTF-8` is the default character set.\n',
      })
      .exactOptional(),
    'content-length': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The length in decimal number of octets.' })
      .exactOptional(),
    accept: z
      .literal('application/json')
      .default('application/json')
      .meta({ description: 'Error content type.' })
      .exactOptional(),
  }),
})

export const postDeleteHandler = defineHandler({
  query: z.object({
    org: z.string().meta({ description: 'The organization name or ID.' }).exactOptional(),
    bucket: z.string().meta({ description: 'The bucket name or ID.' }).exactOptional(),
    orgID: z.string().meta({ description: 'The organization ID.' }).exactOptional(),
    bucketID: z.string().meta({ description: 'The bucket ID.' }).exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: DeletePredicateRequestSchema,
})

export const getLabelsHandler = defineHandler({
  query: z.object({ orgID: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postLabelsHandler = defineHandler({
  json: LabelCreateRequestSchema,
  response: LabelResponseSchema,
})

export const getLabelsLabelIDHandler = defineHandler({
  param: z.object({ labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelResponseSchema,
})

export const deleteLabelsLabelIDHandler = defineHandler({
  param: z.object({ labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchLabelsLabelIDHandler = defineHandler({
  param: z.object({ labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelUpdateSchema,
  response: LabelResponseSchema,
})

export const getDashboardsDashboardIDHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  query: z.object({ include: z.literal('properties').exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: z.xor([DashboardSchema, DashboardWithViewPropertiesSchema]),
})

export const deleteDashboardsDashboardIDHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchDashboardsDashboardIDHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'optional, when provided will replace the name' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'optional, when provided will replace the description' })
      .exactOptional(),
    cells: CellWithViewPropertiesSchema.meta({
      description:
        'optional, when provided will replace all existing cells with the cells provided',
    }).exactOptional(),
  }),
  response: DashboardSchema,
})

export const putDashboardsDashboardIDCellsHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: CellsSchema,
  response: DashboardSchema,
})

export const postDashboardsDashboardIDCellsHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: CreateCellSchema,
  response: CellSchema,
})

export const deleteDashboardsDashboardIDCellsCellIDHandler = defineHandler({
  param: z.object({ dashboardID: z.string(), cellID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchDashboardsDashboardIDCellsCellIDHandler = defineHandler({
  param: z.object({ dashboardID: z.string(), cellID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: CellUpdateSchema,
  response: CellSchema,
})

export const getDashboardsDashboardIDCellsCellIDViewHandler = defineHandler({
  param: z.object({ dashboardID: z.string(), cellID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ViewSchema,
})

export const patchDashboardsDashboardIDCellsCellIDViewHandler = defineHandler({
  param: z.object({ dashboardID: z.string(), cellID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: ViewSchema,
  response: ViewSchema,
})

export const getDashboardsDashboardIDLabelsHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postDashboardsDashboardIDLabelsHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteDashboardsDashboardIDLabelsLabelIDHandler = defineHandler({
  param: z.object({ dashboardID: z.string(), labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDashboardsDashboardIDMembersHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceMembersSchema,
})

export const postDashboardsDashboardIDMembersHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteDashboardsDashboardIDMembersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDashboardsDashboardIDOwnersHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceOwnersSchema,
})

export const postDashboardsDashboardIDOwnersHandler = defineHandler({
  param: z.object({ dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteDashboardsDashboardIDOwnersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), dashboardID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDashboardsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    descending: z.stringbool().default(false).exactOptional(),
    owner: z.string().exactOptional(),
    sortBy: z.enum(['ID', 'CreatedAt', 'UpdatedAt']).exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    orgID: z.string().exactOptional(),
    org: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: DashboardsSchema,
})

export const postDashboardsHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: CreateDashboardRequestSchema,
  response: z.xor([DashboardSchema, DashboardWithViewPropertiesSchema]),
})

export const postQueryAstHandler = defineHandler({
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'content-type': z.literal('application/json').exactOptional(),
  }),
  json: LanguageRequestSchema,
  response: ASTResponseSchema,
})

export const getQuerySuggestionsHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: FluxSuggestionsSchema,
})

export const getQuerySuggestionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: FluxSuggestionSchema,
})

export const postQueryAnalyzeHandler = defineHandler({
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'content-type': z.literal('application/json').exactOptional(),
  }),
  json: QuerySchema,
  response: AnalyzeQueryResponseSchema,
})

export const postQueryHandler = defineHandler({
  query: z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }),
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'accept-encoding': z
      .enum(['gzip', 'identity'])
      .default('identity')
      .meta({
        description:
          'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
      })
      .exactOptional(),
    'content-type': z.enum(['application/json', 'application/vnd.flux']).exactOptional(),
  }),
  json: QuerySchema,
})

export const getBucketsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    after: z.string().exactOptional(),
    org: z.string().exactOptional(),
    orgID: z.string().exactOptional(),
    name: z.string().exactOptional(),
    id: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: BucketsSchema,
})

export const postBucketsHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: PostBucketRequestSchema,
  response: BucketSchema,
})

export const getBucketsBucketIDHandler = defineHandler({
  param: z.object({ bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: BucketSchema,
})

export const deleteBucketsBucketIDHandler = defineHandler({
  param: z.object({ bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchBucketsBucketIDHandler = defineHandler({
  param: z.object({ bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: PatchBucketRequestSchema,
  response: BucketSchema,
})

export const getBucketsBucketIDLabelsHandler = defineHandler({
  param: z.object({ bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postBucketsBucketIDLabelsHandler = defineHandler({
  param: z.object({ bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteBucketsBucketIDLabelsLabelIDHandler = defineHandler({
  param: z.object({ bucketID: z.string(), labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getBucketsBucketIDMembersHandler = defineHandler({
  param: z.object({ bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceMembersSchema,
})

export const postBucketsBucketIDMembersHandler = defineHandler({
  param: z.object({ bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteBucketsBucketIDMembersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getBucketsBucketIDOwnersHandler = defineHandler({
  param: z.object({ bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceOwnersSchema,
})

export const postBucketsBucketIDOwnersHandler = defineHandler({
  param: z.object({ bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteBucketsBucketIDOwnersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), bucketID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getOrgsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    descending: z.stringbool().default(false).exactOptional(),
    org: z.string().exactOptional(),
    orgID: z.string().exactOptional(),
    userID: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: OrganizationsSchema,
})

export const postOrgsHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: PostOrganizationRequestSchema,
  response: OrganizationSchema,
})

export const getOrgsOrgIDHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: OrganizationSchema,
})

export const deleteOrgsOrgIDHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchOrgsOrgIDHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: PatchOrganizationRequestSchema,
  response: OrganizationSchema,
})

export const getOrgsOrgIDSecretsHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: SecretKeysResponseSchema,
})

export const patchOrgsOrgIDSecretsHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: SecretsSchema,
})

export const getOrgsOrgIDMembersHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceMembersSchema,
})

export const postOrgsOrgIDMembersHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteOrgsOrgIDMembersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getOrgsOrgIDOwnersHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceOwnersSchema,
})

export const postOrgsOrgIDOwnersHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteOrgsOrgIDOwnersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const postOrgsOrgIDSecretsDeleteHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: SecretKeysSchema,
})

export const deleteOrgsOrgIDSecretsSecretIDHandler = defineHandler({
  param: z.object({ orgID: z.string(), secretID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getResourcesHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: z.array(z.string()),
})

export const getStacksHandler = defineHandler({
  query: z.object({
    orgID: z.string(),
    name: z.string().exactOptional(),
    stackID: z.string().exactOptional(),
  }),
  response: z.object({ stacks: z.array(StackSchema).exactOptional() }),
})

export const postStacksHandler = defineHandler({
  json: z.object({
    orgID: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    urls: z.array(z.string()).exactOptional(),
  }),
  response: StackSchema,
})

export const getStacksStackIdHandler = defineHandler({
  param: z.object({ stack_id: z.string() }),
  response: StackSchema,
})

export const deleteStacksStackIdHandler = defineHandler({
  param: z.object({ stack_id: z.string() }),
  query: z.object({ orgID: z.string() }),
})

export const patchStacksStackIdHandler = defineHandler({
  param: z.object({ stack_id: z.string() }),
  json: z.object({
    name: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    templateURLs: z.array(z.string()).nullable().exactOptional(),
    additionalResources: z
      .array(
        z.object({
          resourceID: z.string(),
          kind: z.string(),
          templateMetaName: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
  response: StackSchema,
})

export const postStacksStackIdUninstallHandler = defineHandler({
  param: z.object({ stack_id: z.string() }),
  response: StackSchema,
})

export const postTemplatesApplyHandler = defineHandler({
  json: TemplateApplySchema,
  response: TemplateSummarySchema,
})

export const postTemplatesExportHandler = defineHandler({
  json: z.xor([TemplateExportByIDSchema, TemplateExportByNameSchema]),
  response: TemplateSchema,
})

export const getTasksTaskIDRunsHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  query: z.object({
    after: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    afterTime: z.iso.datetime({ offset: true }).exactOptional(),
    beforeTime: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: RunsSchema,
})

export const postTasksTaskIDRunsHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: RunManuallySchema,
  response: RunSchema,
})

export const getTasksTaskIDRunsRunIDHandler = defineHandler({
  param: z.object({ taskID: z.string(), runID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: RunSchema,
})

export const deleteTasksTaskIDRunsRunIDHandler = defineHandler({
  param: z.object({ taskID: z.string(), runID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const postTasksTaskIDRunsRunIDRetryHandler = defineHandler({
  param: z.object({ taskID: z.string(), runID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: RunSchema,
})

export const getTasksTaskIDLogsHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LogsSchema,
})

export const getTasksTaskIDRunsRunIDLogsHandler = defineHandler({
  param: z.object({ taskID: z.string(), runID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LogsSchema,
})

export const getTasksTaskIDLabelsHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postTasksTaskIDLabelsHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteTasksTaskIDLabelsLabelIDHandler = defineHandler({
  param: z.object({ taskID: z.string(), labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getTasksTaskIDMembersHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceMembersSchema,
})

export const postTasksTaskIDMembersHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteTasksTaskIDMembersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getTasksTaskIDOwnersHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceOwnersSchema,
})

export const postTasksTaskIDOwnersHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteTasksTaskIDOwnersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getTasksHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    after: z.string().exactOptional(),
    user: z.string().exactOptional(),
    org: z.string().exactOptional(),
    orgID: z.string().exactOptional(),
    status: z.enum(['active', 'inactive']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    type: z.enum(['basic', 'system']).exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: TasksSchema,
})

export const postTasksHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: TaskCreateRequestSchema,
  response: TaskSchema,
})

export const getTasksTaskIDHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: TaskSchema,
})

export const deleteTasksTaskIDHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchTasksTaskIDHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: TaskUpdateRequestSchema,
  response: TaskSchema,
})

export const getFlagsHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: FlagsSchema,
})

export const getMeHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: UserResponseSchema,
})

export const putMePasswordHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  cookie: z.object({ 'influxdb-oss-session': z.string() }),
  json: PasswordResetBodySchema,
})

export const putUsersUserIDPasswordHandler = defineHandler({
  param: z.object({ userID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: PasswordResetBodySchema,
})

export const postUsersUserIDPasswordHandler = defineHandler({
  param: z.object({ userID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: PasswordResetBodySchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    after: z.string().exactOptional(),
    name: z.string().exactOptional(),
    id: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: UsersSchema,
})

export const postUsersHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: UserSchema,
  response: UserResponseSchema,
})

export const getUsersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: UserResponseSchema,
})

export const deleteUsersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchUsersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: UserSchema,
  response: UserResponseSchema,
})

export const getChecksHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    orgID: z.string(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ChecksSchema,
})

export const postChecksHandler = defineHandler({ json: PostCheckSchema, response: CheckSchema })

export const getChecksCheckIDHandler = defineHandler({
  param: z.object({ checkID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: CheckSchema,
})

export const putChecksCheckIDHandler = defineHandler({
  param: z.object({ checkID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: CheckSchema,
  response: CheckSchema,
})

export const deleteChecksCheckIDHandler = defineHandler({
  param: z.object({ checkID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchChecksCheckIDHandler = defineHandler({
  param: z.object({ checkID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: CheckPatchSchema,
  response: CheckSchema,
})

export const getChecksCheckIDLabelsHandler = defineHandler({
  param: z.object({ checkID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postChecksCheckIDLabelsHandler = defineHandler({
  param: z.object({ checkID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteChecksCheckIDLabelsLabelIDHandler = defineHandler({
  param: z.object({ checkID: z.string(), labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getChecksCheckIDQueryHandler = defineHandler({
  param: z.object({ checkID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: FluxResponseSchema,
})

export const getNotificationRulesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    orgID: z.string(),
    checkID: z.string().exactOptional(),
    tag: z
      .string()
      .regex(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)
      .meta({ examples: ['env:prod'] })
      .exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: NotificationRulesSchema,
})

export const postNotificationRulesHandler = defineHandler({
  json: PostNotificationRuleSchema,
  response: NotificationRuleSchema,
})

export const getNotificationRulesRuleIDHandler = defineHandler({
  param: z.object({ ruleID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: NotificationRuleSchema,
})

export const putNotificationRulesRuleIDHandler = defineHandler({
  param: z.object({ ruleID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: NotificationRuleSchema,
  response: NotificationRuleSchema,
})

export const deleteNotificationRulesRuleIDHandler = defineHandler({
  param: z.object({ ruleID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchNotificationRulesRuleIDHandler = defineHandler({
  param: z.object({ ruleID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: NotificationRuleUpdateSchema,
  response: NotificationRuleSchema,
})

export const getNotificationRulesRuleIDLabelsHandler = defineHandler({
  param: z.object({ ruleID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postNotificationRulesRuleIDLabelsHandler = defineHandler({
  param: z.object({ ruleID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteNotificationRulesRuleIDLabelsLabelIDHandler = defineHandler({
  param: z.object({ ruleID: z.string(), labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getNotificationRulesRuleIDQueryHandler = defineHandler({
  param: z.object({ ruleID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: FluxResponseSchema,
})

export const getNotificationEndpointsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    orgID: z.string(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: NotificationEndpointsSchema,
})

export const postNotificationEndpointsHandler = defineHandler({
  json: PostNotificationEndpointSchema,
  response: NotificationEndpointSchema,
})

export const getNotificationEndpointsEndpointIDHandler = defineHandler({
  param: z.object({ endpointID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: NotificationEndpointSchema,
})

export const putNotificationEndpointsEndpointIDHandler = defineHandler({
  param: z.object({ endpointID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: NotificationEndpointSchema,
  response: NotificationEndpointSchema,
})

export const deleteNotificationEndpointsEndpointIDHandler = defineHandler({
  param: z.object({ endpointID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchNotificationEndpointsEndpointIDHandler = defineHandler({
  param: z.object({ endpointID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: NotificationEndpointUpdateSchema,
  response: NotificationEndpointSchema,
})

export const getNotificationEndpointsEndpointIDLabelsHandler = defineHandler({
  param: z.object({ endpointID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postNotificationEndpointsEndpointIDLabelsHandler = defineHandler({
  param: z.object({ endpointID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteNotificationEndpointsEndpointIDLabelsLabelIDHandler = defineHandler({
  param: z.object({ endpointID: z.string(), labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getAuthorizationsHandler = defineHandler({
  query: z.object({
    userID: z.string().exactOptional(),
    user: z.string().exactOptional(),
    orgID: z.string().exactOptional(),
    org: z.string().exactOptional(),
    token: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: AuthorizationsSchema,
})

export const postAuthorizationsHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AuthorizationPostRequestSchema,
  response: AuthorizationSchema,
})

export const getAuthorizationsAuthIDHandler = defineHandler({
  param: z.object({ authID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: AuthorizationSchema,
})

export const deleteAuthorizationsAuthIDHandler = defineHandler({
  param: z.object({ authID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchAuthorizationsAuthIDHandler = defineHandler({
  param: z.object({ authID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AuthorizationUpdateRequestSchema,
  response: AuthorizationSchema,
})

export const getDebugPprofAllHandler = defineHandler({
  query: z.object({
    cpu: z.iso
      .duration()
      .meta({
        externalDocs: {
          description: 'InfluxDB duration',
          url: 'https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration',
        },
      })
      .exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDebugPprofAllocsHandler = defineHandler({
  query: z.object({
    debug: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .exactOptional(),
    seconds: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDebugPprofBlockHandler = defineHandler({
  query: z.object({
    debug: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .exactOptional(),
    seconds: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDebugPprofCmdlineHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDebugPprofGoroutineHandler = defineHandler({
  query: z.object({
    debug: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .exactOptional(),
    seconds: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDebugPprofHeapHandler = defineHandler({
  query: z.object({
    debug: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .exactOptional(),
    seconds: z.string().exactOptional(),
    gc: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDebugPprofMutexHandler = defineHandler({
  query: z.object({
    debug: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .exactOptional(),
    seconds: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDebugPprofProfileHandler = defineHandler({
  query: z.object({ seconds: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDebugPprofThreadcreateHandler = defineHandler({
  query: z.object({
    debug: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .exactOptional(),
    seconds: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDebugPprofTraceHandler = defineHandler({
  query: z.object({ seconds: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getHealthHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: HealthCheckSchema,
})

export const getMetricsHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getReadyHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ReadySchema,
})

export const getSetupHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: IsOnboardingSchema,
})

export const postSetupHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: OnboardingRequestSchema,
  response: OnboardingResponseSchema,
})

export const getSourcesHandler = defineHandler({
  query: z.object({ org: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: SourcesSchema,
})

export const postSourcesHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: SourceSchema,
  response: SourceSchema,
})

export const getSourcesSourceIDHandler = defineHandler({
  param: z.object({ sourceID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: SourceSchema,
})

export const deleteSourcesSourceIDHandler = defineHandler({
  param: z.object({ sourceID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchSourcesSourceIDHandler = defineHandler({
  param: z.object({ sourceID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: SourceSchema,
  response: SourceSchema,
})

export const getSourcesSourceIDHealthHandler = defineHandler({
  param: z.object({ sourceID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: HealthCheckSchema,
})

export const getSourcesSourceIDBucketsHandler = defineHandler({
  param: z.object({ sourceID: z.string() }),
  query: z.object({ org: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: BucketsSchema,
})

export const getScrapersHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    orgID: z.string().exactOptional(),
    org: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ScraperTargetResponsesSchema,
})

export const postScrapersHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: ScraperTargetRequestSchema,
  response: ScraperTargetResponseSchema,
})

export const getScrapersScraperTargetIDHandler = defineHandler({
  param: z.object({ scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ScraperTargetResponseSchema,
})

export const deleteScrapersScraperTargetIDHandler = defineHandler({
  param: z.object({ scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchScrapersScraperTargetIDHandler = defineHandler({
  param: z.object({ scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: ScraperTargetRequestSchema,
  response: ScraperTargetResponseSchema,
})

export const getScrapersScraperTargetIDLabelsHandler = defineHandler({
  param: z.object({ scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postScrapersScraperTargetIDLabelsHandler = defineHandler({
  param: z.object({ scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteScrapersScraperTargetIDLabelsLabelIDHandler = defineHandler({
  param: z.object({ scraperTargetID: z.string(), labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getScrapersScraperTargetIDMembersHandler = defineHandler({
  param: z.object({ scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceMembersSchema,
})

export const postScrapersScraperTargetIDMembersHandler = defineHandler({
  param: z.object({ scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceMemberSchema,
})

export const deleteScrapersScraperTargetIDMembersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getScrapersScraperTargetIDOwnersHandler = defineHandler({
  param: z.object({ scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ResourceOwnersSchema,
})

export const postScrapersScraperTargetIDOwnersHandler = defineHandler({
  param: z.object({ scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: AddResourceMemberRequestBodySchema,
  response: ResourceOwnerSchema,
})

export const deleteScrapersScraperTargetIDOwnersUserIDHandler = defineHandler({
  param: z.object({ userID: z.string(), scraperTargetID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getBackupKvHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getBackupMetadataHandler = defineHandler({
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'accept-encoding': z
      .enum(['gzip', 'identity'])
      .default('identity')
      .meta({
        description:
          'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
      })
      .exactOptional(),
  }),
})

export const getBackupShardsShardIDHandler = defineHandler({
  param: z.object({ shardID: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ since: z.iso.datetime({ offset: true }).exactOptional() }),
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'accept-encoding': z
      .enum(['gzip', 'identity'])
      .default('identity')
      .meta({
        description:
          'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
      })
      .exactOptional(),
    'gzip-compression-level': z.enum(['none', 'default', 'speedy', 'full']).exactOptional(),
  }),
})

export const postRestoreKvHandler = defineHandler({
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'content-encoding': z
      .enum(['gzip', 'identity'])
      .default('identity')
      .meta({
        description:
          'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
      })
      .exactOptional(),
    'content-type': z
      .literal('application/octet-stream')
      .default('application/octet-stream')
      .exactOptional(),
  }),
  response: z.object({
    token: z
      .string()
      .meta({
        description:
          'token is the root token for the instance after restore (this is overwritten during the restore)',
      })
      .exactOptional(),
  }),
})

export const postRestoreSqlHandler = defineHandler({
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'content-encoding': z
      .enum(['gzip', 'identity'])
      .default('identity')
      .meta({
        description:
          'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
      })
      .exactOptional(),
    'content-type': z
      .literal('application/octet-stream')
      .default('application/octet-stream')
      .exactOptional(),
  }),
})

export const postRestoreBucketBucketIDHandler = defineHandler({
  param: z.object({ bucketID: z.string() }),
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'content-type': z
      .literal('application/octet-stream')
      .default('application/octet-stream')
      .exactOptional(),
  }),
  response: z.string(),
})

export const postRestoreBucketMetadataHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: BucketMetadataManifestSchema,
  response: RestoredBucketMappingsSchema,
})

export const postRestoreShardsShardIDHandler = defineHandler({
  param: z.object({ shardID: z.string() }),
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'content-encoding': z
      .enum(['gzip', 'identity'])
      .default('identity')
      .meta({
        description:
          'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
      })
      .exactOptional(),
    'content-type': z
      .literal('application/octet-stream')
      .default('application/octet-stream')
      .exactOptional(),
  }),
})

export const getConfigHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ConfigSchema,
})

export const getRemotesHandler = defineHandler({
  query: z.object({
    orgID: z.string(),
    name: z.string().exactOptional(),
    remoteURL: z.url().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: RemoteConnectionsSchema,
})

export const postRemotesHandler = defineHandler({
  json: RemoteConnectionCreationRequestSchema,
  response: RemoteConnectionSchema,
})

export const getRemotesRemoteIDHandler = defineHandler({
  param: z.object({ remoteID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: RemoteConnectionSchema,
})

export const deleteRemotesRemoteIDHandler = defineHandler({
  param: z.object({ remoteID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchRemotesRemoteIDHandler = defineHandler({
  param: z.object({ remoteID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: RemoteConnectionUpdateRequestSchema,
  response: RemoteConnectionSchema,
})

export const getReplicationsHandler = defineHandler({
  query: z.object({
    orgID: z.string(),
    name: z.string().exactOptional(),
    remoteID: z.string().exactOptional(),
    localBucketID: z.string().exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ReplicationsSchema,
})

export const postReplicationsHandler = defineHandler({
  query: z.object({ validate: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: ReplicationCreationRequestSchema,
  response: ReplicationSchema,
})

export const getReplicationsReplicationIDHandler = defineHandler({
  param: z.object({ replicationID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ReplicationSchema,
})

export const deleteReplicationsReplicationIDHandler = defineHandler({
  param: z.object({ replicationID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchReplicationsReplicationIDHandler = defineHandler({
  param: z.object({ replicationID: z.string() }),
  query: z.object({ validate: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: ReplicationUpdateRequestSchema,
  response: ReplicationSchema,
})

export const postReplicationsReplicationIDValidateHandler = defineHandler({
  param: z.object({ replicationID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})
