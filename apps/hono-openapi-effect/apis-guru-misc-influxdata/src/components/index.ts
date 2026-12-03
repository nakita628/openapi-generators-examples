import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const NodeTypeSchema = Schema.String.annotate({ description: 'Type of AST node' }).annotate({
  identifier: 'NodeType',
})

export type NodeType = Schema.Schema.Type<typeof NodeTypeSchema>

export const BadStatementSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String.annotate({ description: 'Raw source text' })),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({
    description: 'A placeholder for statements for which no correct statement nodes can be created',
  })
  .annotate({ identifier: 'BadStatement' })

export type BadStatement = Schema.Schema.Type<typeof BadStatementSchema>

export const IdentifierSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'A valid Flux identifier' })
  .annotate({ identifier: 'Identifier' })

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const StringLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Expressions begin and end with double quote marks' })
  .annotate({ identifier: 'StringLiteral' })

export type StringLiteral = Schema.Schema.Type<typeof StringLiteralSchema>

export const PropertyKeySchema = Schema.Union([IdentifierSchema, StringLiteralSchema]).annotate({
  identifier: 'PropertyKey',
})

export type PropertyKey = Schema.Schema.Type<typeof PropertyKeySchema>

export const BooleanLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.Boolean),
})
  .annotate({ description: 'Represents boolean values' })
  .annotate({ identifier: 'BooleanLiteral' })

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
})
  .annotate({
    description:
      "Represents an instant in time with nanosecond precision using the syntax of golang's RFC3339 Nanosecond variant",
  })
  .annotate({ identifier: 'DateTimeLiteral' })

export type DateTimeLiteral = Schema.Schema.Type<typeof DateTimeLiteralSchema>

export const DurationSchema = Schema.Struct({
  magnitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(NodeTypeSchema),
  unit: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'A pair consisting of length of time and the unit of time measured. It is the atomic unit from which all duration literals are composed.',
  })
  .annotate({ identifier: 'Duration' })

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const DurationLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  values: Schema.optionalKey(
    Schema.Array(DurationSchema).annotate({ description: 'Duration values' }),
  ),
})
  .annotate({
    description:
      "Represents the elapsed time between two instants as an int64 nanosecond count with syntax of golang's time.Duration",
  })
  .annotate({ identifier: 'DurationLiteral' })

export type DurationLiteral = Schema.Schema.Type<typeof DurationLiteralSchema>

export const FloatLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.Number),
})
  .annotate({
    description:
      'Represents floating point numbers according to the double representations defined by the IEEE-754-1985',
  })
  .annotate({ identifier: 'FloatLiteral' })

export type FloatLiteral = Schema.Schema.Type<typeof FloatLiteralSchema>

export const IntegerLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Represents integer numbers' })
  .annotate({ identifier: 'IntegerLiteral' })

export type IntegerLiteral = Schema.Schema.Type<typeof IntegerLiteralSchema>

export const PipeLiteralSchema = Schema.Struct({ type: Schema.optionalKey(NodeTypeSchema) })
  .annotate({
    description:
      'Represents a specialized literal value, indicating the left hand value of a pipe expression',
  })
  .annotate({ identifier: 'PipeLiteral' })

export type PipeLiteral = Schema.Schema.Type<typeof PipeLiteralSchema>

export const RegexpLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'Expressions begin and end with `/` and are regular expressions with syntax accepted by RE2',
  })
  .annotate({ identifier: 'RegexpLiteral' })

export type RegexpLiteral = Schema.Schema.Type<typeof RegexpLiteralSchema>

export const UnsignedIntegerLiteralSchema = Schema.Struct({
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Represents integer numbers' })
  .annotate({ identifier: 'UnsignedIntegerLiteral' })

export type UnsignedIntegerLiteral = Schema.Schema.Type<typeof UnsignedIntegerLiteralSchema>

export const BuiltinStatementSchema = Schema.Struct({
  id: Schema.optionalKey(IdentifierSchema),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Declares a builtin identifier and its type' })
  .annotate({ identifier: 'BuiltinStatement' })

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
]).annotate({ identifier: 'Statement' })

export type Statement = Schema.Schema.Type<typeof StatementSchema>

type VariableAssignmentType = {
  id?: Schema.Schema.Type<typeof IdentifierSchema>
  init?: Schema.Schema.Type<typeof ExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const VariableAssignmentSchema: Schema.Codec<VariableAssignmentType, unknown> =
  Schema.Struct({
    id: Schema.optionalKey(IdentifierSchema),
    init: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
    type: Schema.optionalKey(NodeTypeSchema),
  })
    .annotate({ description: 'Represents the declaration of a variable' })
    .annotate({ identifier: 'VariableAssignment' })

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
]).annotate({ identifier: 'Expression' })

export type Expression = Schema.Schema.Type<typeof ExpressionSchema>

type ArrayExpressionType = {
  elements?: readonly Schema.Schema.Type<typeof ExpressionSchema>[]
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const ArrayExpressionSchema: Schema.Codec<ArrayExpressionType, unknown> = Schema.Struct({
  elements: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ExpressionSchema)).annotate({
      description: 'Elements of the array',
    }),
  ),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Used to create and directly specify the elements of an array object' })
  .annotate({ identifier: 'ArrayExpression' })

export type ArrayExpression = Schema.Schema.Type<typeof ArrayExpressionSchema>

type DictExpressionType = {
  elements?: readonly Schema.Schema.Type<typeof DictItemSchema>[]
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const DictExpressionSchema: Schema.Codec<DictExpressionType, unknown> = Schema.Struct({
  elements: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => DictItemSchema)).annotate({
      description: 'Elements of the dictionary',
    }),
  ),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Used to create and directly specify the elements of a dictionary' })
  .annotate({ identifier: 'DictExpression' })

export type DictExpression = Schema.Schema.Type<typeof DictExpressionSchema>

type DictItemType = {
  key?: Schema.Schema.Type<typeof ExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  val?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const DictItemSchema: Schema.Codec<DictItemType, unknown> = Schema.Struct({
  key: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  type: Schema.optionalKey(NodeTypeSchema),
  val: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
})
  .annotate({ description: 'A key/value pair in a dictionary' })
  .annotate({ identifier: 'DictItem' })

export type DictItem = Schema.Schema.Type<typeof DictItemSchema>

type FunctionExpressionType = {
  body?: Schema.Schema.Type<typeof NodeSchema>
  params?: readonly Schema.Schema.Type<typeof PropertySchema>[]
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const FunctionExpressionSchema: Schema.Codec<FunctionExpressionType, unknown> =
  Schema.Struct({
    body: Schema.optionalKey(Schema.suspend(() => NodeSchema)),
    params: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => PropertySchema)).annotate({
        description: 'Function parameters',
      }),
    ),
    type: Schema.optionalKey(NodeTypeSchema),
  })
    .annotate({ description: 'Function expression' })
    .annotate({ identifier: 'FunctionExpression' })

export type FunctionExpression = Schema.Schema.Type<typeof FunctionExpressionSchema>

type NodeType2 =
  | Schema.Schema.Type<typeof ExpressionSchema>
  | Schema.Schema.Type<typeof BlockSchema>

export const NodeSchema: Schema.Codec<NodeType2, unknown> = Schema.Union([
  Schema.suspend(() => ExpressionSchema),
  Schema.suspend(() => BlockSchema),
]).annotate({ identifier: 'Node' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

type BlockType = {
  body?: readonly Schema.Schema.Type<typeof StatementSchema>[]
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const BlockSchema: Schema.Codec<BlockType, unknown> = Schema.Struct({
  body: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => StatementSchema)).annotate({ description: 'Block body' }),
  ),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'A set of statements' })
  .annotate({ identifier: 'Block' })

export type Block = Schema.Schema.Type<typeof BlockSchema>

type PropertyType = {
  key?: Schema.Schema.Type<typeof PropertyKeySchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
  value?: Schema.Schema.Type<typeof ExpressionSchema>
}

export const PropertySchema: Schema.Codec<PropertyType, unknown> = Schema.Struct({
  key: Schema.optionalKey(PropertyKeySchema),
  type: Schema.optionalKey(NodeTypeSchema),
  value: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
})
  .annotate({ description: 'The value associated with a key' })
  .annotate({ identifier: 'Property' })

export type Property = Schema.Schema.Type<typeof PropertySchema>

type BinaryExpressionType = {
  left?: Schema.Schema.Type<typeof ExpressionSchema>
  operator?: string
  right?: Schema.Schema.Type<typeof ExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const BinaryExpressionSchema: Schema.Codec<BinaryExpressionType, unknown> = Schema.Struct({
  left: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  operator: Schema.optionalKey(Schema.String),
  right: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'uses binary operators to act on two operands in an expression' })
  .annotate({ identifier: 'BinaryExpression' })

export type BinaryExpression = Schema.Schema.Type<typeof BinaryExpressionSchema>

type CallExpressionType = {
  arguments?: readonly Schema.Schema.Type<typeof ExpressionSchema>[]
  callee?: Schema.Schema.Type<typeof ExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const CallExpressionSchema: Schema.Codec<CallExpressionType, unknown> = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ExpressionSchema)).annotate({
      description: 'Function arguments',
    }),
  ),
  callee: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Represents a function call' })
  .annotate({ identifier: 'CallExpression' })

export type CallExpression = Schema.Schema.Type<typeof CallExpressionSchema>

