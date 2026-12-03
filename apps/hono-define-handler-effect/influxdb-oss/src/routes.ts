import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const LanguageRequestSchema = Schema.Struct({
  query: Schema.String.annotate({ description: 'The Flux query script to be analyzed.\n' }),
}).annotate({ description: 'Flux query to be analyzed.' })

export type LanguageRequest = Schema.Schema.Type<typeof LanguageRequestSchema>

export const NodeTypeSchema = Schema.String.annotate({ description: 'Type of AST node' })

export type NodeType = Schema.Schema.Type<typeof NodeTypeSchema>

export const IdentifierSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: 'A valid Flux identifier' })

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const PackageClauseSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  name: Schema.optionalKey(IdentifierSchema),
}).annotate({ description: 'Defines a package identifier' })

export type PackageClause = Schema.Schema.Type<typeof PackageClauseSchema>

export const StringLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Expressions begin and end with double quote marks' })

export type StringLiteral = Schema.Schema.Type<typeof StringLiteralSchema>

export const ImportDeclarationSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  as: Schema.optionalKey(IdentifierSchema),
  path: Schema.optionalKey(StringLiteralSchema),
}).annotate({ description: 'Declares a package import' })

export type ImportDeclaration = Schema.Schema.Type<typeof ImportDeclarationSchema>

export const BadStatementSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'Raw source text' })),
}).annotate({
  description: 'A placeholder for statements for which no correct statement nodes can be created',
})

export type BadStatement = Schema.Schema.Type<typeof BadStatementSchema>

export const PropertyKeySchema = Schema.Union([IdentifierSchema, StringLiteralSchema])

export type PropertyKey = Schema.Schema.Type<typeof PropertyKeySchema>

export const BooleanLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Represents boolean values' })

export type BooleanLiteral = Schema.Schema.Type<typeof BooleanLiteralSchema>

export const DateTimeLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  description:
    'Represents an instant in time with nanosecond precision in [RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp).',
})

export type DateTimeLiteral = Schema.Schema.Type<typeof DateTimeLiteralSchema>

export const DurationSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  magnitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  unit: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'A pair consisting of length of time and the unit of time measured. It is the atomic unit from which all duration literals are composed.',
})

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const DurationLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  values: Schema.optionalKey(
    Schema.Array(DurationSchema).annotate({ description: 'Duration values' }),
  ),
}).annotate({
  description:
    "Represents the elapsed time between two instants as an int64 nanosecond count with syntax of golang's time.Duration",
})

export type DurationLiteral = Schema.Schema.Type<typeof DurationLiteralSchema>

export const FloatLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.Number),
}).annotate({
  description:
    'Represents floating point numbers according to the double representations defined by the IEEE-754-1985',
})

export type FloatLiteral = Schema.Schema.Type<typeof FloatLiteralSchema>

export const IntegerLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Represents integer numbers' })

export type IntegerLiteral = Schema.Schema.Type<typeof IntegerLiteralSchema>

export const PipeLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
}).annotate({
  description:
    'Represents a specialized literal value, indicating the left hand value of a pipe expression',
})

export type PipeLiteral = Schema.Schema.Type<typeof PipeLiteralSchema>

export const RegexpLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Expressions begin and end with `/` and are regular expressions with syntax accepted by RE2',
})

export type RegexpLiteral = Schema.Schema.Type<typeof RegexpLiteralSchema>

export const UnsignedIntegerLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Represents integer numbers' })

export type UnsignedIntegerLiteral = Schema.Schema.Type<typeof UnsignedIntegerLiteralSchema>

export const BuiltinStatementSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  id: Schema.optionalKey(IdentifierSchema),
}).annotate({ description: 'Declares a builtin identifier and its type' })

export type BuiltinStatement = Schema.Schema.Type<typeof BuiltinStatementSchema>

type StatementType =
  | Schema.Schema.Type<typeof BadStatementSchema>
  | Schema.Schema.Type<typeof VariableAssignmentSchema>
  | Schema.Schema.Type<typeof MemberAssignmentSchema>
  | Schema.Schema.Type<typeof ExpressionStatementSchema>
  | Schema.Schema.Type<typeof ReturnStatementSchema>
  | Schema.Schema.Type<typeof OptionStatementSchema>
  | Schema.Schema.Type<typeof BuiltinStatementSchema>
  | Schema.Schema.Type<typeof TestStatementSchema>

export const StatementSchema: Schema.Codec<StatementType, unknown> = Schema.Union([
  BadStatementSchema,
  Schema.suspend(() => VariableAssignmentSchema),
  Schema.suspend(() => MemberAssignmentSchema),
  Schema.suspend(() => ExpressionStatementSchema),
  Schema.suspend(() => ReturnStatementSchema),
  Schema.suspend(() => OptionStatementSchema),
  BuiltinStatementSchema,
  Schema.suspend(() => TestStatementSchema),
])

export type Statement = Schema.Schema.Type<typeof StatementSchema>

type VariableAssignmentType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  id?: Schema.Schema.Type<typeof IdentifierSchema>
  init?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const VariableAssignmentSchema: Schema.Codec<VariableAssignmentType, unknown> =
  Schema.Struct({
    type: Schema.optionalKey(NodeTypeSchema),
    id: Schema.optionalKey(IdentifierSchema),
    init: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  }).annotate({ description: 'Represents the declaration of a variable' })

export type VariableAssignment = Schema.Schema.Type<typeof VariableAssignmentSchema>

type ExpressionType =
  | Schema.Schema.Type<typeof ArrayExpressionSchema>
  | Schema.Schema.Type<typeof DictExpressionSchema>
  | Schema.Schema.Type<typeof FunctionExpressionSchema>
  | Schema.Schema.Type<typeof BinaryExpressionSchema>
  | Schema.Schema.Type<typeof CallExpressionSchema>
  | Schema.Schema.Type<typeof ConditionalExpressionSchema>
  | Schema.Schema.Type<typeof LogicalExpressionSchema>
  | Schema.Schema.Type<typeof MemberExpressionSchema>
  | Schema.Schema.Type<typeof IndexExpressionSchema>
  | Schema.Schema.Type<typeof ObjectExpressionSchema>
  | Schema.Schema.Type<typeof ParenExpressionSchema>
  | Schema.Schema.Type<typeof PipeExpressionSchema>
  | Schema.Schema.Type<typeof UnaryExpressionSchema>
  | Schema.Schema.Type<typeof BooleanLiteralSchema>
  | Schema.Schema.Type<typeof DateTimeLiteralSchema>
  | Schema.Schema.Type<typeof DurationLiteralSchema>
  | Schema.Schema.Type<typeof FloatLiteralSchema>
  | Schema.Schema.Type<typeof IntegerLiteralSchema>
  | Schema.Schema.Type<typeof PipeLiteralSchema>
  | Schema.Schema.Type<typeof RegexpLiteralSchema>
  | Schema.Schema.Type<typeof StringLiteralSchema>
  | Schema.Schema.Type<typeof UnsignedIntegerLiteralSchema>
  | Schema.Schema.Type<typeof IdentifierSchema>

export const ExpressionSchema: Schema.Codec<ExpressionType, unknown> = Schema.Union([
  Schema.suspend(() => ArrayExpressionSchema),
  Schema.suspend(() => DictExpressionSchema),
  Schema.suspend(() => FunctionExpressionSchema),
  Schema.suspend(() => BinaryExpressionSchema),
  Schema.suspend(() => CallExpressionSchema),
  Schema.suspend(() => ConditionalExpressionSchema),
  Schema.suspend(() => LogicalExpressionSchema),
  Schema.suspend(() => MemberExpressionSchema),
  Schema.suspend(() => IndexExpressionSchema),
  Schema.suspend(() => ObjectExpressionSchema),
  Schema.suspend(() => ParenExpressionSchema),
  Schema.suspend(() => PipeExpressionSchema),
  Schema.suspend(() => UnaryExpressionSchema),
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

export type Expression = Schema.Schema.Type<typeof ExpressionSchema>

type ArrayExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  elements?: readonly Schema.Schema.Type<typeof ExpressionSchema>[]
}

export const ArrayExpressionSchema: Schema.Codec<ArrayExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  elements: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ExpressionSchema)).annotate({
      description: 'Elements of the array',
    }),
  ),
}).annotate({ description: 'Used to create and directly specify the elements of an array object' })

export type ArrayExpression = Schema.Schema.Type<typeof ArrayExpressionSchema>

type DictExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  elements?: readonly Schema.Schema.Type<typeof DictItemSchema>[]
}

export const DictExpressionSchema: Schema.Codec<DictExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  elements: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => DictItemSchema)).annotate({
      description: 'Elements of the dictionary',
    }),
  ),
}).annotate({ description: 'Used to create and directly specify the elements of a dictionary' })

export type DictExpression = Schema.Schema.Type<typeof DictExpressionSchema>

type DictItemType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  key?: Schema.Schema.Type<typeof ExpressionSchema>
  val?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const DictItemSchema: Schema.Codec<DictItemType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  key: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  val: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
}).annotate({ description: 'A key-value pair in a dictionary.' })

export type DictItem = Schema.Schema.Type<typeof DictItemSchema>

type FunctionExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  params?: readonly Schema.Schema.Type<typeof PropertySchema>[]
  body?: Schema.Schema.Type<typeof NodeSchema>
}

export const FunctionExpressionSchema: Schema.Codec<FunctionExpressionType, unknown> =
  Schema.Struct({
    type: Schema.optionalKey(NodeTypeSchema),
    params: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => PropertySchema)).annotate({
        description: 'Function parameters',
      }),
    ),
    body: Schema.optionalKey(Schema.suspend(() => NodeSchema)),
  }).annotate({ description: 'Function expression' })

export type FunctionExpression = Schema.Schema.Type<typeof FunctionExpressionSchema>

type PropertyType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  key?: Schema.Schema.Type<typeof PropertyKeySchema>
  value?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const PropertySchema: Schema.Codec<PropertyType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  key: Schema.optionalKey(PropertyKeySchema),
  value: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
}).annotate({ description: 'The value associated with a key' })

export type Property = Schema.Schema.Type<typeof PropertySchema>

type NodeType2 =
  | Schema.Schema.Type<typeof ExpressionSchema>
  | Schema.Schema.Type<typeof BlockSchema>

export const NodeSchema: Schema.Codec<NodeType2, unknown> = Schema.Union([
  Schema.suspend(() => ExpressionSchema),
  Schema.suspend(() => BlockSchema),
])

export type Node = Schema.Schema.Type<typeof NodeSchema>

type BlockType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  body?: readonly Schema.Schema.Type<typeof StatementSchema>[]
}

export const BlockSchema: Schema.Codec<BlockType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  body: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => StatementSchema)).annotate({ description: 'Block body' }),
  ),
}).annotate({ description: 'A set of statements' })

export type Block = Schema.Schema.Type<typeof BlockSchema>

type BinaryExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  operator?: string
  left?: Schema.Schema.Type<typeof ExpressionSchema>
  right?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const BinaryExpressionSchema: Schema.Codec<BinaryExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  operator: Schema.optionalKey(Schema.String),
  left: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  right: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
}).annotate({ description: 'uses binary operators to act on two operands in an expression' })

export type BinaryExpression = Schema.Schema.Type<typeof BinaryExpressionSchema>

type CallExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  callee?: Schema.Schema.Type<typeof ExpressionSchema>
  arguments?: readonly Schema.Schema.Type<typeof ExpressionSchema>[]
}

export const CallExpressionSchema: Schema.Codec<CallExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  callee: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  arguments: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ExpressionSchema)).annotate({
      description: 'Function arguments',
    }),
  ),
}).annotate({ description: 'Represents a function call' })

export type CallExpression = Schema.Schema.Type<typeof CallExpressionSchema>

type ConditionalExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  test?: Schema.Schema.Type<typeof ExpressionSchema>
  alternate?: Schema.Schema.Type<typeof ExpressionSchema>
  consequent?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const ConditionalExpressionSchema: Schema.Codec<ConditionalExpressionType, unknown> =
  Schema.Struct({
    type: Schema.optionalKey(NodeTypeSchema),
    test: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
    alternate: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
    consequent: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  }).annotate({
    description:
      'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  })

export type ConditionalExpression = Schema.Schema.Type<typeof ConditionalExpressionSchema>

type LogicalExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  operator?: string
  left?: Schema.Schema.Type<typeof ExpressionSchema>
  right?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const LogicalExpressionSchema: Schema.Codec<LogicalExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  operator: Schema.optionalKey(Schema.String),
  left: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  right: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
}).annotate({
  description: 'Represents the rule conditions that collectively evaluate to either true or false',
})

export type LogicalExpression = Schema.Schema.Type<typeof LogicalExpressionSchema>

type MemberExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  object?: Schema.Schema.Type<typeof ExpressionSchema>
  property?: Schema.Schema.Type<typeof PropertyKeySchema>
}

export const MemberExpressionSchema: Schema.Codec<MemberExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  object: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  property: Schema.optionalKey(PropertyKeySchema),
}).annotate({ description: 'Represents accessing a property of an object' })

export type MemberExpression = Schema.Schema.Type<typeof MemberExpressionSchema>

type IndexExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  array?: Schema.Schema.Type<typeof ExpressionSchema>
  index?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const IndexExpressionSchema: Schema.Codec<IndexExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  array: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  index: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
}).annotate({ description: 'Represents indexing into an array' })

export type IndexExpression = Schema.Schema.Type<typeof IndexExpressionSchema>

type ObjectExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  properties?: readonly Schema.Schema.Type<typeof PropertySchema>[]
}

export const ObjectExpressionSchema: Schema.Codec<ObjectExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  properties: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PropertySchema)).annotate({
      description: 'Object properties',
    }),
  ),
}).annotate({ description: 'Allows the declaration of an anonymous object within a declaration' })

export type ObjectExpression = Schema.Schema.Type<typeof ObjectExpressionSchema>

type ParenExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  expression?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const ParenExpressionSchema: Schema.Codec<ParenExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  expression: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
}).annotate({ description: 'Represents an expression wrapped in parenthesis' })

export type ParenExpression = Schema.Schema.Type<typeof ParenExpressionSchema>

type PipeExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  argument?: Schema.Schema.Type<typeof ExpressionSchema>
  call?: Schema.Schema.Type<typeof CallExpressionSchema>
}

export const PipeExpressionSchema: Schema.Codec<PipeExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  argument: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  call: Schema.optionalKey(Schema.suspend(() => CallExpressionSchema)),
}).annotate({ description: 'Call expression with pipe argument' })

export type PipeExpression = Schema.Schema.Type<typeof PipeExpressionSchema>

type UnaryExpressionType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  operator?: string
  argument?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const UnaryExpressionSchema: Schema.Codec<UnaryExpressionType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  operator: Schema.optionalKey(Schema.String),
  argument: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
}).annotate({ description: 'Uses operators to act on a single operand in an expression' })

export type UnaryExpression = Schema.Schema.Type<typeof UnaryExpressionSchema>

type MemberAssignmentType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  member?: Schema.Schema.Type<typeof MemberExpressionSchema>
  init?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const MemberAssignmentSchema: Schema.Codec<MemberAssignmentType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  member: Schema.optionalKey(Schema.suspend(() => MemberExpressionSchema)),
  init: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
}).annotate({ description: 'Object property assignment' })

export type MemberAssignment = Schema.Schema.Type<typeof MemberAssignmentSchema>

type ExpressionStatementType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  expression?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const ExpressionStatementSchema: Schema.Codec<ExpressionStatementType, unknown> =
  Schema.Struct({
    type: Schema.optionalKey(NodeTypeSchema),
    expression: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  }).annotate({
    description:
      "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
  })

export type ExpressionStatement = Schema.Schema.Type<typeof ExpressionStatementSchema>

type ReturnStatementType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  argument?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const ReturnStatementSchema: Schema.Codec<ReturnStatementType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  argument: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
}).annotate({ description: 'Defines an expression to return' })

export type ReturnStatement = Schema.Schema.Type<typeof ReturnStatementSchema>

type OptionStatementType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  assignment?:
    | Schema.Schema.Type<typeof VariableAssignmentSchema>
    | Schema.Schema.Type<typeof MemberAssignmentSchema>
}

export const OptionStatementSchema: Schema.Codec<OptionStatementType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  assignment: Schema.optionalKey(
    Schema.Union([
      Schema.suspend(() => VariableAssignmentSchema),
      Schema.suspend(() => MemberAssignmentSchema),
    ]),
  ),
}).annotate({ description: 'A single variable declaration' })

export type OptionStatement = Schema.Schema.Type<typeof OptionStatementSchema>

type TestStatementType = {
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  assignment?: Schema.Schema.Type<typeof VariableAssignmentSchema>
}

export const TestStatementSchema: Schema.Codec<TestStatementType, unknown> = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  assignment: Schema.optionalKey(Schema.suspend(() => VariableAssignmentSchema)),
}).annotate({ description: 'Declares a Flux test case' })

export type TestStatement = Schema.Schema.Type<typeof TestStatementSchema>

