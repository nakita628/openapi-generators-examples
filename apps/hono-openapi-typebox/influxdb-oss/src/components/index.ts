import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const LanguageRequestSchema = Type.Object(
  { query: Type.String({ description: 'The Flux query script to be analyzed.\n' }) },
  { ref: 'LanguageRequest', description: 'Flux query to be analyzed.' },
)

export type LanguageRequest = Static<typeof LanguageRequestSchema>

export const NodeTypeSchema = Type.String({ ref: 'NodeType', description: 'Type of AST node' })

export type NodeType = Static<typeof NodeTypeSchema>

export const IdentifierSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema), name: Type.Optional(Type.String()) },
  { ref: 'Identifier', description: 'A valid Flux identifier' },
)

export type Identifier = Static<typeof IdentifierSchema>

export const PackageClauseSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema), name: Type.Optional(IdentifierSchema) },
  { ref: 'PackageClause', description: 'Defines a package identifier' },
)

export type PackageClause = Static<typeof PackageClauseSchema>

export const StringLiteralSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema), value: Type.Optional(Type.String()) },
  { ref: 'StringLiteral', description: 'Expressions begin and end with double quote marks' },
)

export type StringLiteral = Static<typeof StringLiteralSchema>

export const ImportDeclarationSchema = Type.Object(
  {
    type: Type.Optional(NodeTypeSchema),
    as: Type.Optional(IdentifierSchema),
    path: Type.Optional(StringLiteralSchema),
  },
  { ref: 'ImportDeclaration', description: 'Declares a package import' },
)

export type ImportDeclaration = Static<typeof ImportDeclarationSchema>

export const BadStatementSchema = Type.Object(
  {
    type: Type.Optional(NodeTypeSchema),
    text: Type.Optional(Type.String({ description: 'Raw source text' })),
  },
  {
    ref: 'BadStatement',
    description: 'A placeholder for statements for which no correct statement nodes can be created',
  },
)

export type BadStatement = Static<typeof BadStatementSchema>

export const PropertyKeySchema = Type.Union([IdentifierSchema, StringLiteralSchema], {
  ref: 'PropertyKey',
})

export type PropertyKey = Static<typeof PropertyKeySchema>

export const BooleanLiteralSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema), value: Type.Optional(Type.Boolean()) },
  { ref: 'BooleanLiteral', description: 'Represents boolean values' },
)

export type BooleanLiteral = Static<typeof BooleanLiteralSchema>

export const DateTimeLiteralSchema = Type.Object(
  {
    type: Type.Optional(NodeTypeSchema),
    value: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'DateTimeLiteral',
    description:
      'Represents an instant in time with nanosecond precision in [RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp).',
  },
)

export type DateTimeLiteral = Static<typeof DateTimeLiteralSchema>

export const DurationSchema = Type.Object(
  {
    type: Type.Optional(NodeTypeSchema),
    magnitude: Type.Optional(Type.Integer()),
    unit: Type.Optional(Type.String()),
  },
  {
    ref: 'Duration',
    description:
      'A pair consisting of length of time and the unit of time measured. It is the atomic unit from which all duration literals are composed.',
  },
)

export type Duration = Static<typeof DurationSchema>

export const DurationLiteralSchema = Type.Object(
  {
    type: Type.Optional(NodeTypeSchema),
    values: Type.Optional(Type.Array(DurationSchema, { description: 'Duration values' })),
  },
  {
    ref: 'DurationLiteral',
    description:
      "Represents the elapsed time between two instants as an int64 nanosecond count with syntax of golang's time.Duration",
  },
)

export type DurationLiteral = Static<typeof DurationLiteralSchema>

export const FloatLiteralSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema), value: Type.Optional(Type.Number()) },
  {
    ref: 'FloatLiteral',
    description:
      'Represents floating point numbers according to the double representations defined by the IEEE-754-1985',
  },
)

export type FloatLiteral = Static<typeof FloatLiteralSchema>

export const IntegerLiteralSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema), value: Type.Optional(Type.String()) },
  { ref: 'IntegerLiteral', description: 'Represents integer numbers' },
)

export type IntegerLiteral = Static<typeof IntegerLiteralSchema>

export const PipeLiteralSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema) },
  {
    ref: 'PipeLiteral',
    description:
      'Represents a specialized literal value, indicating the left hand value of a pipe expression',
  },
)

export type PipeLiteral = Static<typeof PipeLiteralSchema>

export const RegexpLiteralSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema), value: Type.Optional(Type.String()) },
  {
    ref: 'RegexpLiteral',
    description:
      'Expressions begin and end with `/` and are regular expressions with syntax accepted by RE2',
  },
)

export type RegexpLiteral = Static<typeof RegexpLiteralSchema>

export const UnsignedIntegerLiteralSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema), value: Type.Optional(Type.String()) },
  { ref: 'UnsignedIntegerLiteral', description: 'Represents integer numbers' },
)

export type UnsignedIntegerLiteral = Static<typeof UnsignedIntegerLiteralSchema>

export const BuiltinStatementSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema), id: Type.Optional(IdentifierSchema) },
  { ref: 'BuiltinStatement', description: 'Declares a builtin identifier and its type' },
)

export type BuiltinStatement = Static<typeof BuiltinStatementSchema>

export const StatementSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
  },
  'StatementSchema',
  { ref: 'Statement' },
)

export type Statement = Static<typeof StatementSchema>

export const VariableAssignmentSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
  },
  'VariableAssignmentSchema',
  { ref: 'VariableAssignment' },
)

export type VariableAssignment = Static<typeof VariableAssignmentSchema>

export const ExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
  },
  'ExpressionSchema',
  { ref: 'Expression' },
)

export type Expression = Static<typeof ExpressionSchema>

export const ArrayExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
  },
  'ArrayExpressionSchema',
  { ref: 'ArrayExpression' },
)

export type ArrayExpression = Static<typeof ArrayExpressionSchema>

export const DictExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
  },
  'DictExpressionSchema',
  { ref: 'DictExpression' },
)

export type DictExpression = Static<typeof DictExpressionSchema>

export const DictItemSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
  },
  'DictItemSchema',
  { ref: 'DictItem' },
)

export type DictItem = Static<typeof DictItemSchema>

export const FunctionExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
  },
  'FunctionExpressionSchema',
  { ref: 'FunctionExpression' },
)

export type FunctionExpression = Static<typeof FunctionExpressionSchema>

export const PropertySchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
  },
  'PropertySchema',
  { ref: 'Property' },
)

export type Property = Static<typeof PropertySchema>

export const NodeSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
  },
  'NodeSchema',
  { ref: 'Node' },
)

export type Node = Static<typeof NodeSchema>

export const BlockSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
  },
  'BlockSchema',
  { ref: 'Block' },
)

export type Block = Static<typeof BlockSchema>

export const BinaryExpressionSchema = Type.Cyclic(
  {
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
  },
  'BinaryExpressionSchema',
  { ref: 'BinaryExpression' },
)

export type BinaryExpression = Static<typeof BinaryExpressionSchema>

export const CallExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
  },
  'CallExpressionSchema',
  { ref: 'CallExpression' },
)

export type CallExpression = Static<typeof CallExpressionSchema>

export const ConditionalExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
  },
  'ConditionalExpressionSchema',
  { ref: 'ConditionalExpression' },
)

export type ConditionalExpression = Static<typeof ConditionalExpressionSchema>

export const LogicalExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
  },
  'LogicalExpressionSchema',
  { ref: 'LogicalExpression' },
)

export type LogicalExpression = Static<typeof LogicalExpressionSchema>

export const MemberExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
  },
  'MemberExpressionSchema',
  { ref: 'MemberExpression' },
)

export type MemberExpression = Static<typeof MemberExpressionSchema>

export const IndexExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
  },
  'IndexExpressionSchema',
  { ref: 'IndexExpression' },
)

export type IndexExpression = Static<typeof IndexExpressionSchema>

export const ObjectExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
  },
  'ObjectExpressionSchema',
  { ref: 'ObjectExpression' },
)

export type ObjectExpression = Static<typeof ObjectExpressionSchema>

export const ParenExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
  },
  'ParenExpressionSchema',
  { ref: 'ParenExpression' },
)

export type ParenExpression = Static<typeof ParenExpressionSchema>

export const PipeExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
  },
  'PipeExpressionSchema',
  { ref: 'PipeExpression' },
)

export type PipeExpression = Static<typeof PipeExpressionSchema>

export const UnaryExpressionSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
  },
  'UnaryExpressionSchema',
  { ref: 'UnaryExpression' },
)

export type UnaryExpression = Static<typeof UnaryExpressionSchema>

export const MemberAssignmentSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
  },
  'MemberAssignmentSchema',
  { ref: 'MemberAssignment' },
)

export type MemberAssignment = Static<typeof MemberAssignmentSchema>

export const ExpressionStatementSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
  },
  'ExpressionStatementSchema',
  { ref: 'ExpressionStatement' },
)

export type ExpressionStatement = Static<typeof ExpressionStatementSchema>

export const ReturnStatementSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
  },
  'ReturnStatementSchema',
  { ref: 'ReturnStatement' },
)

export type ReturnStatement = Static<typeof ReturnStatementSchema>

export const OptionStatementSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
  },
  'OptionStatementSchema',
  { ref: 'OptionStatement' },
)

export type OptionStatement = Static<typeof OptionStatementSchema>

export const TestStatementSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key-value pair in a dictionary.' },
    ),
    DictExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Defines an expression to return' },
    ),
    StatementSchema: Type.Union([
      BadStatementSchema,
      Type.Ref('VariableAssignmentSchema'),
      Type.Ref('MemberAssignmentSchema'),
      Type.Ref('ExpressionStatementSchema'),
      Type.Ref('ReturnStatementSchema'),
      Type.Ref('OptionStatementSchema'),
      BuiltinStatementSchema,
      Type.Ref('TestStatementSchema'),
    ]),
    BlockSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        key: Type.Optional(PropertyKeySchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        body: Type.Optional(Type.Ref('NodeSchema')),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        operator: Type.Optional(Type.String()),
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ExpressionSchema: Type.Union([
      Type.Ref('ArrayExpressionSchema'),
      Type.Ref('DictExpressionSchema'),
      Type.Ref('FunctionExpressionSchema'),
      Type.Ref('BinaryExpressionSchema'),
      Type.Ref('CallExpressionSchema'),
      Type.Ref('ConditionalExpressionSchema'),
      Type.Ref('LogicalExpressionSchema'),
      Type.Ref('MemberExpressionSchema'),
      Type.Ref('IndexExpressionSchema'),
      Type.Ref('ObjectExpressionSchema'),
      Type.Ref('ParenExpressionSchema'),
      Type.Ref('PipeExpressionSchema'),
      Type.Ref('UnaryExpressionSchema'),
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
    ]),
    ArrayExpressionSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    TestStatementSchema: Type.Object(
      {
        type: Type.Optional(NodeTypeSchema),
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
      },
      { description: 'Declares a Flux test case' },
    ),
  },
  'TestStatementSchema',
  { ref: 'TestStatement' },
)

export type TestStatement = Static<typeof TestStatementSchema>

export const FileSchema = Type.Object(
  {
    type: Type.Optional(NodeTypeSchema),
    name: Type.Optional(Type.String({ description: 'The name of the file.' })),
    package: Type.Optional(PackageClauseSchema),
    imports: Type.Optional(
      Type.Array(ImportDeclarationSchema, { description: 'A list of package imports' }),
    ),
    body: Type.Optional(Type.Array(StatementSchema, { description: 'List of Flux statements' })),
  },
  { ref: 'File', description: 'Represents a source from a single file' },
)

export type File = Static<typeof FileSchema>

export const DialectSchema = Type.Object(
  {
    header: Type.Optional(
      Type.Boolean({ description: 'If true, the results contain a header row.', default: true }),
    ),
    delimiter: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1,
        description: 'The separator used between cells. Default is a comma (`,`).',
        default: ',',
      }),
    ),
    annotations: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('group'), Type.Literal('datatype'), Type.Literal('default')]),
        {
          uniqueItems: true,
          description:
            'Annotation rows to include in the results.\nAn _annotation_ is metadata associated with an object (column) in the data model.\n\n#### Related guides\n\n- See [Annotated CSV annotations](https://docs.influxdata.com/influxdb/latest/reference/syntax/annotated-csv/#annotations) for examples and more information.\n\nFor more information about **annotations** in tabular data,\nsee [W3 metadata vocabulary for tabular data](https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns).\n',
        },
      ),
    ),
    commentPrefix: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1,
        description: 'The character prefixed to comment strings. Default is a number sign (`#`).',
        default: '#',
      }),
    ),
    dateTimeFormat: Type.Optional(
      Type.Union([Type.Literal('RFC3339'), Type.Literal('RFC3339Nano')], {
        description:
          'The format for timestamps in results.\nDefault is [`RFC3339` date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp).\nTo include nanoseconds in timestamps, use `RFC3339Nano`.\n\n#### Example formatted date/time values\n\n| Format      | Value                       |\n|:------------|:----------------------------|\n| `RFC3339`    | `"2006-01-02T15:04:05Z07:00"` |\n| `RFC3339Nano` | `"2006-01-02T15:04:05.999999999Z07:00"` |\n',
        default: 'RFC3339',
      }),
    ),
  },
  {
    ref: 'Dialect',
    description:
      'Options for tabular data output.\nDefault output is [annotated CSV](https://docs.influxdata.com/influxdb/latest/reference/syntax/annotated-csv/#csv-response-format) with headers.\n\nFor more information about tabular data **dialect**,\nsee [W3 metadata vocabulary for tabular data](https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions).\n',
  },
)

export type Dialect = Static<typeof DialectSchema>

export const QuerySchema = Type.Object(
  {
    extern: Type.Optional(FileSchema),
    query: Type.String({ description: 'The query script to execute.' }),
    type: Type.Optional(
      Type.Literal('flux', { description: 'The type of query. Must be "flux".' }),
    ),
    params: Type.Optional(
      Type.Any({
        description:
          'Key-value pairs passed as parameters during query execution.\n\nTo use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example:\n\n```json\n  query: "from(bucket: params.mybucket)\\\n              |> range(start: params.rangeStart) |> limit(n:1)"\n```\n\nand pass _`params`_ with the key-value pairs--for example:\n\n```json\n  params: {\n    "mybucket": "environment",\n    "rangeStart": "-30d"\n  }\n```\n\nDuring query execution, InfluxDB passes _`params`_ to your script and substitutes the values.\n\n#### Limitations\n\n- If you use _`params`_, you can\'t use _`extern`_.\n',
      }),
    ),
    dialect: Type.Optional(DialectSchema),
    now: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Specifies the time that should be reported as `now` in the query.\nDefault is the server `now` time.\n',
      }),
    ),
  },
  { ref: 'Query', description: 'Query InfluxDB with the Flux language' },
)

export type Query = Static<typeof QuerySchema>

export const PackageSchema = Type.Object(
  {
    type: Type.Optional(NodeTypeSchema),
    path: Type.Optional(Type.String({ description: 'Package import path' })),
    package: Type.Optional(Type.String({ description: 'Package name' })),
    files: Type.Optional(Type.Array(FileSchema, { description: 'Package files' })),
  },
  { ref: 'Package', description: 'Represents a complete package source tree.' },
)

export type Package = Static<typeof PackageSchema>

export const DeletePredicateRequestSchema = Type.Object(
  {
    start: Type.String({
      format: 'date-time',
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe earliest time to delete from.\n',
    }),
    stop: Type.String({
      format: 'date-time',
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe latest time to delete from.\n',
    }),
    predicate: Type.Optional(
      Type.String({
        description:
          'An expression in [delete predicate syntax](https://docs.influxdata.com/influxdb/latest/reference/syntax/delete-predicate/).\n',
        examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
      }),
    ),
  },
  { ref: 'DeletePredicateRequest', description: 'The delete predicate request.' },
)

export type DeletePredicateRequest = Static<typeof DeletePredicateRequestSchema>

export const AuthorizationUpdateRequestSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description:
          'Status of the token. If `inactive`, InfluxDB rejects requests that use the token.',
        default: 'active',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A description of the token.' })),
  },
  { ref: 'AuthorizationUpdateRequest' },
)

export type AuthorizationUpdateRequest = Static<typeof AuthorizationUpdateRequestSchema>

