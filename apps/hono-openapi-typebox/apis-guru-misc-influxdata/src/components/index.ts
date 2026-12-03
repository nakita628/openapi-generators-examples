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

export const NodeTypeSchema = Type.String({ ref: 'NodeType', description: 'Type of AST node' })

export type NodeType = Static<typeof NodeTypeSchema>

export const BadStatementSchema = Type.Object(
  {
    text: Type.Optional(Type.String({ description: 'Raw source text' })),
    type: Type.Optional(NodeTypeSchema),
  },
  {
    ref: 'BadStatement',
    description: 'A placeholder for statements for which no correct statement nodes can be created',
  },
)

export type BadStatement = Static<typeof BadStatementSchema>

export const IdentifierSchema = Type.Object(
  { name: Type.Optional(Type.String()), type: Type.Optional(NodeTypeSchema) },
  { ref: 'Identifier', description: 'A valid Flux identifier' },
)

export type Identifier = Static<typeof IdentifierSchema>

export const StringLiteralSchema = Type.Object(
  { type: Type.Optional(NodeTypeSchema), value: Type.Optional(Type.String()) },
  { ref: 'StringLiteral', description: 'Expressions begin and end with double quote marks' },
)

export type StringLiteral = Static<typeof StringLiteralSchema>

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
      "Represents an instant in time with nanosecond precision using the syntax of golang's RFC3339 Nanosecond variant",
  },
)

export type DateTimeLiteral = Static<typeof DateTimeLiteralSchema>

export const DurationSchema = Type.Object(
  {
    magnitude: Type.Optional(Type.Integer()),
    type: Type.Optional(NodeTypeSchema),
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
  { id: Type.Optional(IdentifierSchema), type: Type.Optional(NodeTypeSchema) },
  { ref: 'BuiltinStatement', description: 'Declares a builtin identifier and its type' },
)

export type BuiltinStatement = Static<typeof BuiltinStatementSchema>

export const StatementSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Declares a Flux test case' },
    ),
    BlockSchema: Type.Object(
      {
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Uses operators to act on a single operand in an expression' },
    ),
    ArrayExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
  },
  'FunctionExpressionSchema',
  { ref: 'FunctionExpression' },
)

export type FunctionExpression = Static<typeof FunctionExpressionSchema>

export const NodeSchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    BlockSchema: Type.Object(
      {
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
  },
  'BlockSchema',
  { ref: 'Block' },
)

export type Block = Static<typeof BlockSchema>

export const PropertySchema = Type.Cyclic(
  {
    BinaryExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
  },
  'PropertySchema',
  { ref: 'Property' },
)

export type Property = Static<typeof PropertySchema>

export const BinaryExpressionSchema = Type.Cyclic(
  {
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    BinaryExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Defines an expression to return' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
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
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'uses binary operators to act on two operands in an expression' },
    ),
    CallExpressionSchema: Type.Object(
      {
        arguments: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Function arguments' }),
        ),
        callee: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents a function call' },
    ),
    ConditionalExpressionSchema: Type.Object(
      {
        alternate: Type.Optional(Type.Ref('ExpressionSchema')),
        consequent: Type.Optional(Type.Ref('ExpressionSchema')),
        test: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
      },
    ),
    DictItemSchema: Type.Object(
      {
        key: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
        val: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'A key/value pair in a dictionary' },
    ),
    DictExpressionSchema: Type.Object(
      {
        elements: Type.Optional(
          Type.Array(Type.Ref('DictItemSchema'), { description: 'Elements of the dictionary' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of a dictionary' },
    ),
    ExpressionStatementSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'May consist of an expression that does not return a value and is executed solely for its side-effects',
      },
    ),
    MemberExpressionSchema: Type.Object(
      {
        object: Type.Optional(Type.Ref('ExpressionSchema')),
        property: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents accessing a property of an object' },
    ),
    MemberAssignmentSchema: Type.Object(
      {
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        member: Type.Optional(Type.Ref('MemberExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Object property assignment' },
    ),
    VariableAssignmentSchema: Type.Object(
      {
        id: Type.Optional(IdentifierSchema),
        init: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents the declaration of a variable' },
    ),
    OptionStatementSchema: Type.Object(
      {
        assignment: Type.Optional(
          Type.Union([Type.Ref('VariableAssignmentSchema'), Type.Ref('MemberAssignmentSchema')]),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A single variable declaration' },
    ),
    ReturnStatementSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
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
        body: Type.Optional(Type.Array(Type.Ref('StatementSchema'), { description: 'Block body' })),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'A set of statements' },
    ),
    NodeSchema: Type.Union([Type.Ref('ExpressionSchema'), Type.Ref('BlockSchema')]),
    PropertySchema: Type.Object(
      {
        key: Type.Optional(PropertyKeySchema),
        type: Type.Optional(NodeTypeSchema),
        value: Type.Optional(Type.Ref('ExpressionSchema')),
      },
      { description: 'The value associated with a key' },
    ),
    FunctionExpressionSchema: Type.Object(
      {
        body: Type.Optional(Type.Ref('NodeSchema')),
        params: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Function parameters' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Function expression' },
    ),
    IndexExpressionSchema: Type.Object(
      {
        array: Type.Optional(Type.Ref('ExpressionSchema')),
        index: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents indexing into an array' },
    ),
    LogicalExpressionSchema: Type.Object(
      {
        left: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        right: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      {
        description:
          'Represents the rule conditions that collectively evaluate to either true or false',
      },
    ),
    ObjectExpressionSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('PropertySchema'), { description: 'Object properties' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Allows the declaration of an anonymous object within a declaration' },
    ),
    ParenExpressionSchema: Type.Object(
      {
        expression: Type.Optional(Type.Ref('ExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Represents an expression wrapped in parenthesis' },
    ),
    PipeExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        call: Type.Optional(Type.Ref('CallExpressionSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Call expression with pipe argument' },
    ),
    UnaryExpressionSchema: Type.Object(
      {
        argument: Type.Optional(Type.Ref('ExpressionSchema')),
        operator: Type.Optional(Type.String()),
        type: Type.Optional(NodeTypeSchema),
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
        elements: Type.Optional(
          Type.Array(Type.Ref('ExpressionSchema'), { description: 'Elements of the array' }),
        ),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Used to create and directly specify the elements of an array object' },
    ),
    TestStatementSchema: Type.Object(
      {
        assignment: Type.Optional(Type.Ref('VariableAssignmentSchema')),
        type: Type.Optional(NodeTypeSchema),
      },
      { description: 'Declares a Flux test case' },
    ),
  },
  'TestStatementSchema',
  { ref: 'TestStatement' },
)

export type TestStatement = Static<typeof TestStatementSchema>

export const ImportDeclarationSchema = Type.Object(
  {
    as: Type.Optional(IdentifierSchema),
    path: Type.Optional(StringLiteralSchema),
    type: Type.Optional(NodeTypeSchema),
  },
  { ref: 'ImportDeclaration', description: 'Declares a package import' },
)

export type ImportDeclaration = Static<typeof ImportDeclarationSchema>

export const PackageClauseSchema = Type.Object(
  { name: Type.Optional(IdentifierSchema), type: Type.Optional(NodeTypeSchema) },
  { ref: 'PackageClause', description: 'Defines a package identifier' },
)

export type PackageClause = Static<typeof PackageClauseSchema>

export const FileSchema = Type.Object(
  {
    body: Type.Optional(Type.Array(StatementSchema, { description: 'List of Flux statements' })),
    imports: Type.Optional(
      Type.Array(ImportDeclarationSchema, { description: 'A list of package imports' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the file.' })),
    package: Type.Optional(PackageClauseSchema),
    type: Type.Optional(NodeTypeSchema),
  },
  { ref: 'File', description: 'Represents a source from a single file' },
)

export type File = Static<typeof FileSchema>

export const PackageSchema = Type.Object(
  {
    files: Type.Optional(Type.Array(FileSchema, { description: 'Package files' })),
    package: Type.Optional(Type.String({ description: 'Package name' })),
    path: Type.Optional(Type.String({ description: 'Package import path' })),
    type: Type.Optional(NodeTypeSchema),
  },
  { ref: 'Package', description: 'Represents a complete package source tree.' },
)

export type Package = Static<typeof PackageSchema>

export const ASTResponseSchema = Type.Object(
  { ast: Type.Optional(PackageSchema) },
  { ref: 'ASTResponse', description: 'Contains the AST for the supplied Flux query' },
)

export type ASTResponse = Static<typeof ASTResponseSchema>

export const AddResourceMemberRequestBodySchema = Type.Object(
  { id: Type.String(), name: Type.Optional(Type.String()) },
  { ref: 'AddResourceMemberRequestBody' },
)

export type AddResourceMemberRequestBody = Static<typeof AddResourceMemberRequestBodySchema>

export const AnalyzeQueryResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          character: Type.Optional(Type.Integer()),
          column: Type.Optional(Type.Integer()),
          line: Type.Optional(Type.Integer()),
          message: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'AnalyzeQueryResponse' },
)

export type AnalyzeQueryResponse = Static<typeof AnalyzeQueryResponseSchema>

export const AuthorizationUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'A description of the token.' })),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description:
          'If inactive the token is inactive and requests using the token will be rejected.',
        default: 'active',
      }),
    ),
  },
  { ref: 'AuthorizationUpdateRequest' },
)

export type AuthorizationUpdateRequest = Static<typeof AuthorizationUpdateRequestSchema>

export const LinkSchema = Type.String({
  ref: 'Link',
  format: 'uri',
  description: 'URI of resource.',
  readOnly: true,
})

export type Link = Static<typeof LinkSchema>

export const ResourceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If ID is set that is a permission for a specific resource. if it is not set it is a permission for all resources of that resource type.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional name of the resource if the resource has a name field.',
        }),
        Type.Null(),
      ]),
    ),
    org: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional name of the organization of the organization with orgID.',
        }),
        Type.Null(),
      ]),
    ),
    orgID: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If orgID is set that is a permission for all resources owned my that org. if it is not set it is a permission for all resources of that resource type.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Union([
      Type.Literal('authorizations'),
      Type.Literal('buckets'),
      Type.Literal('dashboards'),
      Type.Literal('orgs'),
      Type.Literal('sources'),
      Type.Literal('tasks'),
      Type.Literal('telegrafs'),
      Type.Literal('users'),
      Type.Literal('variables'),
      Type.Literal('scrapers'),
      Type.Literal('secrets'),
      Type.Literal('labels'),
      Type.Literal('views'),
      Type.Literal('documents'),
      Type.Literal('notificationRules'),
      Type.Literal('notificationEndpoints'),
      Type.Literal('checks'),
      Type.Literal('dbrp'),
      Type.Literal('notebooks'),
    ]),
  },
  { ref: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const PermissionSchema = Type.Object(
  { action: Type.Union([Type.Literal('read'), Type.Literal('write')]), resource: ResourceSchema },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const AuthorizationSchema = Type.Intersect(
  [
    AuthorizationUpdateRequestSchema,
    Type.Object({
      createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      id: Type.Optional(Type.String({ readOnly: true })),
      links: Type.Optional(
        Type.Object(
          { self: Type.Optional(LinkSchema), user: Type.Optional(LinkSchema) },
          {
            examples: [{ self: '/api/v2/authorizations/1', user: '/api/v2/users/12' }],
            readOnly: true,
          },
        ),
      ),
      org: Type.Optional(
        Type.String({ description: 'Name of the org token is scoped to.', readOnly: true }),
      ),
      orgID: Type.Optional(
        Type.String({ description: 'ID of org that authorization is scoped to.' }),
      ),
      permissions: Type.Optional(
        Type.Array(PermissionSchema, {
          minItems: 1,
          description:
            'List of permissions for an auth.  An auth must have at least one Permission.',
        }),
      ),
      token: Type.Optional(
        Type.String({
          description: 'Passed via the Authorization Header and Token Authentication type.',
          readOnly: true,
        }),
      ),
      updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      user: Type.Optional(
        Type.String({
          description: 'Name of user that created and owns the token.',
          readOnly: true,
        }),
      ),
      userID: Type.Optional(
        Type.String({ description: 'ID of user that created and owns the token.', readOnly: true }),
      ),
    }),
  ],
  { ref: 'Authorization' },
)

export type Authorization = Static<typeof AuthorizationSchema>

export const AuthorizationPostRequestSchema = Type.Intersect(
  [
    AuthorizationUpdateRequestSchema,
    Type.Object({
      orgID: Type.Optional(
        Type.String({ description: 'ID of org that authorization is scoped to.' }),
      ),
      permissions: Type.Optional(
        Type.Array(PermissionSchema, {
          minItems: 1,
          description:
            'List of permissions for an auth.  An auth must have at least one Permission.',
        }),
      ),
      userID: Type.Optional(
        Type.String({ description: 'ID of user that authorization is scoped to.' }),
      ),
    }),
  ],
  { ref: 'AuthorizationPostRequest' },
)

export type AuthorizationPostRequest = Static<typeof AuthorizationPostRequestSchema>

export const LinksSchema = Type.Object(
  { next: Type.Optional(LinkSchema), prev: Type.Optional(LinkSchema), self: LinkSchema },
  { ref: 'Links' },
)

export type Links = Static<typeof LinksSchema>

export const AuthorizationsSchema = Type.Object(
  {
    authorizations: Type.Optional(Type.Array(AuthorizationSchema)),
    links: Type.Optional(LinksSchema),
  },
  { ref: 'Authorizations' },
)

export type Authorizations = Static<typeof AuthorizationsSchema>

export const AxisScaleSchema = Type.Union([Type.Literal('log'), Type.Literal('linear')], {
  ref: 'AxisScale',
  description: 'Scale is the axis formatting scale. Supported: "log", "linear"',
})

export type AxisScale = Static<typeof AxisScaleSchema>

export const AxisSchema = Type.Object(
  {
    base: Type.Optional(
      Type.Union([Type.Literal(''), Type.Literal('2'), Type.Literal('10')], {
        description: 'Base represents the radix for formatting axis values.',
      }),
    ),
    bounds: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 0,
        maxItems: 2,
        description:
          'The extents of an axis in the form [lower, upper]. Clients determine whether bounds are to be inclusive or exclusive of their limits',
      }),
    ),
    label: Type.Optional(Type.String({ description: 'Label is a description of this Axis' })),
    prefix: Type.Optional(
      Type.String({ description: 'Prefix represents a label prefix for formatting axis values.' }),
    ),
    scale: Type.Optional(AxisScaleSchema),
    suffix: Type.Optional(
      Type.String({ description: 'Suffix represents a label suffix for formatting axis values.' }),
    ),
  },
  { ref: 'Axis', description: 'The description of a particular axis for a visualization.' },
)