export const FileSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the file.' })),
  package: Schema.optionalKey(PackageClauseSchema),
  imports: Schema.optionalKey(
    Schema.Array(ImportDeclarationSchema).annotate({ description: 'A list of package imports' }),
  ),
  body: Schema.optionalKey(
    Schema.Array(StatementSchema).annotate({ description: 'List of Flux statements' }),
  ),
}).annotate({ description: 'Represents a source from a single file' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const DialectSchema = Schema.Struct({
  header: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If true, the results contain a header row.',
  }),
  delimiter: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 1, { expected: 'a string of 1 character' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(',')))
    .annotate({ description: 'The separator used between cells. Default is a comma (`,`).' }),
  annotations: Schema.optionalKey(
    Schema.Array(Schema.Literals(['group', 'datatype', 'default']))
      .check(Schema.isUnique())
      .annotate({
        description:
          'Annotation rows to include in the results.\nAn _annotation_ is metadata associated with an object (column) in the data model.\n\n#### Related guides\n\n- See [Annotated CSV annotations](https://docs.influxdata.com/influxdb/latest/reference/syntax/annotated-csv/#annotations) for examples and more information.\n\nFor more information about **annotations** in tabular data,\nsee [W3 metadata vocabulary for tabular data](https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns).\n',
      }),
  ),
  commentPrefix: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1, {
      expected: 'a string of at most 1 character',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('#')))
    .annotate({
      description: 'The character prefixed to comment strings. Default is a number sign (`#`).',
    }),
  dateTimeFormat: Schema.Literals(['RFC3339', 'RFC3339Nano'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('RFC3339')))
    .annotate({
      description:
        'The format for timestamps in results.\nDefault is [`RFC3339` date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp).\nTo include nanoseconds in timestamps, use `RFC3339Nano`.\n\n#### Example formatted date/time values\n\n| Format      | Value                       |\n|:------------|:----------------------------|\n| `RFC3339`    | `"2006-01-02T15:04:05Z07:00"` |\n| `RFC3339Nano` | `"2006-01-02T15:04:05.999999999Z07:00"` |\n',
    }),
}).annotate({
  description:
    'Options for tabular data output.\nDefault output is [annotated CSV](https://docs.influxdata.com/influxdb/latest/reference/syntax/annotated-csv/#csv-response-format) with headers.\n\nFor more information about tabular data **dialect**,\nsee [W3 metadata vocabulary for tabular data](https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions).\n',
})

export type Dialect = Schema.Schema.Type<typeof DialectSchema>

export const QuerySchema = Schema.Struct({
  extern: Schema.optionalKey(FileSchema),
  query: Schema.String.annotate({ description: 'The query script to execute.' }),
  type: Schema.optionalKey(
    Schema.Literal('flux').annotate({ description: 'The type of query. Must be "flux".' }),
  ),
  params: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Key-value pairs passed as parameters during query execution.\n\nTo use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example:\n\n```json\n  query: "from(bucket: params.mybucket)\\\n              |> range(start: params.rangeStart) |> limit(n:1)"\n```\n\nand pass _`params`_ with the key-value pairs--for example:\n\n```json\n  params: {\n    "mybucket": "environment",\n    "rangeStart": "-30d"\n  }\n```\n\nDuring query execution, InfluxDB passes _`params`_ to your script and substitutes the values.\n\n#### Limitations\n\n- If you use _`params`_, you can\'t use _`extern`_.\n',
    }),
  ),
  dialect: Schema.optionalKey(DialectSchema),
  now: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Specifies the time that should be reported as `now` in the query.\nDefault is the server `now` time.\n',
    }),
  ),
}).annotate({ description: 'Query InfluxDB with the Flux language' })

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const PackageSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'Package import path' })),
  package: Schema.optionalKey(Schema.String.annotate({ description: 'Package name' })),
  files: Schema.optionalKey(Schema.Array(FileSchema).annotate({ description: 'Package files' })),
}).annotate({ description: 'Represents a complete package source tree.' })

export type Package = Schema.Schema.Type<typeof PackageSchema>

export const DeletePredicateRequestSchema = Schema.Struct({
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe earliest time to delete from.\n',
  }),
  stop: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe latest time to delete from.\n',
  }),
  predicate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An expression in [delete predicate syntax](https://docs.influxdata.com/influxdb/latest/reference/syntax/delete-predicate/).\n',
      jsonSchemaExamples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
    }),
  ),
}).annotate({ description: 'The delete predicate request.' })

export type DeletePredicateRequest = Schema.Schema.Type<typeof DeletePredicateRequestSchema>

export const AuthorizationUpdateRequestSchema = Schema.Struct({
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({
      description:
        'Status of the token. If `inactive`, InfluxDB rejects requests that use the token.',
    }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the token.' }),
  ),
})

export type AuthorizationUpdateRequest = Schema.Schema.Type<typeof AuthorizationUpdateRequestSchema>

export const ResourceSchema = Schema.Struct({
  type: Schema.Literals([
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
  ]).annotate({
    description: "A resource type.\nIdentifies the API resource's type (or _kind_).\n",
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A resource ID.\nIdentifies a specific resource.\n' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the resource.\n_Note: not all resource types have a `name` property_.\n',
    }),
  ),
  orgID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An organization ID.\nIdentifies the organization that owns the resource.\n',
    }),
  ),
  org: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An organization name.\nThe organization that owns the resource.\n',
    }),
  ),
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const PermissionSchema = Schema.Struct({
  action: Schema.Literals(['read', 'write']),
  resource: ResourceSchema,
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const LinkSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'URI of resource.', readOnly: true })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const AuthorizationSchema = (() => {
  const M0 = AuthorizationUpdateRequestSchema
  const M1 = Schema.Struct({
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    orgID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The organization ID.\nSpecifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that the authorization is scoped to.\n',
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(PermissionSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'The list of permissions.\nAn authorization must have at least one permission.\n',
        }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The authorization ID.', readOnly: true }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The API token.\nThe token value is unique to the authorization.\n[API tokens](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) are\nused to authenticate and authorize InfluxDB API requests and `influx`\nCLI commands--after receiving the request, InfluxDB checks that the\ntoken is valid and that the `permissions` allow the requested action(s).\n',
        readOnly: true,
      }),
    ),
    userID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user ID. Specifies the [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that owns the authorization. If _scoped_, the user that the authorization is scoped to; otherwise, the creator of the authorization.',
        readOnly: true,
      }),
    ),
    user: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user name.\nSpecifies the [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that owns the authorization.\nIf the authorization is _scoped_ to a user, the user;\notherwise, the creator of the authorization.\n',
        readOnly: true,
      }),
    ),
    org: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The organization name.\nSpecifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization)\nthat the token is scoped to.\n',
        readOnly: true,
      }),
    ),
    links: Schema.optionalKey(
      Schema.Struct({
        self: Schema.optionalKey(LinkSchema.annotate({ readOnly: true })),
        user: Schema.optionalKey(LinkSchema.annotate({ readOnly: true })),
      }).annotate({
        jsonSchemaExamples: [{ self: '/api/v2/authorizations/1', user: '/api/v2/users/12' }],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Authorization = Schema.Schema.Type<typeof AuthorizationSchema>

export const LinksSchema = Schema.Struct({
  next: Schema.optionalKey(LinkSchema),
  self: LinkSchema,
  prev: Schema.optionalKey(LinkSchema),
}).annotate({ description: 'URI pointers for additional paged results.\n' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const AuthorizationsSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema.annotate({ readOnly: true })),
  authorizations: Schema.optionalKey(Schema.Array(AuthorizationSchema)),
})

export type Authorizations = Schema.Schema.Type<typeof AuthorizationsSchema>

export const AuthorizationPostRequestSchema = (() => {
  const M0 = AuthorizationUpdateRequestSchema
  const M1 = Schema.Struct({
    orgID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An organization ID.\nSpecifies the organization that owns the authorization.\n',
      }),
    ),
    userID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A user ID.\nSpecifies the user that the authorization is scoped to.\n\nWhen a user authenticates with username and password,\nInfluxDB generates a _user session_ with all the permissions\nspecified by all the user's authorizations.\n",
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(PermissionSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'A list of permissions for an authorization.\nIn the list, provide at least one `permission` object.\n\nIn a `permission`, the `resource.type` property grants access to all\nresources of the specified type.\nTo grant access to only a specific resource, specify the\n`resource.id` property.\n',
        }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AuthorizationPostRequest = Schema.Schema.Type<typeof AuthorizationPostRequestSchema>

export const RetentionRuleSchema = Schema.Struct({
  type: Schema.Literal('expire').pipe(Schema.withDecodingDefault(Effect.succeed('expire'))),
  everySeconds: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(2592000n)))
    .annotate({
      description:
        'The duration in seconds for how long data will be kept in the database.\nThe default duration is 2592000 (30 days).\n0 represents infinite retention.\n',
      jsonSchemaExamples: [86400],
    }),
  shardGroupDurationSeconds: Schema.optionalKey(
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
        description:
          'The shard group duration.\nThe duration or interval (in seconds) that each shard group covers.\n\n#### InfluxDB Cloud\n\n- Does not use `shardGroupDurationsSeconds`.\n\n#### InfluxDB OSS\n\n- Default value depends on the\n[bucket retention period](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/#shard-group-duration).\n',
      }),
  ),
})

export type RetentionRule = Schema.Schema.Type<typeof RetentionRuleSchema>

export const RetentionRulesSchema = Schema.Array(RetentionRuleSchema).annotate({
  description:
    "Retention rules to expire or retain data.\nThe InfluxDB `/api/v2` API uses `RetentionRules` to configure the [retention period](https://docs.influxdata.com/influxdb/latest/reference/glossary/#retention-period).\n\n#### InfluxDB Cloud\n\n- `retentionRules` is required.\n\n#### InfluxDB OSS\n\n- `retentionRules` isn't required.\n",
})

export type RetentionRules = Schema.Schema.Type<typeof RetentionRulesSchema>

export const SchemaTypeSchema = Schema.Literals(['implicit', 'explicit'])

export type SchemaType = Schema.Schema.Type<typeof SchemaTypeSchema>

export const PostBucketRequestSchema = Schema.Struct({
  orgID: Schema.String.annotate({
    description: 'The organization ID.\nSpecifies the organization that owns the bucket.\n',
  }),
  name: Schema.String.annotate({ description: 'The bucket name.\n' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the bucket.\n' }),
  ),
  rp: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
    description:
      'The retention policy for the bucket.\nFor InfluxDB 1.x, specifies the duration of time that each data point\nin the retention policy persists.\n\nIf you need compatibility with InfluxDB 1.x, specify a value for the `rp` property;\notherwise, see the `retentionRules` property.\n\n[Retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp)\nis an InfluxDB 1.x concept.\nThe InfluxDB 2.x and Cloud equivalent is\n[retention period](https://docs.influxdata.com/influxdb/latest/reference/glossary/#retention-period).\nThe InfluxDB `/api/v2` API uses `RetentionRules` to configure the retention period.\n',
  }),
  retentionRules: Schema.optionalKey(RetentionRulesSchema),
  schemaType: SchemaTypeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('implicit')),
  ).annotate({
    description:
      "The schema Type. Default is `implicit`.\n\n#### InfluxDB Cloud\n\n- Use `explicit` to enforce column names, tags, fields, and data types for\nyour data.\n\n#### InfluxDB OSS\n\n- Doesn't support `explicit` bucket schemas.\n",
  }),
})

export type PostBucketRequest = Schema.Schema.Type<typeof PostBucketRequestSchema>

export const LabelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  orgID: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Key-value pairs associated with this label.\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
      jsonSchemaExamples: [{ color: 'ffb3b3', description: 'this is a description' }],
    }),
  ),
})

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const LabelsSchema = Schema.Array(LabelSchema)

export type Labels = Schema.Schema.Type<typeof LabelsSchema>

export const BucketSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Struct({
      labels: Schema.optionalKey(
        LinkSchema.annotate({ description: 'The URL to retrieve labels for this bucket.' }),
      ),
      members: Schema.optionalKey(
        LinkSchema.annotate({
          description: 'The URL to retrieve members that can read this bucket.',
        }),
      ),
      org: Schema.optionalKey(
        LinkSchema.annotate({
          description: 'The URL to retrieve parent organization for this bucket.',
        }),
      ),
      owners: Schema.optionalKey(
        LinkSchema.annotate({
          description: 'The URL to retrieve owners that can read and write to this bucket.',
        }),
      ),
      self: Schema.optionalKey(LinkSchema.annotate({ description: 'The URL for this bucket.' })),
      write: Schema.optionalKey(
        LinkSchema.annotate({ description: 'The URL to write line protocol to this bucket.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Literals(['user', 'system'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('user')))
    .annotate({ readOnly: true }),
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
  rp: Schema.optionalKey(Schema.String),
  schemaType: SchemaTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('implicit'))),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  retentionRules: RetentionRulesSchema,
  labels: Schema.optionalKey(LabelsSchema),
})

export type Bucket = Schema.Schema.Type<typeof BucketSchema>

export const BucketsSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema.annotate({ readOnly: true })),
  buckets: Schema.optionalKey(Schema.Array(BucketSchema)),
})

export type Buckets = Schema.Schema.Type<typeof BucketsSchema>

export const PatchRetentionRuleSchema = Schema.Struct({
  type: Schema.Literal('expire').pipe(Schema.withDecodingDefault(Effect.succeed('expire'))),
  everySeconds: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(2592000n)))
    .annotate({
      description:
        'The number of seconds to keep data.\nDefault duration is `2592000` (30 days).\n`0` represents infinite retention.\n',
      jsonSchemaExamples: [86400],
    }),
  shardGroupDurationSeconds: Schema.optionalKey(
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
        description:
          "The [shard group duration](https://docs.influxdata.com/influxdb/latest/reference/glossary/#shard).\nThe number of seconds that each shard group covers.\n\n#### InfluxDB Cloud\n\n- Doesn't use `shardGroupDurationsSeconds`.\n\n#### InfluxDB OSS\n\n- Default value depends on the [bucket retention period](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/#shard-group-duration).\n\n#### Related guides\n\n- InfluxDB [shards and shard groups](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/)\n",
      }),
  ),
})

export type PatchRetentionRule = Schema.Schema.Type<typeof PatchRetentionRuleSchema>

export const PatchRetentionRulesSchema = Schema.Array(PatchRetentionRuleSchema).annotate({
  description: 'Updates to rules to expire or retain data. No rules means no updates.',
})

export type PatchRetentionRules = Schema.Schema.Type<typeof PatchRetentionRulesSchema>

export const PatchBucketRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the bucket.\n' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the bucket.\n' }),
  ),
  retentionRules: Schema.optionalKey(PatchRetentionRulesSchema),
}).annotate({ description: 'An object that contains updated bucket properties to apply.\n' })

export type PatchBucketRequest = Schema.Schema.Type<typeof PatchBucketRequestSchema>

export const LogEventSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time ([RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp)) that the event occurred.',
      jsonSchemaExamples: ['2006-01-02T15:04:05.999999999Z07:00'],
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the event that occurred.',
      jsonSchemaExamples: ['Halt and catch fire'],
      readOnly: true,
    }),
  ),
  runID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the task run that generated the event.',
      readOnly: true,
    }),
  ),
})

export type LogEvent = Schema.Schema.Type<typeof LogEventSchema>

export const LogsSchema = Schema.Struct({
  events: Schema.optionalKey(Schema.Array(LogEventSchema).annotate({ readOnly: true })),
})

export type Logs = Schema.Schema.Type<typeof LogsSchema>

export const OrganizationSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(LinkSchema),
      members: Schema.optionalKey(LinkSchema),
      owners: Schema.optionalKey(LinkSchema),
      labels: Schema.optionalKey(LinkSchema),
      secrets: Schema.optionalKey(LinkSchema),
      buckets: Schema.optionalKey(LinkSchema),
      tasks: Schema.optionalKey(LinkSchema),
      dashboards: Schema.optionalKey(LinkSchema),
    }).annotate({
      jsonSchemaExamples: [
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
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.String,
  defaultStorageType: Schema.optionalKey(
    Schema.Literals(['tsm', 'iox']).annotate({
      description: 'Discloses whether the organization uses TSM or IOx.',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({ description: 'If inactive, the organization is inactive.' }),
})

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const OrganizationsSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema),
  orgs: Schema.optionalKey(Schema.Array(OrganizationSchema)),
})

export type Organizations = Schema.Schema.Type<typeof OrganizationsSchema>

export const PostOrganizationRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the organization.\n' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the organization.\n' }),
  ),
})

export type PostOrganizationRequest = Schema.Schema.Type<typeof PostOrganizationRequestSchema>

export const PatchOrganizationRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the organization.\n' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the organization.\n' }),
  ),
}).annotate({ description: 'An object that contains updated organization properties to apply.\n' })

export type PatchOrganizationRequest = Schema.Schema.Type<typeof PatchOrganizationRequestSchema>