export const ResourceSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('authorizations'),
        Type.Literal('buckets'),
        Type.Literal('dashboards'),
        Type.Literal('orgs'),
        Type.Literal('tasks'),
        Type.Literal('telegrafs'),
        Type.Literal('users'),
        Type.Literal('variables'),
        Type.Literal('secrets'),
        Type.Literal('labels'),
        Type.Literal('views'),
        Type.Literal('documents'),
        Type.Literal('notificationRules'),
        Type.Literal('notificationEndpoints'),
        Type.Literal('checks'),
        Type.Literal('dbrp'),
        Type.Literal('annotations'),
        Type.Literal('sources'),
        Type.Literal('scrapers'),
        Type.Literal('notebooks'),
        Type.Literal('remotes'),
        Type.Literal('replications'),
        Type.Literal('instance'),
        Type.Literal('flows'),
        Type.Literal('functions'),
        Type.Literal('subscriptions'),
      ],
      { description: "A resource type.\nIdentifies the API resource's type (or _kind_).\n" },
    ),
    id: Type.Optional(
      Type.String({ description: 'A resource ID.\nIdentifies a specific resource.\n' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the resource.\n_Note: not all resource types have a `name` property_.\n',
      }),
    ),
    orgID: Type.Optional(
      Type.String({
        description: 'An organization ID.\nIdentifies the organization that owns the resource.\n',
      }),
    ),
    org: Type.Optional(
      Type.String({
        description: 'An organization name.\nThe organization that owns the resource.\n',
      }),
    ),
  },
  { ref: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const PermissionSchema = Type.Object(
  { action: Type.Union([Type.Literal('read'), Type.Literal('write')]), resource: ResourceSchema },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const LinkSchema = Type.String({
  ref: 'Link',
  format: 'uri',
  description: 'URI of resource.',
  readOnly: true,
})

export type Link = Static<typeof LinkSchema>

export const AuthorizationSchema = Type.Intersect(
  [
    AuthorizationUpdateRequestSchema,
    Type.Object({
      createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      orgID: Type.Optional(
        Type.String({
          description:
            'The organization ID.\nSpecifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that the authorization is scoped to.\n',
        }),
      ),
      permissions: Type.Optional(
        Type.Array(PermissionSchema, {
          minItems: 1,
          description:
            'The list of permissions.\nAn authorization must have at least one permission.\n',
        }),
      ),
      id: Type.Optional(Type.String({ description: 'The authorization ID.', readOnly: true })),
      token: Type.Optional(
        Type.String({
          description:
            'The API token.\nThe token value is unique to the authorization.\n[API tokens](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) are\nused to authenticate and authorize InfluxDB API requests and `influx`\nCLI commands--after receiving the request, InfluxDB checks that the\ntoken is valid and that the `permissions` allow the requested action(s).\n',
          readOnly: true,
        }),
      ),
      userID: Type.Optional(
        Type.String({
          description:
            'The user ID. Specifies the [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that owns the authorization. If _scoped_, the user that the authorization is scoped to; otherwise, the creator of the authorization.',
          readOnly: true,
        }),
      ),
      user: Type.Optional(
        Type.String({
          description:
            'The user name.\nSpecifies the [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that owns the authorization.\nIf the authorization is _scoped_ to a user, the user;\notherwise, the creator of the authorization.\n',
          readOnly: true,
        }),
      ),
      org: Type.Optional(
        Type.String({
          description:
            'The organization name.\nSpecifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization)\nthat the token is scoped to.\n',
          readOnly: true,
        }),
      ),
      links: Type.Optional(
        Type.Object(
          { self: Type.Optional(LinkSchema), user: Type.Optional(LinkSchema) },
          {
            examples: [{ self: '/api/v2/authorizations/1', user: '/api/v2/users/12' }],
            readOnly: true,
          },
        ),
      ),
    }),
  ],
  { ref: 'Authorization' },
)

export type Authorization = Static<typeof AuthorizationSchema>

export const LinksSchema = Type.Object(
  { next: Type.Optional(LinkSchema), self: LinkSchema, prev: Type.Optional(LinkSchema) },
  { ref: 'Links', description: 'URI pointers for additional paged results.\n' },
)

export type Links = Static<typeof LinksSchema>

export const AuthorizationsSchema = Type.Object(
  {
    links: Type.Optional(LinksSchema),
    authorizations: Type.Optional(Type.Array(AuthorizationSchema)),
  },
  { ref: 'Authorizations' },
)

export type Authorizations = Static<typeof AuthorizationsSchema>

export const AuthorizationPostRequestSchema = Type.Intersect(
  [
    AuthorizationUpdateRequestSchema,
    Type.Object({
      orgID: Type.Optional(
        Type.String({
          description:
            'An organization ID.\nSpecifies the organization that owns the authorization.\n',
        }),
      ),
      userID: Type.Optional(
        Type.String({
          description:
            "A user ID.\nSpecifies the user that the authorization is scoped to.\n\nWhen a user authenticates with username and password,\nInfluxDB generates a _user session_ with all the permissions\nspecified by all the user's authorizations.\n",
        }),
      ),
      permissions: Type.Optional(
        Type.Array(PermissionSchema, {
          minItems: 1,
          description:
            'A list of permissions for an authorization.\nIn the list, provide at least one `permission` object.\n\nIn a `permission`, the `resource.type` property grants access to all\nresources of the specified type.\nTo grant access to only a specific resource, specify the\n`resource.id` property.\n',
        }),
      ),
    }),
  ],
  { ref: 'AuthorizationPostRequest' },
)

export type AuthorizationPostRequest = Static<typeof AuthorizationPostRequestSchema>

export const RetentionRuleSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('expire', { default: 'expire' })),
    everySeconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The duration in seconds for how long data will be kept in the database.\nThe default duration is 2592000 (30 days).\n0 represents infinite retention.\n',
        examples: [86400],
        default: 2592000,
      }),
    ),
    shardGroupDurationSeconds: Type.Optional(
      Type.Integer({
        description:
          'The shard group duration.\nThe duration or interval (in seconds) that each shard group covers.\n\n#### InfluxDB Cloud\n\n- Does not use `shardGroupDurationsSeconds`.\n\n#### InfluxDB OSS\n\n- Default value depends on the\n[bucket retention period](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/#shard-group-duration).\n',
      }),
    ),
  },
  { ref: 'RetentionRule' },
)

export type RetentionRule = Static<typeof RetentionRuleSchema>

export const RetentionRulesSchema = Type.Array(RetentionRuleSchema, {
  ref: 'RetentionRules',
  description:
    "Retention rules to expire or retain data.\nThe InfluxDB `/api/v2` API uses `RetentionRules` to configure the [retention period](https://docs.influxdata.com/influxdb/latest/reference/glossary/#retention-period).\n\n#### InfluxDB Cloud\n\n- `retentionRules` is required.\n\n#### InfluxDB OSS\n\n- `retentionRules` isn't required.\n",
})

export type RetentionRules = Static<typeof RetentionRulesSchema>

export const SchemaTypeSchema = Type.Union([Type.Literal('implicit'), Type.Literal('explicit')], {
  ref: 'SchemaType',
})

export type SchemaType = Static<typeof SchemaTypeSchema>

export const PostBucketRequestSchema = Type.Object(
  {
    orgID: Type.String({
      description: 'The organization ID.\nSpecifies the organization that owns the bucket.\n',
    }),
    name: Type.String({ description: 'The bucket name.\n' }),
    description: Type.Optional(Type.String({ description: 'A description of the bucket.\n' })),
    rp: Type.Optional(
      Type.String({
        description:
          'The retention policy for the bucket.\nFor InfluxDB 1.x, specifies the duration of time that each data point\nin the retention policy persists.\n\nIf you need compatibility with InfluxDB 1.x, specify a value for the `rp` property;\notherwise, see the `retentionRules` property.\n\n[Retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp)\nis an InfluxDB 1.x concept.\nThe InfluxDB 2.x and Cloud equivalent is\n[retention period](https://docs.influxdata.com/influxdb/latest/reference/glossary/#retention-period).\nThe InfluxDB `/api/v2` API uses `RetentionRules` to configure the retention period.\n',
        default: '0',
      }),
    ),
    retentionRules: Type.Optional(RetentionRulesSchema),
    schemaType: Type.Optional(Type.Intersect([SchemaTypeSchema], { default: 'implicit' })),
  },
  { ref: 'PostBucketRequest' },
)

export type PostBucketRequest = Static<typeof PostBucketRequestSchema>

export const LabelSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    orgID: Type.Optional(Type.String({ readOnly: true })),
    name: Type.Optional(Type.String()),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Key-value pairs associated with this label.\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
        examples: [{ color: 'ffb3b3', description: 'this is a description' }],
      }),
    ),
  },
  { ref: 'Label' },
)

export type Label = Static<typeof LabelSchema>

export const LabelsSchema = Type.Array(LabelSchema, { ref: 'Labels' })

export type Labels = Static<typeof LabelsSchema>

export const BucketSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Object(
        {
          labels: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          org: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
          self: Type.Optional(LinkSchema),
          write: Type.Optional(LinkSchema),
        },
        {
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
        },
      ),
    ),
    id: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('system')], {
        readOnly: true,
        default: 'user',
      }),
    ),
    name: Type.String(),
    description: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
    rp: Type.Optional(Type.String()),
    schemaType: Type.Optional(Type.Intersect([SchemaTypeSchema], { default: 'implicit' })),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    retentionRules: RetentionRulesSchema,
    labels: Type.Optional(LabelsSchema),
  },
  { ref: 'Bucket' },
)

export type Bucket = Static<typeof BucketSchema>

export const BucketsSchema = Type.Object(
  { links: Type.Optional(LinksSchema), buckets: Type.Optional(Type.Array(BucketSchema)) },
  { ref: 'Buckets' },
)

export type Buckets = Static<typeof BucketsSchema>

export const PatchRetentionRuleSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('expire', { default: 'expire' })),
    everySeconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The number of seconds to keep data.\nDefault duration is `2592000` (30 days).\n`0` represents infinite retention.\n',
        examples: [86400],
        default: 2592000,
      }),
    ),
    shardGroupDurationSeconds: Type.Optional(
      Type.Integer({
        description:
          "The [shard group duration](https://docs.influxdata.com/influxdb/latest/reference/glossary/#shard).\nThe number of seconds that each shard group covers.\n\n#### InfluxDB Cloud\n\n- Doesn't use `shardGroupDurationsSeconds`.\n\n#### InfluxDB OSS\n\n- Default value depends on the [bucket retention period](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/#shard-group-duration).\n\n#### Related guides\n\n- InfluxDB [shards and shard groups](https://docs.influxdata.com/influxdb/latest/reference/internals/shards/)\n",
      }),
    ),
  },
  { ref: 'PatchRetentionRule' },
)

export type PatchRetentionRule = Static<typeof PatchRetentionRuleSchema>

export const PatchRetentionRulesSchema = Type.Array(PatchRetentionRuleSchema, {
  ref: 'PatchRetentionRules',
  description: 'Updates to rules to expire or retain data. No rules means no updates.',
})

export type PatchRetentionRules = Static<typeof PatchRetentionRulesSchema>

export const PatchBucketRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the bucket.\n' })),
    description: Type.Optional(Type.String({ description: 'A description of the bucket.\n' })),
    retentionRules: Type.Optional(PatchRetentionRulesSchema),
  },
  {
    ref: 'PatchBucketRequest',
    description: 'An object that contains updated bucket properties to apply.\n',
  },
)

export type PatchBucketRequest = Static<typeof PatchBucketRequestSchema>

export const LogEventSchema = Type.Object(
  {
    time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time ([RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp)) that the event occurred.',
        examples: ['2006-01-02T15:04:05.999999999Z07:00'],
        readOnly: true,
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A description of the event that occurred.',
        examples: ['Halt and catch fire'],
        readOnly: true,
      }),
    ),
    runID: Type.Optional(
      Type.String({
        description: 'The ID of the task run that generated the event.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'LogEvent' },
)

export type LogEvent = Static<typeof LogEventSchema>

export const LogsSchema = Type.Object(
  { events: Type.Optional(Type.Array(LogEventSchema, { readOnly: true })) },
  { ref: 'Logs' },
)

export type Logs = Static<typeof LogsSchema>

export const OrganizationSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
          labels: Type.Optional(LinkSchema),
          secrets: Type.Optional(LinkSchema),
          buckets: Type.Optional(LinkSchema),
          tasks: Type.Optional(LinkSchema),
          dashboards: Type.Optional(LinkSchema),
        },
        {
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
        },
      ),
    ),
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.String(),
    defaultStorageType: Type.Optional(
      Type.Union([Type.Literal('tsm'), Type.Literal('iox')], {
        description: 'Discloses whether the organization uses TSM or IOx.',
      }),
    ),
    description: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: 'If inactive, the organization is inactive.',
        default: 'active',
      }),
    ),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const OrganizationsSchema = Type.Object(
  { links: Type.Optional(LinksSchema), orgs: Type.Optional(Type.Array(OrganizationSchema)) },
  { ref: 'Organizations' },
)

export type Organizations = Static<typeof OrganizationsSchema>

export const PostOrganizationRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the organization.\n' }),
    description: Type.Optional(
      Type.String({ description: 'The description of the organization.\n' }),
    ),
  },
  { ref: 'PostOrganizationRequest' },
)

export type PostOrganizationRequest = Static<typeof PostOrganizationRequestSchema>

export const PatchOrganizationRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the organization.\n' })),
    description: Type.Optional(
      Type.String({ description: 'The description of the organization.\n' }),
    ),
  },
  {
    ref: 'PatchOrganizationRequest',
    description: 'An object that contains updated organization properties to apply.\n',
  },
)

export type PatchOrganizationRequest = Static<typeof PatchOrganizationRequestSchema>

export const TemplateKindSchema = Type.Union(
  [
    Type.Literal('Bucket'),
    Type.Literal('Check'),
    Type.Literal('CheckDeadman'),
    Type.Literal('CheckThreshold'),
    Type.Literal('Dashboard'),
    Type.Literal('Label'),
    Type.Literal('NotificationEndpoint'),
    Type.Literal('NotificationEndpointHTTP'),
    Type.Literal('NotificationEndpointPagerDuty'),
    Type.Literal('NotificationEndpointSlack'),
    Type.Literal('NotificationRule'),
    Type.Literal('Task'),
    Type.Literal('Telegraf'),
    Type.Literal('Variable'),
  ],
  { ref: 'TemplateKind' },
)

export type TemplateKind = Static<typeof TemplateKindSchema>

export const TemplateSchema = Type.Array(
  Type.Object(
    {
      apiVersion: Type.Optional(Type.String({ examples: ['influxdata.com/v2alpha1'] })),
      kind: Type.Optional(TemplateKindSchema),
      metadata: Type.Optional(
        Type.Object(
          { name: Type.Optional(Type.String()) },
          {
            description:
              'Metadata properties used for the resource when the template is applied.\n',
          },
        ),
      ),
      spec: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'Configuration properties used for the resource when the template is applied.\nKey-value pairs map to the specification for the resource.\n\nThe following code samples show `spec` configurations for template resources:\n\n- A bucket:\n\n```json\n{ "spec": {\n    "name": "iot_center",\n    "retentionRules": [{\n        "everySeconds": 2.592e+06,\n        "type": "expire"\n      }]\n  }\n}\n```\n\n- A variable:\n\n```json\n{ "spec": {\n    "language": "flux",\n    "name": "Node_Service",\n    "query": "import \\"influxdata/influxdb/v1\\"\\r\\nv1.tagValues(bucket: \\"iot_center\\",\n        tag: \\"service\\")",\n    "type": "query"\n  }\n}\n```\n',
          },
        ),
      ),
    },
    { description: 'A template entry.\nDefines an InfluxDB resource in a template.\n' },
  ),
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateApplySchema = Type.Object(
  {
    dryRun: Type.Optional(
      Type.Boolean({
        description:
          "Only applies a dry run of the templates passed in the request.\n\n- Validates the template and generates a resource diff and summary.\n- Doesn't install templates or make changes to the InfluxDB instance.\n",
      }),
    ),
    orgID: Type.Optional(
      Type.String({
        description:
          'Organization ID.\nInfluxDB applies templates to this organization.\nThe organization owns all resources created by the template.\n\nTo find your organization, see how to\n[view organizations](https://docs.influxdata.com/influxdb/latest/organizations/view-orgs/).\n',
      }),
    ),
    stackID: Type.Optional(
      Type.String({
        description:
          'ID of the stack to update.\n\nTo apply templates to an existing stack in the organization, use the `stackID` parameter.\nIf you apply templates without providing a stack ID,\nInfluxDB initializes a new stack with all new resources.\n\nTo find a stack ID, use the InfluxDB [`/api/v2/stacks` API endpoint](#operation/ListStacks) to list stacks.\n\n#### Related guides\n\n- [Stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/)\n- [View stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/view/)\n',
      }),
    ),
    template: Type.Optional(
      Type.Object(
        {
          contentType: Type.Optional(Type.String()),
          sources: Type.Optional(Type.Array(Type.String())),
          contents: Type.Optional(TemplateSchema),
        },
        {
          description:
            "A template object to apply.\nA template object has a `contents` property\nwith an array of InfluxDB resource configurations.\n\nPass `template` to apply only one template object.\nIf you use `template`, you can't use the `templates` parameter.\nIf you want to apply multiple template objects, use `templates` instead.\n",
        },
      ),
    ),
    templates: Type.Optional(
      Type.Array(
        Type.Object({
          contentType: Type.Optional(Type.String()),
          sources: Type.Optional(Type.Array(Type.String())),
          contents: Type.Optional(TemplateSchema),
        }),
        {
          description:
            "A list of template objects to apply.\nA template object has a `contents` property\nwith an array of InfluxDB resource configurations.\n\nUse the `templates` parameter to apply multiple template objects.\nIf you use `templates`, you can't use the `template` parameter.\n",
        },
      ),
    ),
    envRefs: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([Type.String(), Type.Integer(), Type.Number(), Type.Boolean()]),
        {
          description:
            'An object with key-value pairs that map to **environment references** in templates.\n\nEnvironment references in templates are `envRef` objects with an `envRef.key`\nproperty.\nTo substitute a custom environment reference value when applying templates,\npass `envRefs` with the `envRef.key` and the value.\n\nWhen you apply a template, InfluxDB replaces `envRef` objects in the template\nwith the values that you provide in the `envRefs` parameter.\nFor more examples, see how to [define environment references](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#define-environment-references).\n\nThe following template fields may use environment references:\n\n  - `metadata.name`\n  - `spec.endpointName`\n  - `spec.associations.name`\n\nFor more information about including environment references in template fields, see how to\n[include user-definable resource names](https://docs.influxdata.com/influxdb/latest/influxdb-templates/create/#include-user-definable-resource-names).\n',
        },
      ),
    ),
    secrets: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'An object with key-value pairs that map to **secrets** in queries.\n\nQueries may reference secrets stored in InfluxDB--for example,\nthe following Flux script retrieves `POSTGRES_USERNAME` and `POSTGRES_PASSWORD`\nsecrets and then uses them to connect to a PostgreSQL database:\n\n```js\nimport "sql"\nimport "influxdata/influxdb/secrets"\n\nusername = secrets.get(key: "POSTGRES_USERNAME")\npassword = secrets.get(key: "POSTGRES_PASSWORD")\n\nsql.from(\n  driverName: "postgres",\n  dataSourceName: "postgresql://${username}:${password}@localhost:5432",\n  query: "SELECT * FROM example_table",\n)\n```\n\nTo define secret values in your `/api/v2/templates/apply` request,\npass the `secrets` parameter with key-value pairs--for example:\n\n```json\n{\n  ...\n  "secrets": {\n    "POSTGRES_USERNAME": "pguser",\n    "POSTGRES_PASSWORD": "foo"\n  }\n  ...\n}\n```\n\nInfluxDB stores the key-value pairs as secrets that you can access with `secrets.get()`.\nOnce stored, you can\'t view secret values in InfluxDB.\n\n#### Related guides\n\n- [How to pass secrets when installing a template](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#pass-secrets-when-installing-a-template)\n',
      }),
    ),
    remotes: Type.Optional(
      Type.Array(Type.Object({ url: Type.String(), contentType: Type.Optional(Type.String()) }), {
        description:
          'A list of URLs for template files.\n\nTo apply a template manifest file located at a URL, pass `remotes`\nwith an array that contains the URL.\n',
      }),
    ),
    actions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            action: Type.Optional(Type.Literal('skipKind')),
            properties: Type.Optional(Type.Object({ kind: TemplateKindSchema })),
          }),
          Type.Object({
            action: Type.Optional(Type.Literal('skipResource')),
            properties: Type.Optional(
              Type.Object({ kind: TemplateKindSchema, resourceTemplateName: Type.String() }),
            ),
          }),
        ]),
        {
          description:
            'A list of `action` objects.\nActions let you customize how InfluxDB applies templates in the request.\n\nYou can use the following actions to prevent creating or updating resources:\n\n- A `skipKind` action skips template resources of a specified `kind`.\n- A `skipResource` action skips template resources with a specified `metadata.name`\n  and `kind`.\n',
        },
      ),
    ),
  },
  { ref: 'TemplateApply' },
)