export type Axis = Static<typeof AxisSchema>

export const AxesSchema = Type.Object(
  { x: AxisSchema, y: AxisSchema },
  { ref: 'Axes', description: "The viewport for a View's visualizations" },
)

export type Axes = Static<typeof AxesSchema>

export const DashboardColorSchema = Type.Object(
  {
    hex: Type.String({ minLength: 7, maxLength: 7, description: 'The hex number of the color' }),
    id: Type.String({ description: 'The unique ID of the view color.' }),
    name: Type.String({ description: 'The user-facing name of the hex color.' }),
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
    value: Type.Number({ description: 'The data value mapped to this color.' }),
  },
  { ref: 'DashboardColor', description: 'Defines an encoding of data value into color space.' },
)

export type DashboardColor = Static<typeof DashboardColorSchema>

export const XYGeomSchema = Type.Union(
  [
    Type.Literal('line'),
    Type.Literal('step'),
    Type.Literal('stacked'),
    Type.Literal('bar'),
    Type.Literal('monotoneX'),
  ],
  { ref: 'XYGeom' },
)

export type XYGeom = Static<typeof XYGeomSchema>

export const BuilderFunctionsTypeSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'BuilderFunctionsType' },
)

export type BuilderFunctionsType = Static<typeof BuilderFunctionsTypeSchema>

export const BuilderAggregateFunctionTypeSchema = Type.Union(
  [Type.Literal('filter'), Type.Literal('group')],
  { ref: 'BuilderAggregateFunctionType' },
)

export type BuilderAggregateFunctionType = Static<typeof BuilderAggregateFunctionTypeSchema>

export const BuilderTagsTypeSchema = Type.Object(
  {
    aggregateFunctionType: Type.Optional(BuilderAggregateFunctionTypeSchema),
    key: Type.Optional(Type.String()),
    values: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'BuilderTagsType' },
)

export type BuilderTagsType = Static<typeof BuilderTagsTypeSchema>

export const BuilderConfigSchema = Type.Object(
  {
    aggregateWindow: Type.Optional(
      Type.Object({
        fillValues: Type.Optional(Type.Boolean()),
        period: Type.Optional(Type.String()),
      }),
    ),
    buckets: Type.Optional(Type.Array(Type.String())),
    functions: Type.Optional(Type.Array(BuilderFunctionsTypeSchema)),
    tags: Type.Optional(Type.Array(BuilderTagsTypeSchema)),
  },
  { ref: 'BuilderConfig' },
)

export type BuilderConfig = Static<typeof BuilderConfigSchema>

export const QueryEditModeSchema = Type.Union([Type.Literal('builder'), Type.Literal('advanced')], {
  ref: 'QueryEditMode',
})

export type QueryEditMode = Static<typeof QueryEditModeSchema>

export const DashboardQuerySchema = Type.Object(
  {
    builderConfig: Type.Optional(BuilderConfigSchema),
    editMode: Type.Optional(QueryEditModeSchema),
    name: Type.Optional(Type.String()),
    text: Type.Optional(Type.String({ description: 'The text of the Flux query.' })),
  },
  { ref: 'DashboardQuery' },
)

export type DashboardQuery = Static<typeof DashboardQuerySchema>

export const StaticLegendSchema = Type.Object(
  {
    colorizeRows: Type.Optional(Type.Boolean()),
    heightRatio: Type.Optional(Type.Number()),
    hide: Type.Optional(Type.Boolean()),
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

export const BandViewPropertiesSchema = Type.Object(
  {
    axes: AxesSchema,
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    generateYAxisTicks: Type.Optional(Type.Array(Type.String())),
    geom: XYGeomSchema,
    hoverDimension: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('x'), Type.Literal('y'), Type.Literal('xy')]),
    ),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
    lowerColumn: Type.Optional(Type.String()),
    mainColumn: Type.Optional(Type.String()),
    note: Type.String(),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    staticLegend: Type.Optional(StaticLegendSchema),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('band'),
    upperColumn: Type.Optional(Type.String()),
    xColumn: Type.Optional(Type.String()),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    xTotalTicks: Type.Optional(Type.Integer()),
    yColumn: Type.Optional(Type.String()),
    yTickStart: Type.Optional(Type.Number()),
    yTickStep: Type.Optional(Type.Number()),
    yTotalTicks: Type.Optional(Type.Integer()),
  },
  { ref: 'BandViewProperties' },
)

export type BandViewProperties = Static<typeof BandViewPropertiesSchema>

export const LabelSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String({ readOnly: true })),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
        examples: [{ color: 'ffb3b3', description: 'this is a description' }],
      }),
    ),
  },
  { ref: 'Label' },
)

export type Label = Static<typeof LabelSchema>

export const LabelsSchema = Type.Array(LabelSchema, { ref: 'Labels' })

export type Labels = Static<typeof LabelsSchema>

export const RetentionRuleSchema = Type.Object(
  {
    everySeconds: Type.Integer({
      minimum: 0,
      description:
        'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
      examples: [86400],
    }),
    shardGroupDurationSeconds: Type.Optional(
      Type.Integer({ description: 'Shard duration measured in seconds.' }),
    ),
    type: Type.Optional(Type.Literal('expire', { default: 'expire' })),
  },
  { ref: 'RetentionRule' },
)

export type RetentionRule = Static<typeof RetentionRuleSchema>

export const RetentionRulesSchema = Type.Array(RetentionRuleSchema, {
  ref: 'RetentionRules',
  description: 'Rules to expire or retain data.  No rules means data never expires.',
})

export type RetentionRules = Static<typeof RetentionRulesSchema>

export const SchemaTypeSchema = Type.Union([Type.Literal('implicit'), Type.Literal('explicit')], {
  ref: 'SchemaType',
})

export type SchemaType = Static<typeof SchemaTypeSchema>

export const BucketSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ readOnly: true })),
    labels: Type.Optional(LabelsSchema),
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
              write: '/api/v2/write?org=2&amp;bucket=1',
            },
          ],
          readOnly: true,
        },
      ),
    ),
    name: Type.String(),
    orgID: Type.Optional(Type.String()),
    retentionRules: RetentionRulesSchema,
    rp: Type.Optional(Type.String()),
    schemaType: Type.Optional(Type.Intersect([SchemaTypeSchema], { default: 'implicit' })),
    type: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('system')], {
        readOnly: true,
        default: 'user',
      }),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'Bucket' },
)

export type Bucket = Static<typeof BucketSchema>

export const BucketsSchema = Type.Object(
  { buckets: Type.Optional(Type.Array(BucketSchema)), links: Type.Optional(LinksSchema) },
  { ref: 'Buckets' },
)

export type Buckets = Static<typeof BucketsSchema>

export const CellSchema = Type.Object(
  {
    h: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    links: Type.Optional(
      Type.Object({ self: Type.Optional(Type.String()), view: Type.Optional(Type.String()) }),
    ),
    viewID: Type.Optional(
      Type.String({ description: 'The reference to a view from the views API.' }),
    ),
    w: Type.Optional(Type.Integer()),
    x: Type.Optional(Type.Integer()),
    y: Type.Optional(Type.Integer()),
  },
  { ref: 'Cell' },
)

export type Cell = Static<typeof CellSchema>

export const CellUpdateSchema = Type.Object(
  {
    h: Type.Optional(Type.Integer()),
    w: Type.Optional(Type.Integer()),
    x: Type.Optional(Type.Integer()),
    y: Type.Optional(Type.Integer()),
  },
  { ref: 'CellUpdate' },
)

export type CellUpdate = Static<typeof CellUpdateSchema>

export const DecimalPlacesSchema = Type.Object(
  {
    digits: Type.Optional(
      Type.Integer({ description: 'The number of digits after decimal to display' }),
    ),
    isEnforced: Type.Optional(
      Type.Boolean({ description: 'Indicates whether decimal point setting should be enforced' }),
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
    axes: AxesSchema,
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    decimalPlaces: DecimalPlacesSchema,
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    generateYAxisTicks: Type.Optional(Type.Array(Type.String())),
    hoverDimension: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('x'), Type.Literal('y'), Type.Literal('xy')]),
    ),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
    note: Type.String(),
    position: Type.Union([Type.Literal('overlaid'), Type.Literal('stacked')]),
    prefix: Type.String(),
    queries: Type.Array(DashboardQuerySchema),
    shadeBelow: Type.Optional(Type.Boolean()),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    staticLegend: Type.Optional(StaticLegendSchema),
    suffix: Type.String(),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('line-plus-single-stat'),
    xColumn: Type.Optional(Type.String()),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    xTotalTicks: Type.Optional(Type.Integer()),
    yColumn: Type.Optional(Type.String()),
    yTickStart: Type.Optional(Type.Number()),
    yTickStep: Type.Optional(Type.Number()),
    yTotalTicks: Type.Optional(Type.Integer()),
  },
  { ref: 'LinePlusSingleStatProperties' },
)