type ConditionalExpressionType = {
  alternate?: Schema.Schema.Type<typeof ExpressionSchema>
  consequent?: Schema.Schema.Type<typeof ExpressionSchema>
  test?: Schema.Schema.Type<typeof ExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const ConditionalExpressionSchema: Schema.Codec<ConditionalExpressionType, unknown> =
  Schema.Struct({
    alternate: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
    consequent: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
    test: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
    type: Schema.optionalKey(NodeTypeSchema),
  })
    .annotate({
      description:
        'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
    })
    .annotate({ identifier: 'ConditionalExpression' })

export type ConditionalExpression = Schema.Schema.Type<typeof ConditionalExpressionSchema>

type LogicalExpressionType = {
  left?: Schema.Schema.Type<typeof ExpressionSchema>
  operator?: string
  right?: Schema.Schema.Type<typeof ExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const LogicalExpressionSchema: Schema.Codec<LogicalExpressionType, unknown> = Schema.Struct({
  left: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  operator: Schema.optionalKey(Schema.String),
  right: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({
    description:
      'Represents the rule conditions that collectively evaluate to either true or false',
  })
  .annotate({ identifier: 'LogicalExpression' })

export type LogicalExpression = Schema.Schema.Type<typeof LogicalExpressionSchema>

type MemberExpressionType = {
  object?: Schema.Schema.Type<typeof ExpressionSchema>
  property?: Schema.Schema.Type<typeof PropertyKeySchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const MemberExpressionSchema: Schema.Codec<MemberExpressionType, unknown> = Schema.Struct({
  object: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  property: Schema.optionalKey(PropertyKeySchema),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Represents accessing a property of an object' })
  .annotate({ identifier: 'MemberExpression' })

export type MemberExpression = Schema.Schema.Type<typeof MemberExpressionSchema>

type IndexExpressionType = {
  array?: Schema.Schema.Type<typeof ExpressionSchema>
  index?: Schema.Schema.Type<typeof ExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const IndexExpressionSchema: Schema.Codec<IndexExpressionType, unknown> = Schema.Struct({
  array: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  index: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Represents indexing into an array' })
  .annotate({ identifier: 'IndexExpression' })

export type IndexExpression = Schema.Schema.Type<typeof IndexExpressionSchema>

type ObjectExpressionType = {
  properties?: readonly Schema.Schema.Type<typeof PropertySchema>[]
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const ObjectExpressionSchema: Schema.Codec<ObjectExpressionType, unknown> = Schema.Struct({
  properties: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PropertySchema)).annotate({
      description: 'Object properties',
    }),
  ),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Allows the declaration of an anonymous object within a declaration' })
  .annotate({ identifier: 'ObjectExpression' })

export type ObjectExpression = Schema.Schema.Type<typeof ObjectExpressionSchema>

type ParenExpressionType = {
  expression?: Schema.Schema.Type<typeof ExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const ParenExpressionSchema: Schema.Codec<ParenExpressionType, unknown> = Schema.Struct({
  expression: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Represents an expression wrapped in parenthesis' })
  .annotate({ identifier: 'ParenExpression' })

export type ParenExpression = Schema.Schema.Type<typeof ParenExpressionSchema>

type PipeExpressionType = {
  argument?: Schema.Schema.Type<typeof ExpressionSchema>
  call?: Schema.Schema.Type<typeof CallExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const PipeExpressionSchema: Schema.Codec<PipeExpressionType, unknown> = Schema.Struct({
  argument: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  call: Schema.optionalKey(Schema.suspend(() => CallExpressionSchema)),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Call expression with pipe argument' })
  .annotate({ identifier: 'PipeExpression' })

export type PipeExpression = Schema.Schema.Type<typeof PipeExpressionSchema>

type UnaryExpressionType = {
  argument?: Schema.Schema.Type<typeof ExpressionSchema>
  operator?: string
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const UnaryExpressionSchema: Schema.Codec<UnaryExpressionType, unknown> = Schema.Struct({
  argument: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  operator: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Uses operators to act on a single operand in an expression' })
  .annotate({ identifier: 'UnaryExpression' })

export type UnaryExpression = Schema.Schema.Type<typeof UnaryExpressionSchema>

type MemberAssignmentType = {
  init?: Schema.Schema.Type<typeof ExpressionSchema>
  member?: Schema.Schema.Type<typeof MemberExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const MemberAssignmentSchema: Schema.Codec<MemberAssignmentType, unknown> = Schema.Struct({
  init: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  member: Schema.optionalKey(Schema.suspend(() => MemberExpressionSchema)),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Object property assignment' })
  .annotate({ identifier: 'MemberAssignment' })

export type MemberAssignment = Schema.Schema.Type<typeof MemberAssignmentSchema>

type ExpressionStatementType = {
  expression?: Schema.Schema.Type<typeof ExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const ExpressionStatementSchema: Schema.Codec<ExpressionStatementType, unknown> =
  Schema.Struct({
    expression: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
    type: Schema.optionalKey(NodeTypeSchema),
  })
    .annotate({
      description:
        'May consist of an expression that does not return a value and is executed solely for its side-effects',
    })
    .annotate({ identifier: 'ExpressionStatement' })

export type ExpressionStatement = Schema.Schema.Type<typeof ExpressionStatementSchema>

type ReturnStatementType = {
  argument?: Schema.Schema.Type<typeof ExpressionSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const ReturnStatementSchema: Schema.Codec<ReturnStatementType, unknown> = Schema.Struct({
  argument: Schema.optionalKey(Schema.suspend(() => ExpressionSchema)),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Defines an expression to return' })
  .annotate({ identifier: 'ReturnStatement' })

export type ReturnStatement = Schema.Schema.Type<typeof ReturnStatementSchema>

type OptionStatementType = {
  assignment?:
    | Schema.Schema.Type<typeof VariableAssignmentSchema>
    | Schema.Schema.Type<typeof MemberAssignmentSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const OptionStatementSchema: Schema.Codec<OptionStatementType, unknown> = Schema.Struct({
  assignment: Schema.optionalKey(
    Schema.Union([
      Schema.suspend(() => VariableAssignmentSchema),
      Schema.suspend(() => MemberAssignmentSchema),
    ]),
  ),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'A single variable declaration' })
  .annotate({ identifier: 'OptionStatement' })

export type OptionStatement = Schema.Schema.Type<typeof OptionStatementSchema>

type TestStatementType = {
  assignment?: Schema.Schema.Type<typeof VariableAssignmentSchema>
  type?: Schema.Schema.Type<typeof NodeTypeSchema>
}

export const TestStatementSchema: Schema.Codec<TestStatementType, unknown> = Schema.Struct({
  assignment: Schema.optionalKey(Schema.suspend(() => VariableAssignmentSchema)),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Declares a Flux test case' })
  .annotate({ identifier: 'TestStatement' })

export type TestStatement = Schema.Schema.Type<typeof TestStatementSchema>

export const ImportDeclarationSchema = Schema.Struct({
  as: Schema.optionalKey(IdentifierSchema),
  path: Schema.optionalKey(StringLiteralSchema),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Declares a package import' })
  .annotate({ identifier: 'ImportDeclaration' })

export type ImportDeclaration = Schema.Schema.Type<typeof ImportDeclarationSchema>

export const PackageClauseSchema = Schema.Struct({
  name: Schema.optionalKey(IdentifierSchema),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Defines a package identifier' })
  .annotate({ identifier: 'PackageClause' })

export type PackageClause = Schema.Schema.Type<typeof PackageClauseSchema>

export const FileSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.Array(StatementSchema).annotate({ description: 'List of Flux statements' }),
  ),
  imports: Schema.optionalKey(
    Schema.Array(ImportDeclarationSchema).annotate({ description: 'A list of package imports' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the file.' })),
  package: Schema.optionalKey(PackageClauseSchema),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Represents a source from a single file' })
  .annotate({ identifier: 'File' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const PackageSchema = Schema.Struct({
  files: Schema.optionalKey(Schema.Array(FileSchema).annotate({ description: 'Package files' })),
  package: Schema.optionalKey(Schema.String.annotate({ description: 'Package name' })),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'Package import path' })),
  type: Schema.optionalKey(NodeTypeSchema),
})
  .annotate({ description: 'Represents a complete package source tree.' })
  .annotate({ identifier: 'Package' })

export type Package = Schema.Schema.Type<typeof PackageSchema>

export const ASTResponseSchema = Schema.Struct({ ast: Schema.optionalKey(PackageSchema) })
  .annotate({ description: 'Contains the AST for the supplied Flux query' })
  .annotate({ identifier: 'ASTResponse' })

export type ASTResponse = Schema.Schema.Type<typeof ASTResponseSchema>

export const AddResourceMemberRequestBodySchema = Schema.Struct({
  id: Schema.String,
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AddResourceMemberRequestBody' })

export type AddResourceMemberRequestBody = Schema.Schema.Type<
  typeof AddResourceMemberRequestBodySchema
>

export const AnalyzeQueryResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        character: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        column: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        line: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        message: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'AnalyzeQueryResponse' })

export type AnalyzeQueryResponse = Schema.Schema.Type<typeof AnalyzeQueryResponseSchema>

export const AuthorizationUpdateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the token.' }),
  ),
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({
      description:
        'If inactive the token is inactive and requests using the token will be rejected.',
    }),
}).annotate({ identifier: 'AuthorizationUpdateRequest' })

export type AuthorizationUpdateRequest = Schema.Schema.Type<typeof AuthorizationUpdateRequestSchema>

export const LinkSchema = Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
  .annotate({ description: 'URI of resource.', readOnly: true })
  .annotate({ identifier: 'Link' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const ResourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If ID is set that is a permission for a specific resource. if it is not set it is a permission for all resources of that resource type.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional name of the resource if the resource has a name field.',
    }),
  ),
  org: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional name of the organization of the organization with orgID.',
    }),
  ),
  orgID: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If orgID is set that is a permission for all resources owned my that org. if it is not set it is a permission for all resources of that resource type.',
    }),
  ),
  type: Schema.Literals([
    'authorizations',
    'buckets',
    'dashboards',
    'orgs',
    'sources',
    'tasks',
    'telegrafs',
    'users',
    'variables',
    'scrapers',
    'secrets',
    'labels',
    'views',
    'documents',
    'notificationRules',
    'notificationEndpoints',
    'checks',
    'dbrp',
    'notebooks',
  ]),
}).annotate({ identifier: 'Resource' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const PermissionSchema = Schema.Struct({
  action: Schema.Literals(['read', 'write']),
  resource: ResourceSchema,
}).annotate({ identifier: 'Permission' })

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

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
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    links: Schema.optionalKey(
      Schema.Struct({
        self: Schema.optionalKey(LinkSchema.annotate({ readOnly: true })),
        user: Schema.optionalKey(LinkSchema.annotate({ readOnly: true })),
      }).annotate({
        jsonSchemaExamples: [{ self: '/api/v2/authorizations/1', user: '/api/v2/users/12' }],
        readOnly: true,
      }),
    ),
    org: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the org token is scoped to.',
        readOnly: true,
      }),
    ),
    orgID: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of org that authorization is scoped to.' }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(PermissionSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'List of permissions for an auth.  An auth must have at least one Permission.',
        }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Passed via the Authorization Header and Token Authentication type.',
        readOnly: true,
      }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    user: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of user that created and owns the token.',
        readOnly: true,
      }),
    ),
    userID: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of user that created and owns the token.',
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
})().annotate({ identifier: 'Authorization' })

export type Authorization = Schema.Schema.Type<typeof AuthorizationSchema>

export const AuthorizationPostRequestSchema = (() => {
  const M0 = AuthorizationUpdateRequestSchema
  const M1 = Schema.Struct({
    orgID: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of org that authorization is scoped to.' }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(PermissionSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'List of permissions for an auth.  An auth must have at least one Permission.',
        }),
    ),
    userID: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of user that authorization is scoped to.' }),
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
})().annotate({ identifier: 'AuthorizationPostRequest' })

export type AuthorizationPostRequest = Schema.Schema.Type<typeof AuthorizationPostRequestSchema>

export const LinksSchema = Schema.Struct({
  next: Schema.optionalKey(LinkSchema),
  prev: Schema.optionalKey(LinkSchema),
  self: LinkSchema,
}).annotate({ identifier: 'Links' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const AuthorizationsSchema = Schema.Struct({
  authorizations: Schema.optionalKey(Schema.Array(AuthorizationSchema)),
  links: Schema.optionalKey(LinksSchema.annotate({ readOnly: true })),
}).annotate({ identifier: 'Authorizations' })

export type Authorizations = Schema.Schema.Type<typeof AuthorizationsSchema>

export const AxisScaleSchema = Schema.Literals(['log', 'linear'])
  .annotate({ description: 'Scale is the axis formatting scale. Supported: "log", "linear"' })
  .annotate({ identifier: 'AxisScale' })

export type AxisScale = Schema.Schema.Type<typeof AxisScaleSchema>

export const AxisSchema = Schema.Struct({
  base: Schema.optionalKey(
    Schema.Literals(['', '2', '10']).annotate({
      description: 'Base represents the radix for formatting axis values.',
    }),
  ),
  bounds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0), Schema.isMaxLength(2))
      .annotate({
        description:
          'The extents of an axis in the form [lower, upper]. Clients determine whether bounds are to be inclusive or exclusive of their limits',
      }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label is a description of this Axis' }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Prefix represents a label prefix for formatting axis values.',
    }),
  ),
  scale: Schema.optionalKey(AxisScaleSchema),
  suffix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Suffix represents a label suffix for formatting axis values.',
    }),
  ),
})
  .annotate({ description: 'The description of a particular axis for a visualization.' })
  .annotate({ identifier: 'Axis' })

export type Axis = Schema.Schema.Type<typeof AxisSchema>

export const AxesSchema = Schema.Struct({ x: AxisSchema, y: AxisSchema })
  .annotate({ description: "The viewport for a View's visualizations" })
  .annotate({ identifier: 'Axes' })

export type Axes = Schema.Schema.Type<typeof AxesSchema>

export const DashboardColorSchema = Schema.Struct({
  hex: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 7, { expected: 'a string of 7 characters' }),
  ).annotate({ description: 'The hex number of the color' }),
  id: Schema.String.annotate({ description: 'The unique ID of the view color.' }),
  name: Schema.String.annotate({ description: 'The user-facing name of the hex color.' }),
  type: Schema.Literals(['min', 'max', 'threshold', 'scale', 'text', 'background']).annotate({
    description: 'Type is how the color is used.',
  }),
  value: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'The data value mapped to this color.' }),
})
  .annotate({ description: 'Defines an encoding of data value into color space.' })
  .annotate({ identifier: 'DashboardColor' })

export type DashboardColor = Schema.Schema.Type<typeof DashboardColorSchema>

export const XYGeomSchema = Schema.Literals([
  'line',
  'step',
  'stacked',
  'bar',
  'monotoneX',
]).annotate({ identifier: 'XYGeom' })

export type XYGeom = Schema.Schema.Type<typeof XYGeomSchema>

export const BuilderFunctionsTypeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BuilderFunctionsType' })

export type BuilderFunctionsType = Schema.Schema.Type<typeof BuilderFunctionsTypeSchema>

export const BuilderAggregateFunctionTypeSchema = Schema.Literals(['filter', 'group']).annotate({
  identifier: 'BuilderAggregateFunctionType',
})

export type BuilderAggregateFunctionType = Schema.Schema.Type<
  typeof BuilderAggregateFunctionTypeSchema
>

export const BuilderTagsTypeSchema = Schema.Struct({
  aggregateFunctionType: Schema.optionalKey(BuilderAggregateFunctionTypeSchema),
  key: Schema.optionalKey(Schema.String),
  values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'BuilderTagsType' })

export type BuilderTagsType = Schema.Schema.Type<typeof BuilderTagsTypeSchema>

export const BuilderConfigSchema = Schema.Struct({
  aggregateWindow: Schema.optionalKey(
    Schema.Struct({
      fillValues: Schema.optionalKey(Schema.Boolean),
      period: Schema.optionalKey(Schema.String),
    }),
  ),
  buckets: Schema.optionalKey(Schema.Array(Schema.String)),
  functions: Schema.optionalKey(Schema.Array(BuilderFunctionsTypeSchema)),
  tags: Schema.optionalKey(Schema.Array(BuilderTagsTypeSchema)),
}).annotate({ identifier: 'BuilderConfig' })

export type BuilderConfig = Schema.Schema.Type<typeof BuilderConfigSchema>

export const QueryEditModeSchema = Schema.Literals(['builder', 'advanced']).annotate({
  identifier: 'QueryEditMode',
})

export type QueryEditMode = Schema.Schema.Type<typeof QueryEditModeSchema>

export const DashboardQuerySchema = Schema.Struct({
  builderConfig: Schema.optionalKey(BuilderConfigSchema),
  editMode: Schema.optionalKey(QueryEditModeSchema),
  name: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The text of the Flux query.' })),
}).annotate({ identifier: 'DashboardQuery' })

export type DashboardQuery = Schema.Schema.Type<typeof DashboardQuerySchema>

export const StaticLegendSchema = Schema.Struct({
  colorizeRows: Schema.optionalKey(Schema.Boolean),
  heightRatio: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  hide: Schema.optionalKey(Schema.Boolean),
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
})
  .annotate({ description: 'StaticLegend represents the options specific to the static legend' })
  .annotate({ identifier: 'StaticLegend' })

export type StaticLegend = Schema.Schema.Type<typeof StaticLegendSchema>

export const BandViewPropertiesSchema = Schema.Struct({
  axes: AxesSchema,
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  generateYAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  geom: XYGeomSchema,
  hoverDimension: Schema.optionalKey(Schema.Literals(['auto', 'x', 'y', 'xy'])),
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lowerColumn: Schema.optionalKey(Schema.String),
  mainColumn: Schema.optionalKey(Schema.String),
  note: Schema.String,
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  staticLegend: Schema.optionalKey(StaticLegendSchema),
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('band'),
  upperColumn: Schema.optionalKey(Schema.String),
  xColumn: Schema.optionalKey(Schema.String),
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
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yColumn: Schema.optionalKey(Schema.String),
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
  yTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'BandViewProperties' })

export type BandViewProperties = Schema.Schema.Type<typeof BandViewPropertiesSchema>

export const LabelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
      jsonSchemaExamples: [{ color: 'ffb3b3', description: 'this is a description' }],
    }),
  ),
}).annotate({ identifier: 'Label' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const LabelsSchema = Schema.Array(LabelSchema).annotate({ identifier: 'Labels' })

export type Labels = Schema.Schema.Type<typeof LabelsSchema>

export const RetentionRuleSchema = Schema.Struct({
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
    .annotate({
      description:
        'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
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
      .annotate({ description: 'Shard duration measured in seconds.' }),
  ),
  type: Schema.Literal('expire').pipe(Schema.withDecodingDefault(Effect.succeed('expire'))),
}).annotate({ identifier: 'RetentionRule' })

export type RetentionRule = Schema.Schema.Type<typeof RetentionRuleSchema>

export const RetentionRulesSchema = Schema.Array(RetentionRuleSchema)
  .annotate({ description: 'Rules to expire or retain data.  No rules means data never expires.' })
  .annotate({ identifier: 'RetentionRules' })

export type RetentionRules = Schema.Schema.Type<typeof RetentionRulesSchema>

export const SchemaTypeSchema = Schema.Literals(['implicit', 'explicit']).annotate({
  identifier: 'SchemaType',
})

export type SchemaType = Schema.Schema.Type<typeof SchemaTypeSchema>

export const BucketSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  labels: Schema.optionalKey(LabelsSchema),
  links: Schema.optionalKey(
    Schema.Struct({
      labels: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve labels for this bucket' }),
      ),
      members: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve members that can read this bucket' }),
      ),
      org: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve parent organization for this bucket' }),
      ),
      owners: Schema.optionalKey(
        LinkSchema.annotate({
          description: 'URL to retrieve owners that can read and write to this bucket.',
        }),
      ),
      self: Schema.optionalKey(LinkSchema.annotate({ description: 'URL for this bucket' })),
      write: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to write line protocol for this bucket' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          labels: '/api/v2/buckets/1/labels',
          members: '/api/v2/buckets/1/members',
          org: '/api/v2/orgs/2',
          owners: '/api/v2/buckets/1/owners',
          self: '/api/v2/buckets/1',
          write: '/api/v2/write?org=2&amp;bucket=1',
        },
      ],
      readOnly: true,
    }),
  ),
  name: Schema.String,
  orgID: Schema.optionalKey(Schema.String),
  retentionRules: RetentionRulesSchema,
  rp: Schema.optionalKey(Schema.String),
  schemaType: SchemaTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('implicit'))),
  type: Schema.Literals(['user', 'system'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('user')))
    .annotate({ readOnly: true }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Bucket' })

export type Bucket = Schema.Schema.Type<typeof BucketSchema>

export const BucketsSchema = Schema.Struct({
  buckets: Schema.optionalKey(Schema.Array(BucketSchema)),
  links: Schema.optionalKey(LinksSchema.annotate({ readOnly: true })),
}).annotate({ identifier: 'Buckets' })

export type Buckets = Schema.Schema.Type<typeof BucketsSchema>

export const CellSchema = Schema.Struct({
  h: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(Schema.String),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.String),
    }),
  ),
  viewID: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reference to a view from the views API.' }),
  ),
  w: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  x: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  y: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Cell' })