export type TemplateApply = Static<typeof TemplateApplySchema>

export const TemplateExportByIDSchema = Type.Object(
  {
    stackID: Type.Optional(Type.String()),
    orgIDs: Type.Optional(
      Type.Array(
        Type.Object({
          orgID: Type.Optional(Type.String()),
          resourceFilters: Type.Optional(
            Type.Object({
              byLabel: Type.Optional(Type.Array(Type.String())),
              byResourceKind: Type.Optional(Type.Array(TemplateKindSchema)),
            }),
          ),
        }),
      ),
    ),
    resources: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          kind: TemplateKindSchema,
          name: Type.Optional(
            Type.String({
              description:
                'if defined with id, name is used for resource exported by id. if defined independently, resources strictly matching name are exported',
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'TemplateExportByID' },
)

export type TemplateExportByID = Static<typeof TemplateExportByIDSchema>

export const TemplateExportByNameSchema = Type.Object(
  {
    stackID: Type.Optional(Type.String()),
    orgIDs: Type.Optional(
      Type.Array(
        Type.Object({
          orgID: Type.Optional(Type.String()),
          resourceFilters: Type.Optional(
            Type.Object({
              byLabel: Type.Optional(Type.Array(Type.String())),
              byResourceKind: Type.Optional(Type.Array(TemplateKindSchema)),
            }),
          ),
        }),
      ),
    ),
    resources: Type.Optional(
      Type.Array(Type.Object({ kind: TemplateKindSchema, name: Type.String() })),
    ),
  },
  { ref: 'TemplateExportByName' },
)

export type TemplateExportByName = Static<typeof TemplateExportByNameSchema>

export const TemplateEnvReferencesSchema = Type.Array(
  Type.Object({
    resourceField: Type.String({ description: 'Field the environment reference corresponds too' }),
    envRefKey: Type.String({
      description:
        'Key identified as environment reference and is the key identified in the template',
    }),
    value: Type.Optional(
      Type.Union(
        [
          Type.Union([Type.String(), Type.Null()]),
          Type.Union([Type.Integer(), Type.Null()]),
          Type.Union([Type.Number(), Type.Null()]),
          Type.Union([Type.Boolean(), Type.Null()]),
        ],
        { description: 'Value provided to fulfill reference' },
      ),
    ),
    defaultValue: Type.Optional(
      Type.Union(
        [
          Type.Union([Type.String(), Type.Null()]),
          Type.Union([Type.Integer(), Type.Null()]),
          Type.Union([Type.Number(), Type.Null()]),
          Type.Union([Type.Boolean(), Type.Null()]),
        ],
        {
          description:
            'Default value that will be provided for the reference when no value is provided',
        },
      ),
    ),
  }),
  { ref: 'TemplateEnvReferences' },
)

export type TemplateEnvReferences = Static<typeof TemplateEnvReferencesSchema>

export const TemplateSummaryLabelSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
    kind: Type.Optional(TemplateKindSchema),
    templateMetaName: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    properties: Type.Optional(
      Type.Object({
        color: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
      }),
    ),
    envReferences: Type.Optional(TemplateEnvReferencesSchema),
  },
  { ref: 'TemplateSummaryLabel' },
)

export type TemplateSummaryLabel = Static<typeof TemplateSummaryLabelSchema>

export const QueryEditModeSchema = Type.Union([Type.Literal('builder'), Type.Literal('advanced')], {
  ref: 'QueryEditMode',
})

export type QueryEditMode = Static<typeof QueryEditModeSchema>

export const BuilderAggregateFunctionTypeSchema = Type.Union(
  [Type.Literal('filter'), Type.Literal('group')],
  { ref: 'BuilderAggregateFunctionType' },
)

export type BuilderAggregateFunctionType = Static<typeof BuilderAggregateFunctionTypeSchema>

export const BuilderTagsTypeSchema = Type.Object(
  {
    key: Type.Optional(Type.String()),
    values: Type.Optional(Type.Array(Type.String())),
    aggregateFunctionType: Type.Optional(BuilderAggregateFunctionTypeSchema),
  },
  { ref: 'BuilderTagsType' },
)

export type BuilderTagsType = Static<typeof BuilderTagsTypeSchema>

export const BuilderFunctionsTypeSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'BuilderFunctionsType' },
)

export type BuilderFunctionsType = Static<typeof BuilderFunctionsTypeSchema>

export const BuilderConfigSchema = Type.Object(
  {
    buckets: Type.Optional(Type.Array(Type.String())),
    tags: Type.Optional(Type.Array(BuilderTagsTypeSchema)),
    functions: Type.Optional(Type.Array(BuilderFunctionsTypeSchema)),
    aggregateWindow: Type.Optional(
      Type.Object({
        period: Type.Optional(Type.String()),
        fillValues: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'BuilderConfig' },
)

export type BuilderConfig = Static<typeof BuilderConfigSchema>

export const DashboardQuerySchema = Type.Object(
  {
    text: Type.Optional(Type.String({ description: 'The text of the Flux query.' })),
    editMode: Type.Optional(QueryEditModeSchema),
    name: Type.Optional(Type.String()),
    builderConfig: Type.Optional(BuilderConfigSchema),
  },
  { ref: 'DashboardQuery' },
)

export type DashboardQuery = Static<typeof DashboardQuerySchema>

export const TaskStatusTypeSchema = Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
  ref: 'TaskStatusType',
  description: '`inactive` cancels scheduled runs and prevents manual runs of the task.\n',
})

export type TaskStatusType = Static<typeof TaskStatusTypeSchema>

export const CheckBaseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.String(),
    orgID: Type.String({ description: 'The ID of the organization that owns this check.' }),
    taskID: Type.Optional(
      Type.String({ description: 'The ID of the task associated with this check.' }),
    ),
    ownerID: Type.Optional(
      Type.String({ description: 'The ID of creator used to create this check.', readOnly: true }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    query: DashboardQuerySchema,
    status: Type.Optional(TaskStatusTypeSchema),
    description: Type.Optional(
      Type.String({ description: 'An optional description of the check.' }),
    ),
    latestCompleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
        readOnly: true,
      }),
    ),
    lastRunStatus: Type.Optional(
      Type.Union([Type.Literal('failed'), Type.Literal('success'), Type.Literal('canceled')], {
        readOnly: true,
      }),
    ),
    lastRunError: Type.Optional(Type.String({ readOnly: true })),
    labels: Type.Optional(LabelsSchema),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(LinkSchema),
          labels: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
          query: Type.Optional(LinkSchema),
        },
        {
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
        },
      ),
    ),
  },
  { ref: 'CheckBase' },
)

export type CheckBase = Static<typeof CheckBaseSchema>

export const CheckStatusLevelSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('OK'),
    Type.Literal('INFO'),
    Type.Literal('CRIT'),
    Type.Literal('WARN'),
  ],
  { ref: 'CheckStatusLevel', description: 'The state to record if check matches a criteria.' },
)

export type CheckStatusLevel = Static<typeof CheckStatusLevelSchema>

export const DeadmanCheckSchema = Type.Intersect(
  [
    CheckBaseSchema,
    Type.Object({
      type: Type.Literal('deadman'),
      timeSince: Type.Optional(
        Type.String({ description: 'String duration before deadman triggers.' }),
      ),
      staleTime: Type.Optional(
        Type.String({
          description:
            'String duration for time that a series is considered stale and should not trigger deadman.',
        }),
      ),
      reportZero: Type.Optional(
        Type.Boolean({ description: 'If only zero values reported since time, trigger an alert' }),
      ),
      level: Type.Optional(CheckStatusLevelSchema),
      every: Type.Optional(Type.String({ description: 'Check repetition interval.' })),
      offset: Type.Optional(
        Type.String({
          description: 'Duration to delay after the schedule, before executing check.',
        }),
      ),
      tags: Type.Optional(
        Type.Array(
          Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
          { description: 'List of tags to write to each status.' },
        ),
      ),
      statusMessageTemplate: Type.Optional(
        Type.String({ description: 'The template used to generate and write a status message.' }),
      ),
    }),
  ],
  { ref: 'DeadmanCheck' },
)

export type DeadmanCheck = Static<typeof DeadmanCheckSchema>

export const ThresholdBaseSchema = Type.Object(
  {
    level: Type.Optional(CheckStatusLevelSchema),
    allValues: Type.Optional(
      Type.Boolean({ description: 'If true, only alert if all values meet threshold.' }),
    ),
  },
  { ref: 'ThresholdBase' },
)

export type ThresholdBase = Static<typeof ThresholdBaseSchema>

export const GreaterThresholdSchema = Type.Intersect(
  [ThresholdBaseSchema, Type.Object({ type: Type.Literal('greater'), value: Type.Number() })],
  { ref: 'GreaterThreshold' },
)

export type GreaterThreshold = Static<typeof GreaterThresholdSchema>

export const LesserThresholdSchema = Type.Intersect(
  [ThresholdBaseSchema, Type.Object({ type: Type.Literal('lesser'), value: Type.Number() })],
  { ref: 'LesserThreshold' },
)

export type LesserThreshold = Static<typeof LesserThresholdSchema>

export const RangeThresholdSchema = Type.Intersect(
  [
    ThresholdBaseSchema,
    Type.Object({
      type: Type.Literal('range'),
      min: Type.Number(),
      max: Type.Number(),
      within: Type.Boolean(),
    }),
  ],
  { ref: 'RangeThreshold' },
)

export type RangeThreshold = Static<typeof RangeThresholdSchema>

export const ThresholdSchema = Type.Union(
  [
    Type.Intersect([GreaterThresholdSchema, Type.Object({ type: Type.Literal('greater') })]),
    Type.Intersect([LesserThresholdSchema, Type.Object({ type: Type.Literal('lesser') })]),
    Type.Intersect([RangeThresholdSchema, Type.Object({ type: Type.Literal('range') })]),
  ],
  { ref: 'Threshold' },
)

export type Threshold = Static<typeof ThresholdSchema>

export const ThresholdCheckSchema = Type.Intersect(
  [
    CheckBaseSchema,
    Type.Object({
      type: Type.Literal('threshold'),
      thresholds: Type.Optional(Type.Array(ThresholdSchema)),
      every: Type.Optional(Type.String({ description: 'Check repetition interval.' })),
      offset: Type.Optional(
        Type.String({
          description: 'Duration to delay after the schedule, before executing check.',
        }),
      ),
      tags: Type.Optional(
        Type.Array(
          Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
          { description: 'List of tags to write to each status.' },
        ),
      ),
      statusMessageTemplate: Type.Optional(
        Type.String({ description: 'The template used to generate and write a status message.' }),
      ),
    }),
  ],
  { ref: 'ThresholdCheck' },
)

export type ThresholdCheck = Static<typeof ThresholdCheckSchema>

export const CustomCheckSchema = Type.Intersect(
  [CheckBaseSchema, Type.Object({ type: Type.Literal('custom') })],
  { ref: 'CustomCheck' },
)

export type CustomCheck = Static<typeof CustomCheckSchema>

export const CheckDiscriminatorSchema = Type.Union(
  [
    Type.Intersect([DeadmanCheckSchema, Type.Object({ type: Type.Literal('deadman') })]),
    Type.Intersect([ThresholdCheckSchema, Type.Object({ type: Type.Literal('threshold') })]),
    Type.Intersect([CustomCheckSchema, Type.Object({ type: Type.Literal('custom') })]),
  ],
  { ref: 'CheckDiscriminator' },
)

export type CheckDiscriminator = Static<typeof CheckDiscriminatorSchema>

export const DashboardColorSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique ID of the view color.' }),
    type: Type.Union(
      [
        Type.Literal('min'),
        Type.Literal('max'),
        Type.Literal('threshold'),
        Type.Literal('scale'),
        Type.Literal('text'),
        Type.Literal('background'),
      ],
      { description: 'Type is how the color is used.' },
    ),
    hex: Type.String({ minLength: 7, maxLength: 7, description: 'The hex number of the color' }),
    name: Type.String({ description: 'The user-facing name of the hex color.' }),
    value: Type.Number({ description: 'The data value mapped to this color.' }),
  },
  { ref: 'DashboardColor', description: 'Defines an encoding of data value into color space.' },
)

export type DashboardColor = Static<typeof DashboardColorSchema>

export const AxisScaleSchema = Type.Union([Type.Literal('log'), Type.Literal('linear')], {
  ref: 'AxisScale',
  description: 'Scale is the axis formatting scale. Supported: "log", "linear"',
})

export type AxisScale = Static<typeof AxisScaleSchema>

export const AxisSchema = Type.Object(
  {
    bounds: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 0,
        maxItems: 2,
        description:
          'The extents of the axis in the form [lower, upper]. Clients determine whether bounds are inclusive or exclusive of their limits.',
      }),
    ),
    label: Type.Optional(Type.String({ description: 'Description of the axis.' })),
    prefix: Type.Optional(Type.String({ description: 'Label prefix for formatting axis values.' })),
    suffix: Type.Optional(Type.String({ description: 'Label suffix for formatting axis values.' })),
    base: Type.Optional(
      Type.Union([Type.Literal(''), Type.Literal('2'), Type.Literal('10')], {
        description: 'Radix for formatting axis values.',
      }),
    ),
    scale: Type.Optional(AxisScaleSchema),
  },
  { ref: 'Axis', description: 'Axis used in a visualization.' },
)

export type Axis = Static<typeof AxisSchema>

export const AxesSchema = Type.Object(
  { x: AxisSchema, y: AxisSchema },
  { ref: 'Axes', description: "The viewport for a View's visualizations" },
)

export type Axes = Static<typeof AxesSchema>

export const StaticLegendSchema = Type.Object(
  {
    colorizeRows: Type.Optional(Type.Boolean()),
    heightRatio: Type.Optional(Type.Number()),
    show: Type.Optional(Type.Boolean()),
    opacity: Type.Optional(Type.Number()),
    orientationThreshold: Type.Optional(Type.Integer()),
    valueAxis: Type.Optional(Type.String()),
    widthRatio: Type.Optional(Type.Number()),
  },
  {
    ref: 'StaticLegend',
    description: 'StaticLegend represents the options specific to the static legend',
  },
)

export type StaticLegend = Static<typeof StaticLegendSchema>

export const DecimalPlacesSchema = Type.Object(
  {
    isEnforced: Type.Optional(
      Type.Boolean({ description: 'Indicates whether decimal point setting should be enforced' }),
    ),
    digits: Type.Optional(
      Type.Integer({ description: 'The number of digits after decimal to display' }),
    ),
  },
  {
    ref: 'DecimalPlaces',
    description:
      'Indicates whether decimal places should be enforced, and how many digits it should show.',
  },
)