export type LinePlusSingleStatProperties = Static<typeof LinePlusSingleStatPropertiesSchema>

export const XYViewPropertiesSchema = Type.Object(
  {
    axes: AxesSchema,
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    generateYAxisTicks: Type.Optional(Type.Array(Type.String())),
    geom: XYGeomSchema,
    hoverDimension: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('x'), Type.Literal('y'), Type.Literal('xy')]),
    ),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
    note: Type.String(),
    position: Type.Union([Type.Literal('overlaid'), Type.Literal('stacked')]),
    queries: Type.Array(DashboardQuerySchema),
    shadeBelow: Type.Optional(Type.Boolean()),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    staticLegend: Type.Optional(StaticLegendSchema),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('xy'),
    xColumn: Type.Optional(Type.String()),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    xTotalTicks: Type.Optional(Type.Integer()),
    yColumn: Type.Optional(Type.String()),
    yTickStart: Type.Optional(Type.Number()),
    yTickStep: Type.Optional(Type.Number()),
    yTotalTicks: Type.Optional(Type.Integer()),
  },
  { ref: 'XYViewProperties' },
)

export type XYViewProperties = Static<typeof XYViewPropertiesSchema>

export const SingleStatViewPropertiesSchema = Type.Object(
  {
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    decimalPlaces: DecimalPlacesSchema,
    note: Type.String(),
    prefix: Type.String(),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    staticLegend: Type.Optional(StaticLegendSchema),
    suffix: Type.String(),
    tickPrefix: Type.String(),
    tickSuffix: Type.String(),
    type: Type.Literal('single-stat'),
  },
  { ref: 'SingleStatViewProperties' },
)

export type SingleStatViewProperties = Static<typeof SingleStatViewPropertiesSchema>

export const HistogramViewPropertiesSchema = Type.Object(
  {
    binCount: Type.Integer(),
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    fillColumns: Type.Array(Type.String()),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
    note: Type.String(),
    position: Type.Union([Type.Literal('overlaid'), Type.Literal('stacked')]),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    type: Type.Literal('histogram'),
    xAxisLabel: Type.String(),
    xColumn: Type.String(),
    xDomain: Type.Array(Type.Number()),
  },
  { ref: 'HistogramViewProperties' },
)

export type HistogramViewProperties = Static<typeof HistogramViewPropertiesSchema>

export const GaugeViewPropertiesSchema = Type.Object(
  {
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    decimalPlaces: DecimalPlacesSchema,
    note: Type.String(),
    prefix: Type.String(),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    suffix: Type.String(),
    tickPrefix: Type.String(),
    tickSuffix: Type.String(),
    type: Type.Literal('gauge'),
  },
  { ref: 'GaugeViewProperties' },
)

export type GaugeViewProperties = Static<typeof GaugeViewPropertiesSchema>

export const RenamableFieldSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The name that a field is renamed to by the user.' }),
    ),
    internalName: Type.Optional(
      Type.String({ description: 'The calculated name of a field.', readOnly: true }),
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
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    decimalPlaces: DecimalPlacesSchema,
    fieldOptions: Type.Array(RenamableFieldSchema, {
      description:
        'fieldOptions represent the fields retrieved by the query with customization options',
    }),
    note: Type.String(),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    tableOptions: Type.Object({
      fixFirstColumn: Type.Optional(
        Type.Boolean({
          description:
            'fixFirstColumn indicates whether the first column of the table should be locked',
        }),
      ),
      sortBy: Type.Optional(RenamableFieldSchema),
      verticalTimeAxis: Type.Optional(
        Type.Boolean({
          description:
            'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
        }),
      ),
      wrapping: Type.Optional(
        Type.Union([Type.Literal('truncate'), Type.Literal('wrap'), Type.Literal('single-line')], {
          description: 'Wrapping describes the text wrapping style to be used in table views',
        }),
      ),
    }),
    timeFormat: Type.String({
      description:
        'timeFormat describes the display format for time values according to moment.js date formatting',
    }),
    type: Type.Literal('table'),
  },
  { ref: 'TableViewProperties' },
)

export type TableViewProperties = Static<typeof TableViewPropertiesSchema>

export const MarkdownViewPropertiesSchema = Type.Object(
  { note: Type.String(), shape: Type.Literal('chronograf-v2'), type: Type.Literal('markdown') },
  { ref: 'MarkdownViewProperties' },
)

export type MarkdownViewProperties = Static<typeof MarkdownViewPropertiesSchema>

export const TaskStatusTypeSchema = Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
  ref: 'TaskStatusType',
})

export type TaskStatusType = Static<typeof TaskStatusTypeSchema>

export const CheckBaseSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(
      Type.String({ description: 'An optional description of the check.' }),
    ),
    id: Type.Optional(Type.String({ readOnly: true })),
    labels: Type.Optional(LabelsSchema),
    lastRunError: Type.Optional(Type.String({ readOnly: true })),
    lastRunStatus: Type.Optional(
      Type.Union([Type.Literal('failed'), Type.Literal('success'), Type.Literal('canceled')], {
        readOnly: true,
      }),
    ),
    latestCompleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of latest scheduled, completed run, RFC3339.',
        readOnly: true,
      }),
    ),
    links: Type.Optional(
      Type.Object(
        {
          labels: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
          query: Type.Optional(LinkSchema),
          self: Type.Optional(LinkSchema),
        },
        {
          examples: [
            {
              labels: '/api/v2/checks/1/labels',
              members: '/api/v2/checks/1/members',
              owners: '/api/v2/checks/1/owners',
              query: '/api/v2/checks/1/query',
              self: '/api/v2/checks/1',
            },
          ],
          readOnly: true,
        },
      ),
    ),
    name: Type.String(),
    orgID: Type.String({ description: 'The ID of the organization that owns this check.' }),
    ownerID: Type.Optional(
      Type.String({ description: 'The ID of creator used to create this check.', readOnly: true }),
    ),
    query: DashboardQuerySchema,
    status: Type.Optional(TaskStatusTypeSchema),
    taskID: Type.Optional(
      Type.String({ description: 'The ID of the task associated with this check.' }),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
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
      every: Type.Optional(Type.String({ description: 'Check repetition interval.' })),
      level: Type.Optional(CheckStatusLevelSchema),
      offset: Type.Optional(
        Type.String({
          description: 'Duration to delay after the schedule, before executing check.',
        }),
      ),
      reportZero: Type.Optional(
        Type.Boolean({ description: 'If only zero values reported since time, trigger an alert' }),
      ),
      staleTime: Type.Optional(
        Type.String({
          description:
            'String duration for time that a series is considered stale and should not trigger deadman.',
        }),
      ),
      statusMessageTemplate: Type.Optional(
        Type.String({ description: 'The template used to generate and write a status message.' }),
      ),
      tags: Type.Optional(
        Type.Array(
          Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
          { description: 'List of tags to write to each status.' },
        ),
      ),
      timeSince: Type.Optional(
        Type.String({ description: 'String duration before deadman triggers.' }),
      ),
      type: Type.Literal('deadman'),
    }),
  ],
  { ref: 'DeadmanCheck' },
)

export type DeadmanCheck = Static<typeof DeadmanCheckSchema>

export const ThresholdBaseSchema = Type.Object(
  {
    allValues: Type.Optional(
      Type.Boolean({ description: 'If true, only alert if all values meet threshold.' }),
    ),
    level: Type.Optional(CheckStatusLevelSchema),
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
      max: Type.Number(),
      min: Type.Number(),
      type: Type.Literal('range'),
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
      every: Type.Optional(Type.String({ description: 'Check repetition interval.' })),
      offset: Type.Optional(
        Type.String({
          description: 'Duration to delay after the schedule, before executing check.',
        }),
      ),
      statusMessageTemplate: Type.Optional(
        Type.String({ description: 'The template used to generate and write a status message.' }),
      ),
      tags: Type.Optional(
        Type.Array(
          Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
          { description: 'List of tags to write to each status.' },
        ),
      ),
      thresholds: Type.Optional(Type.Array(ThresholdSchema)),
      type: Type.Literal('threshold'),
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

export const CheckSchema = CheckDiscriminatorSchema

export type Check = Static<typeof CheckSchema>

export const CheckViewPropertiesSchema = Type.Object(
  {
    check: Type.Optional(CheckSchema),
    checkID: Type.String(),
    colors: Type.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    type: Type.Literal('check'),
  },
  { ref: 'CheckViewProperties' },
)

export type CheckViewProperties = Static<typeof CheckViewPropertiesSchema>

export const ScatterViewPropertiesSchema = Type.Object(
  {
    colors: Type.Array(Type.String(), {
      description: 'Colors define color encoding of data into a visualization',
    }),
    fillColumns: Type.Array(Type.String()),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    generateYAxisTicks: Type.Optional(Type.Array(Type.String())),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
    note: Type.String(),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    symbolColumns: Type.Array(Type.String()),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('scatter'),
    xAxisLabel: Type.String(),
    xColumn: Type.String(),
    xDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    xPrefix: Type.String(),
    xSuffix: Type.String(),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    xTotalTicks: Type.Optional(Type.Integer()),
    yAxisLabel: Type.String(),
    yColumn: Type.String(),
    yDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    yPrefix: Type.String(),
    ySuffix: Type.String(),
    yTickStart: Type.Optional(Type.Number()),
    yTickStep: Type.Optional(Type.Number()),
    yTotalTicks: Type.Optional(Type.Integer()),
  },
  { ref: 'ScatterViewProperties' },
)

export type ScatterViewProperties = Static<typeof ScatterViewPropertiesSchema>

export const HeatmapViewPropertiesSchema = Type.Object(
  {
    binSize: Type.Number(),
    colors: Type.Array(Type.String(), {
      description: 'Colors define color encoding of data into a visualization',
    }),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    generateYAxisTicks: Type.Optional(Type.Array(Type.String())),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
    note: Type.String(),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('heatmap'),
    xAxisLabel: Type.String(),
    xColumn: Type.String(),
    xDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    xPrefix: Type.String(),
    xSuffix: Type.String(),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    xTotalTicks: Type.Optional(Type.Integer()),
    yAxisLabel: Type.String(),
    yColumn: Type.String(),
    yDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    yPrefix: Type.String(),
    ySuffix: Type.String(),
    yTickStart: Type.Optional(Type.Number()),
    yTickStep: Type.Optional(Type.Number()),
    yTotalTicks: Type.Optional(Type.Integer()),
  },
  { ref: 'HeatmapViewProperties' },
)

export type HeatmapViewProperties = Static<typeof HeatmapViewPropertiesSchema>

export const MosaicViewPropertiesSchema = Type.Object(
  {
    colors: Type.Array(Type.String(), {
      description: 'Colors define color encoding of data into a visualization',
    }),
    fillColumns: Type.Array(Type.String()),
    generateXAxisTicks: Type.Optional(Type.Array(Type.String())),
    hoverDimension: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('x'), Type.Literal('y'), Type.Literal('xy')]),
    ),
    legendColorizeRows: Type.Optional(Type.Boolean()),
    legendHide: Type.Optional(Type.Boolean()),
    legendOpacity: Type.Optional(Type.Number()),
    legendOrientationThreshold: Type.Optional(Type.Integer()),
    note: Type.String(),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    timeFormat: Type.Optional(Type.String()),
    type: Type.Literal('mosaic'),
    xAxisLabel: Type.String(),
    xColumn: Type.String(),
    xDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    xPrefix: Type.String(),
    xSuffix: Type.String(),
    xTickStart: Type.Optional(Type.Number()),
    xTickStep: Type.Optional(Type.Number()),
    xTotalTicks: Type.Optional(Type.Integer()),
    yAxisLabel: Type.String(),
    yDomain: Type.Array(Type.Number(), { maxItems: 2 }),
    yLabelColumnSeparator: Type.Optional(Type.String()),
    yLabelColumns: Type.Optional(Type.Array(Type.String())),
    yPrefix: Type.String(),
    ySeriesColumns: Type.Array(Type.String()),
    ySuffix: Type.String(),
  },
  { ref: 'MosaicViewProperties' },
)