export type Cell = Schema.Schema.Type<typeof CellSchema>

export const CellUpdateSchema = Schema.Struct({
  h: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  w: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  x: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  y: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'CellUpdate' })

export type CellUpdate = Schema.Schema.Type<typeof CellUpdateSchema>

export const DecimalPlacesSchema = Schema.Struct({
  digits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of digits after decimal to display',
    }),
  ),
  isEnforced: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether decimal point setting should be enforced',
    }),
  ),
})
  .annotate({
    description:
      'Indicates whether decimal places should be enforced, and how many digits it should show.',
  })
  .annotate({ identifier: 'DecimalPlaces' })

export type DecimalPlaces = Schema.Schema.Type<typeof DecimalPlacesSchema>

export const LinePlusSingleStatPropertiesSchema = Schema.Struct({
  axes: AxesSchema,
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  decimalPlaces: DecimalPlacesSchema,
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  generateYAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  hoverDimension: Schema.optionalKey(Schema.Literals(['auto', 'x', 'y', 'xy'])),
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  note: Schema.String,
  position: Schema.Literals(['overlaid', 'stacked']),
  prefix: Schema.String,
  queries: Schema.Array(DashboardQuerySchema),
  shadeBelow: Schema.optionalKey(Schema.Boolean),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  staticLegend: Schema.optionalKey(StaticLegendSchema),
  suffix: Schema.String,
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('line-plus-single-stat'),
  xColumn: Schema.optionalKey(Schema.String),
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
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yColumn: Schema.optionalKey(Schema.String),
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
  yTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'LinePlusSingleStatProperties' })

export type LinePlusSingleStatProperties = Schema.Schema.Type<
  typeof LinePlusSingleStatPropertiesSchema
>

export const XYViewPropertiesSchema = Schema.Struct({
  axes: AxesSchema,
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  generateYAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  geom: XYGeomSchema,
  hoverDimension: Schema.optionalKey(Schema.Literals(['auto', 'x', 'y', 'xy'])),
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  note: Schema.String,
  position: Schema.Literals(['overlaid', 'stacked']),
  queries: Schema.Array(DashboardQuerySchema),
  shadeBelow: Schema.optionalKey(Schema.Boolean),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  staticLegend: Schema.optionalKey(StaticLegendSchema),
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('xy'),
  xColumn: Schema.optionalKey(Schema.String),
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
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yColumn: Schema.optionalKey(Schema.String),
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
  yTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'XYViewProperties' })

export type XYViewProperties = Schema.Schema.Type<typeof XYViewPropertiesSchema>

export const SingleStatViewPropertiesSchema = Schema.Struct({
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  decimalPlaces: DecimalPlacesSchema,
  note: Schema.String,
  prefix: Schema.String,
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  staticLegend: Schema.optionalKey(StaticLegendSchema),
  suffix: Schema.String,
  tickPrefix: Schema.String,
  tickSuffix: Schema.String,
  type: Schema.Literal('single-stat'),
}).annotate({ identifier: 'SingleStatViewProperties' })

export type SingleStatViewProperties = Schema.Schema.Type<typeof SingleStatViewPropertiesSchema>

export const HistogramViewPropertiesSchema = Schema.Struct({
  binCount: Schema.Number.check(Schema.isInt()),
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  fillColumns: Schema.Array(Schema.String),
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  note: Schema.String,
  position: Schema.Literals(['overlaid', 'stacked']),
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  type: Schema.Literal('histogram'),
  xAxisLabel: Schema.String,
  xColumn: Schema.String,
  xDomain: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
}).annotate({ identifier: 'HistogramViewProperties' })

export type HistogramViewProperties = Schema.Schema.Type<typeof HistogramViewPropertiesSchema>

export const GaugeViewPropertiesSchema = Schema.Struct({
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  decimalPlaces: DecimalPlacesSchema,
  note: Schema.String,
  prefix: Schema.String,
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  suffix: Schema.String,
  tickPrefix: Schema.String,
  tickSuffix: Schema.String,
  type: Schema.Literal('gauge'),
}).annotate({ identifier: 'GaugeViewProperties' })

export type GaugeViewProperties = Schema.Schema.Type<typeof GaugeViewPropertiesSchema>

export const RenamableFieldSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name that a field is renamed to by the user.' }),
  ),
  internalName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The calculated name of a field.', readOnly: true }),
  ),
  visible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this field should be visible on the table.',
    }),
  ),
})
  .annotate({ description: 'Describes a field that can be renamed and made visible or invisible.' })
  .annotate({ identifier: 'RenamableField' })

export type RenamableField = Schema.Schema.Type<typeof RenamableFieldSchema>

export const TableViewPropertiesSchema = Schema.Struct({
  colors: Schema.Array(DashboardColorSchema).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  decimalPlaces: DecimalPlacesSchema,
  fieldOptions: Schema.Array(RenamableFieldSchema).annotate({
    description:
      'fieldOptions represent the fields retrieved by the query with customization options',
  }),
  note: Schema.String,
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  tableOptions: Schema.Struct({
    fixFirstColumn: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'fixFirstColumn indicates whether the first column of the table should be locked',
      }),
    ),
    sortBy: Schema.optionalKey(RenamableFieldSchema),
    verticalTimeAxis: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
      }),
    ),
    wrapping: Schema.optionalKey(
      Schema.Literals(['truncate', 'wrap', 'single-line']).annotate({
        description: 'Wrapping describes the text wrapping style to be used in table views',
      }),
    ),
  }),
  timeFormat: Schema.String.annotate({
    description:
      'timeFormat describes the display format for time values according to moment.js date formatting',
  }),
  type: Schema.Literal('table'),
}).annotate({ identifier: 'TableViewProperties' })

export type TableViewProperties = Schema.Schema.Type<typeof TableViewPropertiesSchema>

export const MarkdownViewPropertiesSchema = Schema.Struct({
  note: Schema.String,
  shape: Schema.Literal('chronograf-v2'),
  type: Schema.Literal('markdown'),
}).annotate({ identifier: 'MarkdownViewProperties' })

export type MarkdownViewProperties = Schema.Schema.Type<typeof MarkdownViewPropertiesSchema>

export const TaskStatusTypeSchema = Schema.Literals(['active', 'inactive']).annotate({
  identifier: 'TaskStatusType',
})

export type TaskStatusType = Schema.Schema.Type<typeof TaskStatusTypeSchema>

export const CheckBaseSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description of the check.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  labels: Schema.optionalKey(LabelsSchema),
  lastRunError: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  lastRunStatus: Schema.optionalKey(
    Schema.Literals(['failed', 'success', 'canceled']).annotate({ readOnly: true }),
  ),
  latestCompleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of latest scheduled, completed run, RFC3339.',
      readOnly: true,
    }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({
      labels: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve labels for this check' }),
      ),
      members: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve members for this check' }),
      ),
      owners: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve owners for this check' }),
      ),
      query: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve flux script for this check' }),
      ),
      self: Schema.optionalKey(LinkSchema.annotate({ description: 'URL for this check' })),
    }).annotate({
      jsonSchemaExamples: [
        {
          labels: '/api/v2/checks/1/labels',
          members: '/api/v2/checks/1/members',
          owners: '/api/v2/checks/1/owners',
          query: '/api/v2/checks/1/query',
          self: '/api/v2/checks/1',
        },
      ],
      readOnly: true,
    }),
  ),
  name: Schema.String,
  orgID: Schema.String.annotate({
    description: 'The ID of the organization that owns this check.',
  }),
  ownerID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of creator used to create this check.',
      readOnly: true,
    }),
  ),
  query: DashboardQuerySchema,
  status: Schema.optionalKey(TaskStatusTypeSchema),
  taskID: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the task associated with this check.' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'CheckBase' })

export type CheckBase = Schema.Schema.Type<typeof CheckBaseSchema>

export const CheckStatusLevelSchema = Schema.Literals(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN'])
  .annotate({ description: 'The state to record if check matches a criteria.' })
  .annotate({ identifier: 'CheckStatusLevel' })

export type CheckStatusLevel = Schema.Schema.Type<typeof CheckStatusLevelSchema>

export const DeadmanCheckSchema = (() => {
  const M0 = CheckBaseSchema
  const M1 = Schema.Struct({
    every: Schema.optionalKey(
      Schema.String.annotate({ description: 'Check repetition interval.' }),
    ),
    level: Schema.optionalKey(CheckStatusLevelSchema),
    offset: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Duration to delay after the schedule, before executing check.',
      }),
    ),
    reportZero: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If only zero values reported since time, trigger an alert',
      }),
    ),
    staleTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'String duration for time that a series is considered stale and should not trigger deadman.',
      }),
    ),
    statusMessageTemplate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The template used to generate and write a status message.',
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
    timeSince: Schema.optionalKey(
      Schema.String.annotate({ description: 'String duration before deadman triggers.' }),
    ),
    type: Schema.Literal('deadman'),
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
})().annotate({ identifier: 'DeadmanCheck' })

export type DeadmanCheck = Schema.Schema.Type<typeof DeadmanCheckSchema>

export const ThresholdBaseSchema = Schema.Struct({
  allValues: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, only alert if all values meet threshold.' }),
  ),
  level: Schema.optionalKey(CheckStatusLevelSchema),
}).annotate({ identifier: 'ThresholdBase' })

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
})().annotate({ identifier: 'GreaterThreshold' })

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
})().annotate({ identifier: 'LesserThreshold' })

export type LesserThreshold = Schema.Schema.Type<typeof LesserThresholdSchema>

export const RangeThresholdSchema = (() => {
  const M0 = ThresholdBaseSchema
  const M1 = Schema.Struct({
    max: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
    min: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
    type: Schema.Literal('range'),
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
})().annotate({ identifier: 'RangeThreshold' })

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
]).annotate({ identifier: 'Threshold' })

export type Threshold = Schema.Schema.Type<typeof ThresholdSchema>