export const TemplateKindSchema = Schema.Literals([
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

export type TemplateKind = Schema.Schema.Type<typeof TemplateKindSchema>

export const TemplateSchema = Schema.Array(
  Schema.Struct({
    apiVersion: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['influxdata.com/v2alpha1'] }),
    ),
    kind: Schema.optionalKey(TemplateKindSchema),
    metadata: Schema.optionalKey(
      Schema.Struct({ name: Schema.optionalKey(Schema.String) }).annotate({
        description: 'Metadata properties used for the resource when the template is applied.\n',
      }),
    ),
    spec: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'Configuration properties used for the resource when the template is applied.\nKey-value pairs map to the specification for the resource.\n\nThe following code samples show `spec` configurations for template resources:\n\n- A bucket:\n\n```json\n{ "spec": {\n    "name": "iot_center",\n    "retentionRules": [{\n        "everySeconds": 2.592e+06,\n        "type": "expire"\n      }]\n  }\n}\n```\n\n- A variable:\n\n```json\n{ "spec": {\n    "language": "flux",\n    "name": "Node_Service",\n    "query": "import \\"influxdata/influxdb/v1\\"\\r\\nv1.tagValues(bucket: \\"iot_center\\",\n        tag: \\"service\\")",\n    "type": "query"\n  }\n}\n```\n',
      }),
    ),
  }).annotate({ description: 'A template entry.\nDefines an InfluxDB resource in a template.\n' }),
)

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateApplySchema = Schema.Struct({
  dryRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Only applies a dry run of the templates passed in the request.\n\n- Validates the template and generates a resource diff and summary.\n- Doesn't install templates or make changes to the InfluxDB instance.\n",
    }),
  ),
  orgID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Organization ID.\nInfluxDB applies templates to this organization.\nThe organization owns all resources created by the template.\n\nTo find your organization, see how to\n[view organizations](https://docs.influxdata.com/influxdb/latest/organizations/view-orgs/).\n',
    }),
  ),
  stackID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the stack to update.\n\nTo apply templates to an existing stack in the organization, use the `stackID` parameter.\nIf you apply templates without providing a stack ID,\nInfluxDB initializes a new stack with all new resources.\n\nTo find a stack ID, use the InfluxDB [`/api/v2/stacks` API endpoint](#operation/ListStacks) to list stacks.\n\n#### Related guides\n\n- [Stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/)\n- [View stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/view/)\n',
    }),
  ),
  template: Schema.optionalKey(
    Schema.Struct({
      contentType: Schema.optionalKey(Schema.String),
      sources: Schema.optionalKey(Schema.Array(Schema.String)),
      contents: Schema.optionalKey(TemplateSchema),
    }).annotate({
      description:
        "A template object to apply.\nA template object has a `contents` property\nwith an array of InfluxDB resource configurations.\n\nPass `template` to apply only one template object.\nIf you use `template`, you can't use the `templates` parameter.\nIf you want to apply multiple template objects, use `templates` instead.\n",
    }),
  ),
  templates: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        contentType: Schema.optionalKey(Schema.String),
        sources: Schema.optionalKey(Schema.Array(Schema.String)),
        contents: Schema.optionalKey(TemplateSchema),
      }),
    ).annotate({
      description:
        "A list of template objects to apply.\nA template object has a `contents` property\nwith an array of InfluxDB resource configurations.\n\nUse the `templates` parameter to apply multiple template objects.\nIf you use `templates`, you can't use the `template` parameter.\n",
    }),
  ),
  envRefs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt()),
        Schema.Number,
        Schema.Boolean,
      ]),
    ).annotate({
      description:
        'An object with key-value pairs that map to **environment references** in templates.\n\nEnvironment references in templates are `envRef` objects with an `envRef.key`\nproperty.\nTo substitute a custom environment reference value when applying templates,\npass `envRefs` with the `envRef.key` and the value.\n\nWhen you apply a template, InfluxDB replaces `envRef` objects in the template\nwith the values that you provide in the `envRefs` parameter.\nFor more examples, see how to [define environment references](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#define-environment-references).\n\nThe following template fields may use environment references:\n\n  - `metadata.name`\n  - `spec.endpointName`\n  - `spec.associations.name`\n\nFor more information about including environment references in template fields, see how to\n[include user-definable resource names](https://docs.influxdata.com/influxdb/latest/influxdb-templates/create/#include-user-definable-resource-names).\n',
    }),
  ),
  secrets: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'An object with key-value pairs that map to **secrets** in queries.\n\nQueries may reference secrets stored in InfluxDB--for example,\nthe following Flux script retrieves `POSTGRES_USERNAME` and `POSTGRES_PASSWORD`\nsecrets and then uses them to connect to a PostgreSQL database:\n\n```js\nimport "sql"\nimport "influxdata/influxdb/secrets"\n\nusername = secrets.get(key: "POSTGRES_USERNAME")\npassword = secrets.get(key: "POSTGRES_PASSWORD")\n\nsql.from(\n  driverName: "postgres",\n  dataSourceName: "postgresql://${username}:${password}@localhost:5432",\n  query: "SELECT * FROM example_table",\n)\n```\n\nTo define secret values in your `/api/v2/templates/apply` request,\npass the `secrets` parameter with key-value pairs--for example:\n\n```json\n{\n  ...\n  "secrets": {\n    "POSTGRES_USERNAME": "pguser",\n    "POSTGRES_PASSWORD": "foo"\n  }\n  ...\n}\n```\n\nInfluxDB stores the key-value pairs as secrets that you can access with `secrets.get()`.\nOnce stored, you can\'t view secret values in InfluxDB.\n\n#### Related guides\n\n- [How to pass secrets when installing a template](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#pass-secrets-when-installing-a-template)\n',
    }),
  ),
  remotes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ url: Schema.String, contentType: Schema.optionalKey(Schema.String) }),
    ).annotate({
      description:
        'A list of URLs for template files.\n\nTo apply a template manifest file located at a URL, pass `remotes`\nwith an array that contains the URL.\n',
    }),
  ),
  actions: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          action: Schema.optionalKey(Schema.Literal('skipKind')),
          properties: Schema.optionalKey(Schema.Struct({ kind: TemplateKindSchema })),
        }),
        Schema.Struct({
          action: Schema.optionalKey(Schema.Literal('skipResource')),
          properties: Schema.optionalKey(
            Schema.Struct({ kind: TemplateKindSchema, resourceTemplateName: Schema.String }),
          ),
        }),
      ]),
    ).annotate({
      description:
        'A list of `action` objects.\nActions let you customize how InfluxDB applies templates in the request.\n\nYou can use the following actions to prevent creating or updating resources:\n\n- A `skipKind` action skips template resources of a specified `kind`.\n- A `skipResource` action skips template resources with a specified `metadata.name`\n  and `kind`.\n',
    }),
  ),
})

export type TemplateApply = Schema.Schema.Type<typeof TemplateApplySchema>

export const TemplateExportByIDSchema = Schema.Struct({
  stackID: Schema.optionalKey(Schema.String),
  orgIDs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        orgID: Schema.optionalKey(Schema.String),
        resourceFilters: Schema.optionalKey(
          Schema.Struct({
            byLabel: Schema.optionalKey(Schema.Array(Schema.String)),
            byResourceKind: Schema.optionalKey(Schema.Array(TemplateKindSchema)),
          }),
        ),
      }),
    ),
  ),
  resources: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        kind: TemplateKindSchema,
        name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'if defined with id, name is used for resource exported by id. if defined independently, resources strictly matching name are exported',
          }),
        ),
      }),
    ),
  ),
})

export type TemplateExportByID = Schema.Schema.Type<typeof TemplateExportByIDSchema>

export const TemplateExportByNameSchema = Schema.Struct({
  stackID: Schema.optionalKey(Schema.String),
  orgIDs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        orgID: Schema.optionalKey(Schema.String),
        resourceFilters: Schema.optionalKey(
          Schema.Struct({
            byLabel: Schema.optionalKey(Schema.Array(Schema.String)),
            byResourceKind: Schema.optionalKey(Schema.Array(TemplateKindSchema)),
          }),
        ),
      }),
    ),
  ),
  resources: Schema.optionalKey(
    Schema.Array(Schema.Struct({ kind: TemplateKindSchema, name: Schema.String })),
  ),
})

export type TemplateExportByName = Schema.Schema.Type<typeof TemplateExportByNameSchema>

export const TemplateEnvReferencesSchema = Schema.Array(
  Schema.Struct({
    resourceField: Schema.String.annotate({
      description: 'Field the environment reference corresponds too',
    }),
    envRefKey: Schema.String.annotate({
      description:
        'Key identified as environment reference and is the key identified in the template',
    }),
    value: Schema.optionalKey(
      Schema.Union([
        Schema.NullOr(Schema.String),
        Schema.NullOr(Schema.Number.check(Schema.isInt())),
        Schema.NullOr(Schema.Number),
        Schema.NullOr(Schema.Boolean),
      ]).annotate({ description: 'Value provided to fulfill reference' }),
    ),
    defaultValue: Schema.optionalKey(
      Schema.Union([
        Schema.NullOr(Schema.String),
        Schema.NullOr(Schema.Number.check(Schema.isInt())),
        Schema.NullOr(Schema.Number),
        Schema.NullOr(Schema.Boolean),
      ]).annotate({
        description:
          'Default value that will be provided for the reference when no value is provided',
      }),
    ),
  }),
)

export type TemplateEnvReferences = Schema.Schema.Type<typeof TemplateEnvReferencesSchema>

export const TemplateSummaryLabelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(TemplateKindSchema),
  templateMetaName: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(
    Schema.Struct({
      color: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
    }),
  ),
  envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
})

export type TemplateSummaryLabel = Schema.Schema.Type<typeof TemplateSummaryLabelSchema>

export const QueryEditModeSchema = Schema.Literals(['builder', 'advanced'])

export type QueryEditMode = Schema.Schema.Type<typeof QueryEditModeSchema>

export const BuilderAggregateFunctionTypeSchema = Schema.Literals(['filter', 'group'])

export type BuilderAggregateFunctionType = Schema.Schema.Type<
  typeof BuilderAggregateFunctionTypeSchema
>

export const BuilderTagsTypeSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  values: Schema.optionalKey(Schema.Array(Schema.String)),
  aggregateFunctionType: Schema.optionalKey(BuilderAggregateFunctionTypeSchema),
})

export type BuilderTagsType = Schema.Schema.Type<typeof BuilderTagsTypeSchema>

export const BuilderFunctionsTypeSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) })

export type BuilderFunctionsType = Schema.Schema.Type<typeof BuilderFunctionsTypeSchema>

export const BuilderConfigSchema = Schema.Struct({
  buckets: Schema.optionalKey(Schema.Array(Schema.String)),
  tags: Schema.optionalKey(Schema.Array(BuilderTagsTypeSchema)),
  functions: Schema.optionalKey(Schema.Array(BuilderFunctionsTypeSchema)),
  aggregateWindow: Schema.optionalKey(
    Schema.Struct({
      period: Schema.optionalKey(Schema.String),
      fillValues: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export type BuilderConfig = Schema.Schema.Type<typeof BuilderConfigSchema>

export const DashboardQuerySchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The text of the Flux query.' })),
  editMode: Schema.optionalKey(QueryEditModeSchema),
  name: Schema.optionalKey(Schema.String),
  builderConfig: Schema.optionalKey(BuilderConfigSchema),
})

export type DashboardQuery = Schema.Schema.Type<typeof DashboardQuerySchema>

export const TaskStatusTypeSchema = Schema.Literals(['active', 'inactive']).annotate({
  description: '`inactive` cancels scheduled runs and prevents manual runs of the task.\n',
})

export type TaskStatusType = Schema.Schema.Type<typeof TaskStatusTypeSchema>

export const CheckBaseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.String,
  orgID: Schema.String.annotate({
    description: 'The ID of the organization that owns this check.',
  }),
  taskID: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the task associated with this check.' }),
  ),
  ownerID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of creator used to create this check.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  query: DashboardQuerySchema,
  status: Schema.optionalKey(TaskStatusTypeSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description of the check.' }),
  ),
  latestCompleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      readOnly: true,
    }),
  ),
  lastRunStatus: Schema.optionalKey(
    Schema.Literals(['failed', 'success', 'canceled']).annotate({ readOnly: true }),
  ),
  lastRunError: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  labels: Schema.optionalKey(LabelsSchema),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(LinkSchema.annotate({ description: 'The URL for this check.' })),
      labels: Schema.optionalKey(
        LinkSchema.annotate({ description: 'The URL to retrieve labels for this check.' }),
      ),
      members: Schema.optionalKey(
        LinkSchema.annotate({ description: 'The URL to retrieve members for this check.' }),
      ),
      owners: Schema.optionalKey(
        LinkSchema.annotate({ description: 'The URL to retrieve owners for this check.' }),
      ),
      query: Schema.optionalKey(
        LinkSchema.annotate({ description: 'The URL to retrieve the Flux script for this check.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
})

export type CheckBase = Schema.Schema.Type<typeof CheckBaseSchema>

export const CheckStatusLevelSchema = Schema.Literals([
  'UNKNOWN',
  'OK',
  'INFO',
  'CRIT',
  'WARN',
]).annotate({ description: 'The state to record if check matches a criteria.' })

export type CheckStatusLevel = Schema.Schema.Type<typeof CheckStatusLevelSchema>

export const DeadmanCheckSchema = (() => {
  const M0 = CheckBaseSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('deadman'),
    timeSince: Schema.optionalKey(
      Schema.String.annotate({ description: 'String duration before deadman triggers.' }),
    ),
    staleTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'String duration for time that a series is considered stale and should not trigger deadman.',
      }),
    ),
    reportZero: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If only zero values reported since time, trigger an alert',
      }),
    ),
    level: Schema.optionalKey(CheckStatusLevelSchema),
    every: Schema.optionalKey(
      Schema.String.annotate({ description: 'Check repetition interval.' }),
    ),
    offset: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Duration to delay after the schedule, before executing check.',
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
        }),
      ).annotate({ description: 'List of tags to write to each status.' }),
    ),
    statusMessageTemplate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The template used to generate and write a status message.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DeadmanCheck = Schema.Schema.Type<typeof DeadmanCheckSchema>

export const ThresholdBaseSchema = Schema.Struct({
  level: Schema.optionalKey(CheckStatusLevelSchema),
  allValues: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, only alert if all values meet threshold.' }),
  ),
})

export type ThresholdBase = Schema.Schema.Type<typeof ThresholdBaseSchema>

export const GreaterThresholdSchema = (() => {
  const M0 = ThresholdBaseSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('greater'),
    value: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GreaterThreshold = Schema.Schema.Type<typeof GreaterThresholdSchema>

export const LesserThresholdSchema = (() => {
  const M0 = ThresholdBaseSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('lesser'),
    value: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LesserThreshold = Schema.Schema.Type<typeof LesserThresholdSchema>

export const RangeThresholdSchema = (() => {
  const M0 = ThresholdBaseSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('range'),
    min: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
    max: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
    within: Schema.Boolean,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RangeThreshold = Schema.Schema.Type<typeof RangeThresholdSchema>

export const ThresholdSchema = Schema.Union([
  (() => {
    const M0 = GreaterThresholdSchema
    const M1 = Schema.Struct({ type: Schema.Literal('greater') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = LesserThresholdSchema
    const M1 = Schema.Struct({ type: Schema.Literal('lesser') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RangeThresholdSchema
    const M1 = Schema.Struct({ type: Schema.Literal('range') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type Threshold = Schema.Schema.Type<typeof ThresholdSchema>

export const ThresholdCheckSchema = (() => {
  const M0 = CheckBaseSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('threshold'),
    thresholds: Schema.optionalKey(Schema.Array(ThresholdSchema)),
    every: Schema.optionalKey(
      Schema.String.annotate({ description: 'Check repetition interval.' }),
    ),
    offset: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Duration to delay after the schedule, before executing check.',
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
        }),
      ).annotate({ description: 'List of tags to write to each status.' }),
    ),
    statusMessageTemplate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The template used to generate and write a status message.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ThresholdCheck = Schema.Schema.Type<typeof ThresholdCheckSchema>

export const CustomCheckSchema = (() => {
  const M0 = CheckBaseSchema
  const M1 = Schema.Struct({ type: Schema.Literal('custom') })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CustomCheck = Schema.Schema.Type<typeof CustomCheckSchema>

export const CheckDiscriminatorSchema = Schema.Union([
  (() => {
    const M0 = DeadmanCheckSchema
    const M1 = Schema.Struct({ type: Schema.Literal('deadman') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ThresholdCheckSchema
    const M1 = Schema.Struct({ type: Schema.Literal('threshold') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomCheckSchema
    const M1 = Schema.Struct({ type: Schema.Literal('custom') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type CheckDiscriminator = Schema.Schema.Type<typeof CheckDiscriminatorSchema>

export const DashboardColorSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique ID of the view color.' }),
  type: Schema.Literals(['min', 'max', 'threshold', 'scale', 'text', 'background']).annotate({
    description: 'Type is how the color is used.',
  }),
  hex: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 7, { expected: 'a string of 7 characters' }),
  ).annotate({ description: 'The hex number of the color' }),
  name: Schema.String.annotate({ description: 'The user-facing name of the hex color.' }),
  value: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'The data value mapped to this color.' }),
}).annotate({ description: 'Defines an encoding of data value into color space.' })

export type DashboardColor = Schema.Schema.Type<typeof DashboardColorSchema>

export const AxisScaleSchema = Schema.Literals(['log', 'linear']).annotate({
  description: 'Scale is the axis formatting scale. Supported: "log", "linear"',
})

export type AxisScale = Schema.Schema.Type<typeof AxisScaleSchema>

export const AxisSchema = Schema.Struct({
  bounds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0), Schema.isMaxLength(2))
      .annotate({
        description:
          'The extents of the axis in the form [lower, upper]. Clients determine whether bounds are inclusive or exclusive of their limits.',
      }),
  ),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Description of the axis.' })),
  prefix: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label prefix for formatting axis values.' }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label suffix for formatting axis values.' }),
  ),
  base: Schema.optionalKey(
    Schema.Literals(['', '2', '10']).annotate({ description: 'Radix for formatting axis values.' }),
  ),
  scale: Schema.optionalKey(AxisScaleSchema),
}).annotate({ description: 'Axis used in a visualization.' })

export type Axis = Schema.Schema.Type<typeof AxisSchema>

export const AxesSchema = Schema.Struct({ x: AxisSchema, y: AxisSchema }).annotate({
  description: "The viewport for a View's visualizations",
})

export type Axes = Schema.Schema.Type<typeof AxesSchema>

export const StaticLegendSchema = Schema.Struct({
  colorizeRows: Schema.optionalKey(Schema.Boolean),
  heightRatio: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  show: Schema.optionalKey(Schema.Boolean),
  opacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  orientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  valueAxis: Schema.optionalKey(Schema.String),
  widthRatio: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
}).annotate({ description: 'StaticLegend represents the options specific to the static legend' })

export type StaticLegend = Schema.Schema.Type<typeof StaticLegendSchema>

export const DecimalPlacesSchema = Schema.Struct({
  isEnforced: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether decimal point setting should be enforced',
    }),
  ),
  digits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of digits after decimal to display',
    }),
  ),
}).annotate({
  description:
    'Indicates whether decimal places should be enforced, and how many digits it should show.',
})

export type DecimalPlaces = Schema.Schema.Type<typeof DecimalPlacesSchema>

export const LinePlusSingleStatPropertiesSchema = Schema.Struct({
  adaptiveZoomHide: Schema.optionalKey(Schema.Boolean),
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('line-plus-single-stat'),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  axes: AxesSchema,
  staticLegend: Schema.optionalKey(StaticLegendSchema),
  xColumn: Schema.optionalKey(Schema.String),
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  xTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  xTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yColumn: Schema.optionalKey(Schema.String),
  generateYAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  yTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  shadeBelow: Schema.optionalKey(Schema.Boolean),
  hoverDimension: Schema.optionalKey(Schema.Literals(['auto', 'x', 'y', 'xy'])),
  position: Schema.Literals(['overlaid', 'stacked']),
  prefix: Schema.String,
  suffix: Schema.String,
  decimalPlaces: DecimalPlacesSchema,
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type LinePlusSingleStatProperties = Schema.Schema.Type<
  typeof LinePlusSingleStatPropertiesSchema
>

export const ColorMappingSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description:
    'A color mapping is an object that maps time series data to a UI color scheme to allow the UI to render graphs consistent colors across reloads.',
  jsonSchemaExamples: [
    {
      series_id_1: '#edf529',
      series_id_2: '#edf529',
      measurement_birdmigration_europe: '#663cd0',
      'configcat_deployments-autopromotionblocker': '#663cd0',
    },
  ],
})

export type ColorMapping = Schema.Schema.Type<typeof ColorMappingSchema>

export const XYGeomSchema = Schema.Literals([
  'line',
  'step',
  'stacked',
  'bar',
  'monotoneX',
  'stepBefore',
  'stepAfter',
])

export type XYGeom = Schema.Schema.Type<typeof XYGeomSchema>

export const XYViewPropertiesSchema = Schema.Struct({
  adaptiveZoomHide: Schema.optionalKey(Schema.Boolean),
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('xy'),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  colorMapping: Schema.optionalKey(
    ColorMappingSchema.annotate({
      description: 'An object that contains information about the color mapping',
    }),
  ),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  axes: AxesSchema,
  staticLegend: Schema.optionalKey(StaticLegendSchema),
  xColumn: Schema.optionalKey(Schema.String),
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  xTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  xTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yColumn: Schema.optionalKey(Schema.String),
  generateYAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  yTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  shadeBelow: Schema.optionalKey(Schema.Boolean),
  hoverDimension: Schema.optionalKey(Schema.Literals(['auto', 'x', 'y', 'xy'])),
  position: Schema.Literals(['overlaid', 'stacked']),
  geom: XYGeomSchema,
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type XYViewProperties = Schema.Schema.Type<typeof XYViewPropertiesSchema>

export const SingleStatViewPropertiesSchema = Schema.Struct({
  type: Schema.Literal('single-stat'),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  prefix: Schema.String,
  tickPrefix: Schema.String,
  suffix: Schema.String,
  tickSuffix: Schema.String,
  staticLegend: Schema.optionalKey(StaticLegendSchema),
  decimalPlaces: DecimalPlacesSchema,
})

export type SingleStatViewProperties = Schema.Schema.Type<typeof SingleStatViewPropertiesSchema>

export const HistogramViewPropertiesSchema = Schema.Struct({
  type: Schema.Literal('histogram'),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  xColumn: Schema.String,
  fillColumns: Schema.Array(Schema.String),
  xDomain: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  xAxisLabel: Schema.String,
  position: Schema.Literals(['overlaid', 'stacked']),
  binCount: Schema.Number.check(Schema.isInt()),
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type HistogramViewProperties = Schema.Schema.Type<typeof HistogramViewPropertiesSchema>

export const GaugeViewPropertiesSchema = Schema.Struct({
  type: Schema.Literal('gauge'),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  prefix: Schema.String,
  tickPrefix: Schema.String,
  suffix: Schema.String,
  tickSuffix: Schema.String,
  decimalPlaces: DecimalPlacesSchema,
})

export type GaugeViewProperties = Schema.Schema.Type<typeof GaugeViewPropertiesSchema>

export const RenamableFieldSchema = Schema.Struct({
  internalName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The calculated name of a field.', readOnly: true }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name that a field is renamed to by the user.' }),
  ),
  visible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this field should be visible on the table.',
    }),
  ),
}).annotate({ description: 'Describes a field that can be renamed and made visible or invisible.' })

export type RenamableField = Schema.Schema.Type<typeof RenamableFieldSchema>

export const TableViewPropertiesSchema = Schema.Struct({
  type: Schema.Literal('table'),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  tableOptions: Schema.Struct({
    verticalTimeAxis: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
      }),
    ),
    sortBy: Schema.optionalKey(RenamableFieldSchema),
    wrapping: Schema.optionalKey(
      Schema.Literals(['truncate', 'wrap', 'single-line']).annotate({
        description: 'Wrapping describes the text wrapping style to be used in table views',
      }),
    ),
    fixFirstColumn: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'fixFirstColumn indicates whether the first column of the table should be locked',
      }),
    ),
  }),
  fieldOptions: Schema.Array(RenamableFieldSchema).annotate({
    description:
      'fieldOptions represent the fields retrieved by the query with customization options',
  }),
  timeFormat: Schema.String.annotate({
    description:
      'timeFormat describes the display format for time values according to moment.js date formatting',
  }),
  decimalPlaces: DecimalPlacesSchema,
})