export type MosaicViewProperties = Static<typeof MosaicViewPropertiesSchema>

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
      colorDimension: AxisSchema,
      colorField: Type.String({ description: 'Circle color field' }),
      colors: Type.Array(DashboardColorSchema, {
        description: 'Colors define color encoding of data into a visualization',
      }),
      interpolateColors: Type.Optional(
        Type.Boolean({ description: 'Interpolate circle color based on displayed value' }),
      ),
      radius: Type.Optional(Type.Integer({ description: 'Maximum radius size in pixels' })),
      radiusDimension: AxisSchema,
      radiusField: Type.String({ description: 'Radius field' }),
    }),
  ],
  { ref: 'GeoCircleViewLayer' },
)

export type GeoCircleViewLayer = Static<typeof GeoCircleViewLayerSchema>

export const GeoHeatMapViewLayerSchema = Type.Intersect(
  [
    GeoViewLayerPropertiesSchema,
    Type.Object({
      blur: Type.Integer({ description: 'Blur for heatmap points' }),
      colors: Type.Array(DashboardColorSchema, {
        description: 'Colors define color encoding of data into a visualization',
      }),
      intensityDimension: AxisSchema,
      intensityField: Type.String({ description: 'Intensity field' }),
      radius: Type.Integer({ description: 'Radius size in pixels' }),
    }),
  ],
  { ref: 'GeoHeatMapViewLayer' },
)

export type GeoHeatMapViewLayer = Static<typeof GeoHeatMapViewLayerSchema>

export const GeoPointMapViewLayerSchema = Type.Intersect(
  [
    GeoViewLayerPropertiesSchema,
    Type.Object({
      colorDimension: AxisSchema,
      colorField: Type.String({ description: 'Marker color field' }),
      colors: Type.Array(DashboardColorSchema, {
        description: 'Colors define color encoding of data into a visualization',
      }),
      isClustered: Type.Optional(Type.Boolean({ description: 'Cluster close markers together' })),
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
    allowPanAndZoom: Type.Optional(
      Type.Boolean({
        description: 'If true, map zoom and pan controls are enabled on the dashboard view',
        default: true,
      }),
    ),
    center: Type.Object(
      {
        lat: Type.Number({ description: 'Latitude of the center of the map' }),
        lon: Type.Number({ description: 'Longitude of the center of the map' }),
      },
      { description: 'Coordinates of the center of the map' },
    ),
    colors: Type.Optional(
      Type.Array(DashboardColorSchema, {
        description: 'Colors define color encoding of data into a visualization',
      }),
    ),
    detectCoordinateFields: Type.Optional(
      Type.Boolean({
        description:
          'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
        default: true,
      }),
    ),
    layers: Type.Array(GeoViewLayerSchema, {
      description: 'List of individual layers shown in the map',
    }),
    mapStyle: Type.Optional(
      Type.String({ description: 'Define map type - regular, satellite etc.' }),
    ),
    note: Type.String(),
    queries: Type.Array(DashboardQuerySchema),
    shape: Type.Literal('chronograf-v2'),
    showNoteWhenEmpty: Type.Boolean({ description: 'If true, will display note when empty' }),
    type: Type.Literal('geo'),
    zoom: Type.Number({
      minimum: 1,
      maximum: 28,
      description: 'Zoom level used for initial display of the map',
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

export const CellsSchema = Type.Array(CellSchema, { ref: 'Cells' })

export type Cells = Static<typeof CellsSchema>

export const CellsWithViewPropertiesSchema = Type.Array(CellWithViewPropertiesSchema, {
  ref: 'CellsWithViewProperties',
})

export type CellsWithViewProperties = Static<typeof CellsWithViewPropertiesSchema>

export const CheckPatchSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
  },
  { ref: 'CheckPatch' },
)

export type CheckPatch = Static<typeof CheckPatchSchema>

export const ChecksSchema = Type.Object(
  { checks: Type.Optional(Type.Array(CheckSchema)), links: Type.Optional(LinksSchema) },
  { ref: 'Checks' },
)

export type Checks = Static<typeof ChecksSchema>

export const ConstantVariablePropertiesSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('constant')),
    values: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ConstantVariableProperties' },
)

export type ConstantVariableProperties = Static<typeof ConstantVariablePropertiesSchema>

export const CreateCellSchema = Type.Object(
  {
    h: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    usingView: Type.Optional(Type.String({ description: 'Makes a copy of the provided view.' })),
    w: Type.Optional(Type.Integer()),
    x: Type.Optional(Type.Integer()),
    y: Type.Optional(Type.Integer()),
  },
  { ref: 'CreateCell' },
)

export type CreateCell = Static<typeof CreateCellSchema>

export const CreateDashboardRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The user-facing description of the dashboard.' }),
    ),
    name: Type.String({ description: 'The user-facing name of the dashboard.' }),
    orgID: Type.String({ description: 'The ID of the organization that owns the dashboard.' }),
  },
  { ref: 'CreateDashboardRequest' },
)

export type CreateDashboardRequest = Static<typeof CreateDashboardRequestSchema>

export const DBRPSchema = Type.Union([Type.Any(), Type.Any()], { ref: 'DBRP' })

export type DBRP = Static<typeof DBRPSchema>

export const DBRPUpdateSchema = Type.Object(
  {
    database: Type.Optional(Type.String({ description: 'InfluxDB v1 database' })),
    default: Type.Optional(Type.Boolean()),
    links: Type.Optional(LinksSchema),
    retention_policy: Type.Optional(Type.String({ description: 'InfluxDB v1 retention policy' })),
  },
  { ref: 'DBRPUpdate' },
)

export type DBRPUpdate = Static<typeof DBRPUpdateSchema>

export const DBRPsSchema = Type.Object(
  { content: Type.Optional(Type.Array(DBRPSchema)) },
  { ref: 'DBRPs' },
)

export type DBRPs = Static<typeof DBRPsSchema>

export const DashboardSchema = Type.Intersect(
  [
    CreateDashboardRequestSchema,
    Type.Object({
      cells: Type.Optional(CellsSchema),
      id: Type.Optional(Type.String({ readOnly: true })),
      labels: Type.Optional(LabelsSchema),
      links: Type.Optional(
        Type.Object(
          {
            cells: Type.Optional(LinkSchema),
            labels: Type.Optional(LinkSchema),
            members: Type.Optional(LinkSchema),
            org: Type.Optional(LinkSchema),
            owners: Type.Optional(LinkSchema),
            self: Type.Optional(LinkSchema),
          },
          {
            examples: [
              {
                cells: '/api/v2/dashboards/1/cells',
                labels: '/api/v2/dashboards/1/labels',
                members: '/api/v2/dashboards/1/members',
                org: '/api/v2/labels/1',
                owners: '/api/v2/dashboards/1/owners',
                self: '/api/v2/dashboards/1',
              },
            ],
          },
        ),
      ),
      meta: Type.Optional(
        Type.Object({
          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    }),
  ],
  { ref: 'Dashboard' },
)

export type Dashboard = Static<typeof DashboardSchema>

export const DashboardWithViewPropertiesSchema = Type.Intersect(
  [
    CreateDashboardRequestSchema,
    Type.Object({
      cells: Type.Optional(CellsWithViewPropertiesSchema),
      id: Type.Optional(Type.String({ readOnly: true })),
      labels: Type.Optional(LabelsSchema),
      links: Type.Optional(
        Type.Object(
          {
            cells: Type.Optional(LinkSchema),
            labels: Type.Optional(LinkSchema),
            members: Type.Optional(LinkSchema),
            org: Type.Optional(LinkSchema),
            owners: Type.Optional(LinkSchema),
            self: Type.Optional(LinkSchema),
          },
          {
            examples: [
              {
                cells: '/api/v2/dashboards/1/cells',
                labels: '/api/v2/dashboards/1/labels',
                members: '/api/v2/dashboards/1/members',
                org: '/api/v2/labels/1',
                owners: '/api/v2/dashboards/1/owners',
                self: '/api/v2/dashboards/1',
              },
            ],
          },
        ),
      ),
      meta: Type.Optional(
        Type.Object({
          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    }),
  ],
  { ref: 'DashboardWithViewProperties' },
)

export type DashboardWithViewProperties = Static<typeof DashboardWithViewPropertiesSchema>

export const DashboardsSchema = Type.Object(
  { dashboards: Type.Optional(Type.Array(DashboardSchema)), links: Type.Optional(LinksSchema) },
  { ref: 'Dashboards' },
)

export type Dashboards = Static<typeof DashboardsSchema>

export const DeletePredicateRequestSchema = Type.Object(
  {
    predicate: Type.Optional(
      Type.String({
        description: 'InfluxQL-like delete statement',
        examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
      }),
    ),
    start: Type.String({ format: 'date-time', description: 'RFC3339Nano' }),
    stop: Type.String({ format: 'date-time', description: 'RFC3339Nano' }),
  },
  { ref: 'DeletePredicateRequest', description: 'The delete predicate request.' },
)

export type DeletePredicateRequest = Static<typeof DeletePredicateRequestSchema>

export const DialectSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('group'), Type.Literal('datatype'), Type.Literal('default')]),
        {
          uniqueItems: true,
          description: 'https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns',
        },
      ),
    ),
    commentPrefix: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1,
        description: 'Character prefixed to comment strings',
        default: '#',
      }),
    ),
    dateTimeFormat: Type.Optional(
      Type.Union([Type.Literal('RFC3339'), Type.Literal('RFC3339Nano')], {
        description: 'Format of timestamps',
        default: 'RFC3339',
      }),
    ),
    delimiter: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1,
        description: 'Separator between cells; the default is ,',
        default: ',',
      }),
    ),
    header: Type.Optional(
      Type.Boolean({
        description: 'If true, the results will contain a header row',
        default: true,
      }),
    ),
  },
  {
    ref: 'Dialect',
    description:
      'Dialect are options to change the default CSV output format; https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions',
  },
)

export type Dialect = Static<typeof DialectSchema>

export const DocumentMetaSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String()),
    name: Type.String(),
    templateID: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    version: Type.String(),
  },
  { ref: 'DocumentMeta' },
)

export type DocumentMeta = Static<typeof DocumentMetaSchema>

export const DocumentSchema = Type.Object(
  {
    content: Type.Object({}),
    id: Type.String({ readOnly: true }),
    labels: Type.Optional(LabelsSchema),
    links: Type.Optional(
      Type.Object(
        { self: Type.Optional(LinkSchema) },
        { examples: [{ self: '/api/v2/documents/templates/1' }], readOnly: true },
      ),
    ),
    meta: DocumentMetaSchema,
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentCreateSchema = Type.Object(
  {
    content: Type.Object({}),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of label IDs to be added as labels to the document.',
      }),
    ),
    meta: DocumentMetaSchema,
    org: Type.Optional(
      Type.String({ description: 'The organization Name. Specify either `orgID` or `org`.' }),
    ),
    orgID: Type.Optional(
      Type.String({ description: 'The organization Name. Specify either `orgID` or `org`.' }),
    ),
  },
  { ref: 'DocumentCreate' },
)