export const ThresholdCheckSchema = (() => {
  const M0 = CheckBaseSchema
  const M1 = Schema.Struct({
    every: Schema.optionalKey(
      Schema.String.annotate({ description: 'Check repetition interval.' }),
    ),
    offset: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Duration to delay after the schedule, before executing check.',
      }),
    ),
    statusMessageTemplate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The template used to generate and write a status message.',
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
    thresholds: Schema.optionalKey(Schema.Array(ThresholdSchema)),
    type: Schema.Literal('threshold'),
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
})().annotate({ identifier: 'ThresholdCheck' })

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
})().annotate({ identifier: 'CustomCheck' })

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
]).annotate({ identifier: 'CheckDiscriminator' })

export type CheckDiscriminator = Schema.Schema.Type<typeof CheckDiscriminatorSchema>

export const CheckSchema = CheckDiscriminatorSchema

export type Check = Schema.Schema.Type<typeof CheckSchema>

export const CheckViewPropertiesSchema = Schema.Struct({
  check: Schema.optionalKey(CheckSchema),
  checkID: Schema.String,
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
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  type: Schema.Literal('check'),
}).annotate({ identifier: 'CheckViewProperties' })

export type CheckViewProperties = Schema.Schema.Type<typeof CheckViewPropertiesSchema>

export const ScatterViewPropertiesSchema = Schema.Struct({
  colors: Schema.Array(Schema.String).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  fillColumns: Schema.Array(Schema.String),
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  generateYAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  note: Schema.String,
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  symbolColumns: Schema.Array(Schema.String),
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('scatter'),
  xAxisLabel: Schema.String,
  xColumn: Schema.String,
  xDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  xPrefix: Schema.String,
  xSuffix: Schema.String,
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
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yAxisLabel: Schema.String,
  yColumn: Schema.String,
  yDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  yPrefix: Schema.String,
  ySuffix: Schema.String,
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
  yTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ScatterViewProperties' })

export type ScatterViewProperties = Schema.Schema.Type<typeof ScatterViewPropertiesSchema>

export const HeatmapViewPropertiesSchema = Schema.Struct({
  binSize: Schema.Number,
  colors: Schema.Array(Schema.String).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  generateYAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  note: Schema.String,
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('heatmap'),
  xAxisLabel: Schema.String,
  xColumn: Schema.String,
  xDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  xPrefix: Schema.String,
  xSuffix: Schema.String,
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
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yAxisLabel: Schema.String,
  yColumn: Schema.String,
  yDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  yPrefix: Schema.String,
  ySuffix: Schema.String,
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
  yTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'HeatmapViewProperties' })

export type HeatmapViewProperties = Schema.Schema.Type<typeof HeatmapViewPropertiesSchema>

export const MosaicViewPropertiesSchema = Schema.Struct({
  colors: Schema.Array(Schema.String).annotate({
    description: 'Colors define color encoding of data into a visualization',
  }),
  fillColumns: Schema.Array(Schema.String),
  generateXAxisTicks: Schema.optionalKey(Schema.Array(Schema.String)),
  hoverDimension: Schema.optionalKey(Schema.Literals(['auto', 'x', 'y', 'xy'])),
  legendColorizeRows: Schema.optionalKey(Schema.Boolean),
  legendHide: Schema.optionalKey(Schema.Boolean),
  legendOpacity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  legendOrientationThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  note: Schema.String,
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  timeFormat: Schema.optionalKey(Schema.String),
  type: Schema.Literal('mosaic'),
  xAxisLabel: Schema.String,
  xColumn: Schema.String,
  xDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  xPrefix: Schema.String,
  xSuffix: Schema.String,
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
  xTotalTicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yAxisLabel: Schema.String,
  yDomain: Schema.Array(Schema.Number).check(Schema.isMaxLength(2)),
  yLabelColumnSeparator: Schema.optionalKey(Schema.String),
  yLabelColumns: Schema.optionalKey(Schema.Array(Schema.String)),
  yPrefix: Schema.String,
  ySeriesColumns: Schema.Array(Schema.String),
  ySuffix: Schema.String,
}).annotate({ identifier: 'MosaicViewProperties' })

export type MosaicViewProperties = Schema.Schema.Type<typeof MosaicViewPropertiesSchema>

export const GeoViewLayerPropertiesSchema = Schema.Struct({
  type: Schema.Literals(['heatmap', 'circleMap', 'pointMap', 'trackMap']),
}).annotate({ identifier: 'GeoViewLayerProperties' })

export type GeoViewLayerProperties = Schema.Schema.Type<typeof GeoViewLayerPropertiesSchema>

export const GeoCircleViewLayerSchema = (() => {
  const M0 = GeoViewLayerPropertiesSchema
  const M1 = Schema.Struct({
    colorDimension: AxisSchema,
    colorField: Schema.String.annotate({ description: 'Circle color field' }),
    colors: Schema.Array(DashboardColorSchema).annotate({
      description: 'Colors define color encoding of data into a visualization',
    }),
    interpolateColors: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Interpolate circle color based on displayed value' }),
    ),
    radius: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum radius size in pixels',
      }),
    ),
    radiusDimension: AxisSchema,
    radiusField: Schema.String.annotate({ description: 'Radius field' }),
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
})().annotate({ identifier: 'GeoCircleViewLayer' })

export type GeoCircleViewLayer = Schema.Schema.Type<typeof GeoCircleViewLayerSchema>

export const GeoHeatMapViewLayerSchema = (() => {
  const M0 = GeoViewLayerPropertiesSchema
  const M1 = Schema.Struct({
    blur: Schema.Number.check(Schema.isInt()).annotate({ description: 'Blur for heatmap points' }),
    colors: Schema.Array(DashboardColorSchema).annotate({
      description: 'Colors define color encoding of data into a visualization',
    }),
    intensityDimension: AxisSchema,
    intensityField: Schema.String.annotate({ description: 'Intensity field' }),
    radius: Schema.Number.check(Schema.isInt()).annotate({ description: 'Radius size in pixels' }),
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
})().annotate({ identifier: 'GeoHeatMapViewLayer' })

export type GeoHeatMapViewLayer = Schema.Schema.Type<typeof GeoHeatMapViewLayerSchema>

export const GeoPointMapViewLayerSchema = (() => {
  const M0 = GeoViewLayerPropertiesSchema
  const M1 = Schema.Struct({
    colorDimension: AxisSchema,
    colorField: Schema.String.annotate({ description: 'Marker color field' }),
    colors: Schema.Array(DashboardColorSchema).annotate({
      description: 'Colors define color encoding of data into a visualization',
    }),
    isClustered: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Cluster close markers together' }),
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
})().annotate({ identifier: 'GeoPointMapViewLayer' })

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
})().annotate({ identifier: 'GeoTrackMapViewLayer' })

export type GeoTrackMapViewLayer = Schema.Schema.Type<typeof GeoTrackMapViewLayerSchema>

export const GeoViewLayerSchema = Schema.Union([
  GeoCircleViewLayerSchema,
  GeoHeatMapViewLayerSchema,
  GeoPointMapViewLayerSchema,
  GeoTrackMapViewLayerSchema,
]).annotate({ identifier: 'GeoViewLayer' })

export type GeoViewLayer = Schema.Schema.Type<typeof GeoViewLayerSchema>

export const GeoViewPropertiesSchema = Schema.Struct({
  allowPanAndZoom: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If true, map zoom and pan controls are enabled on the dashboard view',
  }),
  center: Schema.Struct({
    lat: Schema.Number.annotate({ description: 'Latitude of the center of the map' }),
    lon: Schema.Number.annotate({ description: 'Longitude of the center of the map' }),
  }).annotate({ description: 'Coordinates of the center of the map' }),
  colors: Schema.optionalKey(
    Schema.Array(DashboardColorSchema).annotate({
      description: 'Colors define color encoding of data into a visualization',
    }),
  ),
  detectCoordinateFields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
  }),
  layers: Schema.Array(GeoViewLayerSchema).annotate({
    description: 'List of individual layers shown in the map',
  }),
  mapStyle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Define map type - regular, satellite etc.' }),
  ),
  note: Schema.String,
  queries: Schema.Array(DashboardQuerySchema),
  shape: Schema.Literal('chronograf-v2'),
  showNoteWhenEmpty: Schema.Boolean.annotate({
    description: 'If true, will display note when empty',
  }),
  type: Schema.Literal('geo'),
  zoom: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(28),
  ).annotate({ description: 'Zoom level used for initial display of the map' }),
}).annotate({ identifier: 'GeoViewProperties' })

export type GeoViewProperties = Schema.Schema.Type<typeof GeoViewPropertiesSchema>

export const ViewPropertiesSchema = Schema.Union([
  LinePlusSingleStatPropertiesSchema,
  XYViewPropertiesSchema,
  SingleStatViewPropertiesSchema,
  HistogramViewPropertiesSchema,
  GaugeViewPropertiesSchema,
  TableViewPropertiesSchema,
  MarkdownViewPropertiesSchema,
  CheckViewPropertiesSchema,
  ScatterViewPropertiesSchema,
  HeatmapViewPropertiesSchema,
  MosaicViewPropertiesSchema,
  BandViewPropertiesSchema,
  GeoViewPropertiesSchema,
]).annotate({ identifier: 'ViewProperties' })

export type ViewProperties = Schema.Schema.Type<typeof ViewPropertiesSchema>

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
})().annotate({ identifier: 'CellWithViewProperties' })

export type CellWithViewProperties = Schema.Schema.Type<typeof CellWithViewPropertiesSchema>

export const CellsSchema = Schema.Array(CellSchema).annotate({ identifier: 'Cells' })

export type Cells = Schema.Schema.Type<typeof CellsSchema>

export const CellsWithViewPropertiesSchema = Schema.Array(CellWithViewPropertiesSchema).annotate({
  identifier: 'CellsWithViewProperties',
})

export type CellsWithViewProperties = Schema.Schema.Type<typeof CellsWithViewPropertiesSchema>

export const CheckPatchSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
}).annotate({ identifier: 'CheckPatch' })

export type CheckPatch = Schema.Schema.Type<typeof CheckPatchSchema>

export const ChecksSchema = Schema.Struct({
  checks: Schema.optionalKey(Schema.Array(CheckSchema)),
  links: Schema.optionalKey(LinksSchema),
}).annotate({ identifier: 'Checks' })

export type Checks = Schema.Schema.Type<typeof ChecksSchema>

export const ConstantVariablePropertiesSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('constant')),
  values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'ConstantVariableProperties' })

export type ConstantVariableProperties = Schema.Schema.Type<typeof ConstantVariablePropertiesSchema>

export const CreateCellSchema = Schema.Struct({
  h: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
  usingView: Schema.optionalKey(
    Schema.String.annotate({ description: 'Makes a copy of the provided view.' }),
  ),
  w: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  x: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  y: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'CreateCell' })

export type CreateCell = Schema.Schema.Type<typeof CreateCellSchema>

export const CreateDashboardRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-facing description of the dashboard.' }),
  ),
  name: Schema.String.annotate({ description: 'The user-facing name of the dashboard.' }),
  orgID: Schema.String.annotate({
    description: 'The ID of the organization that owns the dashboard.',
  }),
}).annotate({ identifier: 'CreateDashboardRequest' })

export type CreateDashboardRequest = Schema.Schema.Type<typeof CreateDashboardRequestSchema>

export const DBRPSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
  identifier: 'DBRP',
})

export type DBRP = Schema.Schema.Type<typeof DBRPSchema>

export const DBRPUpdateSchema = Schema.Struct({
  database: Schema.optionalKey(Schema.String.annotate({ description: 'InfluxDB v1 database' })),
  default: Schema.optionalKey(Schema.Boolean),
  links: Schema.optionalKey(LinksSchema),
  retention_policy: Schema.optionalKey(
    Schema.String.annotate({ description: 'InfluxDB v1 retention policy' }),
  ),
}).annotate({ identifier: 'DBRPUpdate' })

export type DBRPUpdate = Schema.Schema.Type<typeof DBRPUpdateSchema>

export const DBRPsSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(DBRPSchema)),
}).annotate({ identifier: 'DBRPs' })

export type DBRPs = Schema.Schema.Type<typeof DBRPsSchema>