export type TableViewProperties = Schema.Schema.Type<typeof TableViewPropertiesSchema>

export const SimpleTableViewPropertiesSchema = Schema.Struct({
  type: Schema.Literal('simple-table'),
  showAll: Schema.Boolean,
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
})

export type SimpleTableViewProperties = Schema.Schema.Type<typeof SimpleTableViewPropertiesSchema>

export const MarkdownViewPropertiesSchema = Schema.Struct({
  type: Schema.Literal('markdown'),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
})

export type MarkdownViewProperties = Schema.Schema.Type<typeof MarkdownViewPropertiesSchema>

export const CheckSchema = CheckDiscriminatorSchema

export type Check = Schema.Schema.Type<typeof CheckSchema>

export const CheckViewPropertiesSchema = Schema.Struct({
  adaptiveZoomHide: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literal('check'),
  shape: Schema.Literal('chronograf-v2'),
  checkID: Schema.String,
  check: Schema.optionalKey(CheckSchema),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type CheckViewProperties = Schema.Schema.Type<typeof CheckViewPropertiesSchema>

export const ScatterViewPropertiesSchema = Schema.Struct({
  adaptiveZoomHide: Schema.optionalKey(Schema.Boolean),
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('scatter'),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(Schema.String).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  xColumn: Schema.String,
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  xTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  xTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yColumn: Schema.String,
  generateYAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  yTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  fillColumns: Schema.Array(Schema.String),
  symbolColumns: Schema.Array(Schema.String),
  xDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  yDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  xAxisLabel: Schema.String,
  yAxisLabel: Schema.String,
  xPrefix: Schema.String,
  xSuffix: Schema.String,
  yPrefix: Schema.String,
  ySuffix: Schema.String,
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ScatterViewProperties = Schema.Schema.Type<typeof ScatterViewPropertiesSchema>

export const HeatmapViewPropertiesSchema = Schema.Struct({
  adaptiveZoomHide: Schema.optionalKey(Schema.Boolean),
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('heatmap'),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(Schema.String).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  xColumn: Schema.String,
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  xTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  xTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yColumn: Schema.String,
  generateYAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  yTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  xDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  yDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  xAxisLabel: Schema.String,
  yAxisLabel: Schema.String,
  xPrefix: Schema.String,
  xSuffix: Schema.String,
  yPrefix: Schema.String,
  ySuffix: Schema.String,
  binSize: Schema.Number,
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type HeatmapViewProperties = Schema.Schema.Type<typeof HeatmapViewPropertiesSchema>

export const MosaicViewPropertiesSchema = Schema.Struct({
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('mosaic'),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(Schema.String).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  xColumn: Schema.String,
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  xTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  xTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yLabelColumnSeparator: Schema.optionalKey(Schema.String),
  yLabelColumns: Schema.optionalKey(Schema.Array(Schema.String)),
  ySeriesColumns: Schema.Array(Schema.String),
  fillColumns: Schema.Array(Schema.String),
  xDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  yDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  xAxisLabel: Schema.String,
  yAxisLabel: Schema.String,
  xPrefix: Schema.String,
  xSuffix: Schema.String,
  yPrefix: Schema.String,
  ySuffix: Schema.String,
  hoverDimension: Schema.optionalKey(Schema.Literals(['auto', 'x', 'y', 'xy'])),
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type MosaicViewProperties = Schema.Schema.Type<typeof MosaicViewPropertiesSchema>

export const BandViewPropertiesSchema = Schema.Struct({
  adaptiveZoomHide: Schema.optionalKey(Schema.Boolean),
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('band'),
  queries: Schema.Array(DashboardQuerySchema),
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: Schema.Literal('chronograf-v2'),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  axes: AxesSchema,
  staticLegend: Schema.optionalKey(StaticLegendSchema),
  xColumn: Schema.optionalKey(Schema.String),
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  xTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  xTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yColumn: Schema.optionalKey(Schema.String),
  generateYAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  yTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yTickStart: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  yTickStep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  upperColumn: Schema.optionalKey(Schema.String),
  mainColumn: Schema.optionalKey(Schema.String),
  lowerColumn: Schema.optionalKey(Schema.String),
  hoverDimension: Schema.optionalKey(Schema.Literals(['auto', 'x', 'y', 'xy'])),
  geom: XYGeomSchema,
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type BandViewProperties = Schema.Schema.Type<typeof BandViewPropertiesSchema>

export const LatLonColumnSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Key to determine whether the column is tag/field' }),
  column: Schema.String.annotate({ description: 'Column to look up Lat/Lon' }),
}).annotate({ description: 'Object type for key and column definitions' })

export type LatLonColumn = Schema.Schema.Type<typeof LatLonColumnSchema>

export const LatLonColumnsSchema = Schema.Struct({
  lat: LatLonColumnSchema,
  lon: LatLonColumnSchema,
}).annotate({ description: 'Object type to define lat/lon columns' })

export type LatLonColumns = Schema.Schema.Type<typeof LatLonColumnsSchema>

export const GeoViewLayerPropertiesSchema = Schema.Struct({
  type: Schema.Literals(['heatmap', 'circleMap', 'pointMap', 'trackMap']),
})

export type GeoViewLayerProperties = Schema.Schema.Type<typeof GeoViewLayerPropertiesSchema>

export const GeoCircleViewLayerSchema = (() => {
  const M0 = GeoViewLayerPropertiesSchema
  const M1 = Schema.Struct({
    radiusField: Schema.String.annotate({ description: 'Radius field' }),
    radiusDimension: AxisSchema,
    colorField: Schema.String.annotate({ description: 'Circle color field' }),
    colorDimension: AxisSchema,
    colors: Schema.Array(DashboardColorSchema).annotate({
      description: 'Colors define color encoding of data into a visualization',
    }),
    radius: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum radius size in pixels',
      }),
    ),
    interpolateColors: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Interpolate circle color based on displayed value' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GeoCircleViewLayer = Schema.Schema.Type<typeof GeoCircleViewLayerSchema>

export const GeoHeatMapViewLayerSchema = (() => {
  const M0 = GeoViewLayerPropertiesSchema
  const M1 = Schema.Struct({
    intensityField: Schema.String.annotate({ description: 'Intensity field' }),
    intensityDimension: AxisSchema,
    radius: Schema.Number.check(Schema.isInt()).annotate({ description: 'Radius size in pixels' }),
    blur: Schema.Number.check(Schema.isInt()).annotate({ description: 'Blur for heatmap points' }),
    colors: Schema.Array(DashboardColorSchema).annotate({
      description: 'Colors define color encoding of data into a visualization',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GeoHeatMapViewLayer = Schema.Schema.Type<typeof GeoHeatMapViewLayerSchema>

export const GeoPointMapViewLayerSchema = (() => {
  const M0 = GeoViewLayerPropertiesSchema
  const M1 = Schema.Struct({
    colorField: Schema.String.annotate({ description: 'Marker color field' }),
    colorDimension: AxisSchema,
    colors: Schema.Array(DashboardColorSchema).annotate({
      description: 'Colors define color encoding of data into a visualization',
    }),
    isClustered: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Cluster close markers together' }),
    ),
    tooltipColumns: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'An array for which columns to display in tooltip',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GeoPointMapViewLayer = Schema.Schema.Type<typeof GeoPointMapViewLayerSchema>

export const GeoTrackMapViewLayerSchema = (() => {
  const M0 = GeoViewLayerPropertiesSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['trackWidth', 'speed', 'randomColors', 'trackPointVisualization'].every(
        (key) => key in input,
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GeoTrackMapViewLayer = Schema.Schema.Type<typeof GeoTrackMapViewLayerSchema>

export const GeoViewLayerSchema = Schema.Union([
  GeoCircleViewLayerSchema,
  GeoHeatMapViewLayerSchema,
  GeoPointMapViewLayerSchema,
  GeoTrackMapViewLayerSchema,
])

export type GeoViewLayer = Schema.Schema.Type<typeof GeoViewLayerSchema>

export const GeoViewPropertiesSchema = Schema.Struct({
  type: Schema.Literal('geo'),
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  center: Schema.Struct({
    lat: Schema.Number.annotate({ description: 'Latitude of the center of the map' }),
    lon: Schema.Number.annotate({ description: 'Longitude of the center of the map' }),
  }).annotate({ description: 'Coordinates of the center of the map' }),
  zoom: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(28),
  ).annotate({ description: 'Zoom level used for initial display of the map' }),
  allowPanAndZoom: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If true, map zoom and pan controls are enabled on the dashboard view',
  }),
  detectCoordinateFields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
  }),
  useS2CellID: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, S2 column is used to calculate lat/lon' }),
  ),
  s2Column: Schema.optionalKey(
    Schema.String.annotate({ description: 'String to define the column' }),
  ),
  latLonColumns: Schema.optionalKey(LatLonColumnsSchema),
  mapStyle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Define map type - regular, satellite etc.' }),
  ),
  note: Schema.String,
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  colors: Schema.optionalKey(
    Schema.Array(DashboardColorSchema).annotate({
      description: 'Colors define color encoding of data into a visualization',
    }),
  ),
  layers: Schema.Array(GeoViewLayerSchema).annotate({
    description: 'List of individual layers shown in the map',
  }),
})

export type GeoViewProperties = Schema.Schema.Type<typeof GeoViewPropertiesSchema>

export const ViewPropertiesSchema = Schema.Union([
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

export type ViewProperties = Schema.Schema.Type<typeof ViewPropertiesSchema>

export const TemplateChartSchema = Schema.Struct({
  xPos: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yPos: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  properties: Schema.optionalKey(ViewPropertiesSchema),
})

export type TemplateChart = Schema.Schema.Type<typeof TemplateChartSchema>

export const NotificationEndpointTypeSchema = Schema.Literals([
  'slack',
  'pagerduty',
  'http',
  'telegram',
])

export type NotificationEndpointType = Schema.Schema.Type<typeof NotificationEndpointTypeSchema>

export const NotificationEndpointBaseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
  userID: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional description of the notification endpoint.',
    }),
  ),
  name: Schema.String,
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({ description: 'The status of the endpoint.' }),
  labels: Schema.optionalKey(LabelsSchema),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(LinkSchema.annotate({ description: 'The URL for this endpoint.' })),
      labels: Schema.optionalKey(
        LinkSchema.annotate({ description: 'The URL to retrieve labels for this endpoint.' }),
      ),
      members: Schema.optionalKey(
        LinkSchema.annotate({ description: 'The URL to retrieve members for this endpoint.' }),
      ),
      owners: Schema.optionalKey(
        LinkSchema.annotate({ description: 'The URL to retrieve owners for this endpoint.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  type: NotificationEndpointTypeSchema,
})

export type NotificationEndpointBase = Schema.Schema.Type<typeof NotificationEndpointBaseSchema>

export const SlackNotificationEndpointSchema = (() => {
  const M0 = NotificationEndpointBaseSchema
  const M1 = Schema.Struct({
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.',
      }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the API token string. Specify either `URL` or `Token`.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SlackNotificationEndpoint = Schema.Schema.Type<typeof SlackNotificationEndpointSchema>

export const PagerDutyNotificationEndpointSchema = (() => {
  const M0 = NotificationEndpointBaseSchema
  const M1 = Schema.Struct({
    clientURL: Schema.optionalKey(Schema.String),
    routingKey: Schema.String,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagerDutyNotificationEndpoint = Schema.Schema.Type<
  typeof PagerDutyNotificationEndpointSchema
>

export const HTTPNotificationEndpointSchema = (() => {
  const M0 = NotificationEndpointBaseSchema
  const M1 = Schema.Struct({
    url: Schema.String,
    username: Schema.optionalKey(Schema.String),
    password: Schema.optionalKey(Schema.String),
    token: Schema.optionalKey(Schema.String),
    method: Schema.Literals(['POST', 'GET', 'PUT']),
    authMethod: Schema.Literals(['none', 'basic', 'bearer']),
    contentTemplate: Schema.optionalKey(Schema.String),
    headers: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({ description: 'Customized headers.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type HTTPNotificationEndpoint = Schema.Schema.Type<typeof HTTPNotificationEndpointSchema>

export const TelegramNotificationEndpointSchema = (() => {
  const M0 = NotificationEndpointBaseSchema
  const M1 = Schema.Struct({
    token: Schema.String.annotate({
      description:
        'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
    }),
    channel: Schema.String.annotate({
      description:
        'The ID of the telegram channel; a chat_id in https://core.telegram.org/bots/api#sendmessage .',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TelegramNotificationEndpoint = Schema.Schema.Type<
  typeof TelegramNotificationEndpointSchema
>

export const NotificationEndpointDiscriminatorSchema = Schema.Union([
  (() => {
    const M0 = SlackNotificationEndpointSchema
    const M1 = Schema.Struct({ type: Schema.Literal('slack') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PagerDutyNotificationEndpointSchema
    const M1 = Schema.Struct({ type: Schema.Literal('pagerduty') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = HTTPNotificationEndpointSchema
    const M1 = Schema.Struct({ type: Schema.Literal('http') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TelegramNotificationEndpointSchema
    const M1 = Schema.Struct({ type: Schema.Literal('telegram') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type NotificationEndpointDiscriminator = Schema.Schema.Type<
  typeof NotificationEndpointDiscriminatorSchema
>

export const TelegrafRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(
    Schema.Struct({ buckets: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  config: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
})

export type TelegrafRequest = Schema.Schema.Type<typeof TelegrafRequestSchema>

export const QueryVariablePropertiesSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('query')),
  values: Schema.optionalKey(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type QueryVariableProperties = Schema.Schema.Type<typeof QueryVariablePropertiesSchema>

export const ConstantVariablePropertiesSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('constant')),
  values: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ConstantVariableProperties = Schema.Schema.Type<typeof ConstantVariablePropertiesSchema>

export const MapVariablePropertiesSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('map')),
  values: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type MapVariableProperties = Schema.Schema.Type<typeof MapVariablePropertiesSchema>

export const VariablePropertiesSchema = Schema.Union([
  QueryVariablePropertiesSchema,
  ConstantVariablePropertiesSchema,
  MapVariablePropertiesSchema,
])

export type VariableProperties = Schema.Schema.Type<typeof VariablePropertiesSchema>

export const TemplateSummarySchema = Schema.Struct({
  sources: Schema.optionalKey(Schema.Array(Schema.String)),
  stackID: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(
    Schema.Struct({
      buckets: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            orgID: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            templateMetaName: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            retentionPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
            envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
          }),
        ),
      ),
      checks: Schema.optionalKey(
        Schema.Array(
          (() => {
            const M0 = CheckDiscriminatorSchema
            const M1 = Schema.Struct({
              kind: Schema.optionalKey(TemplateKindSchema),
              templateMetaName: Schema.optionalKey(Schema.String),
              labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
              envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
      dashboards: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            orgID: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            templateMetaName: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
            charts: Schema.optionalKey(Schema.Array(TemplateChartSchema)),
            envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
          }),
        ),
      ),
      labels: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
      labelMappings: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            status: Schema.optionalKey(Schema.String),
            resourceTemplateMetaName: Schema.optionalKey(Schema.String),
            resourceName: Schema.optionalKey(Schema.String),
            resourceID: Schema.optionalKey(Schema.String),
            resourceType: Schema.optionalKey(Schema.String),
            labelTemplateMetaName: Schema.optionalKey(Schema.String),
            labelName: Schema.optionalKey(Schema.String),
            labelID: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      missingEnvRefs: Schema.optionalKey(Schema.Array(Schema.String)),
      missingSecrets: Schema.optionalKey(Schema.Array(Schema.String)),
      notificationEndpoints: Schema.optionalKey(
        Schema.Array(
          (() => {
            const M0 = NotificationEndpointDiscriminatorSchema
            const M1 = Schema.Struct({
              kind: Schema.optionalKey(TemplateKindSchema),
              templateMetaName: Schema.optionalKey(Schema.String),
              labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
              envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
      notificationRules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            kind: Schema.optionalKey(TemplateKindSchema),
            templateMetaName: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            endpointTemplateMetaName: Schema.optionalKey(Schema.String),
            endpointID: Schema.optionalKey(Schema.String),
            endpointType: Schema.optionalKey(Schema.String),
            every: Schema.optionalKey(Schema.String),
            offset: Schema.optionalKey(Schema.String),
            messageTemplate: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            statusRules: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  currentLevel: Schema.optionalKey(Schema.String),
                  previousLevel: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            tagRules: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  key: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                  operator: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
            envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
          }),
        ),
      ),
      tasks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            kind: Schema.optionalKey(TemplateKindSchema),
            templateMetaName: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            cron: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            every: Schema.optionalKey(Schema.String),
            offset: Schema.optionalKey(Schema.String),
            query: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
          }),
        ),
      ),
      telegrafConfigs: Schema.optionalKey(
        Schema.Array(
          (() => {
            const M0 = TelegrafRequestSchema
            const M1 = Schema.Struct({
              kind: Schema.optionalKey(TemplateKindSchema),
              templateMetaName: Schema.optionalKey(Schema.String),
              labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
              envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
      variables: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            kind: Schema.optionalKey(TemplateKindSchema),
            templateMetaName: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            orgID: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            arguments: Schema.optionalKey(VariablePropertiesSchema),
            labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
            envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
          }),
        ),
      ),
    }),
  ),
  diff: Schema.optionalKey(
    Schema.Struct({
      buckets: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            kind: Schema.optionalKey(TemplateKindSchema),
            stateStatus: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
            new: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                retentionRules: Schema.optionalKey(RetentionRulesSchema),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                retentionRules: Schema.optionalKey(RetentionRulesSchema),
              }),
            ),
          }),
        ),
      ),
      checks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            kind: Schema.optionalKey(TemplateKindSchema),
            stateStatus: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
            new: Schema.optionalKey(CheckDiscriminatorSchema),
            old: Schema.optionalKey(CheckDiscriminatorSchema),
          }),
        ),
      ),
      dashboards: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            stateStatus: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            templateMetaName: Schema.optionalKey(Schema.String),
            new: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                charts: Schema.optionalKey(Schema.Array(TemplateChartSchema)),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                charts: Schema.optionalKey(Schema.Array(TemplateChartSchema)),
              }),
            ),
          }),
        ),
      ),
      labels: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            stateStatus: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            id: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
            new: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                color: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                color: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      labelMappings: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            status: Schema.optionalKey(Schema.String),
            resourceType: Schema.optionalKey(Schema.String),
            resourceID: Schema.optionalKey(Schema.String),
            resourceTemplateMetaName: Schema.optionalKey(Schema.String),
            resourceName: Schema.optionalKey(Schema.String),
            labelID: Schema.optionalKey(Schema.String),
            labelTemplateMetaName: Schema.optionalKey(Schema.String),
            labelName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      notificationEndpoints: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            kind: Schema.optionalKey(TemplateKindSchema),
            stateStatus: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
            new: Schema.optionalKey(NotificationEndpointDiscriminatorSchema),
            old: Schema.optionalKey(NotificationEndpointDiscriminatorSchema),
          }),
        ),
      ),
      notificationRules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            kind: Schema.optionalKey(TemplateKindSchema),
            stateStatus: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
            new: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                endpointName: Schema.optionalKey(Schema.String),
                endpointID: Schema.optionalKey(Schema.String),
                endpointType: Schema.optionalKey(Schema.String),
                every: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
                messageTemplate: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
                statusRules: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      currentLevel: Schema.optionalKey(Schema.String),
                      previousLevel: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                tagRules: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      key: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                      operator: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                endpointName: Schema.optionalKey(Schema.String),
                endpointID: Schema.optionalKey(Schema.String),
                endpointType: Schema.optionalKey(Schema.String),
                every: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
                messageTemplate: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
                statusRules: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      currentLevel: Schema.optionalKey(Schema.String),
                      previousLevel: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                tagRules: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      key: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                      operator: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
      tasks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            kind: Schema.optionalKey(TemplateKindSchema),
            stateStatus: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
            new: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                cron: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                every: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
                query: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                cron: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                every: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
                query: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      telegrafConfigs: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            kind: Schema.optionalKey(TemplateKindSchema),
            stateStatus: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
            new: Schema.optionalKey(TelegrafRequestSchema),
            old: Schema.optionalKey(TelegrafRequestSchema),
          }),
        ),
      ),
      variables: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            kind: Schema.optionalKey(TemplateKindSchema),
            stateStatus: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
            new: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                args: Schema.optionalKey(VariablePropertiesSchema),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                args: Schema.optionalKey(VariablePropertiesSchema),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        kind: Schema.optionalKey(TemplateKindSchema),
        reason: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.Array(Schema.String)),
        indexes: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
      }),
    ),
  ),
})

export type TemplateSummary = Schema.Schema.Type<typeof TemplateSummarySchema>

export const StackSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  events: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        eventType: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        description: Schema.optionalKey(Schema.String),
        sources: Schema.optionalKey(Schema.Array(Schema.String)),
        resources: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              apiVersion: Schema.optionalKey(Schema.String),
              resourceID: Schema.optionalKey(Schema.String),
              kind: Schema.optionalKey(TemplateKindSchema),
              templateMetaName: Schema.optionalKey(Schema.String),
              associations: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    kind: Schema.optionalKey(TemplateKindSchema),
                    metaName: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
            }),
          ),
        ),
        urls: Schema.optionalKey(Schema.Array(Schema.String)),
        updatedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
        ),
      }),
    ),
  ),
})

export type Stack = Schema.Schema.Type<typeof StackSchema>

export const RunSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  taskID: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  status: Schema.optionalKey(
    Schema.Literals(['scheduled', 'started', 'failed', 'success', 'canceled']).annotate({
      readOnly: true,
    }),
  ),
  scheduledFor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp) used for the run's `now` option.",
    }),
  ),
  log: Schema.optionalKey(
    Schema.Array(LogEventSchema).annotate({
      description: 'An array of logs associated with the run.',
      readOnly: true,
    }),
  ),
  flux: Schema.optionalKey(
    Schema.String.annotate({ description: 'Flux used for the task', readOnly: true }),
  ),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run started executing.',
      jsonSchemaExamples: ['2006-01-02T15:04:05.999999999Z07:00'],
      readOnly: true,
    }),
  ),
  finishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run finished executing.',
      jsonSchemaExamples: ['2006-01-02T15:04:05.999999999Z07:00'],
      readOnly: true,
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time ([RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp)) the run was manually requested.',
      jsonSchemaExamples: ['2006-01-02T15:04:05.999999999Z07:00'],
      readOnly: true,
    }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      task: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      retry: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          self: '/api/v2/tasks/1/runs/1',
          task: '/api/v2/tasks/1',
          retry: '/api/v2/tasks/1/runs/1/retry',
        },
      ],
      readOnly: true,
    }),
  ),
})