export type DecimalPlaces = Static<typeof DecimalPlacesSchema>

export const LinePlusSingleStatPropertiesSchema = Type.Object(
  {
    adaptiveZoomHide: Type.Optional(Type.Boolean()),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('line-plus-single-stat'),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    axes: AxesSchema,
    staticLegend: Type.Optional(StaticLegendSchema),
    xColumn: Type.Optional(Type.String()),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    xTotalTicks: Type.Optional(Type.Integer()),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    yColumn: Type.Optional(Type.String()),
    generateYAxisTicks: Type.Optional(Type.Array(Type.String())),
    yTotalTicks: Type.Optional(Type.Integer()),
    yTickStart: Type.Optional(Type.Number()),
    yTickStep: Type.Optional(Type.Number()),
    shadeBelow: Type.Optional(Type.Boolean()),
    hoverDimension: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('x'), Type.Literal('y'), Type.Literal('xy')]),
    ),
    position: Type.Union([Type.Literal('overlaid'), Type.Literal('stacked')]),
    prefix: Type.String(),
    suffix: Type.String(),
    decimalPlaces: DecimalPlacesSchema,
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
  },
  { ref: 'LinePlusSingleStatProperties' },
)

export type LinePlusSingleStatProperties = Static<typeof LinePlusSingleStatPropertiesSchema>

export const ColorMappingSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'ColorMapping',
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

export type ColorMapping = Static<typeof ColorMappingSchema>

export const XYGeomSchema = Type.Union(
  [
    Type.Literal('line'),
    Type.Literal('step'),
    Type.Literal('stacked'),
    Type.Literal('bar'),
    Type.Literal('monotoneX'),
    Type.Literal('stepBefore'),
    Type.Literal('stepAfter'),
  ],
  { ref: 'XYGeom' },
)

export type XYGeom = Static<typeof XYGeomSchema>

export const XYViewPropertiesSchema = Type.Object(
  {
    adaptiveZoomHide: Type.Optional(Type.Boolean()),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('xy'),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    colorMapping: Type.Optional(ColorMappingSchema),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    axes: AxesSchema,
    staticLegend: Type.Optional(StaticLegendSchema),
    xColumn: Type.Optional(Type.String()),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    xTotalTicks: Type.Optional(Type.Integer()),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    yColumn: Type.Optional(Type.String()),
    generateYAxisTicks: Type.Optional(Type.Array(Type.String())),
    yTotalTicks: Type.Optional(Type.Integer()),
    yTickStart: Type.Optional(Type.Number()),
    yTickStep: Type.Optional(Type.Number()),
    shadeBelow: Type.Optional(Type.Boolean()),
    hoverDimension: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('x'), Type.Literal('y'), Type.Literal('xy')]),
    ),
    position: Type.Union([Type.Literal('overlaid'), Type.Literal('stacked')]),
    geom: XYGeomSchema,
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
  },
  { ref: 'XYViewProperties' },
)

export type XYViewProperties = Static<typeof XYViewPropertiesSchema>

export const SingleStatViewPropertiesSchema = Type.Object(
  {
    type: Type.Literal('single-stat'),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    prefix: Type.String(),
    tickPrefix: Type.String(),
    suffix: Type.String(),
    tickSuffix: Type.String(),
    staticLegend: Type.Optional(StaticLegendSchema),
    decimalPlaces: DecimalPlacesSchema,
  },
  { ref: 'SingleStatViewProperties' },
)

export type SingleStatViewProperties = Static<typeof SingleStatViewPropertiesSchema>

export const HistogramViewPropertiesSchema = Type.Object(
  {
    type: Type.Literal('histogram'),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    xColumn: Type.String(),
    fillColumns: Type.Array(Type.String()),
    xDomain: Type.Array(Type.Number()),
    xAxisLabel: Type.String(),
    position: Type.Union([Type.Literal('overlaid'), Type.Literal('stacked')]),
    binCount: Type.Integer(),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
  },
  { ref: 'HistogramViewProperties' },
)

export type HistogramViewProperties = Static<typeof HistogramViewPropertiesSchema>

export const GaugeViewPropertiesSchema = Type.Object(
  {
    type: Type.Literal('gauge'),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    prefix: Type.String(),
    tickPrefix: Type.String(),
    suffix: Type.String(),
    tickSuffix: Type.String(),
    decimalPlaces: DecimalPlacesSchema,
  },
  { ref: 'GaugeViewProperties' },
)

export type GaugeViewProperties = Static<typeof GaugeViewPropertiesSchema>

export const RenamableFieldSchema = Type.Object(
  {
    internalName: Type.Optional(
      Type.String({ description: 'The calculated name of a field.', readOnly: true }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The name that a field is renamed to by the user.' }),
    ),
    visible: Type.Optional(
      Type.Boolean({ description: 'Indicates whether this field should be visible on the table.' }),
    ),
  },
  {
    ref: 'RenamableField',
    description: 'Describes a field that can be renamed and made visible or invisible.',
  },
)

export type RenamableField = Static<typeof RenamableFieldSchema>

export const TableViewPropertiesSchema = Type.Object(
  {
    type: Type.Literal('table'),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    tableOptions: Type.Object({
      verticalTimeAxis: Type.Optional(
        Type.Boolean({
          description:
            'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
        }),
      ),
      sortBy: Type.Optional(RenamableFieldSchema),
      wrapping: Type.Optional(
        Type.Union([Type.Literal('truncate'), Type.Literal('wrap'), Type.Literal('single-line')], {
          description: 'Wrapping describes the text wrapping style to be used in table views',
        }),
      ),
      fixFirstColumn: Type.Optional(
        Type.Boolean({
          description:
            'fixFirstColumn indicates whether the first column of the table should be locked',
        }),
      ),
    }),
    fieldOptions: Type.Array(RenamableFieldSchema, {
      description:
        'fieldOptions represent the fields retrieved by the query with customization options',
    }),
    timeFormat: Type.String({
      description:
        'timeFormat describes the display format for time values according to moment.js date formatting',
    }),
    decimalPlaces: DecimalPlacesSchema,
  },
  { ref: 'TableViewProperties' },
)

export type TableViewProperties = Static<typeof TableViewPropertiesSchema>

export const SimpleTableViewPropertiesSchema = Type.Object(
  {
    type: Type.Literal('simple-table'),
    showAll: Type.Boolean(),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
  },
  { ref: 'SimpleTableViewProperties' },
)

export type SimpleTableViewProperties = Static<typeof SimpleTableViewPropertiesSchema>

export const MarkdownViewPropertiesSchema = Type.Object(
  { type: Type.Literal('markdown'), shape: Type.Literal('chronograf-v2'), note: Type.String() },
  { ref: 'MarkdownViewProperties' },
)

export type MarkdownViewProperties = Static<typeof MarkdownViewPropertiesSchema>

export const CheckSchema = CheckDiscriminatorSchema

export type Check = Static<typeof CheckSchema>

export const CheckViewPropertiesSchema = Type.Object(
  {
    adaptiveZoomHide: Type.Optional(Type.Boolean()),
    type: Type.Literal('check'),
    shape: Type.Literal('chronograf-v2'),
    checkID: Type.String(),
    check: Type.Optional(CheckSchema),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
  },
  { ref: 'CheckViewProperties' },
)

export type CheckViewProperties = Static<typeof CheckViewPropertiesSchema>

export const ScatterViewPropertiesSchema = Type.Object(
  {
    adaptiveZoomHide: Type.Optional(Type.Boolean()),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('scatter'),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(Type.String(), {
      description: 'Colors define color encoding of data into a visualization',
    }),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    xColumn: Type.String(),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    xTotalTicks: Type.Optional(Type.Integer()),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    yColumn: Type.String(),
    generateYAxisTicks: Type.Optional(Type.Array(Type.String())),
    yTotalTicks: Type.Optional(Type.Integer()),
    yTickStart: Type.Optional(Type.Number()),
    yTickStep: Type.Optional(Type.Number()),
    fillColumns: Type.Array(Type.String()),
    symbolColumns: Type.Array(Type.String()),
    xDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    yDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    xAxisLabel: Type.String(),
    yAxisLabel: Type.String(),
    xPrefix: Type.String(),
    xSuffix: Type.String(),
    yPrefix: Type.String(),
    ySuffix: Type.String(),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
  },
  { ref: 'ScatterViewProperties' },
)

export type ScatterViewProperties = Static<typeof ScatterViewPropertiesSchema>

export const HeatmapViewPropertiesSchema = Type.Object(
  {
    adaptiveZoomHide: Type.Optional(Type.Boolean()),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('heatmap'),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(Type.String(), {
      description: 'Colors define color encoding of data into a visualization',
    }),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    xColumn: Type.String(),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    xTotalTicks: Type.Optional(Type.Integer()),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    yColumn: Type.String(),
    generateYAxisTicks: Type.Optional(Type.Array(Type.String())),
    yTotalTicks: Type.Optional(Type.Integer()),
    yTickStart: Type.Optional(Type.Number()),
    yTickStep: Type.Optional(Type.Number()),
    xDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    yDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    xAxisLabel: Type.String(),
    yAxisLabel: Type.String(),
    xPrefix: Type.String(),
    xSuffix: Type.String(),
    yPrefix: Type.String(),
    ySuffix: Type.String(),
    binSize: Type.Number(),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
  },
  { ref: 'HeatmapViewProperties' },
)

export type HeatmapViewProperties = Static<typeof HeatmapViewPropertiesSchema>

export const MosaicViewPropertiesSchema = Type.Object(
  {
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('mosaic'),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(Type.String(), {
      description: 'Colors define color encoding of data into a visualization',
    }),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    xColumn: Type.String(),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    xTotalTicks: Type.Optional(Type.Integer()),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    yLabelColumnSeparator: Type.Optional(Type.String()),
    yLabelColumns: Type.Optional(Type.Array(Type.String())),
    ySeriesColumns: Type.Array(Type.String()),
    fillColumns: Type.Array(Type.String()),
    xDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    yDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    xAxisLabel: Type.String(),
    yAxisLabel: Type.String(),
    xPrefix: Type.String(),
    xSuffix: Type.String(),
    yPrefix: Type.String(),
    ySuffix: Type.String(),
    hoverDimension: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('x'), Type.Literal('y'), Type.Literal('xy')]),
    ),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
  },
  { ref: 'MosaicViewProperties' },
)

export type MosaicViewProperties = Static<typeof MosaicViewPropertiesSchema>

export const BandViewPropertiesSchema = Type.Object(
  {
    adaptiveZoomHide: Type.Optional(Type.Boolean()),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('band'),
    queries: Type.Array(DashboardQuerySchema),
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    shape: Type.Literal('chronograf-v2'),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    axes: AxesSchema,
    staticLegend: Type.Optional(StaticLegendSchema),
    xColumn: Type.Optional(Type.String()),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    xTotalTicks: Type.Optional(Type.Integer()),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    yColumn: Type.Optional(Type.String()),
    generateYAxisTicks: Type.Optional(Type.Array(Type.String())),
    yTotalTicks: Type.Optional(Type.Integer()),
    yTickStart: Type.Optional(Type.Number()),
    yTickStep: Type.Optional(Type.Number()),
    upperColumn: Type.Optional(Type.String()),
    mainColumn: Type.Optional(Type.String()),
    lowerColumn: Type.Optional(Type.String()),
    hoverDimension: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('x'), Type.Literal('y'), Type.Literal('xy')]),
    ),
    geom: XYGeomSchema,
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
  },
  { ref: 'BandViewProperties' },
)

export type BandViewProperties = Static<typeof BandViewPropertiesSchema>

export const LatLonColumnSchema = Type.Object(
  {
    key: Type.String({ description: 'Key to determine whether the column is tag/field' }),
    column: Type.String({ description: 'Column to look up Lat/Lon' }),
  },
  { ref: 'LatLonColumn', description: 'Object type for key and column definitions' },
)

export type LatLonColumn = Static<typeof LatLonColumnSchema>

export const LatLonColumnsSchema = Type.Object(
  { lat: LatLonColumnSchema, lon: LatLonColumnSchema },
  { ref: 'LatLonColumns', description: 'Object type to define lat/lon columns' },
)

export type LatLonColumns = Static<typeof LatLonColumnsSchema>

export const GeoViewLayerPropertiesSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('heatmap'),
      Type.Literal('circleMap'),
      Type.Literal('pointMap'),
      Type.Literal('trackMap'),
    ]),
  },
  { ref: 'GeoViewLayerProperties' },
)

export type GeoViewLayerProperties = Static<typeof GeoViewLayerPropertiesSchema>

export const GeoCircleViewLayerSchema = Type.Intersect(
  [
    GeoViewLayerPropertiesSchema,
    Type.Object({
      radiusField: Type.String({ description: 'Radius field' }),
      radiusDimension: AxisSchema,
      colorField: Type.String({ description: 'Circle color field' }),
      colorDimension: AxisSchema,
      colors: Type.Array(DashboardColorSchema, {
        description: 'Colors define color encoding of data into a visualization',
      }),
      radius: Type.Optional(Type.Integer({ description: 'Maximum radius size in pixels' })),
      interpolateColors: Type.Optional(
        Type.Boolean({ description: 'Interpolate circle color based on displayed value' }),
      ),
    }),
  ],
  { ref: 'GeoCircleViewLayer' },
)

export type GeoCircleViewLayer = Static<typeof GeoCircleViewLayerSchema>

export const GeoHeatMapViewLayerSchema = Type.Intersect(
  [
    GeoViewLayerPropertiesSchema,
    Type.Object({
      intensityField: Type.String({ description: 'Intensity field' }),
      intensityDimension: AxisSchema,
      radius: Type.Integer({ description: 'Radius size in pixels' }),
      blur: Type.Integer({ description: 'Blur for heatmap points' }),
      colors: Type.Array(DashboardColorSchema, {
        description: 'Colors define color encoding of data into a visualization',
      }),
    }),
  ],
  { ref: 'GeoHeatMapViewLayer' },
)

export type GeoHeatMapViewLayer = Static<typeof GeoHeatMapViewLayerSchema>

export const GeoPointMapViewLayerSchema = Type.Intersect(
  [
    GeoViewLayerPropertiesSchema,
    Type.Object({
      colorField: Type.String({ description: 'Marker color field' }),
      colorDimension: AxisSchema,
      colors: Type.Array(DashboardColorSchema, {
        description: 'Colors define color encoding of data into a visualization',
      }),
      isClustered: Type.Optional(Type.Boolean({ description: 'Cluster close markers together' })),
      tooltipColumns: Type.Optional(
        Type.Array(Type.String(), {
          description: 'An array for which columns to display in tooltip',
        }),
      ),
    }),
  ],
  { ref: 'GeoPointMapViewLayer' },
)

export type GeoPointMapViewLayer = Static<typeof GeoPointMapViewLayerSchema>

export const GeoTrackMapViewLayerSchema = Type.Intersect(
  [
    GeoViewLayerPropertiesSchema,
    Type.Object(
      {},
      { required: ['trackWidth', 'speed', 'randomColors', 'trackPointVisualization'] },
    ),
  ],
  { ref: 'GeoTrackMapViewLayer' },
)

export type GeoTrackMapViewLayer = Static<typeof GeoTrackMapViewLayerSchema>

export const GeoViewLayerSchema = Type.Union(
  [
    GeoCircleViewLayerSchema,
    GeoHeatMapViewLayerSchema,
    GeoPointMapViewLayerSchema,
    GeoTrackMapViewLayerSchema,
  ],
  { ref: 'GeoViewLayer' },
)

export type GeoViewLayer = Static<typeof GeoViewLayerSchema>

export const GeoViewPropertiesSchema = Type.Object(
  {
    type: Type.Literal('geo'),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    center: Type.Object(
      {
        lat: Type.Number({ description: 'Latitude of the center of the map' }),
        lon: Type.Number({ description: 'Longitude of the center of the map' }),
      },
      { description: 'Coordinates of the center of the map' },
    ),
    zoom: Type.Number({
      minimum: 1,
      maximum: 28,
      description: 'Zoom level used for initial display of the map',
    }),
    allowPanAndZoom: Type.Optional(
      Type.Boolean({
        description: 'If true, map zoom and pan controls are enabled on the dashboard view',
        default: true,
      }),
    ),
    detectCoordinateFields: Type.Optional(
      Type.Boolean({
        description:
          'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
        default: true,
      }),
    ),
    useS2CellID: Type.Optional(
      Type.Boolean({ description: 'If true, S2 column is used to calculate lat/lon' }),
    ),
    s2Column: Type.Optional(Type.String({ description: 'String to define the column' })),
    latLonColumns: Type.Optional(LatLonColumnsSchema),
    mapStyle: Type.Optional(
      Type.String({ description: 'Define map type - regular, satellite etc.' }),
    ),
    note: Type.String(),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    colors: Type.Optional(
      Type.Array(DashboardColorSchema, {
        description: 'Colors define color encoding of data into a visualization',
      }),
    ),
    layers: Type.Array(GeoViewLayerSchema, {
      description: 'List of individual layers shown in the map',
    }),
  },
  { ref: 'GeoViewProperties' },
)

export type GeoViewProperties = Static<typeof GeoViewPropertiesSchema>

export const ViewPropertiesSchema = Type.Union(
  [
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
  ],
  { ref: 'ViewProperties' },
)

export type ViewProperties = Static<typeof ViewPropertiesSchema>