export const DashboardSchema = (() => {
  const M0 = CreateDashboardRequestSchema
  const M1 = Schema.Struct({
    cells: Schema.optionalKey(CellsSchema),
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    labels: Schema.optionalKey(LabelsSchema),
    links: Schema.optionalKey(
      Schema.Struct({
        cells: Schema.optionalKey(LinkSchema),
        labels: Schema.optionalKey(LinkSchema),
        members: Schema.optionalKey(LinkSchema),
        org: Schema.optionalKey(LinkSchema),
        owners: Schema.optionalKey(LinkSchema),
        self: Schema.optionalKey(LinkSchema),
      }).annotate({
        jsonSchemaExamples: [
          {
            cells: '/api/v2/dashboards/1/cells',
            labels: '/api/v2/dashboards/1/labels',
            members: '/api/v2/dashboards/1/members',
            org: '/api/v2/labels/1',
            owners: '/api/v2/dashboards/1/owners',
            self: '/api/v2/dashboards/1',
          },
        ],
      }),
    ),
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
})().annotate({ identifier: 'Dashboard' })

export type Dashboard = Schema.Schema.Type<typeof DashboardSchema>

export const DashboardWithViewPropertiesSchema = (() => {
  const M0 = CreateDashboardRequestSchema
  const M1 = Schema.Struct({
    cells: Schema.optionalKey(CellsWithViewPropertiesSchema),
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    labels: Schema.optionalKey(LabelsSchema),
    links: Schema.optionalKey(
      Schema.Struct({
        cells: Schema.optionalKey(LinkSchema),
        labels: Schema.optionalKey(LinkSchema),
        members: Schema.optionalKey(LinkSchema),
        org: Schema.optionalKey(LinkSchema),
        owners: Schema.optionalKey(LinkSchema),
        self: Schema.optionalKey(LinkSchema),
      }).annotate({
        jsonSchemaExamples: [
          {
            cells: '/api/v2/dashboards/1/cells',
            labels: '/api/v2/dashboards/1/labels',
            members: '/api/v2/dashboards/1/members',
            org: '/api/v2/labels/1',
            owners: '/api/v2/dashboards/1/owners',
            self: '/api/v2/dashboards/1',
          },
        ],
      }),
    ),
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
})().annotate({ identifier: 'DashboardWithViewProperties' })

export type DashboardWithViewProperties = Schema.Schema.Type<
  typeof DashboardWithViewPropertiesSchema
>

export const DashboardsSchema = Schema.Struct({
  dashboards: Schema.optionalKey(Schema.Array(DashboardSchema)),
  links: Schema.optionalKey(LinksSchema),
}).annotate({ identifier: 'Dashboards' })

export type Dashboards = Schema.Schema.Type<typeof DashboardsSchema>

export const DeletePredicateRequestSchema = Schema.Struct({
  predicate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'InfluxQL-like delete statement',
      jsonSchemaExamples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
    }),
  ),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'RFC3339Nano' }),
  stop: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'RFC3339Nano' }),
})
  .annotate({ description: 'The delete predicate request.' })
  .annotate({ identifier: 'DeletePredicateRequest' })

export type DeletePredicateRequest = Schema.Schema.Type<typeof DeletePredicateRequestSchema>

export const DialectSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Array(Schema.Literals(['group', 'datatype', 'default']))
      .check(Schema.isUnique())
      .annotate({
        description: 'https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns',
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
    .annotate({ description: 'Character prefixed to comment strings' }),
  dateTimeFormat: Schema.Literals(['RFC3339', 'RFC3339Nano'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('RFC3339')))
    .annotate({ description: 'Format of timestamps' }),
  delimiter: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 1, { expected: 'a string of 1 character' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(',')))
    .annotate({ description: 'Separator between cells; the default is ,' }),
  header: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If true, the results will contain a header row',
  }),
})
  .annotate({
    description:
      'Dialect are options to change the default CSV output format; https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions',
  })
  .annotate({ identifier: 'Dialect' })

export type Dialect = Schema.Schema.Type<typeof DialectSchema>

export const DocumentMetaSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(Schema.String),
  name: Schema.String,
  templateID: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  version: Schema.String,
}).annotate({ identifier: 'DocumentMeta' })

export type DocumentMeta = Schema.Schema.Type<typeof DocumentMetaSchema>

export const DocumentSchema = Schema.Struct({
  content: Schema.Struct({}),
  id: Schema.String.annotate({ readOnly: true }),
  labels: Schema.optionalKey(LabelsSchema),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(LinkSchema.annotate({ description: 'The document URL.' })),
    }).annotate({
      jsonSchemaExamples: [{ self: '/api/v2/documents/templates/1' }],
      readOnly: true,
    }),
  ),
  meta: DocumentMetaSchema,
}).annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentCreateSchema = Schema.Struct({
  content: Schema.Struct({}),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of label IDs to be added as labels to the document.',
    }),
  ),
  meta: DocumentMetaSchema,
  org: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The organization Name. Specify either `orgID` or `org`.',
    }),
  ),
  orgID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The organization Name. Specify either `orgID` or `org`.',
    }),
  ),
}).annotate({ identifier: 'DocumentCreate' })

export type DocumentCreate = Schema.Schema.Type<typeof DocumentCreateSchema>

export const DocumentListEntrySchema = Schema.Struct({
  id: Schema.String.annotate({ readOnly: true }),
  labels: Schema.optionalKey(LabelsSchema),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(LinkSchema.annotate({ description: 'The document URL.' })),
    }).annotate({
      jsonSchemaExamples: [{ self: '/api/v2/documents/templates/1' }],
      readOnly: true,
    }),
  ),
  meta: DocumentMetaSchema,
}).annotate({ identifier: 'DocumentListEntry' })

export type DocumentListEntry = Schema.Schema.Type<typeof DocumentListEntrySchema>

export const DocumentUpdateSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Struct({})),
  meta: Schema.optionalKey(DocumentMetaSchema),
}).annotate({ identifier: 'DocumentUpdate' })

export type DocumentUpdate = Schema.Schema.Type<typeof DocumentUpdateSchema>

export const DocumentsSchema = Schema.Struct({
  documents: Schema.optionalKey(Schema.Array(DocumentListEntrySchema)),
}).annotate({ identifier: 'Documents' })

export type Documents = Schema.Schema.Type<typeof DocumentsSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.Literals([
    'internal error',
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
  err: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'err is a stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    }),
  ),
  message: Schema.String.annotate({
    description: 'message is a human-readable message.',
    readOnly: true,
  }),
  op: Schema.optionalKey(
    Schema.String.annotate({
      description: 'op describes the logical code operation during error. Useful for debugging.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

type FieldType = {
  alias?: string
  args?: readonly FieldType[]
  type?: 'func' | 'field' | 'integer' | 'number' | 'regex' | 'wildcard'
  value?: string
}

export const FieldSchema: Schema.Codec<FieldType, unknown> = Schema.Struct({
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
  type: Schema.optionalKey(
    Schema.Literals(['func', 'field', 'integer', 'number', 'regex', 'wildcard']).annotate({
      description:
        '`type` describes the field type. `func` is a function. `field` is a field reference.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'value is the value of the field.  Meaning of the value is implied by the `type` key',
    }),
  ),
}).annotate({ identifier: 'Field' })

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const FlagsSchema = Schema.Unknown.annotate({ identifier: 'Flags' })

export type Flags = Schema.Schema.Type<typeof FlagsSchema>

export const FluxResponseSchema = Schema.Struct({ flux: Schema.optionalKey(Schema.String) })
  .annotate({ description: 'Rendered flux that backs the check or notification.' })
  .annotate({ identifier: 'FluxResponse' })

export type FluxResponse = Schema.Schema.Type<typeof FluxResponseSchema>

export const FluxSuggestionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'FluxSuggestion' })

export type FluxSuggestion = Schema.Schema.Type<typeof FluxSuggestionSchema>

export const FluxSuggestionsSchema = Schema.Struct({
  funcs: Schema.optionalKey(Schema.Array(FluxSuggestionSchema)),
}).annotate({ identifier: 'FluxSuggestions' })

export type FluxSuggestions = Schema.Schema.Type<typeof FluxSuggestionsSchema>

export const NotificationEndpointTypeSchema = Schema.Literals([
  'slack',
  'pagerduty',
  'http',
  'telegram',
]).annotate({ identifier: 'NotificationEndpointType' })

export type NotificationEndpointType = Schema.Schema.Type<typeof NotificationEndpointTypeSchema>

export const NotificationEndpointBaseSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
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
  id: Schema.optionalKey(Schema.String),
  labels: Schema.optionalKey(LabelsSchema),
  links: Schema.optionalKey(
    Schema.Struct({
      labels: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve labels for this endpoint.' }),
      ),
      members: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve members for this endpoint.' }),
      ),
      owners: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve owners for this endpoint.' }),
      ),
      self: Schema.optionalKey(LinkSchema.annotate({ description: 'URL for this endpoint.' })),
    }).annotate({
      jsonSchemaExamples: [
        {
          labels: '/api/v2/notificationEndpoints/1/labels',
          members: '/api/v2/notificationEndpoints/1/members',
          owners: '/api/v2/notificationEndpoints/1/owners',
          self: '/api/v2/notificationEndpoints/1',
        },
      ],
      readOnly: true,
    }),
  ),
  name: Schema.String,
  orgID: Schema.optionalKey(Schema.String),
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({ description: 'The status of the endpoint.' }),
  type: NotificationEndpointTypeSchema,
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  userID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'NotificationEndpointBase' })

export type NotificationEndpointBase = Schema.Schema.Type<typeof NotificationEndpointBaseSchema>

export const HTTPNotificationEndpointSchema = (() => {
  const M0 = NotificationEndpointBaseSchema
  const M1 = Schema.Struct({
    authMethod: Schema.Literals(['none', 'basic', 'bearer']),
    contentTemplate: Schema.optionalKey(Schema.String),
    headers: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({ description: 'Customized headers.' }),
    ),
    method: Schema.Literals(['POST', 'GET', 'PUT']),
    password: Schema.optionalKey(Schema.String),
    token: Schema.optionalKey(Schema.String),
    url: Schema.String,
    username: Schema.optionalKey(Schema.String),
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
})().annotate({ identifier: 'HTTPNotificationEndpoint' })

export type HTTPNotificationEndpoint = Schema.Schema.Type<typeof HTTPNotificationEndpointSchema>

export const RuleStatusLevelSchema = Schema.Literals([
  'UNKNOWN',
  'OK',
  'INFO',
  'CRIT',
  'WARN',
  'ANY',
])
  .annotate({ description: 'The state to record if check matches a criteria.' })
  .annotate({ identifier: 'RuleStatusLevel' })

export type RuleStatusLevel = Schema.Schema.Type<typeof RuleStatusLevelSchema>

export const StatusRuleSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  currentLevel: Schema.optionalKey(RuleStatusLevelSchema),
  period: Schema.optionalKey(Schema.String),
  previousLevel: Schema.optionalKey(RuleStatusLevelSchema),
}).annotate({ identifier: 'StatusRule' })

export type StatusRule = Schema.Schema.Type<typeof StatusRuleSchema>

export const TagRuleSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals(['equal', 'notequal', 'equalregex', 'notequalregex']),
  ),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TagRule' })

export type TagRule = Schema.Schema.Type<typeof TagRuleSchema>

export const NotificationRuleBaseSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description of the notification rule.' }),
  ),
  endpointID: Schema.String,
  every: Schema.optionalKey(
    Schema.String.annotate({ description: 'The notification repetition interval.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  labels: Schema.optionalKey(LabelsSchema),
  lastRunError: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  lastRunStatus: Schema.optionalKey(
    Schema.Literals(['failed', 'success', 'canceled']).annotate({ readOnly: true }),
  ),
  latestCompleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of latest scheduled, completed run, RFC3339.',
      readOnly: true,
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limitEvery cannot be empty.",
    }),
  ),
  limitEvery: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limit cannot be empty.",
    }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({
      labels: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve labels for this notification rule.' }),
      ),
      members: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve members for this notification rule.' }),
      ),
      owners: Schema.optionalKey(
        LinkSchema.annotate({ description: 'URL to retrieve owners for this notification rule.' }),
      ),
      query: Schema.optionalKey(
        LinkSchema.annotate({
          description: 'URL to retrieve flux script for this notification rule.',
        }),
      ),
      self: Schema.optionalKey(LinkSchema.annotate({ description: 'URL for this endpoint.' })),
    }).annotate({
      jsonSchemaExamples: [
        {
          labels: '/api/v2/notificationRules/1/labels',
          members: '/api/v2/notificationRules/1/members',
          owners: '/api/v2/notificationRules/1/owners',
          query: '/api/v2/notificationRules/1/query',
          self: '/api/v2/notificationRules/1',
        },
      ],
      readOnly: true,
    }),
  ),
  name: Schema.String.annotate({
    description: 'Human-readable name describing the notification rule.',
  }),
  offset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Duration to delay after the schedule, before executing check.',
    }),
  ),
  orgID: Schema.String.annotate({
    description: 'The ID of the organization that owns this notification rule.',
  }),
  ownerID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of creator used to create this notification rule.',
      readOnly: true,
    }),
  ),
  runbookLink: Schema.optionalKey(Schema.String),
  sleepUntil: Schema.optionalKey(Schema.String),
  status: TaskStatusTypeSchema,
  statusRules: Schema.Array(StatusRuleSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of status rules the notification rule attempts to match.' }),
  tagRules: Schema.optionalKey(
    Schema.Array(TagRuleSchema).annotate({
      description: 'List of tag rules the notification rule attempts to match.',
    }),
  ),
  taskID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the task associated with this notification rule.',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'NotificationRuleBase' })

export type NotificationRuleBase = Schema.Schema.Type<typeof NotificationRuleBaseSchema>

export const HTTPNotificationRuleBaseSchema = Schema.Struct({
  type: Schema.Literal('http'),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'HTTPNotificationRuleBase' })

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
})().annotate({ identifier: 'HTTPNotificationRule' })

export type HTTPNotificationRule = Schema.Schema.Type<typeof HTTPNotificationRuleSchema>

type HealthCheckType = {
  checks?: readonly HealthCheckType[]
  commit?: string
  message?: string
  name: string
  status: 'pass' | 'fail'
  version?: string
}

export const HealthCheckSchema: Schema.Codec<HealthCheckType, unknown> = Schema.Struct({
  checks: Schema.optionalKey(Schema.Array(Schema.suspend(() => HealthCheckSchema))),
  commit: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  name: Schema.String,
  status: Schema.Literals(['pass', 'fail']),
  version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'HealthCheck' })

export type HealthCheck = Schema.Schema.Type<typeof HealthCheckSchema>

export const InfluxQLQuerySchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Bucket is to be used instead of the database and retention policy specified in the InfluxQL query.',
    }),
  ),
  query: Schema.String.annotate({ description: 'InfluxQL query execute.' }),
  type: Schema.optionalKey(
    Schema.Literal('influxql').annotate({ description: 'The type of query. Must be "influxql".' }),
  ),
})
  .annotate({ description: 'Query influx using the InfluxQL language' })
  .annotate({ identifier: 'InfluxQLQuery' })