export type DocumentCreate = Static<typeof DocumentCreateSchema>

export const DocumentListEntrySchema = Type.Object(
  {
    id: Type.String({ readOnly: true }),
    labels: Type.Optional(LabelsSchema),
    links: Type.Optional(
      Type.Object(
        { self: Type.Optional(LinkSchema) },
        { examples: [{ self: '/api/v2/documents/templates/1' }], readOnly: true },
      ),
    ),
    meta: DocumentMetaSchema,
  },
  { ref: 'DocumentListEntry' },
)

export type DocumentListEntry = Static<typeof DocumentListEntrySchema>

export const DocumentUpdateSchema = Type.Object(
  { content: Type.Optional(Type.Object({})), meta: Type.Optional(DocumentMetaSchema) },
  { ref: 'DocumentUpdate' },
)

export type DocumentUpdate = Static<typeof DocumentUpdateSchema>

export const DocumentsSchema = Type.Object(
  { documents: Type.Optional(Type.Array(DocumentListEntrySchema)) },
  { ref: 'Documents' },
)

export type Documents = Static<typeof DocumentsSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('internal error'),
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
    err: Type.Optional(
      Type.String({
        description:
          'err is a stack of errors that occurred during processing of the request. Useful for debugging.',
        readOnly: true,
      }),
    ),
    message: Type.String({ description: 'message is a human-readable message.', readOnly: true }),
    op: Type.Optional(
      Type.String({
        description: 'op describes the logical code operation during error. Useful for debugging.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const FieldSchema = Type.Cyclic(
  {
    FieldSchema: Type.Object({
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
      value: Type.Optional(
        Type.String({
          description:
            'value is the value of the field.  Meaning of the value is implied by the `type` key',
        }),
      ),
    }),
  },
  'FieldSchema',
  { ref: 'Field' },
)

export type Field = Static<typeof FieldSchema>

export const FlagsSchema = Type.Any({ ref: 'Flags' })

export type Flags = Static<typeof FlagsSchema>

export const FluxResponseSchema = Type.Object(
  { flux: Type.Optional(Type.String()) },
  { ref: 'FluxResponse', description: 'Rendered flux that backs the check or notification.' },
)

export type FluxResponse = Static<typeof FluxResponseSchema>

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
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(
      Type.String({ description: 'An optional description of the notification endpoint.' }),
    ),
    id: Type.Optional(Type.String()),
    labels: Type.Optional(LabelsSchema),
    links: Type.Optional(
      Type.Object(
        {
          labels: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
          self: Type.Optional(LinkSchema),
        },
        {
          examples: [
            {
              labels: '/api/v2/notificationEndpoints/1/labels',
              members: '/api/v2/notificationEndpoints/1/members',
              owners: '/api/v2/notificationEndpoints/1/owners',
              self: '/api/v2/notificationEndpoints/1',
            },
          ],
          readOnly: true,
        },
      ),
    ),
    name: Type.String(),
    orgID: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: 'The status of the endpoint.',
        default: 'active',
      }),
    ),
    type: NotificationEndpointTypeSchema,
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    userID: Type.Optional(Type.String()),
  },
  { ref: 'NotificationEndpointBase' },
)

export type NotificationEndpointBase = Static<typeof NotificationEndpointBaseSchema>

export const HTTPNotificationEndpointSchema = Type.Intersect(
  [
    NotificationEndpointBaseSchema,
    Type.Object({
      authMethod: Type.Union([Type.Literal('none'), Type.Literal('basic'), Type.Literal('bearer')]),
      contentTemplate: Type.Optional(Type.String()),
      headers: Type.Optional(
        Type.Record(Type.String(), Type.String(), { description: 'Customized headers.' }),
      ),
      method: Type.Union([Type.Literal('POST'), Type.Literal('GET'), Type.Literal('PUT')]),
      password: Type.Optional(Type.String()),
      token: Type.Optional(Type.String()),
      url: Type.String(),
      username: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'HTTPNotificationEndpoint' },
)

export type HTTPNotificationEndpoint = Static<typeof HTTPNotificationEndpointSchema>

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

export const StatusRuleSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    currentLevel: Type.Optional(RuleStatusLevelSchema),
    period: Type.Optional(Type.String()),
    previousLevel: Type.Optional(RuleStatusLevelSchema),
  },
  { ref: 'StatusRule' },
)

export type StatusRule = Static<typeof StatusRuleSchema>

export const TagRuleSchema = Type.Object(
  {
    key: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('equal'),
        Type.Literal('notequal'),
        Type.Literal('equalregex'),
        Type.Literal('notequalregex'),
      ]),
    ),
    value: Type.Optional(Type.String()),
  },
  { ref: 'TagRule' },
)

export type TagRule = Static<typeof TagRuleSchema>

export const NotificationRuleBaseSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(
      Type.String({ description: 'An optional description of the notification rule.' }),
    ),
    endpointID: Type.String(),
    every: Type.Optional(Type.String({ description: 'The notification repetition interval.' })),
    id: Type.Optional(Type.String({ readOnly: true })),
    labels: Type.Optional(LabelsSchema),
    lastRunError: Type.Optional(Type.String({ readOnly: true })),
    lastRunStatus: Type.Optional(
      Type.Union([Type.Literal('failed'), Type.Literal('success'), Type.Literal('canceled')], {
        readOnly: true,
      }),
    ),
    latestCompleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of latest scheduled, completed run, RFC3339.',
        readOnly: true,
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limitEvery cannot be empty.",
      }),
    ),
    limitEvery: Type.Optional(
      Type.Integer({
        description:
          "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limit cannot be empty.",
      }),
    ),
    links: Type.Optional(
      Type.Object(
        {
          labels: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
          query: Type.Optional(LinkSchema),
          self: Type.Optional(LinkSchema),
        },
        {
          examples: [
            {
              labels: '/api/v2/notificationRules/1/labels',
              members: '/api/v2/notificationRules/1/members',
              owners: '/api/v2/notificationRules/1/owners',
              query: '/api/v2/notificationRules/1/query',
              self: '/api/v2/notificationRules/1',
            },
          ],
          readOnly: true,
        },
      ),
    ),
    name: Type.String({ description: 'Human-readable name describing the notification rule.' }),
    offset: Type.Optional(
      Type.String({ description: 'Duration to delay after the schedule, before executing check.' }),
    ),
    orgID: Type.String({
      description: 'The ID of the organization that owns this notification rule.',
    }),
    ownerID: Type.Optional(
      Type.String({
        description: 'The ID of creator used to create this notification rule.',
        readOnly: true,
      }),
    ),
    runbookLink: Type.Optional(Type.String()),
    sleepUntil: Type.Optional(Type.String()),
    status: TaskStatusTypeSchema,
    statusRules: Type.Array(StatusRuleSchema, {
      minItems: 1,
      description: 'List of status rules the notification rule attempts to match.',
    }),
    tagRules: Type.Optional(
      Type.Array(TagRuleSchema, {
        description: 'List of tag rules the notification rule attempts to match.',
      }),
    ),
    taskID: Type.Optional(
      Type.String({ description: 'The ID of the task associated with this notification rule.' }),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'NotificationRuleBase' },
)

export type NotificationRuleBase = Static<typeof NotificationRuleBaseSchema>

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

export const HealthCheckSchema = Type.Cyclic(
  {
    HealthCheckSchema: Type.Object({
      checks: Type.Optional(Type.Array(Type.Ref('HealthCheckSchema'))),
      commit: Type.Optional(Type.String()),
      message: Type.Optional(Type.String()),
      name: Type.String(),
      status: Type.Union([Type.Literal('pass'), Type.Literal('fail')]),
      version: Type.Optional(Type.String()),
    }),
  },
  'HealthCheckSchema',
  { ref: 'HealthCheck' },
)

export type HealthCheck = Static<typeof HealthCheckSchema>

export const InfluxQLQuerySchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({
        description:
          'Bucket is to be used instead of the database and retention policy specified in the InfluxQL query.',
      }),
    ),
    query: Type.String({ description: 'InfluxQL query execute.' }),
    type: Type.Optional(
      Type.Literal('influxql', { description: 'The type of query. Must be "influxql".' }),
    ),
  },
  { ref: 'InfluxQLQuery', description: 'Query influx using the InfluxQL language' },
)

export type InfluxQLQuery = Static<typeof InfluxQLQuerySchema>

export const IsOnboardingSchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Boolean({
        description:
          'True means that the influxdb instance has NOT had initial setup; false means that the database has been setup.',
      }),
    ),
  },
  { ref: 'IsOnboarding' },
)

export type IsOnboarding = Static<typeof IsOnboardingSchema>

export const LabelCreateRequestSchema = Type.Object(
  {
    name: Type.String(),
    orgID: Type.String(),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
        examples: [{ color: 'ffb3b3', description: 'this is a description' }],
      }),
    ),
  },
  { ref: 'LabelCreateRequest' },
)

export type LabelCreateRequest = Static<typeof LabelCreateRequestSchema>

export const LabelMappingSchema = Type.Object(
  { labelID: Type.Optional(Type.String()) },
  { ref: 'LabelMapping' },
)

export type LabelMapping = Static<typeof LabelMappingSchema>

export const LabelResponseSchema = Type.Object(
  { label: Type.Optional(LabelSchema), links: Type.Optional(LinksSchema) },
  { ref: 'LabelResponse' },
)

export type LabelResponse = Static<typeof LabelResponseSchema>

export const LabelUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
        examples: [{ color: 'ffb3b3', description: 'this is a description' }],
      }),
    ),
  },
  { ref: 'LabelUpdate' },
)

export type LabelUpdate = Static<typeof LabelUpdateSchema>

export const LabelsResponseSchema = Type.Object(
  { labels: Type.Optional(LabelsSchema), links: Type.Optional(LinksSchema) },
  { ref: 'LabelsResponse' },
)

export type LabelsResponse = Static<typeof LabelsResponseSchema>

export const LanguageRequestSchema = Type.Object(
  { query: Type.String({ description: 'Flux query script to be analyzed' }) },
  { ref: 'LanguageRequest', description: 'Flux query to be analyzed.' },
)

export type LanguageRequest = Static<typeof LanguageRequestSchema>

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
    err: Type.String({
      description:
        'Err is a stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    }),
    line: Type.Optional(
      Type.Integer({
        description: 'First line within sent body containing malformed data',
        readOnly: true,
      }),
    ),
    message: Type.String({ description: 'Message is a human-readable message.', readOnly: true }),
    op: Type.String({
      description: 'Op describes the logical code operation during error. Useful for debugging.',
      readOnly: true,
    }),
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
    maxLength: Type.Integer({
      description: 'Max length in bytes for a body of line-protocol.',
      readOnly: true,
    }),
    message: Type.String({ description: 'Message is a human-readable message.', readOnly: true }),
  },
  { ref: 'LineProtocolLengthError' },
)

export type LineProtocolLengthError = Static<typeof LineProtocolLengthErrorSchema>

export const LogEventSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'A description of the event that occurred.',
        examples: ['Halt and catch fire'],
        readOnly: true,
      }),
    ),
    runID: Type.Optional(
      Type.String({ description: 'the ID of the task that logged', readOnly: true }),
    ),
    time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time event occurred, RFC3339Nano.',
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

export const MapVariablePropertiesSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('map')),
    values: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'MapVariableProperties' },
)

export type MapVariableProperties = Static<typeof MapVariablePropertiesSchema>