export type Run = Schema.Schema.Type<typeof RunSchema>

export const RunsSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema),
  runs: Schema.optionalKey(Schema.Array(RunSchema)),
})

export type Runs = Schema.Schema.Type<typeof RunsSchema>

export const RunManuallySchema = Schema.Struct({
  scheduledFor: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)\nused for the run's `now` option.\nDefault is the server _now_ time.\n",
    }),
  ),
})

export type RunManually = Schema.Schema.Type<typeof RunManuallySchema>

export const UserResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The user ID.\n', readOnly: true })),
  name: Schema.String.annotate({ description: 'The user name.\n' }),
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({
      description: "The status of a user.\nAn inactive user can't read or write resources.\n",
    }),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }).annotate({ jsonSchemaExamples: [{ self: '/api/v2/users/1' }], readOnly: true }),
  ),
})

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const FlagsSchema = Schema.Unknown

export type Flags = Schema.Schema.Type<typeof FlagsSchema>

export const ResourceMemberSchema = (() => {
  const M0 = UserResponseSchema
  const M1 = Schema.Struct({
    role: Schema.Literal('member').pipe(Schema.withDecodingDefault(Effect.succeed('member'))),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ResourceMember = Schema.Schema.Type<typeof ResourceMemberSchema>

export const ResourceMembersSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  users: Schema.optionalKey(Schema.Array(ResourceMemberSchema)),
})

export type ResourceMembers = Schema.Schema.Type<typeof ResourceMembersSchema>

export const ResourceOwnerSchema = (() => {
  const M0 = UserResponseSchema
  const M1 = Schema.Struct({
    role: Schema.Literal('owner').pipe(Schema.withDecodingDefault(Effect.succeed('owner'))),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ResourceOwner = Schema.Schema.Type<typeof ResourceOwnerSchema>

export const ResourceOwnersSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  users: Schema.optionalKey(Schema.Array(ResourceOwnerSchema)),
})

export type ResourceOwners = Schema.Schema.Type<typeof ResourceOwnersSchema>

export const FluxSuggestionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type FluxSuggestion = Schema.Schema.Type<typeof FluxSuggestionSchema>

export const FluxSuggestionsSchema = Schema.Struct({
  funcs: Schema.optionalKey(Schema.Array(FluxSuggestionSchema)),
})

export type FluxSuggestions = Schema.Schema.Type<typeof FluxSuggestionsSchema>

export const RoutesSchema = Schema.Struct({
  authorizations: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  backup: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  buckets: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  dashboards: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  external: Schema.optionalKey(
    Schema.Struct({
      statusFeed: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  variables: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  me: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  notificationRules: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  notificationEndpoints: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  flags: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  invocableScripts: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  labels: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  orgs: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  query: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      ast: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      analyze: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      suggestions: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  restore: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  setup: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  signin: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  signout: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  sources: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  scrapers: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  swagger: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  system: Schema.optionalKey(
    Schema.Struct({
      metrics: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      debug: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      health: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      ready: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  tasks: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  checks: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  telegraf: Schema.optionalKey(
    Schema.Struct({
      plugins: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  telegrafs: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  plugins: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  users: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  write: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  delete: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
})

export type Routes = Schema.Schema.Type<typeof RoutesSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.Literals([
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
  ]).annotate({ description: 'code is the machine-readable error code.', readOnly: true }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable message.', readOnly: true }),
  ),
  op: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes the logical code operation when the error occurred. Useful for debugging.',
      readOnly: true,
    }),
  ),
  err: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const LineProtocolErrorSchema = Schema.Struct({
  code: Schema.Literals([
    'internal error',
    'not found',
    'conflict',
    'invalid',
    'empty value',
    'unavailable',
  ]).annotate({ description: 'Code is the machine-readable error code.', readOnly: true }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable message.', readOnly: true }),
  ),
  op: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes the logical code operation when the error occurred. Useful for debugging.',
      readOnly: true,
    }),
  ),
  err: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    }),
  ),
  line: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'First line in the request body that contains malformed data.',
      readOnly: true,
    }),
  ),
})

export type LineProtocolError = Schema.Schema.Type<typeof LineProtocolErrorSchema>

export const LineProtocolLengthErrorSchema = Schema.Struct({
  code: Schema.Literal('invalid').annotate({
    description: 'Code is the machine-readable error code.',
    readOnly: true,
  }),
  message: Schema.String.annotate({ description: 'Human-readable message.', readOnly: true }),
})

export type LineProtocolLengthError = Schema.Schema.Type<typeof LineProtocolLengthErrorSchema>

type FieldType = {
  value?: string
  type?: 'func' | 'field' | 'integer' | 'number' | 'regex' | 'wildcard'
  alias?: string
  args?: readonly FieldType[]
}

export const FieldSchema: Schema.Codec<FieldType, unknown> = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'value is the value of the field.  Meaning of the value is implied by the `type` key',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['func', 'field', 'integer', 'number', 'regex', 'wildcard']).annotate({
      description:
        '`type` describes the field type. `func` is a function. `field` is a field reference.',
    }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Alias overrides the field name in the returned response.  Applies only if type is `func`',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => FieldSchema)).annotate({
      description: 'Args are the arguments to the function',
    }),
  ),
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const ViewSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Struct({ self: Schema.optionalKey(Schema.String) }).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.String,
  properties: ViewPropertiesSchema,
})

export type View = Schema.Schema.Type<typeof ViewSchema>

export const ViewsSchema = Schema.Struct({
  links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
  views: Schema.optionalKey(Schema.Array(ViewSchema)),
})

export type Views = Schema.Schema.Type<typeof ViewsSchema>

export const CellUpdateSchema = Schema.Struct({
  x: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  y: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  w: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  h: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type CellUpdate = Schema.Schema.Type<typeof CellUpdateSchema>

export const CreateCellSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  x: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  y: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  w: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  h: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  usingView: Schema.optionalKey(
    Schema.String.annotate({ description: 'Makes a copy of the provided view.' }),
  ),
})

export type CreateCell = Schema.Schema.Type<typeof CreateCellSchema>

export const AnalyzeQueryResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        line: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        column: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        character: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        message: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type AnalyzeQueryResponse = Schema.Schema.Type<typeof AnalyzeQueryResponseSchema>

export const CellSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.String),
    }),
  ),
  x: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  y: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  w: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  h: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  viewID: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reference to a view from the views API.' }),
  ),
})

export type Cell = Schema.Schema.Type<typeof CellSchema>