export type InfluxQLQuery = Schema.Schema.Type<typeof InfluxQLQuerySchema>

export const IsOnboardingSchema = Schema.Struct({
  allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True means that the influxdb instance has NOT had initial setup; false means that the database has been setup.',
    }),
  ),
}).annotate({ identifier: 'IsOnboarding' })

export type IsOnboarding = Schema.Schema.Type<typeof IsOnboardingSchema>

export const LabelCreateRequestSchema = Schema.Struct({
  name: Schema.String,
  orgID: Schema.String,
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
      jsonSchemaExamples: [{ color: 'ffb3b3', description: 'this is a description' }],
    }),
  ),
}).annotate({ identifier: 'LabelCreateRequest' })

export type LabelCreateRequest = Schema.Schema.Type<typeof LabelCreateRequestSchema>

export const LabelMappingSchema = Schema.Struct({
  labelID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'LabelMapping' })

export type LabelMapping = Schema.Schema.Type<typeof LabelMappingSchema>

export const LabelResponseSchema = Schema.Struct({
  label: Schema.optionalKey(LabelSchema),
  links: Schema.optionalKey(LinksSchema),
}).annotate({ identifier: 'LabelResponse' })

export type LabelResponse = Schema.Schema.Type<typeof LabelResponseSchema>

export const LabelUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
      jsonSchemaExamples: [{ color: 'ffb3b3', description: 'this is a description' }],
    }),
  ),
}).annotate({ identifier: 'LabelUpdate' })

export type LabelUpdate = Schema.Schema.Type<typeof LabelUpdateSchema>

export const LabelsResponseSchema = Schema.Struct({
  labels: Schema.optionalKey(LabelsSchema),
  links: Schema.optionalKey(LinksSchema),
}).annotate({ identifier: 'LabelsResponse' })

export type LabelsResponse = Schema.Schema.Type<typeof LabelsResponseSchema>

export const LanguageRequestSchema = Schema.Struct({
  query: Schema.String.annotate({ description: 'Flux query script to be analyzed' }),
})
  .annotate({ description: 'Flux query to be analyzed.' })
  .annotate({ identifier: 'LanguageRequest' })

export type LanguageRequest = Schema.Schema.Type<typeof LanguageRequestSchema>

export const LineProtocolErrorSchema = Schema.Struct({
  code: Schema.Literals([
    'internal error',
    'not found',
    'conflict',
    'invalid',
    'empty value',
    'unavailable',
  ]).annotate({ description: 'Code is the machine-readable error code.', readOnly: true }),
  err: Schema.String.annotate({
    description:
      'Err is a stack of errors that occurred during processing of the request. Useful for debugging.',
    readOnly: true,
  }),
  line: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'First line within sent body containing malformed data',
      readOnly: true,
    }),
  ),
  message: Schema.String.annotate({
    description: 'Message is a human-readable message.',
    readOnly: true,
  }),
  op: Schema.String.annotate({
    description: 'Op describes the logical code operation during error. Useful for debugging.',
    readOnly: true,
  }),
}).annotate({ identifier: 'LineProtocolError' })

export type LineProtocolError = Schema.Schema.Type<typeof LineProtocolErrorSchema>

export const LineProtocolLengthErrorSchema = Schema.Struct({
  code: Schema.Literal('invalid').annotate({
    description: 'Code is the machine-readable error code.',
    readOnly: true,
  }),
  maxLength: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Max length in bytes for a body of line-protocol.',
    readOnly: true,
  }),
  message: Schema.String.annotate({
    description: 'Message is a human-readable message.',
    readOnly: true,
  }),
}).annotate({ identifier: 'LineProtocolLengthError' })

export type LineProtocolLengthError = Schema.Schema.Type<typeof LineProtocolLengthErrorSchema>

export const LogEventSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the event that occurred.',
      jsonSchemaExamples: ['Halt and catch fire'],
      readOnly: true,
    }),
  ),
  runID: Schema.optionalKey(
    Schema.String.annotate({ description: 'the ID of the task that logged', readOnly: true }),
  ),
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time event occurred, RFC3339Nano.', readOnly: true }),
  ),
}).annotate({ identifier: 'LogEvent' })

export type LogEvent = Schema.Schema.Type<typeof LogEventSchema>

export const LogsSchema = Schema.Struct({
  events: Schema.optionalKey(Schema.Array(LogEventSchema).annotate({ readOnly: true })),
}).annotate({ identifier: 'Logs' })

export type Logs = Schema.Schema.Type<typeof LogsSchema>

export const MapVariablePropertiesSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('map')),
  values: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'MapVariableProperties' })

export type MapVariableProperties = Schema.Schema.Type<typeof MapVariablePropertiesSchema>

export const SlackNotificationEndpointSchema = (() => {
  const M0 = NotificationEndpointBaseSchema
  const M1 = Schema.Struct({
    token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the API token string. Specify either `URL` or `Token`.',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.',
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
})().annotate({ identifier: 'SlackNotificationEndpoint' })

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
})().annotate({ identifier: 'PagerDutyNotificationEndpoint' })

export type PagerDutyNotificationEndpoint = Schema.Schema.Type<
  typeof PagerDutyNotificationEndpointSchema
>

export const TelegramNotificationEndpointSchema = (() => {
  const M0 = NotificationEndpointBaseSchema
  const M1 = Schema.Struct({
    channel: Schema.String.annotate({
      description:
        'ID of the telegram channel, a chat_id in https://core.telegram.org/bots/api#sendmessage .',
    }),
    token: Schema.String.annotate({
      description:
        'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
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
})().annotate({ identifier: 'TelegramNotificationEndpoint' })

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
]).annotate({ identifier: 'NotificationEndpointDiscriminator' })

export type NotificationEndpointDiscriminator = Schema.Schema.Type<
  typeof NotificationEndpointDiscriminatorSchema
>

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type NotificationEndpoint = Schema.Schema.Type<typeof NotificationEndpointSchema>

export const NotificationEndpointUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
}).annotate({ identifier: 'NotificationEndpointUpdate' })

export type NotificationEndpointUpdate = Schema.Schema.Type<typeof NotificationEndpointUpdateSchema>

export const NotificationEndpointsSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema),
  notificationEndpoints: Schema.optionalKey(Schema.Array(NotificationEndpointSchema)),
}).annotate({ identifier: 'NotificationEndpoints' })

export type NotificationEndpoints = Schema.Schema.Type<typeof NotificationEndpointsSchema>

export const SlackNotificationRuleBaseSchema = Schema.Struct({
  channel: Schema.optionalKey(Schema.String),
  messageTemplate: Schema.String,
  type: Schema.Literal('slack'),
}).annotate({ identifier: 'SlackNotificationRuleBase' })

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
})().annotate({ identifier: 'SlackNotificationRule' })

export type SlackNotificationRule = Schema.Schema.Type<typeof SlackNotificationRuleSchema>

export const SMTPNotificationRuleBaseSchema = Schema.Struct({
  bodyTemplate: Schema.optionalKey(Schema.String),
  subjectTemplate: Schema.String,
  to: Schema.String,
  type: Schema.Literal('smtp'),
}).annotate({ identifier: 'SMTPNotificationRuleBase' })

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
})().annotate({ identifier: 'SMTPNotificationRule' })

export type SMTPNotificationRule = Schema.Schema.Type<typeof SMTPNotificationRuleSchema>

export const PagerDutyNotificationRuleBaseSchema = Schema.Struct({
  messageTemplate: Schema.String,
  type: Schema.Literal('pagerduty'),
}).annotate({ identifier: 'PagerDutyNotificationRuleBase' })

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
})().annotate({ identifier: 'PagerDutyNotificationRule' })

export type PagerDutyNotificationRule = Schema.Schema.Type<typeof PagerDutyNotificationRuleSchema>

export const TelegramNotificationRuleBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    disableWebPagePreview: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Disables preview of web links in the sent messages when "true". Defaults to "false" .',
      }),
    ),
    messageTemplate: Schema.String.annotate({
      description: 'The message template as a flux interpolated string.',
    }),
    parseMode: Schema.optionalKey(
      Schema.Literals(['MarkdownV2', 'HTML', 'Markdown']).annotate({
        description:
          'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options . Defaults to "MarkdownV2" .',
      }),
    ),
    type: Schema.Literal('telegram').annotate({
      description: 'The discriminator between other types of notification rules is "telegram".',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['channel'].every((key) => key in input)))
  .annotate({ identifier: 'TelegramNotificationRuleBase' })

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
})().annotate({ identifier: 'TelegramNotificationRule' })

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
]).annotate({ identifier: 'NotificationRuleDiscriminator' })

export type NotificationRuleDiscriminator = Schema.Schema.Type<
  typeof NotificationRuleDiscriminatorSchema
>

export const NotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type NotificationRule = Schema.Schema.Type<typeof NotificationRuleSchema>

export const NotificationRuleUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
}).annotate({ identifier: 'NotificationRuleUpdate' })

export type NotificationRuleUpdate = Schema.Schema.Type<typeof NotificationRuleUpdateSchema>

export const NotificationRulesSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema),
  notificationRules: Schema.optionalKey(Schema.Array(NotificationRuleSchema)),
}).annotate({ identifier: 'NotificationRules' })

export type NotificationRules = Schema.Schema.Type<typeof NotificationRulesSchema>

export const OnboardingRequestSchema = Schema.Struct({
  bucket: Schema.String,
  org: Schema.String,
  password: Schema.optionalKey(Schema.String),
  retentionPeriodHrs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
      jsonSchemaDeprecated: true,
    }),
  ),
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
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authentication token to set on the initial user. If not specified, the server will generate a token.\n',
    }),
  ),
  username: Schema.String,
}).annotate({ identifier: 'OnboardingRequest' })

export type OnboardingRequest = Schema.Schema.Type<typeof OnboardingRequestSchema>

export const OrganizationSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  links: Schema.optionalKey(
    Schema.Struct({
      buckets: Schema.optionalKey(LinkSchema),
      dashboards: Schema.optionalKey(LinkSchema),
      labels: Schema.optionalKey(LinkSchema),
      members: Schema.optionalKey(LinkSchema),
      owners: Schema.optionalKey(LinkSchema),
      secrets: Schema.optionalKey(LinkSchema),
      self: Schema.optionalKey(LinkSchema),
      tasks: Schema.optionalKey(LinkSchema),
    }).annotate({
      jsonSchemaExamples: [
        {
          buckets: '/api/v2/buckets?org=myorg',
          dashboards: '/api/v2/dashboards?org=myorg',
          labels: '/api/v2/orgs/1/labels',
          members: '/api/v2/orgs/1/members',
          owners: '/api/v2/orgs/1/owners',
          secrets: '/api/v2/orgs/1/secrets',
          self: '/api/v2/orgs/1',
          tasks: '/api/v2/tasks?org=myorg',
        },
      ],
      readOnly: true,
    }),
  ),
  name: Schema.String,
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({ description: 'If inactive the organization is inactive.' }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const UserResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }).annotate({ jsonSchemaExamples: [{ self: '/api/v2/users/1' }], readOnly: true }),
  ),
  name: Schema.String,
  oauthID: Schema.optionalKey(Schema.String),
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({ description: 'If inactive the user is inactive.' }),
}).annotate({ identifier: 'UserResponse' })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const OnboardingResponseSchema = Schema.Struct({
  auth: Schema.optionalKey(AuthorizationSchema),
  bucket: Schema.optionalKey(BucketSchema),
  org: Schema.optionalKey(OrganizationSchema),
  user: Schema.optionalKey(UserResponseSchema),
}).annotate({ identifier: 'OnboardingResponse' })

export type OnboardingResponse = Schema.Schema.Type<typeof OnboardingResponseSchema>

export const OrganizationsSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema),
  orgs: Schema.optionalKey(Schema.Array(OrganizationSchema)),
}).annotate({ identifier: 'Organizations' })

export type Organizations = Schema.Schema.Type<typeof OrganizationsSchema>

export const PasswordResetBodySchema = Schema.Struct({ password: Schema.String }).annotate({
  identifier: 'PasswordResetBody',
})

export type PasswordResetBody = Schema.Schema.Type<typeof PasswordResetBodySchema>

export const PatchRetentionRuleSchema = Schema.Struct({
  everySeconds: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
        jsonSchemaExamples: [86400],
      }),
  ),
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
      .annotate({ description: 'Shard duration measured in seconds.' }),
  ),
  type: Schema.Literal('expire').pipe(Schema.withDecodingDefault(Effect.succeed('expire'))),
})
  .annotate({ description: 'Updates to a rule to expire or retain data.' })
  .annotate({ identifier: 'PatchRetentionRule' })

export type PatchRetentionRule = Schema.Schema.Type<typeof PatchRetentionRuleSchema>

export const PatchRetentionRulesSchema = Schema.Array(PatchRetentionRuleSchema)
  .annotate({
    description: 'Updates to rules to expire or retain data. No rules means no updates.',
  })
  .annotate({ identifier: 'PatchRetentionRules' })

export type PatchRetentionRules = Schema.Schema.Type<typeof PatchRetentionRulesSchema>

export const PatchBucketRequestSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  retentionRules: Schema.optionalKey(PatchRetentionRulesSchema),
})
  .annotate({ description: 'Updates to an existing bucket resource.' })
  .annotate({ identifier: 'PatchBucketRequest' })

export type PatchBucketRequest = Schema.Schema.Type<typeof PatchBucketRequestSchema>