export const SlackNotificationEndpointSchema = Type.Intersect(
  [
    NotificationEndpointBaseSchema,
    Type.Object({
      token: Type.Optional(
        Type.String({
          description: 'Specifies the API token string. Specify either `URL` or `Token`.',
        }),
      ),
      url: Type.Optional(
        Type.String({
          description: 'Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.',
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

export const TelegramNotificationEndpointSchema = Type.Intersect(
  [
    NotificationEndpointBaseSchema,
    Type.Object({
      channel: Type.String({
        description:
          'ID of the telegram channel, a chat_id in https://core.telegram.org/bots/api#sendmessage .',
      }),
      token: Type.String({
        description:
          'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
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

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type NotificationEndpoint = Static<typeof NotificationEndpointSchema>

export const NotificationEndpointUpdateSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
  },
  { ref: 'NotificationEndpointUpdate' },
)

export type NotificationEndpointUpdate = Static<typeof NotificationEndpointUpdateSchema>

export const NotificationEndpointsSchema = Type.Object(
  {
    links: Type.Optional(LinksSchema),
    notificationEndpoints: Type.Optional(Type.Array(NotificationEndpointSchema)),
  },
  { ref: 'NotificationEndpoints' },
)

export type NotificationEndpoints = Static<typeof NotificationEndpointsSchema>

export const SlackNotificationRuleBaseSchema = Type.Object(
  {
    channel: Type.Optional(Type.String()),
    messageTemplate: Type.String(),
    type: Type.Literal('slack'),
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
    bodyTemplate: Type.Optional(Type.String()),
    subjectTemplate: Type.String(),
    to: Type.String(),
    type: Type.Literal('smtp'),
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
  { messageTemplate: Type.String(), type: Type.Literal('pagerduty') },
  { ref: 'PagerDutyNotificationRuleBase' },
)

export type PagerDutyNotificationRuleBase = Static<typeof PagerDutyNotificationRuleBaseSchema>

export const PagerDutyNotificationRuleSchema = Type.Intersect(
  [NotificationRuleBaseSchema, PagerDutyNotificationRuleBaseSchema],
  { ref: 'PagerDutyNotificationRule' },
)

export type PagerDutyNotificationRule = Static<typeof PagerDutyNotificationRuleSchema>

export const TelegramNotificationRuleBaseSchema = Type.Object(
  {
    disableWebPagePreview: Type.Optional(
      Type.Boolean({
        description:
          'Disables preview of web links in the sent messages when "true". Defaults to "false" .',
      }),
    ),
    messageTemplate: Type.String({
      description: 'The message template as a flux interpolated string.',
    }),
    parseMode: Type.Optional(
      Type.Union([Type.Literal('MarkdownV2'), Type.Literal('HTML'), Type.Literal('Markdown')], {
        description:
          'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options . Defaults to "MarkdownV2" .',
      }),
    ),
    type: Type.Literal('telegram', {
      description: 'The discriminator between other types of notification rules is "telegram".',
    }),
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

export const NotificationRuleUpdateSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
  },
  { ref: 'NotificationRuleUpdate' },
)

export type NotificationRuleUpdate = Static<typeof NotificationRuleUpdateSchema>

export const NotificationRulesSchema = Type.Object(
  {
    links: Type.Optional(LinksSchema),
    notificationRules: Type.Optional(Type.Array(NotificationRuleSchema)),
  },
  { ref: 'NotificationRules' },
)

export type NotificationRules = Static<typeof NotificationRulesSchema>

export const OnboardingRequestSchema = Type.Object(
  {
    bucket: Type.String(),
    org: Type.String(),
    password: Type.Optional(Type.String()),
    retentionPeriodHrs: Type.Optional(
      Type.Integer({
        description:
          "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
        deprecated: true,
      }),
    ),
    retentionPeriodSeconds: Type.Optional(Type.Integer()),
    token: Type.Optional(
      Type.String({
        description:
          'Authentication token to set on the initial user. If not specified, the server will generate a token.\n',
      }),
    ),
    username: Type.String(),
  },
  { ref: 'OnboardingRequest' },
)

export type OnboardingRequest = Static<typeof OnboardingRequestSchema>

export const OrganizationSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ readOnly: true })),
    links: Type.Optional(
      Type.Object(
        {
          buckets: Type.Optional(LinkSchema),
          dashboards: Type.Optional(LinkSchema),
          labels: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
          secrets: Type.Optional(LinkSchema),
          self: Type.Optional(LinkSchema),
          tasks: Type.Optional(LinkSchema),
        },
        {
          examples: [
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
        },
      ),
    ),
    name: Type.String(),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: 'If inactive the organization is inactive.',
        default: 'active',
      }),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const UserResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    links: Type.Optional(
      Type.Object(
        { self: Type.Optional(Type.String({ format: 'uri' })) },
        { examples: [{ self: '/api/v2/users/1' }], readOnly: true },
      ),
    ),
    name: Type.String(),
    oauthID: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: 'If inactive the user is inactive.',
        default: 'active',
      }),
    ),
  },
  { ref: 'UserResponse' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const OnboardingResponseSchema = Type.Object(
  {
    auth: Type.Optional(AuthorizationSchema),
    bucket: Type.Optional(BucketSchema),
    org: Type.Optional(OrganizationSchema),
    user: Type.Optional(UserResponseSchema),
  },
  { ref: 'OnboardingResponse' },
)

export type OnboardingResponse = Static<typeof OnboardingResponseSchema>

export const OrganizationsSchema = Type.Object(
  { links: Type.Optional(LinksSchema), orgs: Type.Optional(Type.Array(OrganizationSchema)) },
  { ref: 'Organizations' },
)

export type Organizations = Static<typeof OrganizationsSchema>

export const PasswordResetBodySchema = Type.Object(
  { password: Type.String() },
  { ref: 'PasswordResetBody' },
)

export type PasswordResetBody = Static<typeof PasswordResetBodySchema>

export const PatchRetentionRuleSchema = Type.Object(
  {
    everySeconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
        examples: [86400],
      }),
    ),
    shardGroupDurationSeconds: Type.Optional(
      Type.Integer({ description: 'Shard duration measured in seconds.' }),
    ),
    type: Type.Optional(Type.Literal('expire', { default: 'expire' })),
  },
  { ref: 'PatchRetentionRule', description: 'Updates to a rule to expire or retain data.' },
)

export type PatchRetentionRule = Static<typeof PatchRetentionRuleSchema>

export const PatchRetentionRulesSchema = Type.Array(PatchRetentionRuleSchema, {
  ref: 'PatchRetentionRules',
  description: 'Updates to rules to expire or retain data. No rules means no updates.',
})

export type PatchRetentionRules = Static<typeof PatchRetentionRulesSchema>

export const PatchBucketRequestSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    retentionRules: Type.Optional(PatchRetentionRulesSchema),
  },
  { ref: 'PatchBucketRequest', description: 'Updates to an existing bucket resource.' },
)

export type PatchBucketRequest = Static<typeof PatchBucketRequestSchema>

export const PatchOrganizationRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'New description to set on the organization' }),
    ),
    name: Type.Optional(Type.String({ description: 'New name to set on the organization' })),
  },
  { ref: 'PatchOrganizationRequest' },
)

export type PatchOrganizationRequest = Static<typeof PatchOrganizationRequestSchema>

export const PostBucketRequestSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    name: Type.String(),
    orgID: Type.String(),
    retentionRules: RetentionRulesSchema,
    rp: Type.Optional(Type.String()),
    schemaType: Type.Optional(Type.Intersect([SchemaTypeSchema], { default: 'implicit' })),
  },
  { ref: 'PostBucketRequest' },
)

export type PostBucketRequest = Static<typeof PostBucketRequestSchema>

export const PostCheckSchema = CheckDiscriminatorSchema

export type PostCheck = Static<typeof PostCheckSchema>

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type PostNotificationEndpoint = Static<typeof PostNotificationEndpointSchema>

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type PostNotificationRule = Static<typeof PostNotificationRuleSchema>

export const PostOrganizationRequestSchema = Type.Object(
  { description: Type.Optional(Type.String()), name: Type.String() },
  { ref: 'PostOrganizationRequest' },
)

export type PostOrganizationRequest = Static<typeof PostOrganizationRequestSchema>

export const QuerySchema = Type.Object(
  {
    dialect: Type.Optional(DialectSchema),
    extern: Type.Optional(FileSchema),
    now: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Specifies the time that should be reported as "now" in the query. Default is the server\'s now time.',
      }),
    ),
    params: Type.Optional(
      Type.Any({
        description:
          'Enumeration of key/value pairs that respresent parameters to be injected into query (can only specify either this field or extern and not both)\n',
      }),
    ),
    query: Type.String({ description: 'Query script to execute.' }),
    type: Type.Optional(
      Type.Literal('flux', { description: 'The type of query. Must be "flux".' }),
    ),
  },
  { ref: 'Query', description: 'Query influx using the Flux language' },
)

export type Query = Static<typeof QuerySchema>

export const QueryVariablePropertiesSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('query')),
    values: Type.Optional(
      Type.Object({ language: Type.Optional(Type.String()), query: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'QueryVariableProperties' },
)

export type QueryVariableProperties = Static<typeof QueryVariablePropertiesSchema>

export const ReadySchema = Type.Object(
  {
    started: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-03-13T10:09:33.891196-04:00'] }),
    ),
    status: Type.Optional(Type.Literal('ready')),
    up: Type.Optional(Type.String({ examples: ['14m45.911966424s'] })),
  },
  { ref: 'Ready' },
)

export type Ready = Static<typeof ReadySchema>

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

export const RoutesSchema = Type.Object(
  {
    authorizations: Type.Optional(Type.String({ format: 'uri' })),
    buckets: Type.Optional(Type.String({ format: 'uri' })),
    dashboards: Type.Optional(Type.String({ format: 'uri' })),
    external: Type.Optional(
      Type.Object({ statusFeed: Type.Optional(Type.String({ format: 'uri' })) }),
    ),
    flags: Type.Optional(Type.String({ format: 'uri' })),
    me: Type.Optional(Type.String({ format: 'uri' })),
    orgs: Type.Optional(Type.String({ format: 'uri' })),
    query: Type.Optional(
      Type.Object({
        analyze: Type.Optional(Type.String({ format: 'uri' })),
        ast: Type.Optional(Type.String({ format: 'uri' })),
        self: Type.Optional(Type.String({ format: 'uri' })),
        suggestions: Type.Optional(Type.String({ format: 'uri' })),
      }),
    ),
    setup: Type.Optional(Type.String({ format: 'uri' })),
    signin: Type.Optional(Type.String({ format: 'uri' })),
    signout: Type.Optional(Type.String({ format: 'uri' })),
    sources: Type.Optional(Type.String({ format: 'uri' })),
    system: Type.Optional(
      Type.Object({
        debug: Type.Optional(Type.String({ format: 'uri' })),
        health: Type.Optional(Type.String({ format: 'uri' })),
        metrics: Type.Optional(Type.String({ format: 'uri' })),
      }),
    ),
    tasks: Type.Optional(Type.String({ format: 'uri' })),
    telegrafs: Type.Optional(Type.String({ format: 'uri' })),
    users: Type.Optional(Type.String({ format: 'uri' })),
    variables: Type.Optional(Type.String({ format: 'uri' })),
    write: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'Routes' },
)

export type Routes = Static<typeof RoutesSchema>

export const RunSchema = Type.Object(
  {
    finishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time run finished executing, RFC3339Nano.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ readOnly: true })),
    links: Type.Optional(
      Type.Object(
        {
          retry: Type.Optional(Type.String({ format: 'uri' })),
          self: Type.Optional(Type.String({ format: 'uri' })),
          task: Type.Optional(Type.String({ format: 'uri' })),
        },
        {
          examples: [
            {
              retry: '/api/v2/tasks/1/runs/1/retry',
              self: '/api/v2/tasks/1/runs/1',
              task: '/api/v2/tasks/1',
            },
          ],
          readOnly: true,
        },
      ),
    ),
    log: Type.Optional(
      Type.Array(LogEventSchema, {
        description: 'An array of logs associated with the run.',
        readOnly: true,
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time run was manually requested, RFC3339Nano.',
        readOnly: true,
      }),
    ),
    scheduledFor: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time used for run\'s "now" option, RFC3339.',
      }),
    ),
    startedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time run started executing, RFC3339Nano.',
        readOnly: true,
      }),
    ),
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
    taskID: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Run' },
)