export const CellWithViewPropertiesSchema = (() => {
  const M0 = CellSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    properties: Schema.optionalKey(ViewPropertiesSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CellWithViewProperties = Schema.Schema.Type<typeof CellWithViewPropertiesSchema>

export const CellsWithViewPropertiesSchema = Schema.Array(CellWithViewPropertiesSchema)

export type CellsWithViewProperties = Schema.Schema.Type<typeof CellsWithViewPropertiesSchema>

export const CellsSchema = Schema.Array(CellSchema)

export type Cells = Schema.Schema.Type<typeof CellsSchema>

export const SecretsSchema = Schema.Record(Schema.String, Schema.String).annotate({
  jsonSchemaExamples: [{ apikey: 'abc123xyz' }],
})

export type Secrets = Schema.Schema.Type<typeof SecretsSchema>

export const SecretKeysSchema = Schema.Struct({
  secrets: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type SecretKeys = Schema.Schema.Type<typeof SecretKeysSchema>

export const SecretKeysResponseSchema = (() => {
  const M0 = SecretKeysSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.Struct({
        self: Schema.optionalKey(Schema.String),
        org: Schema.optionalKey(Schema.String),
      }).annotate({ readOnly: true }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SecretKeysResponse = Schema.Schema.Type<typeof SecretKeysResponseSchema>

export const CreateDashboardRequestSchema = Schema.Struct({
  orgID: Schema.String.annotate({
    description: 'The ID of the organization that owns the dashboard.',
  }),
  name: Schema.String.annotate({ description: 'The user-facing name of the dashboard.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-facing description of the dashboard.' }),
  ),
})

export type CreateDashboardRequest = Schema.Schema.Type<typeof CreateDashboardRequestSchema>

export const DashboardWithViewPropertiesSchema = (() => {
  const M0 = CreateDashboardRequestSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.Struct({
        self: Schema.optionalKey(LinkSchema),
        cells: Schema.optionalKey(LinkSchema),
        members: Schema.optionalKey(LinkSchema),
        owners: Schema.optionalKey(LinkSchema),
        labels: Schema.optionalKey(LinkSchema),
        org: Schema.optionalKey(LinkSchema),
      }).annotate({
        jsonSchemaExamples: [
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
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    meta: Schema.optionalKey(
      Schema.Struct({
        createdAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    cells: Schema.optionalKey(CellsWithViewPropertiesSchema),
    labels: Schema.optionalKey(LabelsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DashboardWithViewProperties = Schema.Schema.Type<
  typeof DashboardWithViewPropertiesSchema
>

export const DashboardSchema = (() => {
  const M0 = CreateDashboardRequestSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.Struct({
        self: Schema.optionalKey(LinkSchema),
        cells: Schema.optionalKey(LinkSchema),
        members: Schema.optionalKey(LinkSchema),
        owners: Schema.optionalKey(LinkSchema),
        labels: Schema.optionalKey(LinkSchema),
        org: Schema.optionalKey(LinkSchema),
      }).annotate({
        jsonSchemaExamples: [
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
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    meta: Schema.optionalKey(
      Schema.Struct({
        createdAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    cells: Schema.optionalKey(CellsSchema),
    labels: Schema.optionalKey(LabelsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Dashboard = Schema.Schema.Type<typeof DashboardSchema>

export const DashboardsSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema),
  dashboards: Schema.optionalKey(Schema.Array(DashboardSchema)),
})

export type Dashboards = Schema.Schema.Type<typeof DashboardsSchema>

export const TelegrafPluginRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  plugins: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        alias: Schema.optionalKey(Schema.String),
        description: Schema.optionalKey(Schema.String),
        config: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({ buckets: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  config: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
})

export type TelegrafPluginRequest = Schema.Schema.Type<typeof TelegrafPluginRequestSchema>

export const TelegrafSchema = (() => {
  const M0 = TelegrafRequestSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    links: Schema.optionalKey(
      Schema.Struct({
        self: Schema.optionalKey(LinkSchema),
        labels: Schema.optionalKey(LinkSchema),
        members: Schema.optionalKey(LinkSchema),
        owners: Schema.optionalKey(LinkSchema),
      }).annotate({
        jsonSchemaExamples: [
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
    labels: Schema.optionalKey(LabelsSchema.annotate({ readOnly: true })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Telegraf = Schema.Schema.Type<typeof TelegrafSchema>

export const TelegrafsSchema = Schema.Struct({
  configurations: Schema.optionalKey(Schema.Array(TelegrafSchema)),
})

export type Telegrafs = Schema.Schema.Type<typeof TelegrafsSchema>

export const TelegrafPluginSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.String),
})

export type TelegrafPlugin = Schema.Schema.Type<typeof TelegrafPluginSchema>

export const TelegrafPluginsSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
  os: Schema.optionalKey(Schema.String),
  plugins: Schema.optionalKey(Schema.Array(TelegrafPluginSchema)),
})

export type TelegrafPlugins = Schema.Schema.Type<typeof TelegrafPluginsSchema>

export const IsOnboardingSchema = Schema.Struct({
  allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If `true`, the InfluxDB instance hasn't had initial setup;\n`false` otherwise.\n",
    }),
  ),
})

export type IsOnboarding = Schema.Schema.Type<typeof IsOnboardingSchema>

export const PasswordResetBodySchema = Schema.Struct({ password: Schema.String })

export type PasswordResetBody = Schema.Schema.Type<typeof PasswordResetBodySchema>

export const AddResourceMemberRequestBodySchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the user to add to the resource.\n' }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the user to add to the resource.\n' }),
  ),
})

export type AddResourceMemberRequestBody = Schema.Schema.Type<
  typeof AddResourceMemberRequestBodySchema
>

export const HealthCheckMeasureSchema = Schema.StructWithRest(
  Schema.Struct({ unit: Schema.String.annotate({ jsonSchemaExamples: ['shards'] }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['unit'].includes(key) || Schema.is(Schema.toEncoded(Schema.Number))(value),
      ),
    ),
  )
  .annotate({
    description:
      'A measure group: one or more numeric values that share a unit.\nDurations are float seconds with `unit: seconds`.\n',
    jsonSchemaExamples: [{ completed: 94, total: 200, unit: 'shards' }],
  })

export type HealthCheckMeasure = Schema.Schema.Type<typeof HealthCheckMeasureSchema>

type HealthCheckType = {
  name: string
  message?: string
  checks?: readonly HealthCheckType[]
  status: 'pass' | 'fail'
  version?: string
  commit?: string
  [key: string]: Schema.Schema.Type<typeof HealthCheckMeasureSchema>
}

export const HealthCheckSchema: Schema.Codec<HealthCheckType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String,
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Status detail. For a failing check, may contain the raw error text.\n',
      }),
    ),
    checks: Schema.optionalKey(Schema.Array(Schema.suspend(() => HealthCheckSchema))),
    status: Schema.Literals(['pass', 'fail']),
    version: Schema.optionalKey(
      Schema.String.annotate({ description: 'Build version. Returned only at the top level.' }),
    ),
    commit: Schema.optionalKey(
      Schema.String.annotate({ description: 'Build commit. Returned only at the top level.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['name', 'message', 'checks', 'status', 'version', 'commit'].includes(key) ||
          Schema.is(Schema.toEncoded(HealthCheckMeasureSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      'A health check.\nA check can also report measure groups, such as `progress` or `failures`.\nEach key other than `name`, `status`, `message`, and `checks` whose value\nis an object is a measure group.\n',
  })

export type HealthCheck = Schema.Schema.Type<typeof HealthCheckSchema>

export const ReadySchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literals(['ready', 'starting'])),
  started: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-03-13T10:09:33.891196-04:00'] }),
  ),
  up: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14m45.911966424s'] })),
  uptime: Schema.optionalKey(
    HealthCheckMeasureSchema.annotate({ description: 'Time since `started`, in float seconds.' }),
  ),
  checks: Schema.optionalKey(
    Schema.Array(HealthCheckSchema).annotate({
      description: "Ready gates that haven't passed.\nOmitted when `status` is `ready`.\n",
    }),
  ),
})

export type Ready = Schema.Schema.Type<typeof ReadySchema>

export const LabelCreateRequestSchema = Schema.Struct({
  orgID: Schema.String,
  name: Schema.String,
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
      jsonSchemaExamples: [{ color: 'ffb3b3', description: 'this is a description' }],
    }),
  ),
})

export type LabelCreateRequest = Schema.Schema.Type<typeof LabelCreateRequestSchema>

export const LabelUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
      }),
    ).annotate({ jsonSchemaExamples: [{ color: 'ffb3b3', description: 'this is a description' }] }),
  ),
})

export type LabelUpdate = Schema.Schema.Type<typeof LabelUpdateSchema>

export const LabelMappingSchema = Schema.Struct({
  labelID: Schema.String.annotate({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
}).annotate({ description: 'A _label mapping_ contains a `label` ID to attach to a resource.' })

export type LabelMapping = Schema.Schema.Type<typeof LabelMappingSchema>

export const LabelsResponseSchema = Schema.Struct({
  labels: Schema.optionalKey(LabelsSchema),
  links: Schema.optionalKey(LinksSchema),
})

export type LabelsResponse = Schema.Schema.Type<typeof LabelsResponseSchema>

export const LabelResponseSchema = Schema.Struct({
  label: Schema.optionalKey(LabelSchema),
  links: Schema.optionalKey(LinksSchema),
})

export type LabelResponse = Schema.Schema.Type<typeof LabelResponseSchema>

export const ASTResponseSchema = Schema.Struct({ ast: Schema.optionalKey(PackageSchema) }).annotate(
  { description: 'Contains the AST for the supplied Flux query' },
)

export type ASTResponse = Schema.Schema.Type<typeof ASTResponseSchema>

export const WritePrecisionSchema = Schema.Literals(['ms', 's', 'us', 'ns'])

export type WritePrecision = Schema.Schema.Type<typeof WritePrecisionSchema>

export const FluxResponseSchema = Schema.Struct({
  flux: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Rendered flux that backs the check or notification.' })

export type FluxResponse = Schema.Schema.Type<typeof FluxResponseSchema>

export const CheckPatchSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
})

export type CheckPatch = Schema.Schema.Type<typeof CheckPatchSchema>

export const PostCheckSchema = CheckDiscriminatorSchema

export type PostCheck = Schema.Schema.Type<typeof PostCheckSchema>

export const ChecksSchema = Schema.Struct({
  checks: Schema.optionalKey(Schema.Array(CheckSchema)),
  links: Schema.optionalKey(LinksSchema),
})

export type Checks = Schema.Schema.Type<typeof ChecksSchema>

export const RuleStatusLevelSchema = Schema.Literals([
  'UNKNOWN',
  'OK',
  'INFO',
  'CRIT',
  'WARN',
  'ANY',
]).annotate({ description: 'The state to record if check matches a criteria.' })

export type RuleStatusLevel = Schema.Schema.Type<typeof RuleStatusLevelSchema>

export const NotificationRuleUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
})

export type NotificationRuleUpdate = Schema.Schema.Type<typeof NotificationRuleUpdateSchema>

export const TagRuleSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals(['equal', 'notequal', 'equalregex', 'notequalregex']),
  ),
})

export type TagRule = Schema.Schema.Type<typeof TagRuleSchema>

export const StatusRuleSchema = Schema.Struct({
  currentLevel: Schema.optionalKey(RuleStatusLevelSchema),
  previousLevel: Schema.optionalKey(RuleStatusLevelSchema),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  period: Schema.optionalKey(Schema.String),
})

export type StatusRule = Schema.Schema.Type<typeof StatusRuleSchema>

export const NotificationRuleBaseSchema = Schema.Struct({
  latestCompleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      readOnly: true,
    }),
  ),
  lastRunStatus: Schema.optionalKey(
    Schema.Literals(['failed', 'success', 'canceled']).annotate({ readOnly: true }),
  ),
  lastRunError: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  endpointID: Schema.String,
  orgID: Schema.String.annotate({
    description: 'The ID of the organization that owns this notification rule.',
  }),
  taskID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the task associated with this notification rule.',
    }),
  ),
  ownerID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of creator used to create this notification rule.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  status: TaskStatusTypeSchema,
  name: Schema.String.annotate({
    description: 'Human-readable name describing the notification rule.',
  }),
  sleepUntil: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(
    Schema.String.annotate({ description: 'The notification repetition interval.' }),
  ),
  offset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Duration to delay after the schedule, before executing check.',
    }),
  ),
  runbookLink: Schema.optionalKey(Schema.String),
  limitEvery: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Don't notify me more than <limit> times every <limitEvery> seconds. If set, limit cannot be empty.",
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Don't notify me more than <limit> times every <limitEvery> seconds. If set, limitEvery cannot be empty.",
    }),
  ),
  tagRules: Schema.optionalKey(
    Schema.Array(TagRuleSchema).annotate({
      description: 'List of tag rules the notification rule attempts to match.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description of the notification rule.' }),
  ),
  statusRules: Schema.Array(StatusRuleSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of status rules the notification rule attempts to match.' }),
  labels: Schema.optionalKey(LabelsSchema),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(LinkSchema.annotate({ description: 'The URL for this endpoint.' })),
      labels: Schema.optionalKey(
        LinkSchema.annotate({
          description: 'The URL to retrieve labels for this notification rule.',
        }),
      ),
      members: Schema.optionalKey(
        LinkSchema.annotate({
          description: 'The URL to retrieve members for this notification rule.',
        }),
      ),
      owners: Schema.optionalKey(
        LinkSchema.annotate({
          description: 'The URL to retrieve owners for this notification rule.',
        }),
      ),
      query: Schema.optionalKey(
        LinkSchema.annotate({
          description: 'The URL to retrieve the Flux script for this notification rule.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
})

export type NotificationRuleBase = Schema.Schema.Type<typeof NotificationRuleBaseSchema>

export const SlackNotificationRuleBaseSchema = Schema.Struct({
  type: Schema.Literal('slack'),
  channel: Schema.optionalKey(Schema.String),
  messageTemplate: Schema.String,
})

export type SlackNotificationRuleBase = Schema.Schema.Type<typeof SlackNotificationRuleBaseSchema>

export const SlackNotificationRuleSchema = (() => {
  const M0 = NotificationRuleBaseSchema
  const M1 = SlackNotificationRuleBaseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SlackNotificationRule = Schema.Schema.Type<typeof SlackNotificationRuleSchema>

export const SMTPNotificationRuleBaseSchema = Schema.Struct({
  type: Schema.Literal('smtp'),
  subjectTemplate: Schema.String,
  bodyTemplate: Schema.optionalKey(Schema.String),
  to: Schema.String,
})

export type SMTPNotificationRuleBase = Schema.Schema.Type<typeof SMTPNotificationRuleBaseSchema>

export const SMTPNotificationRuleSchema = (() => {
  const M0 = NotificationRuleBaseSchema
  const M1 = SMTPNotificationRuleBaseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SMTPNotificationRule = Schema.Schema.Type<typeof SMTPNotificationRuleSchema>

export const PagerDutyNotificationRuleBaseSchema = Schema.Struct({
  type: Schema.Literal('pagerduty'),
  messageTemplate: Schema.String,
})

export type PagerDutyNotificationRuleBase = Schema.Schema.Type<
  typeof PagerDutyNotificationRuleBaseSchema
>

export const PagerDutyNotificationRuleSchema = (() => {
  const M0 = NotificationRuleBaseSchema
  const M1 = PagerDutyNotificationRuleBaseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagerDutyNotificationRule = Schema.Schema.Type<typeof PagerDutyNotificationRuleSchema>

export const HTTPNotificationRuleBaseSchema = Schema.Struct({
  type: Schema.Literal('http'),
  url: Schema.optionalKey(Schema.String),
})

export type HTTPNotificationRuleBase = Schema.Schema.Type<typeof HTTPNotificationRuleBaseSchema>

export const HTTPNotificationRuleSchema = (() => {
  const M0 = NotificationRuleBaseSchema
  const M1 = HTTPNotificationRuleBaseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type HTTPNotificationRule = Schema.Schema.Type<typeof HTTPNotificationRuleSchema>

export const TelegramNotificationRuleBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('telegram').annotate({
      description: 'The discriminator between other types of notification rules is "telegram".',
    }),
    messageTemplate: Schema.String.annotate({
      description: 'The message template as a flux interpolated string.',
    }),
    parseMode: Schema.optionalKey(
      Schema.Literals(['MarkdownV2', 'HTML', 'Markdown']).annotate({
        description:
          'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options. Defaults to "MarkdownV2".',
      }),
    ),
    disableWebPagePreview: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Disables preview of web links in the sent messages when "true". Defaults to "false".',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['channel'].every((key) => key in input)))

export type TelegramNotificationRuleBase = Schema.Schema.Type<
  typeof TelegramNotificationRuleBaseSchema
>

export const TelegramNotificationRuleSchema = (() => {
  const M0 = NotificationRuleBaseSchema
  const M1 = TelegramNotificationRuleBaseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TelegramNotificationRule = Schema.Schema.Type<typeof TelegramNotificationRuleSchema>

export const NotificationRuleDiscriminatorSchema = Schema.Union([
  (() => {
    const M0 = SlackNotificationRuleSchema
    const M1 = Schema.Struct({ type: Schema.Literal('slack') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SMTPNotificationRuleSchema
    const M1 = Schema.Struct({ type: Schema.Literal('smtp') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PagerDutyNotificationRuleSchema
    const M1 = Schema.Struct({ type: Schema.Literal('pagerduty') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = HTTPNotificationRuleSchema
    const M1 = Schema.Struct({ type: Schema.Literal('http') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TelegramNotificationRuleSchema
    const M1 = Schema.Struct({ type: Schema.Literal('telegram') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type NotificationRuleDiscriminator = Schema.Schema.Type<
  typeof NotificationRuleDiscriminatorSchema
>

export const NotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type NotificationRule = Schema.Schema.Type<typeof NotificationRuleSchema>

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type PostNotificationRule = Schema.Schema.Type<typeof PostNotificationRuleSchema>

export const NotificationRulesSchema = Schema.Struct({
  notificationRules: Schema.optionalKey(Schema.Array(NotificationRuleSchema)),
  links: Schema.optionalKey(LinksSchema),
})

export type NotificationRules = Schema.Schema.Type<typeof NotificationRulesSchema>

export const NotificationEndpointUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
})

export type NotificationEndpointUpdate = Schema.Schema.Type<typeof NotificationEndpointUpdateSchema>

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type NotificationEndpoint = Schema.Schema.Type<typeof NotificationEndpointSchema>

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type PostNotificationEndpoint = Schema.Schema.Type<typeof PostNotificationEndpointSchema>

export const NotificationEndpointsSchema = Schema.Struct({
  notificationEndpoints: Schema.optionalKey(Schema.Array(NotificationEndpointSchema)),
  links: Schema.optionalKey(LinksSchema),
})

export type NotificationEndpoints = Schema.Schema.Type<typeof NotificationEndpointsSchema>

export const DBRPSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The resource ID that InfluxDB uses to uniquely identify the database retention policy (DBRP) mapping.\n',
    readOnly: true,
  }),
  orgID: Schema.String.annotate({
    description:
      'An organization ID.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
  }),
  bucketID: Schema.String.annotate({
    description: 'A bucket ID.\nIdentifies the bucket used as the target for the translation.\n',
  }),
  database: Schema.String.annotate({
    description: 'A database name.\nIdentifies the InfluxDB v1 database.\n',
  }),
  retention_policy: Schema.String.annotate({
    description:
      'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
  }),
  default: Schema.Boolean.annotate({
    description:
      "If set to `true`, this DBRP mapping is the default retention policy\nfor the database (specified by the `database` property's value).\n",
  }),
  virtual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates an autogenerated, virtual mapping based on the bucket name. Currently only available in OSS.',
    }),
  ),
  links: Schema.optionalKey(LinksSchema),
})

export type DBRP = Schema.Schema.Type<typeof DBRPSchema>

export const DBRPsSchema = Schema.Struct({ content: Schema.optionalKey(Schema.Array(DBRPSchema)) })

export type DBRPs = Schema.Schema.Type<typeof DBRPsSchema>

export const DBRPUpdateSchema = Schema.Struct({
  retention_policy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\nTo remove the default mapping, set to `false`.\n",
    }),
  ),
})

export type DBRPUpdate = Schema.Schema.Type<typeof DBRPUpdateSchema>

export const DBRPCreateSchema = Schema.Struct({
  org: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An organization name.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
    }),
  ),
  orgID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An organization ID.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
    }),
  ),
  bucketID: Schema.String.annotate({
    description: 'A bucket ID.\nIdentifies the bucket used as the target for the translation.\n',
  }),
  database: Schema.String.annotate({
    description: 'A database name.\nIdentifies the InfluxDB v1 database.\n',
  }),
  retention_policy: Schema.String.annotate({
    description:
      'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
  }),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\n",
    }),
  ),
})

export type DBRPCreate = Schema.Schema.Type<typeof DBRPCreateSchema>

export const DBRPGetSchema = Schema.Struct({ content: Schema.optionalKey(DBRPSchema) })

export type DBRPGet = Schema.Schema.Type<typeof DBRPGetSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The user ID.', readOnly: true })),
  name: Schema.String.annotate({ description: 'The user name.' }),
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({ description: 'If `inactive`, the user is inactive.\nDefault is `active`.\n' }),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UsersSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  users: Schema.optionalKey(Schema.Array(UserResponseSchema)),
})

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const OnboardingRequestSchema = Schema.Struct({
  username: Schema.String,
  password: Schema.optionalKey(Schema.String),
  org: Schema.String,
  bucket: Schema.String,
  retentionPeriodSeconds: Schema.optionalKey(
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
  retentionPeriodHrs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authentication token to set on the initial user. If not specified, the server will generate a token.\n',
    }),
  ),
})

export type OnboardingRequest = Schema.Schema.Type<typeof OnboardingRequestSchema>

export const OnboardingResponseSchema = Schema.Struct({
  user: Schema.optionalKey(UserResponseSchema),
  org: Schema.optionalKey(OrganizationSchema),
  bucket: Schema.optionalKey(BucketSchema),
  auth: Schema.optionalKey(AuthorizationSchema),
})

export type OnboardingResponse = Schema.Schema.Type<typeof OnboardingResponseSchema>

export const VariableSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      org: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      labels: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  orgID: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  selected: Schema.optionalKey(Schema.Array(Schema.String)),
  labels: Schema.optionalKey(LabelsSchema),
  arguments: VariablePropertiesSchema,
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Variable = Schema.Schema.Type<typeof VariableSchema>

export const VariablesSchema = Schema.Struct({
  variables: Schema.optionalKey(Schema.Array(VariableSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type Variables = Schema.Schema.Type<typeof VariablesSchema>

export const SourceSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
      health: Schema.optionalKey(Schema.String),
      buckets: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
  default: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['v1', 'v2', 'self'])),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  insecureSkipVerify: Schema.optionalKey(Schema.Boolean),
  telegraf: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  sharedSecret: Schema.optionalKey(Schema.String),
  metaUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  defaultRP: Schema.optionalKey(Schema.String),
  languages: Schema.optionalKey(
    Schema.Array(Schema.Literals(['flux', 'influxql'])).annotate({ readOnly: true }),
  ),
})

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const SourcesSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  sources: Schema.optionalKey(Schema.Array(SourceSchema)),
})