export const PatchOrganizationRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'New description to set on the organization' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'New name to set on the organization' }),
  ),
}).annotate({ identifier: 'PatchOrganizationRequest' })

export type PatchOrganizationRequest = Schema.Schema.Type<typeof PatchOrganizationRequestSchema>

export const PostBucketRequestSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.String,
  orgID: Schema.String,
  retentionRules: RetentionRulesSchema,
  rp: Schema.optionalKey(Schema.String),
  schemaType: SchemaTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('implicit'))),
}).annotate({ identifier: 'PostBucketRequest' })

export type PostBucketRequest = Schema.Schema.Type<typeof PostBucketRequestSchema>

export const PostCheckSchema = CheckDiscriminatorSchema

export type PostCheck = Schema.Schema.Type<typeof PostCheckSchema>

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type PostNotificationEndpoint = Schema.Schema.Type<typeof PostNotificationEndpointSchema>

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type PostNotificationRule = Schema.Schema.Type<typeof PostNotificationRuleSchema>

export const PostOrganizationRequestSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.String,
}).annotate({ identifier: 'PostOrganizationRequest' })

export type PostOrganizationRequest = Schema.Schema.Type<typeof PostOrganizationRequestSchema>

export const QuerySchema = Schema.Struct({
  dialect: Schema.optionalKey(DialectSchema),
  extern: Schema.optionalKey(FileSchema),
  now: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Specifies the time that should be reported as "now" in the query. Default is the server\'s now time.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Enumeration of key/value pairs that respresent parameters to be injected into query (can only specify either this field or extern and not both)\n',
    }),
  ),
  query: Schema.String.annotate({ description: 'Query script to execute.' }),
  type: Schema.optionalKey(
    Schema.Literal('flux').annotate({ description: 'The type of query. Must be "flux".' }),
  ),
})
  .annotate({ description: 'Query influx using the Flux language' })
  .annotate({ identifier: 'Query' })

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const QueryVariablePropertiesSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('query')),
  values: Schema.optionalKey(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'QueryVariableProperties' })

export type QueryVariableProperties = Schema.Schema.Type<typeof QueryVariablePropertiesSchema>

export const ReadySchema = Schema.Struct({
  started: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-03-13T10:09:33.891196-04:00'] }),
  ),
  status: Schema.optionalKey(Schema.Literal('ready')),
  up: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14m45.911966424s'] })),
}).annotate({ identifier: 'Ready' })

export type Ready = Schema.Schema.Type<typeof ReadySchema>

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
})().annotate({ identifier: 'ResourceMember' })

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
}).annotate({ identifier: 'ResourceMembers' })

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
})().annotate({ identifier: 'ResourceOwner' })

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
}).annotate({ identifier: 'ResourceOwners' })

export type ResourceOwners = Schema.Schema.Type<typeof ResourceOwnersSchema>

export const RoutesSchema = Schema.Struct({
  authorizations: Schema.optionalKey(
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
  flags: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  me: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  orgs: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  query: Schema.optionalKey(
    Schema.Struct({
      analyze: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      ast: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      suggestions: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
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
  system: Schema.optionalKey(
    Schema.Struct({
      debug: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      health: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      metrics: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  tasks: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  telegrafs: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  users: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  variables: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  write: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'Routes' })

export type Routes = Schema.Schema.Type<typeof RoutesSchema>

export const RunSchema = Schema.Struct({
  finishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time run finished executing, RFC3339Nano.', readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  links: Schema.optionalKey(
    Schema.Struct({
      retry: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      task: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          retry: '/api/v2/tasks/1/runs/1/retry',
          self: '/api/v2/tasks/1/runs/1',
          task: '/api/v2/tasks/1',
        },
      ],
      readOnly: true,
    }),
  ),
  log: Schema.optionalKey(
    Schema.Array(LogEventSchema).annotate({
      description: 'An array of logs associated with the run.',
      readOnly: true,
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time run was manually requested, RFC3339Nano.', readOnly: true }),
  ),
  scheduledFor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time used for run\'s "now" option, RFC3339.' }),
  ),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time run started executing, RFC3339Nano.', readOnly: true }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['scheduled', 'started', 'failed', 'success', 'canceled']).annotate({
      readOnly: true,
    }),
  ),
  taskID: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ identifier: 'Run' })

export type Run = Schema.Schema.Type<typeof RunSchema>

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
        'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
    }),
  ),
}).annotate({ identifier: 'RunManually' })

export type RunManually = Schema.Schema.Type<typeof RunManuallySchema>

export const RunsSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema),
  runs: Schema.optionalKey(Schema.Array(RunSchema)),
}).annotate({ identifier: 'Runs' })

export type Runs = Schema.Schema.Type<typeof RunsSchema>

export const ScraperTargetRequestSchema = Schema.Struct({
  allowInsecure: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Skip TLS verification on endpoint.',
  }),
  bucketID: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the bucket to write to.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the scraper target.' }),
  ),
  orgID: Schema.optionalKey(Schema.String.annotate({ description: 'The organization ID.' })),
  type: Schema.optionalKey(
    Schema.Literal('prometheus').annotate({ description: 'The type of the metrics to be parsed.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the metrics endpoint.',
      jsonSchemaExamples: ['http://localhost:9090/metrics'],
    }),
  ),
}).annotate({ identifier: 'ScraperTargetRequest' })

export type ScraperTargetRequest = Schema.Schema.Type<typeof ScraperTargetRequestSchema>

export const ScraperTargetResponseSchema = (() => {
  const M0 = ScraperTargetRequestSchema
  const M1 = Schema.Struct({
    bucket: Schema.optionalKey(Schema.String.annotate({ description: 'The bucket name.' })),
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    links: Schema.optionalKey(
      Schema.Struct({
        bucket: Schema.optionalKey(LinkSchema),
        members: Schema.optionalKey(LinkSchema),
        organization: Schema.optionalKey(LinkSchema),
        owners: Schema.optionalKey(LinkSchema),
        self: Schema.optionalKey(LinkSchema),
      }).annotate({
        jsonSchemaExamples: [
          {
            bucket: '/api/v2/buckets/1',
            members: '/api/v2/scrapers/1/members',
            organization: '/api/v2/orgs/1',
            owners: '/api/v2/scrapers/1/owners',
            self: '/api/v2/scrapers/1',
          },
        ],
        readOnly: true,
      }),
    ),
    org: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the organization.' }),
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
})().annotate({ identifier: 'ScraperTargetResponse' })

export type ScraperTargetResponse = Schema.Schema.Type<typeof ScraperTargetResponseSchema>

export const ScraperTargetResponsesSchema = Schema.Struct({
  configurations: Schema.optionalKey(Schema.Array(ScraperTargetResponseSchema)),
}).annotate({ identifier: 'ScraperTargetResponses' })

export type ScraperTargetResponses = Schema.Schema.Type<typeof ScraperTargetResponsesSchema>

export const SecretKeysSchema = Schema.Struct({
  secrets: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'SecretKeys' })

export type SecretKeys = Schema.Schema.Type<typeof SecretKeysSchema>

export const SecretKeysResponseSchema = (() => {
  const M0 = SecretKeysSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.Struct({
        org: Schema.optionalKey(Schema.String),
        self: Schema.optionalKey(Schema.String),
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
})().annotate({ identifier: 'SecretKeysResponse' })

export type SecretKeysResponse = Schema.Schema.Type<typeof SecretKeysResponseSchema>

export const SecretsSchema = Schema.Record(Schema.String, Schema.String)
  .annotate({ jsonSchemaExamples: [{ apikey: 'abc123xyz' }] })
  .annotate({ identifier: 'Secrets' })

export type Secrets = Schema.Schema.Type<typeof SecretsSchema>

export const SourceSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.Boolean),
  defaultRP: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  insecureSkipVerify: Schema.optionalKey(Schema.Boolean),
  languages: Schema.optionalKey(
    Schema.Array(Schema.Literals(['flux', 'influxql'])).annotate({ readOnly: true }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({
      buckets: Schema.optionalKey(Schema.String),
      health: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
      self: Schema.optionalKey(Schema.String),
    }),
  ),
  metaUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  name: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  sharedSecret: Schema.optionalKey(Schema.String),
  telegraf: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['v1', 'v2', 'self'])),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Source' })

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
}).annotate({ identifier: 'Sources' })

export type Sources = Schema.Schema.Type<typeof SourcesSchema>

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
]).annotate({ identifier: 'TemplateKind' })

export type TemplateKind = Schema.Schema.Type<typeof TemplateKindSchema>

export const StackSchema = Schema.Struct({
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
        description: Schema.optionalKey(Schema.String),
        eventType: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        resources: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              apiVersion: Schema.optionalKey(Schema.String),
              associations: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    kind: Schema.optionalKey(TemplateKindSchema),
                    metaName: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              kind: Schema.optionalKey(TemplateKindSchema),
              links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
              resourceID: Schema.optionalKey(Schema.String),
              templateMetaName: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
        sources: Schema.optionalKey(Schema.Array(Schema.String)),
        updatedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
        ),
        urls: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Stack' })

export type Stack = Schema.Schema.Type<typeof StackSchema>

export const TaskSchema = Schema.Struct({
  authorizationID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the authorization used when this task communicates with the query engine.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  cron: Schema.optionalKey(
    Schema.String.annotate({
      description: "A task repetition schedule in the form '* * * * * *'; parsed from Flux.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description of the task.' }),
  ),
  every: Schema.optionalKey(
    Schema.String.annotate({ description: 'A simple task repetition schedule; parsed from Flux.' }),
  ),
  flux: Schema.String.annotate({ description: 'The Flux script to run for this task.' }),
  id: Schema.String.annotate({ readOnly: true }),
  labels: Schema.optionalKey(LabelsSchema),
  lastRunError: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  lastRunStatus: Schema.optionalKey(
    Schema.Literals(['failed', 'success', 'canceled']).annotate({ readOnly: true }),
  ),
  latestCompleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of latest scheduled, completed run, RFC3339.',
      readOnly: true,
    }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({
      labels: Schema.optionalKey(LinkSchema),
      logs: Schema.optionalKey(LinkSchema),
      members: Schema.optionalKey(LinkSchema),
      owners: Schema.optionalKey(LinkSchema),
      runs: Schema.optionalKey(LinkSchema),
      self: Schema.optionalKey(LinkSchema),
    }).annotate({
      jsonSchemaExamples: [
        {
          labels: '/api/v2/tasks/1/labels',
          logs: '/api/v2/tasks/1/logs',
          members: '/api/v2/tasks/1/members',
          owners: '/api/v2/tasks/1/owners',
          runs: '/api/v2/tasks/1/runs',
          self: '/api/v2/tasks/1',
        },
      ],
      readOnly: true,
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the task.' }),
  offset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Duration to delay after the schedule, before executing the task; parsed from flux, if set to zero it will remove this option and use 0 as the default.',
    }),
  ),
  org: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the organization that owns this Task.' }),
  ),
  orgID: Schema.String.annotate({ description: 'The ID of the organization that owns this Task.' }),
  status: Schema.optionalKey(TaskStatusTypeSchema),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of task, this can be used for filtering tasks on list actions.',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Task' })

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TaskCreateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description of the task.' }),
  ),
  flux: Schema.String.annotate({ description: 'The Flux script to run for this task.' }),
  org: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the organization that owns this Task.' }),
  ),
  orgID: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the organization that owns this Task.' }),
  ),
  status: Schema.optionalKey(TaskStatusTypeSchema),
}).annotate({ identifier: 'TaskCreateRequest' })

export type TaskCreateRequest = Schema.Schema.Type<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = Schema.Struct({
  cron: Schema.optionalKey(
    Schema.String.annotate({ description: "Override the 'cron' option in the flux script." }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description of the task.' }),
  ),
  every: Schema.optionalKey(
    Schema.String.annotate({ description: "Override the 'every' option in the flux script." }),
  ),
  flux: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Flux script to run for this task.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Override the 'name' option in the flux script." }),
  ),
  offset: Schema.optionalKey(
    Schema.String.annotate({ description: "Override the 'offset' option in the flux script." }),
  ),
  status: Schema.optionalKey(TaskStatusTypeSchema),
}).annotate({ identifier: 'TaskUpdateRequest' })

export type TaskUpdateRequest = Schema.Schema.Type<typeof TaskUpdateRequestSchema>

export const TasksSchema = Schema.Struct({
  links: Schema.optionalKey(LinksSchema.annotate({ readOnly: true })),
  tasks: Schema.optionalKey(Schema.Array(TaskSchema)),
}).annotate({ identifier: 'Tasks' })

export type Tasks = Schema.Schema.Type<typeof TasksSchema>