export type Run = Static<typeof RunSchema>

export const RunManuallySchema = Type.Object(
  {
    scheduledFor: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RunManually' },
)

export type RunManually = Static<typeof RunManuallySchema>

export const RunsSchema = Type.Object(
  { links: Type.Optional(LinksSchema), runs: Type.Optional(Type.Array(RunSchema)) },
  { ref: 'Runs' },
)

export type Runs = Static<typeof RunsSchema>

export const ScraperTargetRequestSchema = Type.Object(
  {
    allowInsecure: Type.Optional(
      Type.Boolean({ description: 'Skip TLS verification on endpoint.', default: false }),
    ),
    bucketID: Type.Optional(Type.String({ description: 'The ID of the bucket to write to.' })),
    name: Type.Optional(Type.String({ description: 'The name of the scraper target.' })),
    orgID: Type.Optional(Type.String({ description: 'The organization ID.' })),
    type: Type.Optional(
      Type.Literal('prometheus', { description: 'The type of the metrics to be parsed.' }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL of the metrics endpoint.',
        examples: ['http://localhost:9090/metrics'],
      }),
    ),
  },
  { ref: 'ScraperTargetRequest' },
)

export type ScraperTargetRequest = Static<typeof ScraperTargetRequestSchema>

export const ScraperTargetResponseSchema = Type.Intersect(
  [
    ScraperTargetRequestSchema,
    Type.Object({
      bucket: Type.Optional(Type.String({ description: 'The bucket name.' })),
      id: Type.Optional(Type.String({ readOnly: true })),
      links: Type.Optional(
        Type.Object(
          {
            bucket: Type.Optional(LinkSchema),
            members: Type.Optional(LinkSchema),
            organization: Type.Optional(LinkSchema),
            owners: Type.Optional(LinkSchema),
            self: Type.Optional(LinkSchema),
          },
          {
            examples: [
              {
                bucket: '/api/v2/buckets/1',
                members: '/api/v2/scrapers/1/members',
                organization: '/api/v2/orgs/1',
                owners: '/api/v2/scrapers/1/owners',
                self: '/api/v2/scrapers/1',
              },
            ],
            readOnly: true,
          },
        ),
      ),
      org: Type.Optional(Type.String({ description: 'The name of the organization.' })),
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
          { org: Type.Optional(Type.String()), self: Type.Optional(Type.String()) },
          { readOnly: true },
        ),
      ),
    }),
  ],
  { ref: 'SecretKeysResponse' },
)

export type SecretKeysResponse = Static<typeof SecretKeysResponseSchema>

export const SecretsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'Secrets',
  examples: [{ apikey: 'abc123xyz' }],
})

export type Secrets = Static<typeof SecretsSchema>

export const SourceSchema = Type.Object(
  {
    default: Type.Optional(Type.Boolean()),
    defaultRP: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    insecureSkipVerify: Type.Optional(Type.Boolean()),
    languages: Type.Optional(
      Type.Array(Type.Union([Type.Literal('flux'), Type.Literal('influxql')]), { readOnly: true }),
    ),
    links: Type.Optional(
      Type.Object({
        buckets: Type.Optional(Type.String()),
        health: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
        self: Type.Optional(Type.String()),
      }),
    ),
    metaUrl: Type.Optional(Type.String({ format: 'uri' })),
    name: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    sharedSecret: Type.Optional(Type.String()),
    telegraf: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    type: Type.Optional(Type.Union([Type.Literal('v1'), Type.Literal('v2'), Type.Literal('self')])),
    url: Type.Optional(Type.String({ format: 'uri' })),
    username: Type.Optional(Type.String()),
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

export const StackSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    events: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(Type.String()),
          eventType: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          resources: Type.Optional(
            Type.Array(
              Type.Object({
                apiVersion: Type.Optional(Type.String()),
                associations: Type.Optional(
                  Type.Array(
                    Type.Object({
                      kind: Type.Optional(TemplateKindSchema),
                      metaName: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                kind: Type.Optional(TemplateKindSchema),
                links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
                resourceID: Type.Optional(Type.String()),
                templateMetaName: Type.Optional(Type.String()),
              }),
            ),
          ),
          sources: Type.Optional(Type.Array(Type.String())),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          urls: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    id: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
  },
  { ref: 'Stack' },
)

export type Stack = Static<typeof StackSchema>

export const TaskSchema = Type.Object(
  {
    authorizationID: Type.Optional(
      Type.String({
        description:
          'The ID of the authorization used when this task communicates with the query engine.',
      }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    cron: Type.Optional(
      Type.String({
        description: "A task repetition schedule in the form '* * * * * *'; parsed from Flux.",
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'An optional description of the task.' }),
    ),
    every: Type.Optional(
      Type.String({ description: 'A simple task repetition schedule; parsed from Flux.' }),
    ),
    flux: Type.String({ description: 'The Flux script to run for this task.' }),
    id: Type.String({ readOnly: true }),
    labels: Type.Optional(LabelsSchema),
    lastRunError: Type.Optional(Type.String({ readOnly: true })),
    lastRunStatus: Type.Optional(
      Type.Union([Type.Literal('failed'), Type.Literal('success'), Type.Literal('canceled')], {
        readOnly: true,
      }),
    ),
    latestCompleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of latest scheduled, completed run, RFC3339.',
        readOnly: true,
      }),
    ),
    links: Type.Optional(
      Type.Object(
        {
          labels: Type.Optional(LinkSchema),
          logs: Type.Optional(LinkSchema),
          members: Type.Optional(LinkSchema),
          owners: Type.Optional(LinkSchema),
          runs: Type.Optional(LinkSchema),
          self: Type.Optional(LinkSchema),
        },
        {
          examples: [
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
        },
      ),
    ),
    name: Type.String({ description: 'The name of the task.' }),
    offset: Type.Optional(
      Type.String({
        description:
          'Duration to delay after the schedule, before executing the task; parsed from flux, if set to zero it will remove this option and use 0 as the default.',
      }),
    ),
    org: Type.Optional(
      Type.String({ description: 'The name of the organization that owns this Task.' }),
    ),
    orgID: Type.String({ description: 'The ID of the organization that owns this Task.' }),
    status: Type.Optional(TaskStatusTypeSchema),
    type: Type.Optional(
      Type.String({
        description: 'The type of task, this can be used for filtering tasks on list actions.',
      }),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'Task' },
)

export type Task = Static<typeof TaskSchema>

export const TaskCreateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'An optional description of the task.' }),
    ),
    flux: Type.String({ description: 'The Flux script to run for this task.' }),
    org: Type.Optional(
      Type.String({ description: 'The name of the organization that owns this Task.' }),
    ),
    orgID: Type.Optional(
      Type.String({ description: 'The ID of the organization that owns this Task.' }),
    ),
    status: Type.Optional(TaskStatusTypeSchema),
  },
  { ref: 'TaskCreateRequest' },
)

export type TaskCreateRequest = Static<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = Type.Object(
  {
    cron: Type.Optional(
      Type.String({ description: "Override the 'cron' option in the flux script." }),
    ),
    description: Type.Optional(
      Type.String({ description: 'An optional description of the task.' }),
    ),
    every: Type.Optional(
      Type.String({ description: "Override the 'every' option in the flux script." }),
    ),
    flux: Type.Optional(Type.String({ description: 'The Flux script to run for this task.' })),
    name: Type.Optional(
      Type.String({ description: "Override the 'name' option in the flux script." }),
    ),
    offset: Type.Optional(
      Type.String({ description: "Override the 'offset' option in the flux script." }),
    ),
    status: Type.Optional(TaskStatusTypeSchema),
  },
  { ref: 'TaskUpdateRequest' },
)

export type TaskUpdateRequest = Static<typeof TaskUpdateRequestSchema>

export const TasksSchema = Type.Object(
  { links: Type.Optional(LinksSchema), tasks: Type.Optional(Type.Array(TaskSchema)) },
  { ref: 'Tasks' },
)

export type Tasks = Static<typeof TasksSchema>

export const TelegrafRequestSchema = Type.Object(
  {
    config: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Object({ buckets: Type.Optional(Type.Array(Type.String())) })),
    name: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
  },
  { ref: 'TelegrafRequest' },
)

export type TelegrafRequest = Static<typeof TelegrafRequestSchema>

export const TelegrafSchema = Type.Intersect(
  [
    TelegrafRequestSchema,
    Type.Object({
      id: Type.Optional(Type.String({ readOnly: true })),
      labels: Type.Optional(LabelsSchema),
      links: Type.Optional(
        Type.Object(
          {
            labels: Type.Optional(LinkSchema),
            members: Type.Optional(LinkSchema),
            owners: Type.Optional(LinkSchema),
            self: Type.Optional(LinkSchema),
          },
          {
            examples: [
              {
                lables: '/api/v2/telegrafs/1/labels',
                members: '/api/v2/telegrafs/1/members',
                owners: '/api/v2/telegrafs/1/owners',
                self: '/api/v2/telegrafs/1',
              },
            ],
            readOnly: true,
          },
        ),
      ),
    }),
  ],
  { ref: 'Telegraf' },
)

export type Telegraf = Static<typeof TelegrafSchema>

export const TelegrafPluginSchema = Type.Object(
  {
    config: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'TelegrafPlugin' },
)

export type TelegrafPlugin = Static<typeof TelegrafPluginSchema>

export const TelegrafPluginsSchema = Type.Object(
  {
    os: Type.Optional(Type.String()),
    plugins: Type.Optional(Type.Array(TelegrafPluginSchema)),
    version: Type.Optional(Type.String()),
  },
  { ref: 'TelegrafPlugins' },
)

export type TelegrafPlugins = Static<typeof TelegrafPluginsSchema>

export const TelegrafsSchema = Type.Object(
  { configurations: Type.Optional(Type.Array(TelegrafSchema)) },
  { ref: 'Telegrafs' },
)

export type Telegrafs = Static<typeof TelegrafsSchema>