export type Sources = Schema.Schema.Type<typeof SourcesSchema>

export const ScraperTargetRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the scraper target.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('prometheus').annotate({ description: 'The type of the metrics to be parsed.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the metrics endpoint.',
      jsonSchemaExamples: ['http://localhost:9090/metrics'],
    }),
  ),
  orgID: Schema.optionalKey(Schema.String.annotate({ description: 'The organization ID.' })),
  bucketID: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the bucket to write to.' }),
  ),
  allowInsecure: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Skip TLS verification on endpoint.',
  }),
})

export type ScraperTargetRequest = Schema.Schema.Type<typeof ScraperTargetRequestSchema>

export const ScraperTargetResponseSchema = (() => {
  const M0 = ScraperTargetRequestSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    org: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the organization.' }),
    ),
    bucket: Schema.optionalKey(Schema.String.annotate({ description: 'The bucket name.' })),
    links: Schema.optionalKey(
      Schema.Struct({
        self: Schema.optionalKey(LinkSchema),
        members: Schema.optionalKey(LinkSchema),
        owners: Schema.optionalKey(LinkSchema),
        bucket: Schema.optionalKey(LinkSchema),
        organization: Schema.optionalKey(LinkSchema),
      }).annotate({
        jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ScraperTargetResponse = Schema.Schema.Type<typeof ScraperTargetResponseSchema>

export const ScraperTargetResponsesSchema = Schema.Struct({
  configurations: Schema.optionalKey(Schema.Array(ScraperTargetResponseSchema)),
})

export type ScraperTargetResponses = Schema.Schema.Type<typeof ScraperTargetResponsesSchema>

export const ShardOwnerSchema = Schema.Struct({
  nodeID: Schema.Union([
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
    .annotate({ description: 'The ID of the node that owns the shard.' }),
})

export type ShardOwner = Schema.Schema.Type<typeof ShardOwnerSchema>

export const ShardOwnersSchema = Schema.Array(ShardOwnerSchema)

export type ShardOwners = Schema.Schema.Type<typeof ShardOwnersSchema>

export const ShardManifestSchema = Schema.Struct({
  id: Schema.Union([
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
  shardOwners: ShardOwnersSchema,
})

export type ShardManifest = Schema.Schema.Type<typeof ShardManifestSchema>

export const ShardManifestsSchema = Schema.Array(ShardManifestSchema)

export type ShardManifests = Schema.Schema.Type<typeof ShardManifestsSchema>

export const ShardGroupManifestSchema = Schema.Struct({
  id: Schema.Union([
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
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  endTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  truncatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  shards: ShardManifestsSchema,
})

export type ShardGroupManifest = Schema.Schema.Type<typeof ShardGroupManifestSchema>

export const ShardGroupManifestsSchema = Schema.Array(ShardGroupManifestSchema)

export type ShardGroupManifests = Schema.Schema.Type<typeof ShardGroupManifestsSchema>

export const SubscriptionManifestSchema = Schema.Struct({
  name: Schema.String,
  mode: Schema.String,
  destinations: Schema.Array(Schema.String),
})

export type SubscriptionManifest = Schema.Schema.Type<typeof SubscriptionManifestSchema>

export const SubscriptionManifestsSchema = Schema.Array(SubscriptionManifestSchema)

export type SubscriptionManifests = Schema.Schema.Type<typeof SubscriptionManifestsSchema>

export const RetentionPolicyManifestSchema = Schema.Struct({
  name: Schema.String,
  replicaN: Schema.Number.check(Schema.isInt()),
  duration: Schema.Union([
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
  shardGroupDuration: Schema.Union([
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
  shardGroups: ShardGroupManifestsSchema,
  subscriptions: SubscriptionManifestsSchema,
})

export type RetentionPolicyManifest = Schema.Schema.Type<typeof RetentionPolicyManifestSchema>

export const RetentionPolicyManifestsSchema = Schema.Array(RetentionPolicyManifestSchema)

export type RetentionPolicyManifests = Schema.Schema.Type<typeof RetentionPolicyManifestsSchema>

export const BucketMetadataManifestSchema = Schema.Struct({
  organizationID: Schema.String,
  organizationName: Schema.String,
  bucketID: Schema.String,
  bucketName: Schema.String,
  description: Schema.optionalKey(Schema.String),
  defaultRetentionPolicy: Schema.String,
  retentionPolicies: RetentionPolicyManifestsSchema,
})

export type BucketMetadataManifest = Schema.Schema.Type<typeof BucketMetadataManifestSchema>

export const BucketMetadataManifestsSchema = Schema.Array(BucketMetadataManifestSchema)

export type BucketMetadataManifests = Schema.Schema.Type<typeof BucketMetadataManifestsSchema>

export const MetadataBackupSchema = Schema.Struct({
  kv: Schema.instanceOf(File),
  sql: Schema.instanceOf(File),
  buckets: BucketMetadataManifestsSchema,
})

export type MetadataBackup = Schema.Schema.Type<typeof MetadataBackupSchema>

export const BucketShardMappingSchema = Schema.Struct({
  oldId: Schema.Union([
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
  newId: Schema.Union([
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
})

export type BucketShardMapping = Schema.Schema.Type<typeof BucketShardMappingSchema>

export const BucketShardMappingsSchema = Schema.Array(BucketShardMappingSchema)

export type BucketShardMappings = Schema.Schema.Type<typeof BucketShardMappingsSchema>

export const RestoredBucketMappingsSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'New ID of the restored bucket' }),
  name: Schema.String,
  shardMappings: BucketShardMappingsSchema,
})

export type RestoredBucketMappings = Schema.Schema.Type<typeof RestoredBucketMappingsSchema>

export const ConfigSchema = Schema.Struct({ config: Schema.optionalKey(Schema.Struct({})) })

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const RemoteConnectionSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  orgID: Schema.String,
  description: Schema.optionalKey(Schema.String),
  remoteURL: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  remoteOrgID: Schema.optionalKey(Schema.String),
  allowInsecureTLS: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type RemoteConnection = Schema.Schema.Type<typeof RemoteConnectionSchema>

export const RemoteConnectionsSchema = Schema.Struct({
  remotes: Schema.optionalKey(Schema.Array(RemoteConnectionSchema)),
})

export type RemoteConnections = Schema.Schema.Type<typeof RemoteConnectionsSchema>

export const RemoteConnectionCreationRequestSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  orgID: Schema.String,
  remoteURL: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  remoteAPIToken: Schema.String,
  remoteOrgID: Schema.optionalKey(Schema.String),
  allowInsecureTLS: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type RemoteConnectionCreationRequest = Schema.Schema.Type<
  typeof RemoteConnectionCreationRequestSchema
>

export const RemoteConnectionUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  remoteURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  remoteAPIToken: Schema.optionalKey(Schema.String),
  remoteOrgID: Schema.optionalKey(Schema.String),
  allowInsecureTLS: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type RemoteConnectionUpdateRequest = Schema.Schema.Type<
  typeof RemoteConnectionUpdateRequestSchema
>

export const ReplicationSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  orgID: Schema.String,
  remoteID: Schema.String,
  localBucketID: Schema.String,
  remoteBucketID: Schema.optionalKey(Schema.String),
  remoteBucketName: Schema.optionalKey(Schema.String),
  maxQueueSizeBytes: Schema.Union([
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
  currentQueueSizeBytes: Schema.optionalKey(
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
  remainingBytesToBeSynced: Schema.optionalKey(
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
  latestResponseCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  latestErrorMessage: Schema.optionalKey(Schema.String),
  dropNonRetryableData: Schema.optionalKey(Schema.Boolean),
})

export type Replication = Schema.Schema.Type<typeof ReplicationSchema>

export const ReplicationsSchema = Schema.Struct({
  replications: Schema.optionalKey(Schema.Array(ReplicationSchema)),
})

export type Replications = Schema.Schema.Type<typeof ReplicationsSchema>

export const ReplicationCreationRequestSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  orgID: Schema.String,
  remoteID: Schema.String,
  localBucketID: Schema.String,
  remoteBucketID: Schema.optionalKey(Schema.String),
  remoteBucketName: Schema.optionalKey(Schema.String),
  maxQueueSizeBytes: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(33554430n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(67108860n))),
  dropNonRetryableData: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  maxAgeSeconds: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(604800n))),
})

export type ReplicationCreationRequest = Schema.Schema.Type<typeof ReplicationCreationRequestSchema>

export const ReplicationUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  remoteID: Schema.optionalKey(Schema.String),
  remoteBucketID: Schema.optionalKey(Schema.String),
  remoteBucketName: Schema.optionalKey(Schema.String),
  maxQueueSizeBytes: Schema.optionalKey(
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
        Schema.isGreaterThanOrEqualToBigInt(33554430n),
      ),
  ),
  dropNonRetryableData: Schema.optionalKey(Schema.Boolean),
  maxAgeSeconds: Schema.optionalKey(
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
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
  ),
})

export type ReplicationUpdateRequest = Schema.Schema.Type<typeof ReplicationUpdateRequestSchema>

export const TaskSchema = Schema.Struct({
  id: Schema.String.annotate({ readOnly: true }),
  orgID: Schema.String.annotate({
    description:
      'An [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) ID.\nSpecifies the organization that owns the task.\n',
  }),
  org: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) name.\nSpecifies the organization that owns the task.\n',
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the task.' }),
  ownerID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) ID.\nSpecifies the owner of the task.\n\nTo find a user ID, you can use the\n[`GET /api/v2/users` endpoint](#operation/GetUsers) to\nlist users.\n',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the task.' }),
  ),
  status: Schema.optionalKey(TaskStatusTypeSchema),
  labels: Schema.optionalKey(LabelsSchema),
  authorizationID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An authorization ID.\nSpecifies the authorization used when the task communicates with the query engine.\n\nTo find an authorization ID, use the\n[`GET /api/v2/authorizations` endpoint](#operation/GetAuthorizations) to\nlist authorizations.\n',
    }),
  ),
  flux: Schema.String.annotate({ description: 'The Flux script that the task executes.' }),
  every: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ).annotate({
      description:
        'The interval ([duration literal](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) at which the task runs. `every` also determines when the task first runs, depending on the specified time.',
    }),
  ),
  cron: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A [Cron expression](https://en.wikipedia.org/wiki/Cron#Overview) that defines the schedule on which the task runs. InfluxDB uses the system time when evaluating Cron expressions.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ).annotate({
      description:
        'A [duration](https://docs.influxdata.com/flux/v0.x/spec/lexical-elements/#duration-literals) to delay execution of the task after the scheduled time has elapsed. `0` removes the offset.',
    }),
  ),
  latestCompleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      readOnly: true,
    }),
  ),
  lastRunStatus: Schema.optionalKey(
    Schema.Literals(['failed', 'success', 'canceled']).annotate({ readOnly: true }),
  ),
  lastRunError: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(LinkSchema),
      owners: Schema.optionalKey(LinkSchema),
      members: Schema.optionalKey(LinkSchema),
      runs: Schema.optionalKey(LinkSchema),
      logs: Schema.optionalKey(LinkSchema),
      labels: Schema.optionalKey(LinkSchema),
    }).annotate({
      jsonSchemaExamples: [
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
})

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TasksSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema.annotate({ readOnly: true })),
  tasks: Schema.optionalKey(Schema.Array(TaskSchema)),
})

export type Tasks = Schema.Schema.Type<typeof TasksSchema>

export const TaskCreateRequestSchema = Schema.Struct({
  orgID: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the organization that owns this Task.' }),
  ),
  org: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the organization that owns this Task.' }),
  ),
  status: Schema.optionalKey(TaskStatusTypeSchema),
  flux: Schema.String.annotate({ description: 'The Flux script to run for this task.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description of the task.' }),
  ),
})

export type TaskCreateRequest = Schema.Schema.Type<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = Schema.Struct({
  status: Schema.optionalKey(TaskStatusTypeSchema),
  flux: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Flux script that the task runs.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Update the 'name' option in the flux script." }),
  ),
  every: Schema.optionalKey(
    Schema.String.annotate({ description: "Update the 'every' option in the flux script." }),
  ),
  cron: Schema.optionalKey(
    Schema.String.annotate({ description: "Update the 'cron' option in the flux script." }),
  ),
  offset: Schema.optionalKey(
    Schema.String.annotate({ description: "Update the 'offset' option in the flux script." }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Update the description of the task.' }),
  ),
})

export type TaskUpdateRequest = Schema.Schema.Type<typeof TaskUpdateRequestSchema>

export const TraceSpanParamsSchema = Schema.String
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
export const DescendingParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const SortByParamsSchema = Schema.String
export const AfterParamsSchema = Schema.String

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
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Literal('unauthorized').annotate({
            description: 'The HTTP status code description. Default is `unauthorized`.\n',
            readOnly: true,
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A human-readable message that may contain detail about the error.',
            readOnly: true,
          }),
        ),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const postSignoutHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getPingHandler = defineHandler({})

export const headPingHandler = defineHandler({})

export const getHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RoutesSchema),
})

export const getDbrpsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      bucketID: Schema.optionalKey(Schema.String),
      default: Schema.optionalKey(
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
      db: Schema.optionalKey(Schema.String),
      rp: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DBRPsSchema),
})

export const postDbrpsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DBRPCreateSchema),
  response: Schema.toStandardSchemaV1(DBRPSchema),
})

export const getDbrpsDbrpIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dbrpID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DBRPGetSchema),
})

export const deleteDbrpsDbrpIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dbrpID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchDbrpsDbrpIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dbrpID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DBRPUpdateSchema),
  response: Schema.toStandardSchemaV1(DBRPGetSchema),
})

export const getTelegrafPluginsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TelegrafPluginsSchema),
})

export const getTelegrafsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TelegrafsSchema),
})

export const postTelegrafsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TelegrafPluginRequestSchema),
  response: Schema.toStandardSchemaV1(TelegrafSchema),
})

export const getTelegrafsTelegrafIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      accept: Schema.Literals([
        'application/toml',
        'application/json',
        'application/octet-stream',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('application/toml'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TelegrafSchema),
})

export const putTelegrafsTelegrafIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TelegrafPluginRequestSchema),
  response: Schema.toStandardSchemaV1(TelegrafSchema),
})

export const deleteTelegrafsTelegrafIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getTelegrafsTelegrafIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelsResponseSchema),
})

export const postTelegrafsTelegrafIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LabelMappingSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const deleteTelegrafsTelegrafIDLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ telegrafID: Schema.String, labelID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getTelegrafsTelegrafIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceMembersSchema),
})

export const postTelegrafsTelegrafIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceMemberSchema),
})

export const deleteTelegrafsTelegrafIDMembersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userID: Schema.String, telegrafID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getTelegrafsTelegrafIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceOwnersSchema),
})

export const postTelegrafsTelegrafIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ telegrafID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceOwnerSchema),
})

export const deleteTelegrafsTelegrafIDOwnersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userID: Schema.String, telegrafID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getVariablesVariableIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelsResponseSchema),
})

export const postVariablesVariableIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LabelMappingSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const deleteVariablesVariableIDLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ variableID: Schema.String, labelID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getVariablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      orgID: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VariablesSchema),
})