export const TelegrafRequestSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(
    Schema.Struct({ buckets: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  name: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TelegrafRequest' })

export type TelegrafRequest = Schema.Schema.Type<typeof TelegrafRequestSchema>

export const TelegrafSchema = (() => {
  const M0 = TelegrafRequestSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    labels: Schema.optionalKey(LabelsSchema.annotate({ readOnly: true })),
    links: Schema.optionalKey(
      Schema.Struct({
        labels: Schema.optionalKey(LinkSchema),
        members: Schema.optionalKey(LinkSchema),
        owners: Schema.optionalKey(LinkSchema),
        self: Schema.optionalKey(LinkSchema),
      }).annotate({
        jsonSchemaExamples: [
          {
            lables: '/api/v2/telegrafs/1/labels',
            members: '/api/v2/telegrafs/1/members',
            owners: '/api/v2/telegrafs/1/owners',
            self: '/api/v2/telegrafs/1',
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
})().annotate({ identifier: 'Telegraf' })

export type Telegraf = Schema.Schema.Type<typeof TelegrafSchema>

export const TelegrafPluginSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TelegrafPlugin' })

export type TelegrafPlugin = Schema.Schema.Type<typeof TelegrafPluginSchema>

export const TelegrafPluginsSchema = Schema.Struct({
  os: Schema.optionalKey(Schema.String),
  plugins: Schema.optionalKey(Schema.Array(TelegrafPluginSchema)),
  version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TelegrafPlugins' })

export type TelegrafPlugins = Schema.Schema.Type<typeof TelegrafPluginsSchema>

export const TelegrafsSchema = Schema.Struct({
  configurations: Schema.optionalKey(Schema.Array(TelegrafSchema)),
}).annotate({ identifier: 'Telegrafs' })

export type Telegrafs = Schema.Schema.Type<typeof TelegrafsSchema>

export const TemplateSchema = Schema.Array(
  Schema.Struct({
    apiVersion: Schema.optionalKey(Schema.String),
    kind: Schema.optionalKey(TemplateKindSchema),
    meta: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    spec: Schema.optionalKey(Schema.Struct({})),
  }),
).annotate({ identifier: 'Template' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateApplySchema = Schema.Struct({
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
    ),
  ),
  dryRun: Schema.optionalKey(Schema.Boolean),
  envRefs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt()),
        Schema.Number,
        Schema.Boolean,
      ]),
    ),
  ),
  orgID: Schema.optionalKey(Schema.String),
  remotes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ contentType: Schema.optionalKey(Schema.String), url: Schema.String }),
    ),
  ),
  secrets: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  stackID: Schema.optionalKey(Schema.String),
  template: Schema.optionalKey(
    Schema.Struct({
      contentType: Schema.optionalKey(Schema.String),
      contents: Schema.optionalKey(TemplateSchema),
      sources: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  templates: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        contentType: Schema.optionalKey(Schema.String),
        contents: Schema.optionalKey(TemplateSchema),
        sources: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ),
  ),
}).annotate({ identifier: 'TemplateApply' })

export type TemplateApply = Schema.Schema.Type<typeof TemplateApplySchema>

export const TemplateChartSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  properties: Schema.optionalKey(ViewPropertiesSchema),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  xPos: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yPos: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'TemplateChart' })

export type TemplateChart = Schema.Schema.Type<typeof TemplateChartSchema>

export const TemplateEnvReferencesSchema = Schema.Array(
  Schema.Struct({
    defaultValue: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.String,
          Schema.Number.check(Schema.isInt()),
          Schema.Number,
          Schema.Boolean,
        ]),
      ).annotate({
        description:
          'Default value that will be provided for the reference when no value is provided',
      }),
    ),
    envRefKey: Schema.String.annotate({
      description:
        'Key identified as environment reference and is the key identified in the template',
    }),
    resourceField: Schema.String.annotate({
      description: 'Field the environment reference corresponds too',
    }),
    value: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.String,
          Schema.Number.check(Schema.isInt()),
          Schema.Number,
          Schema.Boolean,
        ]),
      ).annotate({ description: 'Value provided to fulfill reference' }),
    ),
  }),
).annotate({ identifier: 'TemplateEnvReferences' })

export type TemplateEnvReferences = Schema.Schema.Type<typeof TemplateEnvReferencesSchema>

export const TemplateExportByIDSchema = Schema.Struct({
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
  stackID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TemplateExportByID' })

export type TemplateExportByID = Schema.Schema.Type<typeof TemplateExportByIDSchema>

export const TemplateExportByNameSchema = Schema.Struct({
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
  resources: Schema.optionalKey(Schema.Struct({ kind: TemplateKindSchema, name: Schema.String })),
  stackID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TemplateExportByName' })

export type TemplateExportByName = Schema.Schema.Type<typeof TemplateExportByNameSchema>

export const VariablePropertiesSchema = Schema.Union([
  QueryVariablePropertiesSchema,
  ConstantVariablePropertiesSchema,
  MapVariablePropertiesSchema,
]).annotate({ identifier: 'VariableProperties' })

export type VariableProperties = Schema.Schema.Type<typeof VariablePropertiesSchema>

export const TemplateSummaryLabelSchema = Schema.Struct({
  envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
  id: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(TemplateKindSchema),
  name: Schema.optionalKey(Schema.String),
  orgID: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(
    Schema.Struct({
      color: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
    }),
  ),
  templateMetaName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TemplateSummaryLabel' })

export type TemplateSummaryLabel = Schema.Schema.Type<typeof TemplateSummaryLabelSchema>

export const TemplateSummarySchema = Schema.Struct({
  diff: Schema.optionalKey(
    Schema.Struct({
      buckets: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            new: Schema.optionalKey(
              Schema.Struct({
                description: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                retentionRules: Schema.optionalKey(RetentionRulesSchema),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                description: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                retentionRules: Schema.optionalKey(RetentionRulesSchema),
              }),
            ),
            stateStatus: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      checks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            new: Schema.optionalKey(CheckDiscriminatorSchema),
            old: Schema.optionalKey(CheckDiscriminatorSchema),
            stateStatus: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      dashboards: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            new: Schema.optionalKey(
              Schema.Struct({
                charts: Schema.optionalKey(Schema.Array(TemplateChartSchema)),
                description: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                charts: Schema.optionalKey(Schema.Array(TemplateChartSchema)),
                description: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            stateStatus: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      labelMappings: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            labelID: Schema.optionalKey(Schema.String),
            labelName: Schema.optionalKey(Schema.String),
            labelTemplateMetaName: Schema.optionalKey(Schema.String),
            resourceID: Schema.optionalKey(Schema.String),
            resourceName: Schema.optionalKey(Schema.String),
            resourceTemplateMetaName: Schema.optionalKey(Schema.String),
            resourceType: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      labels: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            new: Schema.optionalKey(
              Schema.Struct({
                color: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                color: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            stateStatus: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      notificationEndpoints: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            new: Schema.optionalKey(NotificationEndpointDiscriminatorSchema),
            old: Schema.optionalKey(NotificationEndpointDiscriminatorSchema),
            stateStatus: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      notificationRules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            new: Schema.optionalKey(
              Schema.Struct({
                description: Schema.optionalKey(Schema.String),
                endpointID: Schema.optionalKey(Schema.String),
                endpointName: Schema.optionalKey(Schema.String),
                endpointType: Schema.optionalKey(Schema.String),
                every: Schema.optionalKey(Schema.String),
                messageTemplate: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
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
                      operator: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                description: Schema.optionalKey(Schema.String),
                endpointID: Schema.optionalKey(Schema.String),
                endpointName: Schema.optionalKey(Schema.String),
                endpointType: Schema.optionalKey(Schema.String),
                every: Schema.optionalKey(Schema.String),
                messageTemplate: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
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
                      operator: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              }),
            ),
            stateStatus: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      tasks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            new: Schema.optionalKey(
              Schema.Struct({
                cron: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                every: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
                query: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                cron: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                every: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
                query: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
              }),
            ),
            stateStatus: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      telegrafConfigs: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            new: Schema.optionalKey(TelegrafRequestSchema),
            old: Schema.optionalKey(TelegrafRequestSchema),
            stateStatus: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      variables: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            new: Schema.optionalKey(
              Schema.Struct({
                args: Schema.optionalKey(VariablePropertiesSchema),
                description: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            old: Schema.optionalKey(
              Schema.Struct({
                args: Schema.optionalKey(VariablePropertiesSchema),
                description: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            stateStatus: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        fields: Schema.optionalKey(Schema.Array(Schema.String)),
        indexes: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        kind: Schema.optionalKey(TemplateKindSchema),
        reason: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sources: Schema.optionalKey(Schema.Array(Schema.String)),
  stackID: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(
    Schema.Struct({
      buckets: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            description: Schema.optionalKey(Schema.String),
            envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
            name: Schema.optionalKey(Schema.String),
            orgID: Schema.optionalKey(Schema.String),
            retentionPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      checks: Schema.optionalKey(
        Schema.Array(
          (() => {
            const M0 = CheckDiscriminatorSchema
            const M1 = Schema.Struct({
              envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
              kind: Schema.optionalKey(TemplateKindSchema),
              labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
              templateMetaName: Schema.optionalKey(Schema.String),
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
            charts: Schema.optionalKey(Schema.Array(TemplateChartSchema)),
            description: Schema.optionalKey(Schema.String),
            envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
            name: Schema.optionalKey(Schema.String),
            orgID: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      labelMappings: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            labelID: Schema.optionalKey(Schema.String),
            labelName: Schema.optionalKey(Schema.String),
            labelTemplateMetaName: Schema.optionalKey(Schema.String),
            resourceID: Schema.optionalKey(Schema.String),
            resourceName: Schema.optionalKey(Schema.String),
            resourceTemplateMetaName: Schema.optionalKey(Schema.String),
            resourceType: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      labels: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
      missingEnvRefs: Schema.optionalKey(Schema.Array(Schema.String)),
      missingSecrets: Schema.optionalKey(Schema.Array(Schema.String)),
      notificationEndpoints: Schema.optionalKey(
        Schema.Array(
          (() => {
            const M0 = NotificationEndpointDiscriminatorSchema
            const M1 = Schema.Struct({
              envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
              kind: Schema.optionalKey(TemplateKindSchema),
              labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
              templateMetaName: Schema.optionalKey(Schema.String),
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
            description: Schema.optionalKey(Schema.String),
            endpointID: Schema.optionalKey(Schema.String),
            endpointTemplateMetaName: Schema.optionalKey(Schema.String),
            endpointType: Schema.optionalKey(Schema.String),
            envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
            every: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
            messageTemplate: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            offset: Schema.optionalKey(Schema.String),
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
                  operator: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      tasks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            cron: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
            every: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            name: Schema.optionalKey(Schema.String),
            offset: Schema.optionalKey(Schema.String),
            query: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      telegrafConfigs: Schema.optionalKey(
        Schema.Array(
          (() => {
            const M0 = TelegrafRequestSchema
            const M1 = Schema.Struct({
              envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
              kind: Schema.optionalKey(TemplateKindSchema),
              labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
              templateMetaName: Schema.optionalKey(Schema.String),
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
            arguments: Schema.optionalKey(VariablePropertiesSchema),
            description: Schema.optionalKey(Schema.String),
            envReferences: Schema.optionalKey(TemplateEnvReferencesSchema),
            id: Schema.optionalKey(Schema.String),
            kind: Schema.optionalKey(TemplateKindSchema),
            labelAssociations: Schema.optionalKey(Schema.Array(TemplateSummaryLabelSchema)),
            name: Schema.optionalKey(Schema.String),
            orgID: Schema.optionalKey(Schema.String),
            templateMetaName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
}).annotate({ identifier: 'TemplateSummary' })

export type TemplateSummary = Schema.Schema.Type<typeof TemplateSummarySchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.String,
  oauthID: Schema.optionalKey(Schema.String),
  status: Schema.Literals(['active', 'inactive'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({ description: 'If inactive the user is inactive.' }),
}).annotate({ identifier: 'User' })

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
}).annotate({ identifier: 'Users' })

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const VariableSchema = Schema.Struct({
  arguments: VariablePropertiesSchema,
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  labels: Schema.optionalKey(LabelsSchema),
  links: Schema.optionalKey(
    Schema.Struct({
      labels: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      org: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }).annotate({ readOnly: true }),
  ),
  name: Schema.String,
  orgID: Schema.String,
  selected: Schema.optionalKey(Schema.Array(Schema.String)),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'Variable' })

export type Variable = Schema.Schema.Type<typeof VariableSchema>

export const VariablesSchema = Schema.Struct({
  variables: Schema.optionalKey(Schema.Array(VariableSchema)),
})
  .annotate({
    jsonSchemaExamples: [
      {
        variables: [
          {
            arguments: { type: 'constant', values: ['howdy', 'hello', 'hi', 'yo', 'oy'] },
            id: '1221432',
            name: ':ok:',
            selected: ['hello'],
          },
          {
            arguments: {
              type: 'map',
              values: {
                a: 'fdjaklfdjkldsfjlkjdsa',
                b: 'dfaksjfkljekfajekdljfas',
                c: 'fdjksajfdkfeawfeea',
              },
            },
            id: '1221432',
            name: ':ok:',
            selected: ['c'],
          },
          {
            arguments: {
              language: 'flux',
              query: 'from(bucket: "foo") |&gt; showMeasurements()',
              type: 'query',
            },
            id: '1221432',
            name: ':ok:',
            selected: ['host'],
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'Variables' })

export type Variables = Schema.Schema.Type<typeof VariablesSchema>

export const ViewSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  links: Schema.optionalKey(
    Schema.Struct({ self: Schema.optionalKey(Schema.String) }).annotate({ readOnly: true }),
  ),
  name: Schema.String,
  properties: ViewPropertiesSchema,
}).annotate({ identifier: 'View' })

export type View = Schema.Schema.Type<typeof ViewSchema>

export const ViewsSchema = Schema.Struct({
  links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
  views: Schema.optionalKey(Schema.Array(ViewSchema)),
}).annotate({ identifier: 'Views' })

export type Views = Schema.Schema.Type<typeof ViewsSchema>

export const WritePrecisionSchema = Schema.Literals(['ms', 's', 'us', 'ns']).annotate({
  identifier: 'WritePrecision',
})

export type WritePrecision = Schema.Schema.Type<typeof WritePrecisionSchema>

export const AfterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DescendingParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
  ),
)
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
  ),
)
export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const SortByParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TraceSpanParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const ServerErrorResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Non 2XX error response from server.',
}