export const TemplateSchema = Type.Array(
  Type.Object({
    apiVersion: Type.Optional(Type.String()),
    kind: Type.Optional(TemplateKindSchema),
    meta: Type.Optional(Type.Object({ name: Type.Optional(Type.String()) })),
    spec: Type.Optional(Type.Object({})),
  }),
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateApplySchema = Type.Object(
  {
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
      ),
    ),
    dryRun: Type.Optional(Type.Boolean()),
    envRefs: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([Type.String(), Type.Integer(), Type.Number(), Type.Boolean()]),
      ),
    ),
    orgID: Type.Optional(Type.String()),
    remotes: Type.Optional(
      Type.Array(Type.Object({ contentType: Type.Optional(Type.String()), url: Type.String() })),
    ),
    secrets: Type.Optional(Type.Record(Type.String(), Type.String())),
    stackID: Type.Optional(Type.String()),
    template: Type.Optional(
      Type.Object({
        contentType: Type.Optional(Type.String()),
        contents: Type.Optional(TemplateSchema),
        sources: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    templates: Type.Optional(
      Type.Array(
        Type.Object({
          contentType: Type.Optional(Type.String()),
          contents: Type.Optional(TemplateSchema),
          sources: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
  },
  { ref: 'TemplateApply' },
)

export type TemplateApply = Static<typeof TemplateApplySchema>

export const TemplateChartSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer()),
    properties: Type.Optional(ViewPropertiesSchema),
    width: Type.Optional(Type.Integer()),
    xPos: Type.Optional(Type.Integer()),
    yPos: Type.Optional(Type.Integer()),
  },
  { ref: 'TemplateChart' },
)

export type TemplateChart = Static<typeof TemplateChartSchema>

export const TemplateEnvReferencesSchema = Type.Array(
  Type.Object({
    defaultValue: Type.Optional(
      Type.Union([
        Type.Union([Type.String(), Type.Integer(), Type.Number(), Type.Boolean()], {
          description:
            'Default value that will be provided for the reference when no value is provided',
        }),
        Type.Null(),
      ]),
    ),
    envRefKey: Type.String({
      description:
        'Key identified as environment reference and is the key identified in the template',
    }),
    resourceField: Type.String({ description: 'Field the environment reference corresponds too' }),
    value: Type.Optional(
      Type.Union([
        Type.Union([Type.String(), Type.Integer(), Type.Number(), Type.Boolean()], {
          description: 'Value provided to fulfill reference',
        }),
        Type.Null(),
      ]),
    ),
  }),
  { ref: 'TemplateEnvReferences' },
)

export type TemplateEnvReferences = Static<typeof TemplateEnvReferencesSchema>

export const TemplateExportByIDSchema = Type.Object(
  {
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
    stackID: Type.Optional(Type.String()),
  },
  { ref: 'TemplateExportByID' },
)

export type TemplateExportByID = Static<typeof TemplateExportByIDSchema>

export const TemplateExportByNameSchema = Type.Object(
  {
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
    resources: Type.Optional(Type.Object({ kind: TemplateKindSchema, name: Type.String() })),
    stackID: Type.Optional(Type.String()),
  },
  { ref: 'TemplateExportByName' },
)

export type TemplateExportByName = Static<typeof TemplateExportByNameSchema>

export const VariablePropertiesSchema = Type.Union(
  [QueryVariablePropertiesSchema, ConstantVariablePropertiesSchema, MapVariablePropertiesSchema],
  { ref: 'VariableProperties' },
)

export type VariableProperties = Static<typeof VariablePropertiesSchema>

export const TemplateSummaryLabelSchema = Type.Object(
  {
    envReferences: Type.Optional(TemplateEnvReferencesSchema),
    id: Type.Optional(Type.String()),
    kind: Type.Optional(TemplateKindSchema),
    name: Type.Optional(Type.String()),
    orgID: Type.Optional(Type.String()),
    properties: Type.Optional(
      Type.Object({
        color: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
      }),
    ),
    templateMetaName: Type.Optional(Type.String()),
  },
  { ref: 'TemplateSummaryLabel' },
)

export type TemplateSummaryLabel = Static<typeof TemplateSummaryLabelSchema>

export const TemplateSummarySchema = Type.Object(
  {
    diff: Type.Optional(
      Type.Object({
        buckets: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              new: Type.Optional(
                Type.Object({
                  description: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                  retentionRules: Type.Optional(RetentionRulesSchema),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  description: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                  retentionRules: Type.Optional(RetentionRulesSchema),
                }),
              ),
              stateStatus: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        checks: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              new: Type.Optional(CheckDiscriminatorSchema),
              old: Type.Optional(CheckDiscriminatorSchema),
              stateStatus: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        dashboards: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              new: Type.Optional(
                Type.Object({
                  charts: Type.Optional(Type.Array(TemplateChartSchema)),
                  description: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  charts: Type.Optional(Type.Array(TemplateChartSchema)),
                  description: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                }),
              ),
              stateStatus: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        labelMappings: Type.Optional(
          Type.Array(
            Type.Object({
              labelID: Type.Optional(Type.String()),
              labelName: Type.Optional(Type.String()),
              labelTemplateMetaName: Type.Optional(Type.String()),
              resourceID: Type.Optional(Type.String()),
              resourceName: Type.Optional(Type.String()),
              resourceTemplateMetaName: Type.Optional(Type.String()),
              resourceType: Type.Optional(Type.String()),
              status: Type.Optional(Type.String()),
            }),
          ),
        ),
        labels: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              new: Type.Optional(
                Type.Object({
                  color: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  color: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                }),
              ),
              stateStatus: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        notificationEndpoints: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              new: Type.Optional(NotificationEndpointDiscriminatorSchema),
              old: Type.Optional(NotificationEndpointDiscriminatorSchema),
              stateStatus: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        notificationRules: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              new: Type.Optional(
                Type.Object({
                  description: Type.Optional(Type.String()),
                  endpointID: Type.Optional(Type.String()),
                  endpointName: Type.Optional(Type.String()),
                  endpointType: Type.Optional(Type.String()),
                  every: Type.Optional(Type.String()),
                  messageTemplate: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                  offset: Type.Optional(Type.String()),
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
                        operator: Type.Optional(Type.String()),
                        value: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  description: Type.Optional(Type.String()),
                  endpointID: Type.Optional(Type.String()),
                  endpointName: Type.Optional(Type.String()),
                  endpointType: Type.Optional(Type.String()),
                  every: Type.Optional(Type.String()),
                  messageTemplate: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                  offset: Type.Optional(Type.String()),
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
                        operator: Type.Optional(Type.String()),
                        value: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                }),
              ),
              stateStatus: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        tasks: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              new: Type.Optional(
                Type.Object({
                  cron: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  every: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                  offset: Type.Optional(Type.String()),
                  query: Type.Optional(Type.String()),
                  status: Type.Optional(Type.String()),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  cron: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  every: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                  offset: Type.Optional(Type.String()),
                  query: Type.Optional(Type.String()),
                  status: Type.Optional(Type.String()),
                }),
              ),
              stateStatus: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        telegrafConfigs: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              new: Type.Optional(TelegrafRequestSchema),
              old: Type.Optional(TelegrafRequestSchema),
              stateStatus: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        variables: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              new: Type.Optional(
                Type.Object({
                  args: Type.Optional(VariablePropertiesSchema),
                  description: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                }),
              ),
              old: Type.Optional(
                Type.Object({
                  args: Type.Optional(VariablePropertiesSchema),
                  description: Type.Optional(Type.String()),
                  name: Type.Optional(Type.String()),
                }),
              ),
              stateStatus: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
      }),
    ),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          indexes: Type.Optional(Type.Array(Type.Integer())),
          kind: Type.Optional(TemplateKindSchema),
          reason: Type.Optional(Type.String()),
        }),
      ),
    ),
    sources: Type.Optional(Type.Array(Type.String())),
    stackID: Type.Optional(Type.String()),
    summary: Type.Optional(
      Type.Object({
        buckets: Type.Optional(
          Type.Array(
            Type.Object({
              description: Type.Optional(Type.String()),
              envReferences: Type.Optional(TemplateEnvReferencesSchema),
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
              name: Type.Optional(Type.String()),
              orgID: Type.Optional(Type.String()),
              retentionPeriod: Type.Optional(Type.Integer()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        checks: Type.Optional(
          Type.Array(
            Type.Intersect([
              CheckDiscriminatorSchema,
              Type.Object({
                envReferences: Type.Optional(TemplateEnvReferencesSchema),
                kind: Type.Optional(TemplateKindSchema),
                labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
                templateMetaName: Type.Optional(Type.String()),
              }),
            ]),
          ),
        ),
        dashboards: Type.Optional(
          Type.Array(
            Type.Object({
              charts: Type.Optional(Type.Array(TemplateChartSchema)),
              description: Type.Optional(Type.String()),
              envReferences: Type.Optional(TemplateEnvReferencesSchema),
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
              name: Type.Optional(Type.String()),
              orgID: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        labelMappings: Type.Optional(
          Type.Array(
            Type.Object({
              labelID: Type.Optional(Type.String()),
              labelName: Type.Optional(Type.String()),
              labelTemplateMetaName: Type.Optional(Type.String()),
              resourceID: Type.Optional(Type.String()),
              resourceName: Type.Optional(Type.String()),
              resourceTemplateMetaName: Type.Optional(Type.String()),
              resourceType: Type.Optional(Type.String()),
              status: Type.Optional(Type.String()),
            }),
          ),
        ),
        labels: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
        missingEnvRefs: Type.Optional(Type.Array(Type.String())),
        missingSecrets: Type.Optional(Type.Array(Type.String())),
        notificationEndpoints: Type.Optional(
          Type.Array(
            Type.Intersect([
              NotificationEndpointDiscriminatorSchema,
              Type.Object({
                envReferences: Type.Optional(TemplateEnvReferencesSchema),
                kind: Type.Optional(TemplateKindSchema),
                labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
                templateMetaName: Type.Optional(Type.String()),
              }),
            ]),
          ),
        ),
        notificationRules: Type.Optional(
          Type.Array(
            Type.Object({
              description: Type.Optional(Type.String()),
              endpointID: Type.Optional(Type.String()),
              endpointTemplateMetaName: Type.Optional(Type.String()),
              endpointType: Type.Optional(Type.String()),
              envReferences: Type.Optional(TemplateEnvReferencesSchema),
              every: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
              messageTemplate: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              offset: Type.Optional(Type.String()),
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
                    operator: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                  }),
                ),
              ),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        tasks: Type.Optional(
          Type.Array(
            Type.Object({
              cron: Type.Optional(Type.String()),
              description: Type.Optional(Type.String()),
              envReferences: Type.Optional(TemplateEnvReferencesSchema),
              every: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              name: Type.Optional(Type.String()),
              offset: Type.Optional(Type.String()),
              query: Type.Optional(Type.String()),
              status: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        telegrafConfigs: Type.Optional(
          Type.Array(
            Type.Intersect([
              TelegrafRequestSchema,
              Type.Object({
                envReferences: Type.Optional(TemplateEnvReferencesSchema),
                kind: Type.Optional(TemplateKindSchema),
                labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
                templateMetaName: Type.Optional(Type.String()),
              }),
            ]),
          ),
        ),
        variables: Type.Optional(
          Type.Array(
            Type.Object({
              arguments: Type.Optional(VariablePropertiesSchema),
              description: Type.Optional(Type.String()),
              envReferences: Type.Optional(TemplateEnvReferencesSchema),
              id: Type.Optional(Type.String()),
              kind: Type.Optional(TemplateKindSchema),
              labelAssociations: Type.Optional(Type.Array(TemplateSummaryLabelSchema)),
              name: Type.Optional(Type.String()),
              orgID: Type.Optional(Type.String()),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'TemplateSummary' },
)

export type TemplateSummary = Static<typeof TemplateSummarySchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.String(),
    oauthID: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: 'If inactive the user is inactive.',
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

export const VariableSchema = Type.Object(
  {
    arguments: VariablePropertiesSchema,
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ readOnly: true })),
    labels: Type.Optional(LabelsSchema),
    links: Type.Optional(
      Type.Object(
        {
          labels: Type.Optional(Type.String({ format: 'uri' })),
          org: Type.Optional(Type.String({ format: 'uri' })),
          self: Type.Optional(Type.String({ format: 'uri' })),
        },
        { readOnly: true },
      ),
    ),
    name: Type.String(),
    orgID: Type.String(),
    selected: Type.Optional(Type.Array(Type.String())),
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
  },
)

export type Variables = Static<typeof VariablesSchema>

export const ViewSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) }, { readOnly: true })),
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

export const WritePrecisionSchema = Type.Union(
  [Type.Literal('ms'), Type.Literal('s'), Type.Literal('us'), Type.Literal('ns')],
  { ref: 'WritePrecision' },
)

export type WritePrecision = Static<typeof WritePrecisionSchema>

export const AfterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
export const SortByParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TraceSpanParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const ServerErrorResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Non 2XX error response from server.',
}