export const postVariablesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(VariableSchema),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const getVariablesVariableIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const putVariablesVariableIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(VariableSchema),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const deleteVariablesVariableIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchVariablesVariableIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(VariableSchema),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const postWriteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String.annotate({ description: 'The organization name or ID.' }),
      orgID: Schema.optionalKey(Schema.String),
      bucket: Schema.String.annotate({ description: 'The bucket name or ID.' }),
      precision: Schema.optionalKey(WritePrecisionSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      'content-encoding': Schema.Literals(['gzip', 'identity'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
        .annotate({
          description:
            'Content coding.\nUse `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
        }),
      'content-type': Schema.Literals(['text/plain', 'text/plain; charset=utf-8'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('text/plain; charset=utf-8')))
        .annotate({
          description:
            '`text/plain` is the content type for line protocol. `UTF-8` is the default character set.\n',
        }),
      'content-length': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ description: 'The length in decimal number of octets.' }),
      ),
      accept: Schema.Literal('application/json')
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
        .annotate({ description: 'Error content type.' }),
    }),
  ),
})

export const postDeleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(
        Schema.String.annotate({ description: 'The organization name or ID.' }),
      ),
      bucket: Schema.optionalKey(Schema.String.annotate({ description: 'The bucket name or ID.' })),
      orgID: Schema.optionalKey(Schema.String.annotate({ description: 'The organization ID.' })),
      bucketID: Schema.optionalKey(Schema.String.annotate({ description: 'The bucket ID.' })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeletePredicateRequestSchema),
})

export const getLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelsResponseSchema),
})

export const postLabelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LabelCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const getLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const deleteLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LabelUpdateSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const getDashboardsDashboardIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include: Schema.optionalKey(Schema.Literal('properties')) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([DashboardSchema, DashboardWithViewPropertiesSchema]),
  ),
})

export const deleteDashboardsDashboardIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchDashboardsDashboardIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'optional, when provided will replace the name' }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'optional, when provided will replace the description',
        }),
      ),
      cells: Schema.optionalKey(
        CellWithViewPropertiesSchema.annotate({
          description:
            'optional, when provided will replace all existing cells with the cells provided',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DashboardSchema),
})

export const putDashboardsDashboardIDCellsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CellsSchema),
  response: Schema.toStandardSchemaV1(DashboardSchema),
})

export const postDashboardsDashboardIDCellsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateCellSchema),
  response: Schema.toStandardSchemaV1(CellSchema),
})

export const deleteDashboardsDashboardIDCellsCellIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dashboardID: Schema.String, cellID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchDashboardsDashboardIDCellsCellIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dashboardID: Schema.String, cellID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CellUpdateSchema),
  response: Schema.toStandardSchemaV1(CellSchema),
})

export const getDashboardsDashboardIDCellsCellIDViewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dashboardID: Schema.String, cellID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ViewSchema),
})

export const patchDashboardsDashboardIDCellsCellIDViewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dashboardID: Schema.String, cellID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ViewSchema),
  response: Schema.toStandardSchemaV1(ViewSchema),
})

export const getDashboardsDashboardIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelsResponseSchema),
})

export const postDashboardsDashboardIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LabelMappingSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const deleteDashboardsDashboardIDLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dashboardID: Schema.String, labelID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDashboardsDashboardIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceMembersSchema),
})

export const postDashboardsDashboardIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceMemberSchema),
})

export const deleteDashboardsDashboardIDMembersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userID: Schema.String, dashboardID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDashboardsDashboardIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceOwnersSchema),
})

export const postDashboardsDashboardIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceOwnerSchema),
})

export const deleteDashboardsDashboardIDOwnersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userID: Schema.String, dashboardID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDashboardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      descending: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      owner: Schema.optionalKey(Schema.String),
      sortBy: Schema.optionalKey(Schema.Literals(['ID', 'CreatedAt', 'UpdatedAt'])),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      orgID: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DashboardsSchema),
})

export const postDashboardsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateDashboardRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([DashboardSchema, DashboardWithViewPropertiesSchema]),
  ),
})

export const postQueryAstHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      'content-type': Schema.optionalKey(Schema.Literal('application/json')),
    }),
  ),
  json: Schema.toStandardSchemaV1(LanguageRequestSchema),
  response: Schema.toStandardSchemaV1(ASTResponseSchema),
})

export const getQuerySuggestionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FluxSuggestionsSchema),
})

export const getQuerySuggestionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FluxSuggestionSchema),
})

export const postQueryAnalyzeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      'content-type': Schema.optionalKey(Schema.Literal('application/json')),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuerySchema),
  response: Schema.toStandardSchemaV1(AnalyzeQueryResponseSchema),
})

export const postQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      orgID: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      'accept-encoding': Schema.Literals(['gzip', 'identity'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
        .annotate({
          description:
            'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
        }),
      'content-type': Schema.optionalKey(
        Schema.Literals(['application/json', 'application/vnd.flux']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuerySchema),
})

export const getBucketsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      after: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      orgID: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BucketsSchema),
})

export const postBucketsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PostBucketRequestSchema),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const getBucketsBucketIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const deleteBucketsBucketIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchBucketsBucketIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PatchBucketRequestSchema),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const getBucketsBucketIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelsResponseSchema),
})

export const postBucketsBucketIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LabelMappingSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const deleteBucketsBucketIDLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucketID: Schema.String, labelID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getBucketsBucketIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceMembersSchema),
})

export const postBucketsBucketIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceMemberSchema),
})

export const deleteBucketsBucketIDMembersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userID: Schema.String, bucketID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getBucketsBucketIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceOwnersSchema),
})

export const postBucketsBucketIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceOwnerSchema),
})

export const deleteBucketsBucketIDOwnersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userID: Schema.String, bucketID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getOrgsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      descending: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      org: Schema.optionalKey(Schema.String),
      orgID: Schema.optionalKey(Schema.String),
      userID: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationsSchema),
})

export const postOrgsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PostOrganizationRequestSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getOrgsOrgIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const deleteOrgsOrgIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchOrgsOrgIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PatchOrganizationRequestSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getOrgsOrgIDSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SecretKeysResponseSchema),
})

export const patchOrgsOrgIDSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(SecretsSchema),
})

export const getOrgsOrgIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceMembersSchema),
})

export const postOrgsOrgIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceMemberSchema),
})

export const deleteOrgsOrgIDMembersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getOrgsOrgIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceOwnersSchema),
})

export const postOrgsOrgIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceOwnerSchema),
})

export const deleteOrgsOrgIDOwnersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const postOrgsOrgIDSecretsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(SecretKeysSchema),
})

export const deleteOrgsOrgIDSecretsSecretIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgID: Schema.String, secretID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getResourcesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getStacksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.String,
      name: Schema.optionalKey(Schema.String),
      stackID: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ stacks: Schema.optionalKey(Schema.Array(StackSchema)) }),
  ),
})

export const postStacksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      urls: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(StackSchema),
})

export const getStacksStackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String })),
  response: Schema.toStandardSchemaV1(StackSchema),
})

export const deleteStacksStackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })),
})

export const patchStacksStackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
      templateURLs: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      additionalResources: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            resourceID: Schema.String,
            kind: Schema.String,
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StackSchema),
})

export const postStacksStackIdUninstallHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String })),
  response: Schema.toStandardSchemaV1(StackSchema),
})

export const postTemplatesApplyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TemplateApplySchema),
  response: Schema.toStandardSchemaV1(TemplateSummarySchema),
})

export const postTemplatesExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([TemplateExportByIDSchema, TemplateExportByNameSchema]),
  ),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const getTasksTaskIDRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      afterTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      beforeTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RunsSchema),
})

export const postTasksTaskIDRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RunManuallySchema),
  response: Schema.toStandardSchemaV1(RunSchema),
})

export const getTasksTaskIDRunsRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RunSchema),
})

export const deleteTasksTaskIDRunsRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const postTasksTaskIDRunsRunIDRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RunSchema),
})

export const getTasksTaskIDLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LogsSchema),
})

export const getTasksTaskIDRunsRunIDLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LogsSchema),
})

export const getTasksTaskIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelsResponseSchema),
})

export const postTasksTaskIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LabelMappingSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const deleteTasksTaskIDLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ taskID: Schema.String, labelID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getTasksTaskIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceMembersSchema),
})

export const postTasksTaskIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceMemberSchema),
})

export const deleteTasksTaskIDMembersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getTasksTaskIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceOwnersSchema),
})

export const postTasksTaskIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceOwnerSchema),
})

export const deleteTasksTaskIDOwnersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      orgID: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      type: Schema.optionalKey(Schema.Literals(['basic', 'system'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TasksSchema),
})

export const postTasksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TaskCreateRequestSchema),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const getTasksTaskIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const deleteTasksTaskIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchTasksTaskIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TaskUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const getFlagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FlagsSchema),
})

export const getMeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const putMePasswordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  cookie: Schema.toStandardSchemaV1(Schema.Struct({ 'influxdb-oss-session': Schema.String })),
  json: Schema.toStandardSchemaV1(PasswordResetBodySchema),
})

export const putUsersUserIDPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PasswordResetBodySchema),
})

export const postUsersUserIDPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PasswordResetBodySchema),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      after: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UsersSchema),
})

export const postUsersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const getUsersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const deleteUsersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchUsersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const getChecksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      orgID: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ChecksSchema),
})

export const postChecksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PostCheckSchema),
  response: Schema.toStandardSchemaV1(CheckSchema),
})

export const getChecksCheckIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CheckSchema),
})

export const putChecksCheckIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CheckSchema),
  response: Schema.toStandardSchemaV1(CheckSchema),
})

export const deleteChecksCheckIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchChecksCheckIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CheckPatchSchema),
  response: Schema.toStandardSchemaV1(CheckSchema),
})

export const getChecksCheckIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelsResponseSchema),
})

export const postChecksCheckIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LabelMappingSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const deleteChecksCheckIDLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ checkID: Schema.String, labelID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getChecksCheckIDQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FluxResponseSchema),
})

export const getNotificationRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      orgID: Schema.String,
      checkID: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)).annotate({
          jsonSchemaExamples: ['env:prod'],
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(NotificationRulesSchema),
})

export const postNotificationRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PostNotificationRuleSchema),
  response: Schema.toStandardSchemaV1(NotificationRuleSchema),
})

export const getNotificationRulesRuleIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(NotificationRuleSchema),
})

export const putNotificationRulesRuleIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(NotificationRuleSchema),
  response: Schema.toStandardSchemaV1(NotificationRuleSchema),
})

export const deleteNotificationRulesRuleIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchNotificationRulesRuleIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(NotificationRuleUpdateSchema),
  response: Schema.toStandardSchemaV1(NotificationRuleSchema),
})

export const getNotificationRulesRuleIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelsResponseSchema),
})

export const postNotificationRulesRuleIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LabelMappingSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const deleteNotificationRulesRuleIDLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ruleID: Schema.String, labelID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getNotificationRulesRuleIDQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FluxResponseSchema),
})

export const getNotificationEndpointsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      orgID: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(NotificationEndpointsSchema),
})

export const postNotificationEndpointsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PostNotificationEndpointSchema),
  response: Schema.toStandardSchemaV1(NotificationEndpointSchema),
})

export const getNotificationEndpointsEndpointIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(NotificationEndpointSchema),
})

export const putNotificationEndpointsEndpointIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(NotificationEndpointSchema),
  response: Schema.toStandardSchemaV1(NotificationEndpointSchema),
})

export const deleteNotificationEndpointsEndpointIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchNotificationEndpointsEndpointIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(NotificationEndpointUpdateSchema),
  response: Schema.toStandardSchemaV1(NotificationEndpointSchema),
})

export const getNotificationEndpointsEndpointIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelsResponseSchema),
})

export const postNotificationEndpointsEndpointIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LabelMappingSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const deleteNotificationEndpointsEndpointIDLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ endpointID: Schema.String, labelID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getAuthorizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userID: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
      orgID: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AuthorizationsSchema),
})

export const postAuthorizationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AuthorizationPostRequestSchema),
  response: Schema.toStandardSchemaV1(AuthorizationSchema),
})

export const getAuthorizationsAuthIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AuthorizationSchema),
})

export const deleteAuthorizationsAuthIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchAuthorizationsAuthIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AuthorizationUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AuthorizationSchema),
})

export const getDebugPprofAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cpu: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ).annotate({
          jsonSchemaExternalDocs: {
            description: 'InfluxDB duration',
            url: 'https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration',
          },
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDebugPprofAllocsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      debug: Schema.optionalKey(
        Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
      ),
      seconds: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDebugPprofBlockHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      debug: Schema.optionalKey(
        Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
      ),
      seconds: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDebugPprofCmdlineHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDebugPprofGoroutineHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      debug: Schema.optionalKey(
        Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
      ),
      seconds: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDebugPprofHeapHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      debug: Schema.optionalKey(
        Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
      ),
      seconds: Schema.optionalKey(Schema.String),
      gc: Schema.optionalKey(
        Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDebugPprofMutexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      debug: Schema.optionalKey(
        Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
      ),
      seconds: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDebugPprofProfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ seconds: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDebugPprofThreadcreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      debug: Schema.optionalKey(
        Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
      ),
      seconds: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDebugPprofTraceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ seconds: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getHealthHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(HealthCheckSchema),
})

export const getMetricsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getReadyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ReadySchema),
})

export const getSetupHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(IsOnboardingSchema),
})

export const postSetupHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(OnboardingRequestSchema),
  response: Schema.toStandardSchemaV1(OnboardingResponseSchema),
})

export const getSourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SourcesSchema),
})

export const postSourcesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(SourceSchema),
  response: Schema.toStandardSchemaV1(SourceSchema),
})

export const getSourcesSourceIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SourceSchema),
})

export const deleteSourcesSourceIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchSourcesSourceIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(SourceSchema),
  response: Schema.toStandardSchemaV1(SourceSchema),
})

export const getSourcesSourceIDHealthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(HealthCheckSchema),
})

export const getSourcesSourceIDBucketsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BucketsSchema),
})

export const getScrapersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      orgID: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ScraperTargetResponsesSchema),
})

export const postScrapersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ScraperTargetRequestSchema),
  response: Schema.toStandardSchemaV1(ScraperTargetResponseSchema),
})

export const getScrapersScraperTargetIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ScraperTargetResponseSchema),
})

export const deleteScrapersScraperTargetIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchScrapersScraperTargetIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ScraperTargetRequestSchema),
  response: Schema.toStandardSchemaV1(ScraperTargetResponseSchema),
})

export const getScrapersScraperTargetIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LabelsResponseSchema),
})

export const postScrapersScraperTargetIDLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LabelMappingSchema),
  response: Schema.toStandardSchemaV1(LabelResponseSchema),
})

export const deleteScrapersScraperTargetIDLabelsLabelIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ scraperTargetID: Schema.String, labelID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getScrapersScraperTargetIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceMembersSchema),
})

export const postScrapersScraperTargetIDMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceMemberSchema),
})

export const deleteScrapersScraperTargetIDMembersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userID: Schema.String, scraperTargetID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getScrapersScraperTargetIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceOwnersSchema),
})

export const postScrapersScraperTargetIDOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema),
  response: Schema.toStandardSchemaV1(ResourceOwnerSchema),
})

export const deleteScrapersScraperTargetIDOwnersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userID: Schema.String, scraperTargetID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getBackupKvHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const getBackupMetadataHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      'accept-encoding': Schema.Literals(['gzip', 'identity'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
        .annotate({
          description:
            'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
        }),
    }),
  ),
})

export const getBackupShardsShardIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      shardID: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      'accept-encoding': Schema.Literals(['gzip', 'identity'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
        .annotate({
          description:
            'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
        }),
      'gzip-compression-level': Schema.optionalKey(
        Schema.Literals(['none', 'default', 'speedy', 'full']),
      ),
    }),
  ),
})

export const postRestoreKvHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      'content-encoding': Schema.Literals(['gzip', 'identity'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
        .annotate({
          description:
            'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
        }),
      'content-type': Schema.Literal('application/octet-stream').pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'token is the root token for the instance after restore (this is overwritten during the restore)',
        }),
      ),
    }),
  ),
})

export const postRestoreSqlHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      'content-encoding': Schema.Literals(['gzip', 'identity'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
        .annotate({
          description:
            'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
        }),
      'content-type': Schema.Literal('application/octet-stream').pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
      ),
    }),
  ),
})

export const postRestoreBucketBucketIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      'content-type': Schema.Literal('application/octet-stream').pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postRestoreBucketMetadataHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(BucketMetadataManifestSchema),
  response: Schema.toStandardSchemaV1(RestoredBucketMappingsSchema),
})

export const postRestoreShardsShardIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shardID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'zap-trace-span': Schema.optionalKey(Schema.String),
      'content-encoding': Schema.Literals(['gzip', 'identity'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
        .annotate({
          description:
            'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
        }),
      'content-type': Schema.Literal('application/octet-stream').pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
      ),
    }),
  ),
})

export const getConfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSchema),
})

export const getRemotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.String,
      name: Schema.optionalKey(Schema.String),
      remoteURL: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RemoteConnectionsSchema),
})

export const postRemotesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RemoteConnectionCreationRequestSchema),
  response: Schema.toStandardSchemaV1(RemoteConnectionSchema),
})

export const getRemotesRemoteIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RemoteConnectionSchema),
})

export const deleteRemotesRemoteIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchRemotesRemoteIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RemoteConnectionUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(RemoteConnectionSchema),
})

export const getReplicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.String,
      name: Schema.optionalKey(Schema.String),
      remoteID: Schema.optionalKey(Schema.String),
      localBucketID: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ReplicationsSchema),
})

export const postReplicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      validate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ReplicationCreationRequestSchema),
  response: Schema.toStandardSchemaV1(ReplicationSchema),
})

export const getReplicationsReplicationIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ReplicationSchema),
})

export const deleteReplicationsReplicationIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchReplicationsReplicationIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      validate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ReplicationUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ReplicationSchema),
})

export const postReplicationsReplicationIDValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ replicationID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
  ),
})