export const TemplateChartSchema = Type.Object(
  {
    xPos: Type.Optional(Type.Integer()),
    yPos: Type.Optional(Type.Integer()),
    height: Type.Optional(Type.Integer()),
    width: Type.Optional(Type.Integer()),
    properties: Type.Optional(ViewPropertiesSchema),
  },
  { ref: 'TemplateChart' },
)

export type TemplateChart = Static<typeof TemplateChartSchema>

export const NotificationEndpointTypeSchema = Type.Union(
  [
    Type.Literal('slack'),
    Type.Literal('pagerduty'),
    Type.Literal('http'),
    Type.Literal('telegram'),
  ],
  { ref: 'NotificationEndpointType' },
)

export type NotificationEndpointType = Static<typeof NotificationEndpointTypeSchema>

export const NotificationEndpointBaseSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
    userID: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(
      Type.String({ description: 'An optional description of the notification endpoint.' }),
    ),
    name: Type.String(),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: 'The status of the endpoint.',
        default: 'active',
      }),
    ),
    labels: Type.Optional(LabelsSchema),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(LinkSchema),
          labels: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
        },
        {
          examples: [
            {
              self: '/api/v2/notificationEndpoints/1',
              labels: '/api/v2/notificationEndpoints/1/labels',
              members: '/api/v2/notificationEndpoints/1/members',
              owners: '/api/v2/notificationEndpoints/1/owners',
            },
          ],
          readOnly: true,
        },
      ),
    ),
    type: NotificationEndpointTypeSchema,
  },
  { ref: 'NotificationEndpointBase' },
)

export type NotificationEndpointBase = Static<typeof NotificationEndpointBaseSchema>

export const SlackNotificationEndpointSchema = Type.Intersect(
  [
    NotificationEndpointBaseSchema,
    Type.Object({
      url: Type.Optional(
        Type.String({
          description: 'Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.',
        }),
      ),
      token: Type.Optional(
        Type.String({
          description: 'Specifies the API token string. Specify either `URL` or `Token`.',
        }),
      ),
    }),
  ],
  { ref: 'SlackNotificationEndpoint' },
)

export type SlackNotificationEndpoint = Static<typeof SlackNotificationEndpointSchema>

export const PagerDutyNotificationEndpointSchema = Type.Intersect(
  [
    NotificationEndpointBaseSchema,
    Type.Object({ clientURL: Type.Optional(Type.String()), routingKey: Type.String() }),
  ],
  { ref: 'PagerDutyNotificationEndpoint' },
)

export type PagerDutyNotificationEndpoint = Static<typeof PagerDutyNotificationEndpointSchema>

export const HTTPNotificationEndpointSchema = Type.Intersect(
  [
    NotificationEndpointBaseSchema,
    Type.Object({
      url: Type.String(),
      username: Type.Optional(Type.String()),
      password: Type.Optional(Type.String()),
      token: Type.Optional(Type.String()),
      method: Type.Union([Type.Literal('POST'), Type.Literal('GET'), Type.Literal('PUT')]),
      authMethod: Type.Union([Type.Literal('none'), Type.Literal('basic'), Type.Literal('bearer')]),
      contentTemplate: Type.Optional(Type.String()),
      headers: Type.Optional(
        Type.Record(Type.String(), Type.String(), { description: 'Customized headers.' }),
      ),
    }),
  ],
  { ref: 'HTTPNotificationEndpoint' },
)

export type HTTPNotificationEndpoint = Static<typeof HTTPNotificationEndpointSchema>

export const TelegramNotificationEndpointSchema = Type.Intersect(
  [
    NotificationEndpointBaseSchema,
    Type.Object({
      token: Type.String({
        description:
          'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
      }),
      channel: Type.String({
        description:
          'The ID of the telegram channel; a chat_id in https://core.telegram.org/bots/api#sendmessage .',
      }),
    }),
  ],
  { ref: 'TelegramNotificationEndpoint' },
)

export type TelegramNotificationEndpoint = Static<typeof TelegramNotificationEndpointSchema>

export const NotificationEndpointDiscriminatorSchema = Type.Union(
  [
    Type.Intersect([SlackNotificationEndpointSchema, Type.Object({ type: Type.Literal('slack') })]),
    Type.Intersect([
      PagerDutyNotificationEndpointSchema,
      Type.Object({ type: Type.Literal('pagerduty') }),
    ]),
    Type.Intersect([HTTPNotificationEndpointSchema, Type.Object({ type: Type.Literal('http') })]),
    Type.Intersect([
      TelegramNotificationEndpointSchema,
      Type.Object({ type: Type.Literal('telegram') }),
    ]),
  ],
  { ref: 'NotificationEndpointDiscriminator' },
)

export type NotificationEndpointDiscriminator = Static<
  typeof NotificationEndpointDiscriminatorSchema
>

export const TelegrafRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Object({ buckets: Type.Optional(Type.Array(Type.String())) })),
    config: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
  },
  { ref: 'TelegrafRequest' },
)

export type TelegrafRequest = Static<typeof TelegrafRequestSchema>

export const QueryVariablePropertiesSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('query')),
    values: Type.Optional(
      Type.Object({ query: Type.Optional(Type.String()), language: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'QueryVariableProperties' },
)

export type QueryVariableProperties = Static<typeof QueryVariablePropertiesSchema>

export const ConstantVariablePropertiesSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('constant')),
    values: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ConstantVariableProperties' },
)

export type ConstantVariableProperties = Static<typeof ConstantVariablePropertiesSchema>

export const MapVariablePropertiesSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('map')),
    values: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'MapVariableProperties' },
)

export type MapVariableProperties = Static<typeof MapVariablePropertiesSchema>

export const VariablePropertiesSchema = Type.Union(
  [QueryVariablePropertiesSchema, ConstantVariablePropertiesSchema, MapVariablePropertiesSchema],
  { ref: 'VariableProperties' },
)

export type VariableProperties = Static<typeof VariablePropertiesSchema>

export const TemplateSummarySchema = Type.Object(
  {
    sources: Type.Optional(Type.Array(Type.String())),
    stackID: Type.Optional(Type.String()),
    summary: Type.Optional(
      Type.Object({
        buckets: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              orgID: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              templateMetaName: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              description: Type.Optional(Type.String()),
              retentionPeriod: Type.Optional(Type.Integer()),
              labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
              envReferences: Type.Optional(TemplateEnvReferencesSchema),
            }),
          ),
        ),
        checks: Type.Optional(
          Type.Array(
            Type.Intersect([
              CheckDiscriminatorSchema,
              Type.Object({
                kind: Type.Optional(TemplateKindSchema),
                templateMetaName: Type.Optional(Type.String()),
                labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
                envReferences: Type.Optional(TemplateEnvReferencesSchema),
              }),
            ]),
          ),
        ),
        dashboards: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              orgID: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              templateMetaName: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              description: Type.Optional(Type.String()),
              labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
              charts: Type.Optional(Type.Array(TemplateChartSchema)),
              envReferences: Type.Optional(TemplateEnvReferencesSchema),
            }),
          ),
        ),
        labels: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
        labelMappings: Type.Optional(
          Type.Array(
            Type.Object({
              status: Type.Optional(Type.String()),
              resourceTemplateMetaName: Type.Optional(Type.String()),
              resourceName: Type.Optional(Type.String()),
              resourceID: Type.Optional(Type.String()),
              resourceType: Type.Optional(Type.String()),
              labelTemplateMetaName: Type.Optional(Type.String()),
              labelName: Type.Optional(Type.String()),
              labelID: Type.Optional(Type.String()),
            }),
          ),
        ),
        missingEnvRefs: Type.Optional(Type.Array(Type.String())),
        missingSecrets: Type.Optional(Type.Array(Type.String())),
        notificationEndpoints: Type.Optional(
          Type.Array(
            Type.Intersect([
              NotificationEndpointDiscriminatorSchema,
              Type.Object({
                kind: Type.Optional(TemplateKindSchema),
                templateMetaName: Type.Optional(Type.String()),
                labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
                envReferences: Type.Optional(TemplateEnvReferencesSchema),
              }),
            ]),
          ),
        ),
        notificationRules: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(TemplateKindSchema),
              templateMetaName: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              description: Type.Optional(Type.String()),
              endpointTemplateMetaName: Type.Optional(Type.String()),
              endpointID: Type.Optional(Type.String()),
              endpointType: Type.Optional(Type.String()),
              every: Type.Optional(Type.String()),
              offset: Type.Optional(Type.String()),
              messageTemplate: Type.Optional(Type.String()),
              status: Type.Optional(Type.String()),
              statusRules: Type.Optional(
                Type.Array(
                  Type.Object({
                    currentLevel: Type.Optional(Type.String()),
                    previousLevel: Type.Optional(Type.String()),
                  }),
                ),
              ),
              tagRules: Type.Optional(
                Type.Array(
                  Type.Object({
                    key: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                    operator: Type.Optional(Type.String()),
                  }),
                ),
              ),
              labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
              envReferences: Type.Optional(TemplateEnvReferencesSchema),
            }),
          ),
        ),
        tasks: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(TemplateKindSchema),
              templateMetaName: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              cron: Type.Optional(Type.String()),
              description: Type.Optional(Type.String()),
              every: Type.Optional(Type.String()),
              offset: Type.Optional(Type.String()),
              query: Type.Optional(Type.String()),
              status: Type.Optional(Type.String()),
              envReferences: Type.Optional(TemplateEnvReferencesSchema),
            }),
          ),
        ),
        telegrafConfigs: Type.Optional(
          Type.Array(
            Type.Intersect([
              TelegrafRequestSchema,
              Type.Object({
                kind: Type.Optional(TemplateKindSchema),
                templateMetaName: Type.Optional(Type.String()),
                labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
                envReferences: Type.Optional(TemplateEnvReferencesSchema),
              }),
            ]),
          ),
        ),
        variables: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(TemplateKindSchema),
              templateMetaName: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              orgID: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              description: Type.Optional(Type.String()),
              arguments: Type.Optional(VariablePropertiesSchema),
              labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
              envReferences: Type.Optional(TemplateEnvReferencesSchema),
            }),
          ),
        ),
      }),
    ),
    diff: Type.Optional(
      Type.Object({
        buckets: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(TemplateKindSchema),
              stateStatus: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
              new: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  retentionRules: Type.Optional(RetentionRulesSchema),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  retentionRules: Type.Optional(RetentionRulesSchema),
                }),
              ),
            }),
          ),
        ),
        checks: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(TemplateKindSchema),
              stateStatus: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
              new: Type.Optional(CheckDiscriminatorSchema),
              old: Type.Optional(CheckDiscriminatorSchema),
            }),
          ),
        ),
        dashboards: Type.Optional(
          Type.Array(
            Type.Object({
              stateStatus: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              templateMetaName: Type.Optional(Type.String()),
              new: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  charts: Type.Optional(Type.Array(TemplateChartSchema)),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  charts: Type.Optional(Type.Array(TemplateChartSchema)),
                }),
              ),
            }),
          ),
        ),
        labels: Type.Optional(
          Type.Array(
            Type.Object({
              stateStatus: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              id: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
              new: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  color: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  color: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
        ),
        labelMappings: Type.Optional(
          Type.Array(
            Type.Object({
              status: Type.Optional(Type.String()),
              resourceType: Type.Optional(Type.String()),
              resourceID: Type.Optional(Type.String()),
              resourceTemplateMetaName: Type.Optional(Type.String()),
              resourceName: Type.Optional(Type.String()),
              labelID: Type.Optional(Type.String()),
              labelTemplateMetaName: Type.Optional(Type.String()),
              labelName: Type.Optional(Type.String()),
            }),
          ),
        ),
        notificationEndpoints: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(TemplateKindSchema),
              stateStatus: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
              new: Type.Optional(NotificationEndpointDiscriminatorSchema),
              old: Type.Optional(NotificationEndpointDiscriminatorSchema),
            }),
          ),
        ),
        notificationRules: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(TemplateKindSchema),
              stateStatus: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
              new: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  endpointName: Type.Optional(Type.String()),
                  endpointID: Type.Optional(Type.String()),
                  endpointType: Type.Optional(Type.String()),
                  every: Type.Optional(Type.String()),
                  offset: Type.Optional(Type.String()),
                  messageTemplate: Type.Optional(Type.String()),
                  status: Type.Optional(Type.String()),
                  statusRules: Type.Optional(
                    Type.Array(
                      Type.Object({
                        currentLevel: Type.Optional(Type.String()),
                        previousLevel: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  tagRules: Type.Optional(
                    Type.Array(
                      Type.Object({
                        key: Type.Optional(Type.String()),
                        value: Type.Optional(Type.String()),
                        operator: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  endpointName: Type.Optional(Type.String()),
                  endpointID: Type.Optional(Type.String()),
                  endpointType: Type.Optional(Type.String()),
                  every: Type.Optional(Type.String()),
                  offset: Type.Optional(Type.String()),
                  messageTemplate: Type.Optional(Type.String()),
                  status: Type.Optional(Type.String()),
                  statusRules: Type.Optional(
                    Type.Array(
                      Type.Object({
                        currentLevel: Type.Optional(Type.String()),
                        previousLevel: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  tagRules: Type.Optional(
                    Type.Array(
                      Type.Object({
                        key: Type.Optional(Type.String()),
                        value: Type.Optional(Type.String()),
                        operator: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                }),
              ),
            }),
          ),
        ),
        tasks: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(TemplateKindSchema),
              stateStatus: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
              new: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  cron: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  every: Type.Optional(Type.String()),
                  offset: Type.Optional(Type.String()),
                  query: Type.Optional(Type.String()),
                  status: Type.Optional(Type.String()),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  cron: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  every: Type.Optional(Type.String()),
                  offset: Type.Optional(Type.String()),
                  query: Type.Optional(Type.String()),
                  status: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
        ),
        telegrafConfigs: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(TemplateKindSchema),
              stateStatus: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
              new: Type.Optional(TelegrafRequestSchema),
              old: Type.Optional(TelegrafRequestSchema),
            }),
          ),
        ),
        variables: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(TemplateKindSchema),
              stateStatus: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
              new: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  args: Type.Optional(VariablePropertiesSchema),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  args: Type.Optional(VariablePropertiesSchema),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          kind: Type.Optional(TemplateKindSchema),
          reason: Type.Optional(Type.String()),
          fields: Type.Optional(Type.Array(Type.String())),
          indexes: Type.Optional(Type.Array(Type.Integer())),
        }),
      ),
    ),
  },
  { ref: 'TemplateSummary' },
)

export type TemplateSummary = Static<typeof TemplateSummarySchema>

export const StackSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    events: Type.Optional(
      Type.Array(
        Type.Object({
          eventType: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          sources: Type.Optional(Type.Array(Type.String())),
          resources: Type.Optional(
            Type.Array(
              Type.Object({
                apiVersion: Type.Optional(Type.String()),
                resourceID: Type.Optional(Type.String()),
                kind: Type.Optional(TemplateKindSchema),
                templateMetaName: Type.Optional(Type.String()),
                associations: Type.Optional(
                  Type.Array(
                    Type.Object({
                      kind: Type.Optional(TemplateKindSchema),
                      metaName: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
              }),
            ),
          ),
          urls: Type.Optional(Type.Array(Type.String())),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        }),
      ),
    ),
  },
  { ref: 'Stack' },
)

export type Stack = Static<typeof StackSchema>

export const RunSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    taskID: Type.Optional(Type.String({ readOnly: true })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('scheduled'),
          Type.Literal('started'),
          Type.Literal('failed'),
          Type.Literal('success'),
          Type.Literal('canceled'),
        ],
        { readOnly: true },
      ),
    ),
    scheduledFor: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp) used for the run's `now` option.",
      }),
    ),
    log: Type.Optional(
      Type.Array(LogEventSchema, {
        description: 'An array of logs associated with the run.',
        readOnly: true,
      }),
    ),
    flux: Type.Optional(Type.String({ description: 'Flux used for the task', readOnly: true })),
    startedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run started executing.',
        examples: ['2006-01-02T15:04:05.999999999Z07:00'],
        readOnly: true,
      }),
    ),
    finishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run finished executing.',
        examples: ['2006-01-02T15:04:05.999999999Z07:00'],
        readOnly: true,
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time ([RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339nano-timestamp)) the run was manually requested.',
        examples: ['2006-01-02T15:04:05.999999999Z07:00'],
        readOnly: true,
      }),
    ),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(Type.String({ format: 'uri' })),
          task: Type.Optional(Type.String({ format: 'uri' })),
          retry: Type.Optional(Type.String({ format: 'uri' })),
        },
        {
          examples: [
            {
              self: '/api/v2/tasks/1/runs/1',
              task: '/api/v2/tasks/1',
              retry: '/api/v2/tasks/1/runs/1/retry',
            },
          ],
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'Run' },
)

export type Run = Static<typeof RunSchema>

export const RunsSchema = Type.Object(
  { links: Type.Optional(LinksSchema), runs: Type.Optional(Type.Array(RunSchema)) },
  { ref: 'Runs' },
)

export type Runs = Static<typeof RunsSchema>

export const RunManuallySchema = Type.Object(
  {
    scheduledFor: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)\nused for the run's `now` option.\nDefault is the server _now_ time.\n",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RunManually' },
)

export type RunManually = Static<typeof RunManuallySchema>

export const UserResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The user ID.\n', readOnly: true })),
    name: Type.String({ description: 'The user name.\n' }),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: "The status of a user.\nAn inactive user can't read or write resources.\n",
        default: 'active',
      }),
    ),
    links: Type.Optional(
      Type.Object(
        { self: Type.Optional(Type.String({ format: 'uri' })) },
        { examples: [{ self: '/api/v2/users/1' }], readOnly: true },
      ),
    ),
  },
  { ref: 'UserResponse' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const FlagsSchema = Type.Any({ ref: 'Flags' })

export type Flags = Static<typeof FlagsSchema>

export const ResourceMemberSchema = Type.Intersect(
  [
    UserResponseSchema,
    Type.Object({ role: Type.Optional(Type.Literal('member', { default: 'member' })) }),
  ],
  { ref: 'ResourceMember' },
)

export type ResourceMember = Static<typeof ResourceMemberSchema>

export const ResourceMembersSchema = Type.Object(
  {
    links: Type.Optional(Type.Object({ self: Type.Optional(Type.String({ format: 'uri' })) })),
    users: Type.Optional(Type.Array(ResourceMemberSchema)),
  },
  { ref: 'ResourceMembers' },
)

export type ResourceMembers = Static<typeof ResourceMembersSchema>

export const ResourceOwnerSchema = Type.Intersect(
  [
    UserResponseSchema,
    Type.Object({ role: Type.Optional(Type.Literal('owner', { default: 'owner' })) }),
  ],
  { ref: 'ResourceOwner' },
)

export type ResourceOwner = Static<typeof ResourceOwnerSchema>

export const ResourceOwnersSchema = Type.Object(
  {
    links: Type.Optional(Type.Object({ self: Type.Optional(Type.String({ format: 'uri' })) })),
    users: Type.Optional(Type.Array(ResourceOwnerSchema)),
  },
  { ref: 'ResourceOwners' },
)

export type ResourceOwners = Static<typeof ResourceOwnersSchema>

export const FluxSuggestionSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    params: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'FluxSuggestion' },
)

export type FluxSuggestion = Static<typeof FluxSuggestionSchema>

export const FluxSuggestionsSchema = Type.Object(
  { funcs: Type.Optional(Type.Array(FluxSuggestionSchema)) },
  { ref: 'FluxSuggestions' },
)

export type FluxSuggestions = Static<typeof FluxSuggestionsSchema>

export const RoutesSchema = Type.Object(
  {
    authorizations: Type.Optional(Type.String({ format: 'uri' })),
    backup: Type.Optional(Type.String({ format: 'uri' })),
    buckets: Type.Optional(Type.String({ format: 'uri' })),
    dashboards: Type.Optional(Type.String({ format: 'uri' })),
    external: Type.Optional(
      Type.Object({ statusFeed: Type.Optional(Type.String({ format: 'uri' })) }),
    ),
    variables: Type.Optional(Type.String({ format: 'uri' })),
    me: Type.Optional(Type.String({ format: 'uri' })),
    notificationRules: Type.Optional(Type.String({ format: 'uri' })),
    notificationEndpoints: Type.Optional(Type.String({ format: 'uri' })),
    flags: Type.Optional(Type.String({ format: 'uri' })),
    invocableScripts: Type.Optional(Type.String({ format: 'uri' })),
    labels: Type.Optional(Type.String({ format: 'uri' })),
    orgs: Type.Optional(Type.String({ format: 'uri' })),
    query: Type.Optional(
      Type.Object({
        self: Type.Optional(Type.String({ format: 'uri' })),
        ast: Type.Optional(Type.String({ format: 'uri' })),
        analyze: Type.Optional(Type.String({ format: 'uri' })),
        suggestions: Type.Optional(Type.String({ format: 'uri' })),
      }),
    ),
    restore: Type.Optional(Type.String({ format: 'uri' })),
    setup: Type.Optional(Type.String({ format: 'uri' })),
    signin: Type.Optional(Type.String({ format: 'uri' })),
    signout: Type.Optional(Type.String({ format: 'uri' })),
    sources: Type.Optional(Type.String({ format: 'uri' })),
    scrapers: Type.Optional(Type.String({ format: 'uri' })),
    swagger: Type.Optional(Type.String({ format: 'uri' })),
    system: Type.Optional(
      Type.Object({
        metrics: Type.Optional(Type.String({ format: 'uri' })),
        debug: Type.Optional(Type.String({ format: 'uri' })),
        health: Type.Optional(Type.String({ format: 'uri' })),
        ready: Type.Optional(Type.String({ format: 'uri' })),
      }),
    ),
    tasks: Type.Optional(Type.String({ format: 'uri' })),
    checks: Type.Optional(Type.String({ format: 'uri' })),
    telegraf: Type.Optional(
      Type.Object({ plugins: Type.Optional(Type.String({ format: 'uri' })) }),
    ),
    telegrafs: Type.Optional(Type.String({ format: 'uri' })),
    plugins: Type.Optional(Type.String({ format: 'uri' })),
    users: Type.Optional(Type.String({ format: 'uri' })),
    write: Type.Optional(Type.String({ format: 'uri' })),
    delete: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'Routes' },
)

export type Routes = Static<typeof RoutesSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('internal error'),
        Type.Literal('not implemented'),
        Type.Literal('not found'),
        Type.Literal('conflict'),
        Type.Literal('invalid'),
        Type.Literal('unprocessable entity'),
        Type.Literal('empty value'),
        Type.Literal('unavailable'),
        Type.Literal('forbidden'),
        Type.Literal('too many requests'),
        Type.Literal('unauthorized'),
        Type.Literal('method not allowed'),
        Type.Literal('request too large'),
        Type.Literal('unsupported media type'),
      ],
      { description: 'code is the machine-readable error code.', readOnly: true },
    ),
    message: Type.Optional(Type.String({ description: 'Human-readable message.', readOnly: true })),
    op: Type.Optional(
      Type.String({
        description:
          'Describes the logical code operation when the error occurred. Useful for debugging.',
        readOnly: true,
      }),
    ),
    err: Type.Optional(
      Type.String({
        description:
          'Stack of errors that occurred during processing of the request. Useful for debugging.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const LineProtocolErrorSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('internal error'),
        Type.Literal('not found'),
        Type.Literal('conflict'),
        Type.Literal('invalid'),
        Type.Literal('empty value'),
        Type.Literal('unavailable'),
      ],
      { description: 'Code is the machine-readable error code.', readOnly: true },
    ),
    message: Type.Optional(Type.String({ description: 'Human-readable message.', readOnly: true })),
    op: Type.Optional(
      Type.String({
        description:
          'Describes the logical code operation when the error occurred. Useful for debugging.',
        readOnly: true,
      }),
    ),
    err: Type.Optional(
      Type.String({
        description:
          'Stack of errors that occurred during processing of the request. Useful for debugging.',
        readOnly: true,
      }),
    ),
    line: Type.Optional(
      Type.Integer({
        description: 'First line in the request body that contains malformed data.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'LineProtocolError' },
)

export type LineProtocolError = Static<typeof LineProtocolErrorSchema>

export const LineProtocolLengthErrorSchema = Type.Object(
  {
    code: Type.Literal('invalid', {
      description: 'Code is the machine-readable error code.',
      readOnly: true,
    }),
    message: Type.String({ description: 'Human-readable message.', readOnly: true }),
  },
  { ref: 'LineProtocolLengthError' },
)

export type LineProtocolLengthError = Static<typeof LineProtocolLengthErrorSchema>

export const FieldSchema = Type.Cyclic(
  {
    FieldSchema: Type.Object({
      value: Type.Optional(
        Type.String({
          description:
            'value is the value of the field.  Meaning of the value is implied by the `type` key',
        }),
      ),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('func'),
            Type.Literal('field'),
            Type.Literal('integer'),
            Type.Literal('number'),
            Type.Literal('regex'),
            Type.Literal('wildcard'),
          ],
          {
            description:
              '`type` describes the field type. `func` is a function. `field` is a field reference.',
          },
        ),
      ),
      alias: Type.Optional(
        Type.String({
          description:
            'Alias overrides the field name in the returned response.  Applies only if type is `func`',
        }),
      ),
      args: Type.Optional(
        Type.Array(Type.Ref('FieldSchema'), {
          description: 'Args are the arguments to the function',
        }),
      ),
    }),
  },
  'FieldSchema',
  { ref: 'Field' },
)

export type Field = Static<typeof FieldSchema>

export const ViewSchema = Type.Object(
  {
    links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) }, { readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.String(),
    properties: ViewPropertiesSchema,
  },
  { ref: 'View' },
)

export type View = Static<typeof ViewSchema>

export const ViewsSchema = Type.Object(
  {
    links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
    views: Type.Optional(Type.Array(ViewSchema)),
  },
  { ref: 'Views' },
)

export type Views = Static<typeof ViewsSchema>

export const CellUpdateSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer()),
    y: Type.Optional(Type.Integer()),
    w: Type.Optional(Type.Integer()),
    h: Type.Optional(Type.Integer()),
  },
  { ref: 'CellUpdate' },
)

export type CellUpdate = Static<typeof CellUpdateSchema>

export const CreateCellSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    x: Type.Optional(Type.Integer()),
    y: Type.Optional(Type.Integer()),
    w: Type.Optional(Type.Integer()),
    h: Type.Optional(Type.Integer()),
    usingView: Type.Optional(Type.String({ description: 'Makes a copy of the provided view.' })),
  },
  { ref: 'CreateCell' },
)

export type CreateCell = Static<typeof CreateCellSchema>

export const AnalyzeQueryResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          line: Type.Optional(Type.Integer()),
          column: Type.Optional(Type.Integer()),
          character: Type.Optional(Type.Integer()),
          message: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'AnalyzeQueryResponse' },
)

export type AnalyzeQueryResponse = Static<typeof AnalyzeQueryResponseSchema>

export const CellSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    links: Type.Optional(
      Type.Object({ self: Type.Optional(Type.String()), view: Type.Optional(Type.String()) }),
    ),
    x: Type.Optional(Type.Integer()),
    y: Type.Optional(Type.Integer()),
    w: Type.Optional(Type.Integer()),
    h: Type.Optional(Type.Integer()),
    viewID: Type.Optional(
      Type.String({ description: 'The reference to a view from the views API.' }),
    ),
  },
  { ref: 'Cell' },
)

export type Cell = Static<typeof CellSchema>

export const CellWithViewPropertiesSchema = Type.Intersect(
  [
    CellSchema,
    Type.Object({
      name: Type.Optional(Type.String()),
      properties: Type.Optional(ViewPropertiesSchema),
    }),
  ],
  { ref: 'CellWithViewProperties' },
)

export type CellWithViewProperties = Static<typeof CellWithViewPropertiesSchema>

export const CellsWithViewPropertiesSchema = Type.Array(CellWithViewPropertiesSchema, {
  ref: 'CellsWithViewProperties',
})

export type CellsWithViewProperties = Static<typeof CellsWithViewPropertiesSchema>

export const CellsSchema = Type.Array(CellSchema, { ref: 'Cells' })

export type Cells = Static<typeof CellsSchema>

export const SecretsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'Secrets',
  examples: [{ apikey: 'abc123xyz' }],
})

export type Secrets = Static<typeof SecretsSchema>

export const SecretKeysSchema = Type.Object(
  { secrets: Type.Optional(Type.Array(Type.String())) },
  { ref: 'SecretKeys' },
)

export type SecretKeys = Static<typeof SecretKeysSchema>

export const SecretKeysResponseSchema = Type.Intersect(
  [
    SecretKeysSchema,
    Type.Object({
      links: Type.Optional(
        Type.Object(
          { self: Type.Optional(Type.String()), org: Type.Optional(Type.String()) },
          { readOnly: true },
        ),
      ),
    }),
  ],
  { ref: 'SecretKeysResponse' },
)

export type SecretKeysResponse = Static<typeof SecretKeysResponseSchema>

export const CreateDashboardRequestSchema = Type.Object(
  {
    orgID: Type.String({ description: 'The ID of the organization that owns the dashboard.' }),
    name: Type.String({ description: 'The user-facing name of the dashboard.' }),
    description: Type.Optional(
      Type.String({ description: 'The user-facing description of the dashboard.' }),
    ),
  },
  { ref: 'CreateDashboardRequest' },
)

export type CreateDashboardRequest = Static<typeof CreateDashboardRequestSchema>

export const DashboardWithViewPropertiesSchema = Type.Intersect(
  [
    CreateDashboardRequestSchema,
    Type.Object({
      links: Type.Optional(
        Type.Object(
          {
            self: Type.Optional(LinkSchema),
            cells: Type.Optional(LinkSchema),
            members: Type.Optional(LinkSchema),
            owners: Type.Optional(LinkSchema),
            labels: Type.Optional(LinkSchema),
            org: Type.Optional(LinkSchema),
          },
          {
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
          },
        ),
      ),
      id: Type.Optional(Type.String({ readOnly: true })),
      meta: Type.Optional(
        Type.Object({
          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
      cells: Type.Optional(CellsWithViewPropertiesSchema),
      labels: Type.Optional(LabelsSchema),
    }),
  ],
  { ref: 'DashboardWithViewProperties' },
)

export type DashboardWithViewProperties = Static<typeof DashboardWithViewPropertiesSchema>

export const DashboardSchema = Type.Intersect(
  [
    CreateDashboardRequestSchema,
    Type.Object({
      links: Type.Optional(
        Type.Object(
          {
            self: Type.Optional(LinkSchema),
            cells: Type.Optional(LinkSchema),
            members: Type.Optional(LinkSchema),
            owners: Type.Optional(LinkSchema),
            labels: Type.Optional(LinkSchema),
            org: Type.Optional(LinkSchema),
          },
          {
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
          },
        ),
      ),
      id: Type.Optional(Type.String({ readOnly: true })),
      meta: Type.Optional(
        Type.Object({
          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
      cells: Type.Optional(CellsSchema),
      labels: Type.Optional(LabelsSchema),
    }),
  ],
  { ref: 'Dashboard' },
)

export type Dashboard = Static<typeof DashboardSchema>

export const DashboardsSchema = Type.Object(
  { links: Type.Optional(LinksSchema), dashboards: Type.Optional(Type.Array(DashboardSchema)) },
  { ref: 'Dashboards' },
)

export type Dashboards = Static<typeof DashboardsSchema>

export const TelegrafPluginRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    plugins: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          alias: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          config: Type.Optional(Type.String()),
        }),
      ),
    ),
    metadata: Type.Optional(Type.Object({ buckets: Type.Optional(Type.Array(Type.String())) })),
    config: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
  },
  { ref: 'TelegrafPluginRequest' },
)

export type TelegrafPluginRequest = Static<typeof TelegrafPluginRequestSchema>

export const TelegrafSchema = Type.Intersect(
  [
    TelegrafRequestSchema,
    Type.Object({
      id: Type.Optional(Type.String({ readOnly: true })),
      links: Type.Optional(
        Type.Object(
          {
            self: Type.Optional(LinkSchema),
            labels: Type.Optional(LinkSchema),
            members: Type.Optional(LinkSchema),
            owners: Type.Optional(LinkSchema),
          },
          {
            examples: [
              {
                self: '/api/v2/telegrafs/1',
                lables: '/api/v2/telegrafs/1/labels',
                owners: '/api/v2/telegrafs/1/owners',
                members: '/api/v2/telegrafs/1/members',
              },
            ],
            readOnly: true,
          },
        ),
      ),
      labels: Type.Optional(LabelsSchema),
    }),
  ],
  { ref: 'Telegraf' },
)

export type Telegraf = Static<typeof TelegrafSchema>

export const TelegrafsSchema = Type.Object(
  { configurations: Type.Optional(Type.Array(TelegrafSchema)) },
  { ref: 'Telegrafs' },
)

export type Telegrafs = Static<typeof TelegrafsSchema>

export const TelegrafPluginSchema = Type.Object(
  {
    type: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    config: Type.Optional(Type.String()),
  },
  { ref: 'TelegrafPlugin' },
)

export type TelegrafPlugin = Static<typeof TelegrafPluginSchema>

export const TelegrafPluginsSchema = Type.Object(
  {
    version: Type.Optional(Type.String()),
    os: Type.Optional(Type.String()),
    plugins: Type.Optional(Type.Array(TelegrafPluginSchema)),
  },
  { ref: 'TelegrafPlugins' },
)

export type TelegrafPlugins = Static<typeof TelegrafPluginsSchema>

export const IsOnboardingSchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Boolean({
        description:
          "If `true`, the InfluxDB instance hasn't had initial setup;\n`false` otherwise.\n",
      }),
    ),
  },
  { ref: 'IsOnboarding' },
)

export type IsOnboarding = Static<typeof IsOnboardingSchema>

export const PasswordResetBodySchema = Type.Object(
  { password: Type.String() },
  { ref: 'PasswordResetBody' },
)

export type PasswordResetBody = Static<typeof PasswordResetBodySchema>

export const AddResourceMemberRequestBodySchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the user to add to the resource.\n' }),
    name: Type.Optional(
      Type.String({ description: 'The name of the user to add to the resource.\n' }),
    ),
  },
  { ref: 'AddResourceMemberRequestBody' },
)

export type AddResourceMemberRequestBody = Static<typeof AddResourceMemberRequestBodySchema>

export const HealthCheckMeasureSchema = Type.Object(
  { unit: Type.String({ examples: ['shards'] }) },
  {
    ref: 'HealthCheckMeasure',
    additionalProperties: Type.Number(),
    description:
      'A measure group: one or more numeric values that share a unit.\nDurations are float seconds with `unit: seconds`.\n',
    examples: [{ completed: 94, total: 200, unit: 'shards' }],
  },
)

export type HealthCheckMeasure = Static<typeof HealthCheckMeasureSchema>

export const HealthCheckSchema = Type.Cyclic(
  {
    HealthCheckSchema: Type.Object(
      {
        name: Type.String(),
        message: Type.Optional(
          Type.String({
            description: 'Status detail. For a failing check, may contain the raw error text.\n',
          }),
        ),
        checks: Type.Optional(Type.Array(Type.Ref('HealthCheckSchema'))),
        status: Type.Union([Type.Literal('pass'), Type.Literal('fail')]),
        version: Type.Optional(
          Type.String({ description: 'Build version. Returned only at the top level.' }),
        ),
        commit: Type.Optional(
          Type.String({ description: 'Build commit. Returned only at the top level.' }),
        ),
      },
      {
        additionalProperties: HealthCheckMeasureSchema,
        description:
          'A health check.\nA check can also report measure groups, such as `progress` or `failures`.\nEach key other than `name`, `status`, `message`, and `checks` whose value\nis an object is a measure group.\n',
      },
    ),
  },
  'HealthCheckSchema',
  { ref: 'HealthCheck' },
)

export type HealthCheck = Static<typeof HealthCheckSchema>

export const ReadySchema = Type.Object(
  {
    status: Type.Optional(Type.Union([Type.Literal('ready'), Type.Literal('starting')])),
    started: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-03-13T10:09:33.891196-04:00'] }),
    ),
    up: Type.Optional(Type.String({ examples: ['14m45.911966424s'] })),
    uptime: Type.Optional(HealthCheckMeasureSchema),
    checks: Type.Optional(
      Type.Array(HealthCheckSchema, {
        description: "Ready gates that haven't passed.\nOmitted when `status` is `ready`.\n",
      }),
    ),
  },
  { ref: 'Ready' },
)

export type Ready = Static<typeof ReadySchema>

export const LabelCreateRequestSchema = Type.Object(
  {
    orgID: Type.String(),
    name: Type.String(),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
        examples: [{ color: 'ffb3b3', description: 'this is a description' }],
      }),
    ),
  },
  { ref: 'LabelCreateRequest' },
)

export type LabelCreateRequest = Static<typeof LabelCreateRequestSchema>

export const LabelUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    properties: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
        }),
        { examples: [{ color: 'ffb3b3', description: 'this is a description' }] },
      ),
    ),
  },
  { ref: 'LabelUpdate' },
)

export type LabelUpdate = Static<typeof LabelUpdateSchema>

export const LabelMappingSchema = Type.Object(
  { labelID: Type.String({ description: 'A label ID.\nSpecifies the label to attach.\n' }) },
  {
    ref: 'LabelMapping',
    description: 'A _label mapping_ contains a `label` ID to attach to a resource.',
  },
)

export type LabelMapping = Static<typeof LabelMappingSchema>

export const LabelsResponseSchema = Type.Object(
  { labels: Type.Optional(LabelsSchema), links: Type.Optional(LinksSchema) },
  { ref: 'LabelsResponse' },
)

export type LabelsResponse = Static<typeof LabelsResponseSchema>

export const LabelResponseSchema = Type.Object(
  { label: Type.Optional(LabelSchema), links: Type.Optional(LinksSchema) },
  { ref: 'LabelResponse' },
)

export type LabelResponse = Static<typeof LabelResponseSchema>

export const ASTResponseSchema = Type.Object(
  { ast: Type.Optional(PackageSchema) },
  { ref: 'ASTResponse', description: 'Contains the AST for the supplied Flux query' },
)

export type ASTResponse = Static<typeof ASTResponseSchema>

export const WritePrecisionSchema = Type.Union(
  [Type.Literal('ms'), Type.Literal('s'), Type.Literal('us'), Type.Literal('ns')],
  { ref: 'WritePrecision' },
)

export type WritePrecision = Static<typeof WritePrecisionSchema>

export const FluxResponseSchema = Type.Object(
  { flux: Type.Optional(Type.String()) },
  { ref: 'FluxResponse', description: 'Rendered flux that backs the check or notification.' },
)

export type FluxResponse = Static<typeof FluxResponseSchema>

export const CheckPatchSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
  },
  { ref: 'CheckPatch' },
)

export type CheckPatch = Static<typeof CheckPatchSchema>

export const PostCheckSchema = CheckDiscriminatorSchema

export type PostCheck = Static<typeof PostCheckSchema>

export const ChecksSchema = Type.Object(
  { checks: Type.Optional(Type.Array(CheckSchema)), links: Type.Optional(LinksSchema) },
  { ref: 'Checks' },
)

export type Checks = Static<typeof ChecksSchema>

export const RuleStatusLevelSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('OK'),
    Type.Literal('INFO'),
    Type.Literal('CRIT'),
    Type.Literal('WARN'),
    Type.Literal('ANY'),
  ],
  { ref: 'RuleStatusLevel', description: 'The state to record if check matches a criteria.' },
)

export type RuleStatusLevel = Static<typeof RuleStatusLevelSchema>

export const NotificationRuleUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
  },
  { ref: 'NotificationRuleUpdate' },
)

export type NotificationRuleUpdate = Static<typeof NotificationRuleUpdateSchema>

export const TagRuleSchema = Type.Object(
  {
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('equal'),
        Type.Literal('notequal'),
        Type.Literal('equalregex'),
        Type.Literal('notequalregex'),
      ]),
    ),
  },
  { ref: 'TagRule' },
)

export type TagRule = Static<typeof TagRuleSchema>

export const StatusRuleSchema = Type.Object(
  {
    currentLevel: Type.Optional(RuleStatusLevelSchema),
    previousLevel: Type.Optional(RuleStatusLevelSchema),
    count: Type.Optional(Type.Integer()),
    period: Type.Optional(Type.String()),
  },
  { ref: 'StatusRule' },
)

export type StatusRule = Static<typeof StatusRuleSchema>

export const NotificationRuleBaseSchema = Type.Object(
  {
    latestCompleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
        readOnly: true,
      }),
    ),
    lastRunStatus: Type.Optional(
      Type.Union([Type.Literal('failed'), Type.Literal('success'), Type.Literal('canceled')], {
        readOnly: true,
      }),
    ),
    lastRunError: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
    endpointID: Type.String(),
    orgID: Type.String({
      description: 'The ID of the organization that owns this notification rule.',
    }),
    taskID: Type.Optional(
      Type.String({ description: 'The ID of the task associated with this notification rule.' }),
    ),
    ownerID: Type.Optional(
      Type.String({
        description: 'The ID of creator used to create this notification rule.',
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    status: TaskStatusTypeSchema,
    name: Type.String({ description: 'Human-readable name describing the notification rule.' }),
    sleepUntil: Type.Optional(Type.String()),
    every: Type.Optional(Type.String({ description: 'The notification repetition interval.' })),
    offset: Type.Optional(
      Type.String({ description: 'Duration to delay after the schedule, before executing check.' }),
    ),
    runbookLink: Type.Optional(Type.String()),
    limitEvery: Type.Optional(
      Type.Integer({
        description:
          "Don't notify me more than <limit> times every <limitEvery> seconds. If set, limit cannot be empty.",
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          "Don't notify me more than <limit> times every <limitEvery> seconds. If set, limitEvery cannot be empty.",
      }),
    ),
    tagRules: Type.Optional(
      Type.Array(TagRuleSchema, {
        description: 'List of tag rules the notification rule attempts to match.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'An optional description of the notification rule.' }),
    ),
    statusRules: Type.Array(StatusRuleSchema, {
      minItems: 1,
      description: 'List of status rules the notification rule attempts to match.',
    }),
    labels: Type.Optional(LabelsSchema),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(LinkSchema),
          labels: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
          query: Type.Optional(LinkSchema),
        },
        {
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
        },
      ),
    ),
  },
  { ref: 'NotificationRuleBase' },
)

export type NotificationRuleBase = Static<typeof NotificationRuleBaseSchema>

export const SlackNotificationRuleBaseSchema = Type.Object(
  {
    type: Type.Literal('slack'),
    channel: Type.Optional(Type.String()),
    messageTemplate: Type.String(),
  },
  { ref: 'SlackNotificationRuleBase' },
)

export type SlackNotificationRuleBase = Static<typeof SlackNotificationRuleBaseSchema>

export const SlackNotificationRuleSchema = Type.Intersect(
  [NotificationRuleBaseSchema, SlackNotificationRuleBaseSchema],
  { ref: 'SlackNotificationRule' },
)

export type SlackNotificationRule = Static<typeof SlackNotificationRuleSchema>

export const SMTPNotificationRuleBaseSchema = Type.Object(
  {
    type: Type.Literal('smtp'),
    subjectTemplate: Type.String(),
    bodyTemplate: Type.Optional(Type.String()),
    to: Type.String(),
  },
  { ref: 'SMTPNotificationRuleBase' },
)

export type SMTPNotificationRuleBase = Static<typeof SMTPNotificationRuleBaseSchema>

export const SMTPNotificationRuleSchema = Type.Intersect(
  [NotificationRuleBaseSchema, SMTPNotificationRuleBaseSchema],
  { ref: 'SMTPNotificationRule' },
)

export type SMTPNotificationRule = Static<typeof SMTPNotificationRuleSchema>

export const PagerDutyNotificationRuleBaseSchema = Type.Object(
  { type: Type.Literal('pagerduty'), messageTemplate: Type.String() },
  { ref: 'PagerDutyNotificationRuleBase' },
)

export type PagerDutyNotificationRuleBase = Static<typeof PagerDutyNotificationRuleBaseSchema>

export const PagerDutyNotificationRuleSchema = Type.Intersect(
  [NotificationRuleBaseSchema, PagerDutyNotificationRuleBaseSchema],
  { ref: 'PagerDutyNotificationRule' },
)

export type PagerDutyNotificationRule = Static<typeof PagerDutyNotificationRuleSchema>

export const HTTPNotificationRuleBaseSchema = Type.Object(
  { type: Type.Literal('http'), url: Type.Optional(Type.String()) },
  { ref: 'HTTPNotificationRuleBase' },
)

export type HTTPNotificationRuleBase = Static<typeof HTTPNotificationRuleBaseSchema>

export const HTTPNotificationRuleSchema = Type.Intersect(
  [NotificationRuleBaseSchema, HTTPNotificationRuleBaseSchema],
  { ref: 'HTTPNotificationRule' },
)

export type HTTPNotificationRule = Static<typeof HTTPNotificationRuleSchema>

export const TelegramNotificationRuleBaseSchema = Type.Object(
  {
    type: Type.Literal('telegram', {
      description: 'The discriminator between other types of notification rules is "telegram".',
    }),
    messageTemplate: Type.String({
      description: 'The message template as a flux interpolated string.',
    }),
    parseMode: Type.Optional(
      Type.Union([Type.Literal('MarkdownV2'), Type.Literal('HTML'), Type.Literal('Markdown')], {
        description:
          'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options. Defaults to "MarkdownV2".',
      }),
    ),
    disableWebPagePreview: Type.Optional(
      Type.Boolean({
        description:
          'Disables preview of web links in the sent messages when "true". Defaults to "false".',
      }),
    ),
    channel: Type.Unknown(),
  },
  { ref: 'TelegramNotificationRuleBase' },
)

export type TelegramNotificationRuleBase = Static<typeof TelegramNotificationRuleBaseSchema>

export const TelegramNotificationRuleSchema = Type.Intersect(
  [NotificationRuleBaseSchema, TelegramNotificationRuleBaseSchema],
  { ref: 'TelegramNotificationRule' },
)

export type TelegramNotificationRule = Static<typeof TelegramNotificationRuleSchema>

export const NotificationRuleDiscriminatorSchema = Type.Union(
  [
    Type.Intersect([SlackNotificationRuleSchema, Type.Object({ type: Type.Literal('slack') })]),
    Type.Intersect([SMTPNotificationRuleSchema, Type.Object({ type: Type.Literal('smtp') })]),
    Type.Intersect([
      PagerDutyNotificationRuleSchema,
      Type.Object({ type: Type.Literal('pagerduty') }),
    ]),
    Type.Intersect([HTTPNotificationRuleSchema, Type.Object({ type: Type.Literal('http') })]),
    Type.Intersect([
      TelegramNotificationRuleSchema,
      Type.Object({ type: Type.Literal('telegram') }),
    ]),
  ],
  { ref: 'NotificationRuleDiscriminator' },
)

export type NotificationRuleDiscriminator = Static<typeof NotificationRuleDiscriminatorSchema>

export const NotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type NotificationRule = Static<typeof NotificationRuleSchema>

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type PostNotificationRule = Static<typeof PostNotificationRuleSchema>

export const NotificationRulesSchema = Type.Object(
  {
    notificationRules: Type.Optional(Type.Array(NotificationRuleSchema)),
    links: Type.Optional(LinksSchema),
  },
  { ref: 'NotificationRules' },
)

export type NotificationRules = Static<typeof NotificationRulesSchema>

export const NotificationEndpointUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
  },
  { ref: 'NotificationEndpointUpdate' },
)

export type NotificationEndpointUpdate = Static<typeof NotificationEndpointUpdateSchema>

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type NotificationEndpoint = Static<typeof NotificationEndpointSchema>

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type PostNotificationEndpoint = Static<typeof PostNotificationEndpointSchema>

export const NotificationEndpointsSchema = Type.Object(
  {
    notificationEndpoints: Type.Optional(Type.Array(NotificationEndpointSchema)),
    links: Type.Optional(LinksSchema),
  },
  { ref: 'NotificationEndpoints' },
)

export type NotificationEndpoints = Static<typeof NotificationEndpointsSchema>

export const DBRPSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The resource ID that InfluxDB uses to uniquely identify the database retention policy (DBRP) mapping.\n',
      readOnly: true,
    }),
    orgID: Type.String({
      description:
        'An organization ID.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
    }),
    bucketID: Type.String({
      description: 'A bucket ID.\nIdentifies the bucket used as the target for the translation.\n',
    }),
    database: Type.String({
      description: 'A database name.\nIdentifies the InfluxDB v1 database.\n',
    }),
    retention_policy: Type.String({
      description:
        'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
    }),
    default: Type.Boolean({
      description:
        "If set to `true`, this DBRP mapping is the default retention policy\nfor the database (specified by the `database` property's value).\n",
    }),
    virtual: Type.Optional(
      Type.Boolean({
        description:
          'Indicates an autogenerated, virtual mapping based on the bucket name. Currently only available in OSS.',
      }),
    ),
    links: Type.Optional(LinksSchema),
  },
  { ref: 'DBRP' },
)

export type DBRP = Static<typeof DBRPSchema>

export const DBRPsSchema = Type.Object(
  { content: Type.Optional(Type.Array(DBRPSchema)) },
  { ref: 'DBRPs' },
)

export type DBRPs = Static<typeof DBRPsSchema>

export const DBRPUpdateSchema = Type.Object(
  {
    retention_policy: Type.Optional(
      Type.String({
        description:
          'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
      }),
    ),
    default: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\nTo remove the default mapping, set to `false`.\n",
      }),
    ),
  },
  { ref: 'DBRPUpdate' },
)

export type DBRPUpdate = Static<typeof DBRPUpdateSchema>

export const DBRPCreateSchema = Type.Object(
  {
    org: Type.Optional(
      Type.String({
        description:
          'An organization name.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
      }),
    ),
    orgID: Type.Optional(
      Type.String({
        description:
          'An organization ID.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) that owns the mapping.\n',
      }),
    ),
    bucketID: Type.String({
      description: 'A bucket ID.\nIdentifies the bucket used as the target for the translation.\n',
    }),
    database: Type.String({
      description: 'A database name.\nIdentifies the InfluxDB v1 database.\n',
    }),
    retention_policy: Type.String({
      description:
        'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
    }),
    default: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\n",
      }),
    ),
  },
  { ref: 'DBRPCreate' },
)

export type DBRPCreate = Static<typeof DBRPCreateSchema>

export const DBRPGetSchema = Type.Object({ content: Type.Optional(DBRPSchema) }, { ref: 'DBRPGet' })

export type DBRPGet = Static<typeof DBRPGetSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The user ID.', readOnly: true })),
    name: Type.String({ description: 'The user name.' }),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: 'If `inactive`, the user is inactive.\nDefault is `active`.\n',
        default: 'active',
      }),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UsersSchema = Type.Object(
  {
    links: Type.Optional(Type.Object({ self: Type.Optional(Type.String({ format: 'uri' })) })),
    users: Type.Optional(Type.Array(UserResponseSchema)),
  },
  { ref: 'Users' },
)

export type Users = Static<typeof UsersSchema>

export const OnboardingRequestSchema = Type.Object(
  {
    username: Type.String(),
    password: Type.Optional(Type.String()),
    org: Type.String(),
    bucket: Type.String(),
    retentionPeriodSeconds: Type.Optional(Type.Integer()),
    retentionPeriodHrs: Type.Optional(
      Type.Integer({
        description:
          "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
        deprecated: true,
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'Authentication token to set on the initial user. If not specified, the server will generate a token.\n',
      }),
    ),
  },
  { ref: 'OnboardingRequest' },
)

export type OnboardingRequest = Static<typeof OnboardingRequestSchema>

export const OnboardingResponseSchema = Type.Object(
  {
    user: Type.Optional(UserResponseSchema),
    org: Type.Optional(OrganizationSchema),
    bucket: Type.Optional(BucketSchema),
    auth: Type.Optional(AuthorizationSchema),
  },
  { ref: 'OnboardingResponse' },
)

export type OnboardingResponse = Static<typeof OnboardingResponseSchema>

export const VariableSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(Type.String({ format: 'uri' })),
          org: Type.Optional(Type.String({ format: 'uri' })),
          labels: Type.Optional(Type.String({ format: 'uri' })),
        },
        { readOnly: true },
      ),
    ),
    id: Type.Optional(Type.String({ readOnly: true })),
    orgID: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.String()),
    selected: Type.Optional(Type.Array(Type.String())),
    labels: Type.Optional(LabelsSchema),
    arguments: VariablePropertiesSchema,
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Variable' },
)

export type Variable = Static<typeof VariableSchema>

export const VariablesSchema = Type.Object(
  { variables: Type.Optional(Type.Array(VariableSchema)) },
  {
    ref: 'Variables',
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
  },
)

export type Variables = Static<typeof VariablesSchema>

export const SourceSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Object({
        self: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
        health: Type.Optional(Type.String()),
        buckets: Type.Optional(Type.String()),
      }),
    ),
    id: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
    default: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.Union([Type.Literal('v1'), Type.Literal('v2'), Type.Literal('self')])),
    url: Type.Optional(Type.String({ format: 'uri' })),
    insecureSkipVerify: Type.Optional(Type.Boolean()),
    telegraf: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    sharedSecret: Type.Optional(Type.String()),
    metaUrl: Type.Optional(Type.String({ format: 'uri' })),
    defaultRP: Type.Optional(Type.String()),
    languages: Type.Optional(
      Type.Array(Type.Union([Type.Literal('flux'), Type.Literal('influxql')]), { readOnly: true }),
    ),
  },
  { ref: 'Source' },
)

export type Source = Static<typeof SourceSchema>

export const SourcesSchema = Type.Object(
  {
    links: Type.Optional(Type.Object({ self: Type.Optional(Type.String({ format: 'uri' })) })),
    sources: Type.Optional(Type.Array(SourceSchema)),
  },
  { ref: 'Sources' },
)

export type Sources = Static<typeof SourcesSchema>

export const ScraperTargetRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the scraper target.' })),
    type: Type.Optional(
      Type.Literal('prometheus', { description: 'The type of the metrics to be parsed.' }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL of the metrics endpoint.',
        examples: ['http://localhost:9090/metrics'],
      }),
    ),
    orgID: Type.Optional(Type.String({ description: 'The organization ID.' })),
    bucketID: Type.Optional(Type.String({ description: 'The ID of the bucket to write to.' })),
    allowInsecure: Type.Optional(
      Type.Boolean({ description: 'Skip TLS verification on endpoint.', default: false }),
    ),
  },
  { ref: 'ScraperTargetRequest' },
)

export type ScraperTargetRequest = Static<typeof ScraperTargetRequestSchema>

export const ScraperTargetResponseSchema = Type.Intersect(
  [
    ScraperTargetRequestSchema,
    Type.Object({
      id: Type.Optional(Type.String({ readOnly: true })),
      org: Type.Optional(Type.String({ description: 'The name of the organization.' })),
      bucket: Type.Optional(Type.String({ description: 'The bucket name.' })),
      links: Type.Optional(
        Type.Object(
          {
            self: Type.Optional(LinkSchema),
            members: Type.Optional(LinkSchema),
            owners: Type.Optional(LinkSchema),
            bucket: Type.Optional(LinkSchema),
            organization: Type.Optional(LinkSchema),
          },
          {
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
          },
        ),
      ),
    }),
  ],
  { ref: 'ScraperTargetResponse' },
)

export type ScraperTargetResponse = Static<typeof ScraperTargetResponseSchema>

export const ScraperTargetResponsesSchema = Type.Object(
  { configurations: Type.Optional(Type.Array(ScraperTargetResponseSchema)) },
  { ref: 'ScraperTargetResponses' },
)

export type ScraperTargetResponses = Static<typeof ScraperTargetResponsesSchema>

export const ShardOwnerSchema = Type.Object(
  { nodeID: Type.Integer({ description: 'The ID of the node that owns the shard.' }) },
  { ref: 'ShardOwner' },
)

export type ShardOwner = Static<typeof ShardOwnerSchema>

export const ShardOwnersSchema = Type.Array(ShardOwnerSchema, { ref: 'ShardOwners' })

export type ShardOwners = Static<typeof ShardOwnersSchema>

export const ShardManifestSchema = Type.Object(
  { id: Type.Integer(), shardOwners: ShardOwnersSchema },
  { ref: 'ShardManifest' },
)

export type ShardManifest = Static<typeof ShardManifestSchema>

export const ShardManifestsSchema = Type.Array(ShardManifestSchema, { ref: 'ShardManifests' })

export type ShardManifests = Static<typeof ShardManifestsSchema>

export const ShardGroupManifestSchema = Type.Object(
  {
    id: Type.Integer(),
    startTime: Type.String({ format: 'date-time' }),
    endTime: Type.String({ format: 'date-time' }),
    deletedAt: Type.Optional(Type.String({ format: 'date-time' })),
    truncatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    shards: ShardManifestsSchema,
  },
  { ref: 'ShardGroupManifest' },
)

export type ShardGroupManifest = Static<typeof ShardGroupManifestSchema>

export const ShardGroupManifestsSchema = Type.Array(ShardGroupManifestSchema, {
  ref: 'ShardGroupManifests',
})

export type ShardGroupManifests = Static<typeof ShardGroupManifestsSchema>

export const SubscriptionManifestSchema = Type.Object(
  { name: Type.String(), mode: Type.String(), destinations: Type.Array(Type.String()) },
  { ref: 'SubscriptionManifest' },
)

export type SubscriptionManifest = Static<typeof SubscriptionManifestSchema>

export const SubscriptionManifestsSchema = Type.Array(SubscriptionManifestSchema, {
  ref: 'SubscriptionManifests',
})

export type SubscriptionManifests = Static<typeof SubscriptionManifestsSchema>

export const RetentionPolicyManifestSchema = Type.Object(
  {
    name: Type.String(),
    replicaN: Type.Integer(),
    duration: Type.Integer(),
    shardGroupDuration: Type.Integer(),
    shardGroups: ShardGroupManifestsSchema,
    subscriptions: SubscriptionManifestsSchema,
  },
  { ref: 'RetentionPolicyManifest' },
)

export type RetentionPolicyManifest = Static<typeof RetentionPolicyManifestSchema>

export const RetentionPolicyManifestsSchema = Type.Array(RetentionPolicyManifestSchema, {
  ref: 'RetentionPolicyManifests',
})

export type RetentionPolicyManifests = Static<typeof RetentionPolicyManifestsSchema>

export const BucketMetadataManifestSchema = Type.Object(
  {
    organizationID: Type.String(),
    organizationName: Type.String(),
    bucketID: Type.String(),
    bucketName: Type.String(),
    description: Type.Optional(Type.String()),
    defaultRetentionPolicy: Type.String(),
    retentionPolicies: RetentionPolicyManifestsSchema,
  },
  { ref: 'BucketMetadataManifest' },
)

export type BucketMetadataManifest = Static<typeof BucketMetadataManifestSchema>

export const BucketMetadataManifestsSchema = Type.Array(BucketMetadataManifestSchema, {
  ref: 'BucketMetadataManifests',
})

export type BucketMetadataManifests = Static<typeof BucketMetadataManifestsSchema>

export const MetadataBackupSchema = Type.Object(
  { kv: Type.String(), sql: Type.String(), buckets: BucketMetadataManifestsSchema },
  { ref: 'MetadataBackup' },
)

export type MetadataBackup = Static<typeof MetadataBackupSchema>

export const BucketShardMappingSchema = Type.Object(
  { oldId: Type.Integer(), newId: Type.Integer() },
  { ref: 'BucketShardMapping' },
)

export type BucketShardMapping = Static<typeof BucketShardMappingSchema>

export const BucketShardMappingsSchema = Type.Array(BucketShardMappingSchema, {
  ref: 'BucketShardMappings',
})

export type BucketShardMappings = Static<typeof BucketShardMappingsSchema>

export const RestoredBucketMappingsSchema = Type.Object(
  {
    id: Type.String({ description: 'New ID of the restored bucket' }),
    name: Type.String(),
    shardMappings: BucketShardMappingsSchema,
  },
  { ref: 'RestoredBucketMappings' },
)

export type RestoredBucketMappings = Static<typeof RestoredBucketMappingsSchema>

export const ConfigSchema = Type.Object(
  { config: Type.Optional(Type.Object({})) },
  { ref: 'Config' },
)

export type Config = Static<typeof ConfigSchema>

export const RemoteConnectionSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    orgID: Type.String(),
    description: Type.Optional(Type.String()),
    remoteURL: Type.String({ format: 'uri' }),
    remoteOrgID: Type.Optional(Type.String()),
    allowInsecureTLS: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'RemoteConnection' },
)

export type RemoteConnection = Static<typeof RemoteConnectionSchema>

export const RemoteConnectionsSchema = Type.Object(
  { remotes: Type.Optional(Type.Array(RemoteConnectionSchema)) },
  { ref: 'RemoteConnections' },
)

export type RemoteConnections = Static<typeof RemoteConnectionsSchema>

export const RemoteConnectionCreationRequestSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.String()),
    orgID: Type.String(),
    remoteURL: Type.String({ format: 'uri' }),
    remoteAPIToken: Type.String(),
    remoteOrgID: Type.Optional(Type.String()),
    allowInsecureTLS: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'RemoteConnectionCreationRequest' },
)

export type RemoteConnectionCreationRequest = Static<typeof RemoteConnectionCreationRequestSchema>

export const RemoteConnectionUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    remoteURL: Type.Optional(Type.String({ format: 'uri' })),
    remoteAPIToken: Type.Optional(Type.String()),
    remoteOrgID: Type.Optional(Type.String()),
    allowInsecureTLS: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'RemoteConnectionUpdateRequest' },
)

export type RemoteConnectionUpdateRequest = Static<typeof RemoteConnectionUpdateRequestSchema>

export const ReplicationSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.String()),
    orgID: Type.String(),
    remoteID: Type.String(),
    localBucketID: Type.String(),
    remoteBucketID: Type.Optional(Type.String()),
    remoteBucketName: Type.Optional(Type.String()),
    maxQueueSizeBytes: Type.Integer(),
    currentQueueSizeBytes: Type.Optional(Type.Integer()),
    remainingBytesToBeSynced: Type.Optional(Type.Integer()),
    latestResponseCode: Type.Optional(Type.Integer()),
    latestErrorMessage: Type.Optional(Type.String()),
    dropNonRetryableData: Type.Optional(Type.Boolean()),
  },
  { ref: 'Replication' },
)

export type Replication = Static<typeof ReplicationSchema>

export const ReplicationsSchema = Type.Object(
  { replications: Type.Optional(Type.Array(ReplicationSchema)) },
  { ref: 'Replications' },
)

export type Replications = Static<typeof ReplicationsSchema>

export const ReplicationCreationRequestSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.String()),
    orgID: Type.String(),
    remoteID: Type.String(),
    localBucketID: Type.String(),
    remoteBucketID: Type.Optional(Type.String()),
    remoteBucketName: Type.Optional(Type.String()),
    maxQueueSizeBytes: Type.Optional(Type.Integer({ minimum: 33554430, default: 67108860 })),
    dropNonRetryableData: Type.Optional(Type.Boolean({ default: false })),
    maxAgeSeconds: Type.Optional(Type.Integer({ minimum: 0, default: 604800 })),
  },
  { ref: 'ReplicationCreationRequest' },
)

export type ReplicationCreationRequest = Static<typeof ReplicationCreationRequestSchema>

export const ReplicationUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    remoteID: Type.Optional(Type.String()),
    remoteBucketID: Type.Optional(Type.String()),
    remoteBucketName: Type.Optional(Type.String()),
    maxQueueSizeBytes: Type.Optional(Type.Integer({ minimum: 33554430 })),
    dropNonRetryableData: Type.Optional(Type.Boolean()),
    maxAgeSeconds: Type.Optional(Type.Integer({ minimum: 0 })),
  },
  { ref: 'ReplicationUpdateRequest' },
)

export type ReplicationUpdateRequest = Static<typeof ReplicationUpdateRequestSchema>

export const TaskSchema = Type.Object(
  {
    id: Type.String({ readOnly: true }),
    orgID: Type.String({
      description:
        'An [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) ID.\nSpecifies the organization that owns the task.\n',
    }),
    org: Type.Optional(
      Type.String({
        description:
          'An [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization) name.\nSpecifies the organization that owns the task.\n',
      }),
    ),
    name: Type.String({ description: 'The name of the task.' }),
    ownerID: Type.Optional(
      Type.String({
        description:
          'A [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) ID.\nSpecifies the owner of the task.\n\nTo find a user ID, you can use the\n[`GET /api/v2/users` endpoint](#operation/GetUsers) to\nlist users.\n',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A description of the task.' })),
    status: Type.Optional(TaskStatusTypeSchema),
    labels: Type.Optional(LabelsSchema),
    authorizationID: Type.Optional(
      Type.String({
        description:
          'An authorization ID.\nSpecifies the authorization used when the task communicates with the query engine.\n\nTo find an authorization ID, use the\n[`GET /api/v2/authorizations` endpoint](#operation/GetAuthorizations) to\nlist authorizations.\n',
      }),
    ),
    flux: Type.String({ description: 'The Flux script that the task executes.' }),
    every: Type.Optional(
      Type.String({
        description:
          'The interval ([duration literal](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) at which the task runs. `every` also determines when the task first runs, depending on the specified time.',
      }),
    ),
    cron: Type.Optional(
      Type.String({
        description:
          'A [Cron expression](https://en.wikipedia.org/wiki/Cron#Overview) that defines the schedule on which the task runs. InfluxDB uses the system time when evaluating Cron expressions.',
      }),
    ),
    offset: Type.Optional(
      Type.String({
        description:
          'A [duration](https://docs.influxdata.com/flux/v0.x/spec/lexical-elements/#duration-literals) to delay execution of the task after the scheduled time has elapsed. `0` removes the offset.',
      }),
    ),
    latestCompleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
        readOnly: true,
      }),
    ),
    lastRunStatus: Type.Optional(
      Type.Union([Type.Literal('failed'), Type.Literal('success'), Type.Literal('canceled')], {
        readOnly: true,
      }),
    ),
    lastRunError: Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          runs: Type.Optional(LinkSchema),
          logs: Type.Optional(LinkSchema),
          labels: Type.Optional(LinkSchema),
        },
        {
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
        },
      ),
    ),
  },
  { ref: 'Task' },
)

export type Task = Static<typeof TaskSchema>

export const TasksSchema = Type.Object(
  { links: Type.Optional(LinksSchema), tasks: Type.Optional(Type.Array(TaskSchema)) },
  { ref: 'Tasks' },
)

export type Tasks = Static<typeof TasksSchema>

export const TaskCreateRequestSchema = Type.Object(
  {
    orgID: Type.Optional(
      Type.String({ description: 'The ID of the organization that owns this Task.' }),
    ),
    org: Type.Optional(
      Type.String({ description: 'The name of the organization that owns this Task.' }),
    ),
    status: Type.Optional(TaskStatusTypeSchema),
    flux: Type.String({ description: 'The Flux script to run for this task.' }),
    description: Type.Optional(
      Type.String({ description: 'An optional description of the task.' }),
    ),
  },
  { ref: 'TaskCreateRequest' },
)

export type TaskCreateRequest = Static<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = Type.Object(
  {
    status: Type.Optional(TaskStatusTypeSchema),
    flux: Type.Optional(Type.String({ description: 'The Flux script that the task runs.' })),
    name: Type.Optional(
      Type.String({ description: "Update the 'name' option in the flux script." }),
    ),
    every: Type.Optional(
      Type.String({ description: "Update the 'every' option in the flux script." }),
    ),
    cron: Type.Optional(
      Type.String({ description: "Update the 'cron' option in the flux script." }),
    ),
    offset: Type.Optional(
      Type.String({ description: "Update the 'offset' option in the flux script." }),
    ),
    description: Type.Optional(Type.String({ description: 'Update the description of the task.' })),
  },
  { ref: 'TaskUpdateRequest' },
)

export type TaskUpdateRequest = Static<typeof TaskUpdateRequestSchema>

export const TraceSpanParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const DescendingParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const SortByParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AfterParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Optional(
              Type.Literal('unauthorized', {
                description: 'The HTTP status code description. Default is `unauthorized`.\n',
                readOnly: true,
              }),
            ),
            message: Type.Optional(
              Type.String({
                description: 'A human-readable message that may contain detail about the error.',
                readOnly: true,
              }),
            ),
          }),
        ),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const InternalServerErrorResponse = {
  description: 'Internal server error.\nThe server encountered an unexpected situation.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const ResourceNotFoundErrorResponse = {
  description:
    'Not found.\nA requested resource was not found.\nThe response body contains the requested resource type and the name value\n(if you passed it)--for example:\n\n- `"organization name \\"my-org\\" not found"`\n- `"organization not found"`: indicates you passed an ID that did not match\n   an organization.\n',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
