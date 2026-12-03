import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NodeTypeSchema = type('string')
  .describe('Type of AST node')
  .configure({ ref: 'NodeType' })

export type NodeType = typeof NodeTypeSchema.infer

export const BadStatementSchema = type({
  'text?': type('string').describe('Raw source text'),
  'type?': NodeTypeSchema,
})
  .describe('A placeholder for statements for which no correct statement nodes can be created')
  .configure({ ref: 'BadStatement' })

export type BadStatement = typeof BadStatementSchema.infer

export const IdentifierSchema = type({ 'name?': 'string', 'type?': NodeTypeSchema })
  .describe('A valid Flux identifier')
  .configure({ ref: 'Identifier' })

export type Identifier = typeof IdentifierSchema.infer

export const StringLiteralSchema = type({ 'type?': NodeTypeSchema, 'value?': 'string' })
  .describe('Expressions begin and end with double quote marks')
  .configure({ ref: 'StringLiteral' })

export type StringLiteral = typeof StringLiteralSchema.infer

export const PropertyKeySchema = type(IdentifierSchema)
  .or(StringLiteralSchema)
  .configure({ ref: 'PropertyKey' })

export type PropertyKey = typeof PropertyKeySchema.infer

export const BooleanLiteralSchema = type({ 'type?': NodeTypeSchema, 'value?': 'boolean' })
  .describe('Represents boolean values')
  .configure({ ref: 'BooleanLiteral' })

export type BooleanLiteral = typeof BooleanLiteralSchema.infer

export const DateTimeLiteralSchema = type({
  'type?': NodeTypeSchema,
  'value?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe(
    "Represents an instant in time with nanosecond precision using the syntax of golang's RFC3339 Nanosecond variant",
  )
  .configure({ ref: 'DateTimeLiteral' })

export type DateTimeLiteral = typeof DateTimeLiteralSchema.infer

export const DurationSchema = type({
  'magnitude?': 'number.integer',
  'type?': NodeTypeSchema,
  'unit?': 'string',
})
  .describe(
    'A pair consisting of length of time and the unit of time measured. It is the atomic unit from which all duration literals are composed.',
  )
  .configure({ ref: 'Duration' })

export type Duration = typeof DurationSchema.infer

export const DurationLiteralSchema = type({
  'type?': NodeTypeSchema,
  'values?': type(DurationSchema).array().describe('Duration values'),
})
  .describe(
    "Represents the elapsed time between two instants as an int64 nanosecond count with syntax of golang's time.Duration",
  )
  .configure({ ref: 'DurationLiteral' })

export type DurationLiteral = typeof DurationLiteralSchema.infer

export const FloatLiteralSchema = type({ 'type?': NodeTypeSchema, 'value?': 'number' })
  .describe(
    'Represents floating point numbers according to the double representations defined by the IEEE-754-1985',
  )
  .configure({ ref: 'FloatLiteral' })

export type FloatLiteral = typeof FloatLiteralSchema.infer

export const IntegerLiteralSchema = type({ 'type?': NodeTypeSchema, 'value?': 'string' })
  .describe('Represents integer numbers')
  .configure({ ref: 'IntegerLiteral' })

export type IntegerLiteral = typeof IntegerLiteralSchema.infer

export const PipeLiteralSchema = type({ 'type?': NodeTypeSchema })
  .describe(
    'Represents a specialized literal value, indicating the left hand value of a pipe expression',
  )
  .configure({ ref: 'PipeLiteral' })

export type PipeLiteral = typeof PipeLiteralSchema.infer

export const RegexpLiteralSchema = type({ 'type?': NodeTypeSchema, 'value?': 'string' })
  .describe(
    'Expressions begin and end with `/` and are regular expressions with syntax accepted by RE2',
  )
  .configure({ ref: 'RegexpLiteral' })

export type RegexpLiteral = typeof RegexpLiteralSchema.infer

export const UnsignedIntegerLiteralSchema = type({ 'type?': NodeTypeSchema, 'value?': 'string' })
  .describe('Represents integer numbers')
  .configure({ ref: 'UnsignedIntegerLiteral' })

export type UnsignedIntegerLiteral = typeof UnsignedIntegerLiteralSchema.infer

export const BuiltinStatementSchema = type({ 'id?': IdentifierSchema, 'type?': NodeTypeSchema })
  .describe('Declares a builtin identifier and its type')
  .configure({ ref: 'BuiltinStatement' })

export type BuiltinStatement = typeof BuiltinStatementSchema.infer

export const StatementSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .StatementSchema.configure({ ref: 'Statement' })

export type Statement = typeof StatementSchema.infer

export const VariableAssignmentSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .VariableAssignmentSchema.configure({ ref: 'VariableAssignment' })

export type VariableAssignment = typeof VariableAssignmentSchema.infer

export const ExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .ExpressionSchema.configure({ ref: 'Expression' })

export type Expression = typeof ExpressionSchema.infer

export const ArrayExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .ArrayExpressionSchema.configure({ ref: 'ArrayExpression' })

export type ArrayExpression = typeof ArrayExpressionSchema.infer

export const DictExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .DictExpressionSchema.configure({ ref: 'DictExpression' })

export type DictExpression = typeof DictExpressionSchema.infer

export const DictItemSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .DictItemSchema.configure({ ref: 'DictItem' })

export type DictItem = typeof DictItemSchema.infer

export const FunctionExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .FunctionExpressionSchema.configure({ ref: 'FunctionExpression' })

export type FunctionExpression = typeof FunctionExpressionSchema.infer

export const NodeSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .NodeSchema.configure({ ref: 'Node' })

export type Node = typeof NodeSchema.infer

export const BlockSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .BlockSchema.configure({ ref: 'Block' })

export type Block = typeof BlockSchema.infer

export const PropertySchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .PropertySchema.configure({ ref: 'Property' })

export type Property = typeof PropertySchema.infer

export const BinaryExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .BinaryExpressionSchema.configure({ ref: 'BinaryExpression' })

export type BinaryExpression = typeof BinaryExpressionSchema.infer

export const CallExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .CallExpressionSchema.configure({ ref: 'CallExpression' })

export type CallExpression = typeof CallExpressionSchema.infer

export const ConditionalExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .ConditionalExpressionSchema.configure({ ref: 'ConditionalExpression' })

export type ConditionalExpression = typeof ConditionalExpressionSchema.infer

export const LogicalExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .LogicalExpressionSchema.configure({ ref: 'LogicalExpression' })

export type LogicalExpression = typeof LogicalExpressionSchema.infer

export const MemberExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .MemberExpressionSchema.configure({ ref: 'MemberExpression' })

export type MemberExpression = typeof MemberExpressionSchema.infer

export const IndexExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .IndexExpressionSchema.configure({ ref: 'IndexExpression' })

export type IndexExpression = typeof IndexExpressionSchema.infer

export const ObjectExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .ObjectExpressionSchema.configure({ ref: 'ObjectExpression' })

export type ObjectExpression = typeof ObjectExpressionSchema.infer

export const ParenExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .ParenExpressionSchema.configure({ ref: 'ParenExpression' })

export type ParenExpression = typeof ParenExpressionSchema.infer

export const PipeExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .PipeExpressionSchema.configure({ ref: 'PipeExpression' })

export type PipeExpression = typeof PipeExpressionSchema.infer

export const UnaryExpressionSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .UnaryExpressionSchema.configure({ ref: 'UnaryExpression' })

export type UnaryExpression = typeof UnaryExpressionSchema.infer

export const MemberAssignmentSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .MemberAssignmentSchema.configure({ ref: 'MemberAssignment' })

export type MemberAssignment = typeof MemberAssignmentSchema.infer

export const ExpressionStatementSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .ExpressionStatementSchema.configure({ ref: 'ExpressionStatement' })

export type ExpressionStatement = typeof ExpressionStatementSchema.infer

export const ReturnStatementSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .ReturnStatementSchema.configure({ ref: 'ReturnStatement' })

export type ReturnStatement = typeof ReturnStatementSchema.infer

export const OptionStatementSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .OptionStatementSchema.configure({ ref: 'OptionStatement' })

export type OptionStatement = typeof OptionStatementSchema.infer

export const TestStatementSchema = scope({
  BadStatementSchema: BadStatementSchema,
  BuiltinStatementSchema: BuiltinStatementSchema,
  IdentifierSchema: IdentifierSchema,
  NodeTypeSchema: NodeTypeSchema,
  BooleanLiteralSchema: BooleanLiteralSchema,
  DateTimeLiteralSchema: DateTimeLiteralSchema,
  DurationLiteralSchema: DurationLiteralSchema,
  FloatLiteralSchema: FloatLiteralSchema,
  IntegerLiteralSchema: IntegerLiteralSchema,
  PipeLiteralSchema: PipeLiteralSchema,
  RegexpLiteralSchema: RegexpLiteralSchema,
  StringLiteralSchema: StringLiteralSchema,
  UnsignedIntegerLiteralSchema: UnsignedIntegerLiteralSchema,
  PropertyKeySchema: PropertyKeySchema,
  BinaryExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'uses binary operators to act on two operands in an expression',
  ],
  CallExpressionSchema: [
    {
      'arguments?': ['ExpressionSchema[]', '@', 'Function arguments'],
      'callee?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents a function call',
  ],
  ConditionalExpressionSchema: [
    {
      'alternate?': 'ExpressionSchema',
      'consequent?': 'ExpressionSchema',
      'test?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ],
  DictItemSchema: [
    { 'key?': 'ExpressionSchema', 'type?': 'NodeTypeSchema', 'val?': 'ExpressionSchema' },
    '@',
    'A key/value pair in a dictionary',
  ],
  DictExpressionSchema: [
    {
      'elements?': ['DictItemSchema[]', '@', 'Elements of the dictionary'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of a dictionary',
  ],
  ExpressionStatementSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ],
  MemberExpressionSchema: [
    { 'object?': 'ExpressionSchema', 'property?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents accessing a property of an object',
  ],
  MemberAssignmentSchema: [
    { 'init?': 'ExpressionSchema', 'member?': 'MemberExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Object property assignment',
  ],
  VariableAssignmentSchema: [
    { 'id?': 'IdentifierSchema', 'init?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents the declaration of a variable',
  ],
  OptionStatementSchema: [
    {
      'assignment?': 'VariableAssignmentSchema | MemberAssignmentSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'A single variable declaration',
  ],
  ReturnStatementSchema: [
    { 'argument?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Defines an expression to return',
  ],
  TestStatementSchema: [
    { 'assignment?': 'VariableAssignmentSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Declares a Flux test case',
  ],
  StatementSchema:
    'BadStatementSchema | VariableAssignmentSchema | MemberAssignmentSchema | ExpressionStatementSchema | ReturnStatementSchema | OptionStatementSchema | BuiltinStatementSchema | TestStatementSchema',
  BlockSchema: [
    { 'body?': ['StatementSchema[]', '@', 'Block body'], 'type?': 'NodeTypeSchema' },
    '@',
    'A set of statements',
  ],
  NodeSchema: 'ExpressionSchema | BlockSchema',
  PropertySchema: [
    { 'key?': 'PropertyKeySchema', 'type?': 'NodeTypeSchema', 'value?': 'ExpressionSchema' },
    '@',
    'The value associated with a key',
  ],
  FunctionExpressionSchema: [
    {
      'body?': 'NodeSchema',
      'params?': ['PropertySchema[]', '@', 'Function parameters'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Function expression',
  ],
  IndexExpressionSchema: [
    { 'array?': 'ExpressionSchema', 'index?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents indexing into an array',
  ],
  LogicalExpressionSchema: [
    {
      'left?': 'ExpressionSchema',
      'operator?': 'string',
      'right?': 'ExpressionSchema',
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Represents the rule conditions that collectively evaluate to either true or false',
  ],
  ObjectExpressionSchema: [
    { 'properties?': ['PropertySchema[]', '@', 'Object properties'], 'type?': 'NodeTypeSchema' },
    '@',
    'Allows the declaration of an anonymous object within a declaration',
  ],
  ParenExpressionSchema: [
    { 'expression?': 'ExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Represents an expression wrapped in parenthesis',
  ],
  PipeExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'call?': 'CallExpressionSchema', 'type?': 'NodeTypeSchema' },
    '@',
    'Call expression with pipe argument',
  ],
  UnaryExpressionSchema: [
    { 'argument?': 'ExpressionSchema', 'operator?': 'string', 'type?': 'NodeTypeSchema' },
    '@',
    'Uses operators to act on a single operand in an expression',
  ],
  ExpressionSchema: [
    'ArrayExpressionSchema | DictExpressionSchema | FunctionExpressionSchema | BinaryExpressionSchema | CallExpressionSchema | ConditionalExpressionSchema | LogicalExpressionSchema | MemberExpressionSchema | IndexExpressionSchema | ObjectExpressionSchema | ParenExpressionSchema | PipeExpressionSchema',
    '|',
    'UnaryExpressionSchema | BooleanLiteralSchema | DateTimeLiteralSchema | DurationLiteralSchema | FloatLiteralSchema | IntegerLiteralSchema | PipeLiteralSchema | RegexpLiteralSchema | StringLiteralSchema | UnsignedIntegerLiteralSchema | IdentifierSchema',
  ],
  ArrayExpressionSchema: [
    {
      'elements?': ['ExpressionSchema[]', '@', 'Elements of the array'],
      'type?': 'NodeTypeSchema',
    },
    '@',
    'Used to create and directly specify the elements of an array object',
  ],
})
  .export()
  .TestStatementSchema.configure({ ref: 'TestStatement' })

export type TestStatement = typeof TestStatementSchema.infer

export const ImportDeclarationSchema = type({
  'as?': IdentifierSchema,
  'path?': StringLiteralSchema,
  'type?': NodeTypeSchema,
})
  .describe('Declares a package import')
  .configure({ ref: 'ImportDeclaration' })

export type ImportDeclaration = typeof ImportDeclarationSchema.infer

export const PackageClauseSchema = type({ 'name?': IdentifierSchema, 'type?': NodeTypeSchema })
  .describe('Defines a package identifier')
  .configure({ ref: 'PackageClause' })

export type PackageClause = typeof PackageClauseSchema.infer

export const FileSchema = type({
  'body?': type(StatementSchema).array().describe('List of Flux statements'),
  'imports?': type(ImportDeclarationSchema).array().describe('A list of package imports'),
  'name?': type('string').describe('The name of the file.'),
  'package?': PackageClauseSchema,
  'type?': NodeTypeSchema,
})
  .describe('Represents a source from a single file')
  .configure({ ref: 'File' })

export type File = typeof FileSchema.infer

export const PackageSchema = type({
  'files?': type(FileSchema).array().describe('Package files'),
  'package?': type('string').describe('Package name'),
  'path?': type('string').describe('Package import path'),
  'type?': NodeTypeSchema,
})
  .describe('Represents a complete package source tree.')
  .configure({ ref: 'Package' })

export type Package = typeof PackageSchema.infer

export const ASTResponseSchema = type({ 'ast?': PackageSchema })
  .describe('Contains the AST for the supplied Flux query')
  .configure({ ref: 'ASTResponse' })

export type ASTResponse = typeof ASTResponseSchema.infer

export const AddResourceMemberRequestBodySchema = type({
  id: 'string',
  'name?': 'string',
}).configure({ ref: 'AddResourceMemberRequestBody' })

export type AddResourceMemberRequestBody = typeof AddResourceMemberRequestBodySchema.infer

export const AnalyzeQueryResponseSchema = type({
  'errors?': type(
    type({
      'character?': 'number.integer',
      'column?': 'number.integer',
      'line?': 'number.integer',
      'message?': 'string',
    }),
  ).array(),
}).configure({ ref: 'AnalyzeQueryResponse' })

export type AnalyzeQueryResponse = typeof AnalyzeQueryResponseSchema.infer

export const AuthorizationUpdateRequestSchema = type({
  'description?': type('string').describe('A description of the token.'),
  'status?': type("'active' | 'inactive'").describe(
    'If inactive the token is inactive and requests using the token will be rejected.',
  ),
}).configure({ ref: 'AuthorizationUpdateRequest' })

export type AuthorizationUpdateRequest = typeof AuthorizationUpdateRequestSchema.infer

export const LinkSchema = type('string.url').describe('URI of resource.').configure({ ref: 'Link' })

export type Link = typeof LinkSchema.infer

export const ResourceSchema = type({
  'id?': type('string | null').describe(
    'If ID is set that is a permission for a specific resource. if it is not set it is a permission for all resources of that resource type.',
  ),
  'name?': type('string | null').describe(
    'Optional name of the resource if the resource has a name field.',
  ),
  'org?': type('string | null').describe(
    'Optional name of the organization of the organization with orgID.',
  ),
  'orgID?': type('string | null').describe(
    'If orgID is set that is a permission for all resources owned my that org. if it is not set it is a permission for all resources of that resource type.',
  ),
  type: type.enumerated(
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
  ),
}).configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const PermissionSchema = type({
  action: "'read' | 'write'",
  resource: ResourceSchema,
}).configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const AuthorizationSchema = type(AuthorizationUpdateRequestSchema)
  .and(
    type({
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': 'string',
      'links?': type({ 'self?': LinkSchema, 'user?': LinkSchema }),
      'org?': type('string').describe('Name of the org token is scoped to.'),
      'orgID?': type('string').describe('ID of org that authorization is scoped to.'),
      'permissions?': type(type(PermissionSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('List of permissions for an auth.  An auth must have at least one Permission.'),
      'token?': type('string').describe(
        'Passed via the Authorization Header and Token Authentication type.',
      ),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': type('string').describe('Name of user that created and owns the token.'),
      'userID?': type('string').describe('ID of user that created and owns the token.'),
    }),
  )
  .configure({ ref: 'Authorization' })

export type Authorization = typeof AuthorizationSchema.infer

export const AuthorizationPostRequestSchema = type(AuthorizationUpdateRequestSchema)
  .and(
    type({
      'orgID?': type('string').describe('ID of org that authorization is scoped to.'),
      'permissions?': type(type(PermissionSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('List of permissions for an auth.  An auth must have at least one Permission.'),
      'userID?': type('string').describe('ID of user that authorization is scoped to.'),
    }),
  )
  .configure({ ref: 'AuthorizationPostRequest' })

export type AuthorizationPostRequest = typeof AuthorizationPostRequestSchema.infer

export const LinksSchema = type({
  'next?': LinkSchema,
  'prev?': LinkSchema,
  self: LinkSchema,
}).configure({ ref: 'Links' })

export type Links = typeof LinksSchema.infer

export const AuthorizationsSchema = type({
  'authorizations?': type(AuthorizationSchema).array(),
  'links?': LinksSchema,
}).configure({ ref: 'Authorizations' })

export type Authorizations = typeof AuthorizationsSchema.infer

export const AxisScaleSchema = type("'log' | 'linear'")
  .describe('Scale is the axis formatting scale. Supported: "log", "linear"')
  .configure({ ref: 'AxisScale' })

export type AxisScale = typeof AxisScaleSchema.infer

export const AxisSchema = type({
  'base?': type("'' | '2' | '10'").describe(
    'Base represents the radix for formatting axis values.',
  ),
  'bounds?': type('string[]')
    .and(type('0 <= unknown[] <= 2'))
    .describe(
      'The extents of an axis in the form [lower, upper]. Clients determine whether bounds are to be inclusive or exclusive of their limits',
    ),
  'label?': type('string').describe('Label is a description of this Axis'),
  'prefix?': type('string').describe(
    'Prefix represents a label prefix for formatting axis values.',
  ),
  'scale?': AxisScaleSchema,
  'suffix?': type('string').describe(
    'Suffix represents a label suffix for formatting axis values.',
  ),
})
  .describe('The description of a particular axis for a visualization.')
  .configure({ ref: 'Axis' })

export type Axis = typeof AxisSchema.infer

export const AxesSchema = type({ x: AxisSchema, y: AxisSchema })
  .describe("The viewport for a View's visualizations")
  .configure({ ref: 'Axes' })

export type Axes = typeof AxesSchema.infer

export const DashboardColorSchema = type({
  hex: type('string')
    .narrow((data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'))
    .describe('The hex number of the color'),
  id: type('string').describe('The unique ID of the view color.'),
  name: type('string').describe('The user-facing name of the hex color.'),
  type: type("'min' | 'max' | 'threshold' | 'scale' | 'text' | 'background'").describe(
    'Type is how the color is used.',
  ),
  value: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The data value mapped to this color.'),
})
  .describe('Defines an encoding of data value into color space.')
  .configure({ ref: 'DashboardColor' })

export type DashboardColor = typeof DashboardColorSchema.infer

export const XYGeomSchema = type("'line' | 'step' | 'stacked' | 'bar' | 'monotoneX'").configure({
  ref: 'XYGeom',
})

export type XYGeom = typeof XYGeomSchema.infer

export const BuilderFunctionsTypeSchema = type({ 'name?': 'string' }).configure({
  ref: 'BuilderFunctionsType',
})

export type BuilderFunctionsType = typeof BuilderFunctionsTypeSchema.infer

export const BuilderAggregateFunctionTypeSchema = type("'filter' | 'group'").configure({
  ref: 'BuilderAggregateFunctionType',
})

export type BuilderAggregateFunctionType = typeof BuilderAggregateFunctionTypeSchema.infer

export const BuilderTagsTypeSchema = type({
  'aggregateFunctionType?': BuilderAggregateFunctionTypeSchema,
  'key?': 'string',
  'values?': 'string[]',
}).configure({ ref: 'BuilderTagsType' })

export type BuilderTagsType = typeof BuilderTagsTypeSchema.infer

export const BuilderConfigSchema = type({
  'aggregateWindow?': type({ 'fillValues?': 'boolean', 'period?': 'string' }),
  'buckets?': 'string[]',
  'functions?': type(BuilderFunctionsTypeSchema).array(),
  'tags?': type(BuilderTagsTypeSchema).array(),
}).configure({ ref: 'BuilderConfig' })

export type BuilderConfig = typeof BuilderConfigSchema.infer

export const QueryEditModeSchema = type("'builder' | 'advanced'").configure({
  ref: 'QueryEditMode',
})

export type QueryEditMode = typeof QueryEditModeSchema.infer

export const DashboardQuerySchema = type({
  'builderConfig?': BuilderConfigSchema,
  'editMode?': QueryEditModeSchema,
  'name?': 'string',
  'text?': type('string').describe('The text of the Flux query.'),
}).configure({ ref: 'DashboardQuery' })

export type DashboardQuery = typeof DashboardQuerySchema.infer

export const StaticLegendSchema = type({
  'colorizeRows?': 'boolean',
  'heightRatio?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'hide?': 'boolean',
  'opacity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'orientationThreshold?': 'number.integer',
  'valueAxis?': 'string',
  'widthRatio?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})
  .describe('StaticLegend represents the options specific to the static legend')
  .configure({ ref: 'StaticLegend' })

export type StaticLegend = typeof StaticLegendSchema.infer

export const BandViewPropertiesSchema = type({
  axes: AxesSchema,
  colors: type(DashboardColorSchema)
    .array()
    .describe('Colors define color encoding of data into a visualization'),
  'generateXAxisTicks?': 'string[]',
  'generateYAxisTicks?': 'string[]',
  geom: XYGeomSchema,
  'hoverDimension?': "'auto' | 'x' | 'y' | 'xy'",
  'legendColorizeRows?': 'boolean',
  'legendHide?': 'boolean',
  'legendOpacity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'legendOrientationThreshold?': 'number.integer',
  'lowerColumn?': 'string',
  'mainColumn?': 'string',
  note: 'string',
  queries: type(DashboardQuerySchema).array(),
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  'staticLegend?': StaticLegendSchema,
  'timeFormat?': 'string',
  type: "'band'",
  'upperColumn?': 'string',
  'xColumn?': 'string',
  'xTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTotalTicks?': 'number.integer',
  'yColumn?': 'string',
  'yTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'yTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'yTotalTicks?': 'number.integer',
}).configure({ ref: 'BandViewProperties' })

export type BandViewProperties = typeof BandViewPropertiesSchema.infer

export const LabelSchema = type({
  'id?': 'string',
  'name?': 'string',
  'orgID?': 'string',
  'properties?': type({ '[string]': 'string' }).describe(
    'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
  ),
}).configure({ ref: 'Label' })

export type Label = typeof LabelSchema.infer

export const LabelsSchema = type(LabelSchema).array().configure({ ref: 'Labels' })

export type Labels = typeof LabelsSchema.infer

export const RetentionRuleSchema = type({
  everySeconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
    ),
  'shardGroupDurationSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Shard duration measured in seconds.'),
  type: "'expire'",
}).configure({ ref: 'RetentionRule' })

export type RetentionRule = typeof RetentionRuleSchema.infer

export const RetentionRulesSchema = type(RetentionRuleSchema)
  .array()
  .describe('Rules to expire or retain data.  No rules means data never expires.')
  .configure({ ref: 'RetentionRules' })

export type RetentionRules = typeof RetentionRulesSchema.infer

export const SchemaTypeSchema = type("'implicit' | 'explicit'").configure({ ref: 'SchemaType' })

export type SchemaType = typeof SchemaTypeSchema.infer

export const BucketSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'id?': 'string',
  'labels?': LabelsSchema,
  'links?': type({
    'labels?': LinkSchema.describe('URL to retrieve labels for this bucket'),
    'members?': LinkSchema.describe('URL to retrieve members that can read this bucket'),
    'org?': LinkSchema.describe('URL to retrieve parent organization for this bucket'),
    'owners?': LinkSchema.describe(
      'URL to retrieve owners that can read and write to this bucket.',
    ),
    'self?': LinkSchema.describe('URL for this bucket'),
    'write?': LinkSchema.describe('URL to write line protocol for this bucket'),
  }),
  name: 'string',
  'orgID?': 'string',
  retentionRules: RetentionRulesSchema,
  'rp?': 'string',
  'schemaType?': SchemaTypeSchema,
  'type?': "'user' | 'system'",
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Bucket' })

export type Bucket = typeof BucketSchema.infer

export const BucketsSchema = type({
  'buckets?': type(BucketSchema).array(),
  'links?': LinksSchema,
}).configure({ ref: 'Buckets' })

export type Buckets = typeof BucketsSchema.infer

export const CellSchema = type({
  'h?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string',
  'links?': type({ 'self?': 'string', 'view?': 'string' }),
  'viewID?': type('string').describe('The reference to a view from the views API.'),
  'w?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'x?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'y?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Cell' })

export type Cell = typeof CellSchema.infer

export const CellUpdateSchema = type({
  'h?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'w?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'x?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'y?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'CellUpdate' })

export type CellUpdate = typeof CellUpdateSchema.infer

export const DecimalPlacesSchema = type({
  'digits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of digits after decimal to display',
  ),
  'isEnforced?': type('boolean').describe(
    'Indicates whether decimal point setting should be enforced',
  ),
})
  .describe(
    'Indicates whether decimal places should be enforced, and how many digits it should show.',
  )
  .configure({ ref: 'DecimalPlaces' })

export type DecimalPlaces = typeof DecimalPlacesSchema.infer

export const LinePlusSingleStatPropertiesSchema = type({
  axes: AxesSchema,
  colors: type(DashboardColorSchema)
    .array()
    .describe('Colors define color encoding of data into a visualization'),
  decimalPlaces: DecimalPlacesSchema,
  'generateXAxisTicks?': 'string[]',
  'generateYAxisTicks?': 'string[]',
  'hoverDimension?': "'auto' | 'x' | 'y' | 'xy'",
  'legendColorizeRows?': 'boolean',
  'legendHide?': 'boolean',
  'legendOpacity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'legendOrientationThreshold?': 'number.integer',
  note: 'string',
  position: "'overlaid' | 'stacked'",
  prefix: 'string',
  queries: type(DashboardQuerySchema).array(),
  'shadeBelow?': 'boolean',
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  'staticLegend?': StaticLegendSchema,
  suffix: 'string',
  'timeFormat?': 'string',
  type: "'line-plus-single-stat'",
  'xColumn?': 'string',
  'xTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTotalTicks?': 'number.integer',
  'yColumn?': 'string',
  'yTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'yTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'yTotalTicks?': 'number.integer',
}).configure({ ref: 'LinePlusSingleStatProperties' })

export type LinePlusSingleStatProperties = typeof LinePlusSingleStatPropertiesSchema.infer

export const XYViewPropertiesSchema = type({
  axes: AxesSchema,
  colors: type(DashboardColorSchema)
    .array()
    .describe('Colors define color encoding of data into a visualization'),
  'generateXAxisTicks?': 'string[]',
  'generateYAxisTicks?': 'string[]',
  geom: XYGeomSchema,
  'hoverDimension?': "'auto' | 'x' | 'y' | 'xy'",
  'legendColorizeRows?': 'boolean',
  'legendHide?': 'boolean',
  'legendOpacity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'legendOrientationThreshold?': 'number.integer',
  note: 'string',
  position: "'overlaid' | 'stacked'",
  queries: type(DashboardQuerySchema).array(),
  'shadeBelow?': 'boolean',
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  'staticLegend?': StaticLegendSchema,
  'timeFormat?': 'string',
  type: "'xy'",
  'xColumn?': 'string',
  'xTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTotalTicks?': 'number.integer',
  'yColumn?': 'string',
  'yTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'yTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'yTotalTicks?': 'number.integer',
}).configure({ ref: 'XYViewProperties' })

export type XYViewProperties = typeof XYViewPropertiesSchema.infer

export const SingleStatViewPropertiesSchema = type({
  colors: type(DashboardColorSchema)
    .array()
    .describe('Colors define color encoding of data into a visualization'),
  decimalPlaces: DecimalPlacesSchema,
  note: 'string',
  prefix: 'string',
  queries: type(DashboardQuerySchema).array(),
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  'staticLegend?': StaticLegendSchema,
  suffix: 'string',
  tickPrefix: 'string',
  tickSuffix: 'string',
  type: "'single-stat'",
}).configure({ ref: 'SingleStatViewProperties' })

export type SingleStatViewProperties = typeof SingleStatViewPropertiesSchema.infer

export const HistogramViewPropertiesSchema = type({
  binCount: 'number.integer',
  colors: type(DashboardColorSchema)
    .array()
    .describe('Colors define color encoding of data into a visualization'),
  fillColumns: 'string[]',
  'legendColorizeRows?': 'boolean',
  'legendHide?': 'boolean',
  'legendOpacity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'legendOrientationThreshold?': 'number.integer',
  note: 'string',
  position: "'overlaid' | 'stacked'",
  queries: type(DashboardQuerySchema).array(),
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  type: "'histogram'",
  xAxisLabel: 'string',
  xColumn: 'string',
  xDomain: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).array(),
}).configure({ ref: 'HistogramViewProperties' })

export type HistogramViewProperties = typeof HistogramViewPropertiesSchema.infer

export const GaugeViewPropertiesSchema = type({
  colors: type(DashboardColorSchema)
    .array()
    .describe('Colors define color encoding of data into a visualization'),
  decimalPlaces: DecimalPlacesSchema,
  note: 'string',
  prefix: 'string',
  queries: type(DashboardQuerySchema).array(),
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  suffix: 'string',
  tickPrefix: 'string',
  tickSuffix: 'string',
  type: "'gauge'",
}).configure({ ref: 'GaugeViewProperties' })

export type GaugeViewProperties = typeof GaugeViewPropertiesSchema.infer

export const RenamableFieldSchema = type({
  'displayName?': type('string').describe('The name that a field is renamed to by the user.'),
  'internalName?': type('string').describe('The calculated name of a field.'),
  'visible?': type('boolean').describe(
    'Indicates whether this field should be visible on the table.',
  ),
})
  .describe('Describes a field that can be renamed and made visible or invisible.')
  .configure({ ref: 'RenamableField' })

export type RenamableField = typeof RenamableFieldSchema.infer

export const TableViewPropertiesSchema = type({
  colors: type(DashboardColorSchema)
    .array()
    .describe('Colors define color encoding of data into a visualization'),
  decimalPlaces: DecimalPlacesSchema,
  fieldOptions: type(RenamableFieldSchema)
    .array()
    .describe(
      'fieldOptions represent the fields retrieved by the query with customization options',
    ),
  note: 'string',
  queries: type(DashboardQuerySchema).array(),
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  tableOptions: type({
    'fixFirstColumn?': type('boolean').describe(
      'fixFirstColumn indicates whether the first column of the table should be locked',
    ),
    'sortBy?': RenamableFieldSchema,
    'verticalTimeAxis?': type('boolean').describe(
      'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
    ),
    'wrapping?': type("'truncate' | 'wrap' | 'single-line'").describe(
      'Wrapping describes the text wrapping style to be used in table views',
    ),
  }),
  timeFormat: type('string').describe(
    'timeFormat describes the display format for time values according to moment.js date formatting',
  ),
  type: "'table'",
}).configure({ ref: 'TableViewProperties' })

export type TableViewProperties = typeof TableViewPropertiesSchema.infer

export const MarkdownViewPropertiesSchema = type({
  note: 'string',
  shape: "'chronograf-v2'",
  type: "'markdown'",
}).configure({ ref: 'MarkdownViewProperties' })

export type MarkdownViewProperties = typeof MarkdownViewPropertiesSchema.infer

export const TaskStatusTypeSchema = type("'active' | 'inactive'").configure({
  ref: 'TaskStatusType',
})

export type TaskStatusType = typeof TaskStatusTypeSchema.infer

export const CheckBaseSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').describe('An optional description of the check.'),
  'id?': 'string',
  'labels?': LabelsSchema,
  'lastRunError?': 'string',
  'lastRunStatus?': "'failed' | 'success' | 'canceled'",
  'latestCompleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of latest scheduled, completed run, RFC3339.'),
  'links?': type({
    'labels?': LinkSchema.describe('URL to retrieve labels for this check'),
    'members?': LinkSchema.describe('URL to retrieve members for this check'),
    'owners?': LinkSchema.describe('URL to retrieve owners for this check'),
    'query?': LinkSchema.describe('URL to retrieve flux script for this check'),
    'self?': LinkSchema.describe('URL for this check'),
  }),
  name: 'string',
  orgID: type('string').describe('The ID of the organization that owns this check.'),
  'ownerID?': type('string').describe('The ID of creator used to create this check.'),
  query: DashboardQuerySchema,
  'status?': TaskStatusTypeSchema,
  'taskID?': type('string').describe('The ID of the task associated with this check.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'CheckBase' })

export type CheckBase = typeof CheckBaseSchema.infer

export const CheckStatusLevelSchema = type("'UNKNOWN' | 'OK' | 'INFO' | 'CRIT' | 'WARN'")
  .describe('The state to record if check matches a criteria.')
  .configure({ ref: 'CheckStatusLevel' })

export type CheckStatusLevel = typeof CheckStatusLevelSchema.infer

export const DeadmanCheckSchema = type(CheckBaseSchema)
  .and(
    type({
      'every?': type('string').describe('Check repetition interval.'),
      'level?': CheckStatusLevelSchema,
      'offset?': type('string').describe(
        'Duration to delay after the schedule, before executing check.',
      ),
      'reportZero?': type('boolean').describe(
        'If only zero values reported since time, trigger an alert',
      ),
      'staleTime?': type('string').describe(
        'String duration for time that a series is considered stale and should not trigger deadman.',
      ),
      'statusMessageTemplate?': type('string').describe(
        'The template used to generate and write a status message.',
      ),
      'tags?': type(type({ 'key?': 'string', 'value?': 'string' }))
        .array()
        .describe('List of tags to write to each status.'),
      'timeSince?': type('string').describe('String duration before deadman triggers.'),
      type: "'deadman'",
    }),
  )
  .configure({ ref: 'DeadmanCheck' })

export type DeadmanCheck = typeof DeadmanCheckSchema.infer

export const ThresholdBaseSchema = type({
  'allValues?': type('boolean').describe('If true, only alert if all values meet threshold.'),
  'level?': CheckStatusLevelSchema,
}).configure({ ref: 'ThresholdBase' })

export type ThresholdBase = typeof ThresholdBaseSchema.infer

export const GreaterThresholdSchema = type(ThresholdBaseSchema)
  .and(
    type({
      type: "'greater'",
      value: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    }),
  )
  .configure({ ref: 'GreaterThreshold' })

export type GreaterThreshold = typeof GreaterThresholdSchema.infer

export const LesserThresholdSchema = type(ThresholdBaseSchema)
  .and(
    type({
      type: "'lesser'",
      value: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    }),
  )
  .configure({ ref: 'LesserThreshold' })

export type LesserThreshold = typeof LesserThresholdSchema.infer

export const RangeThresholdSchema = type(ThresholdBaseSchema)
  .and(
    type({
      max: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      min: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      type: "'range'",
      within: 'boolean',
    }),
  )
  .configure({ ref: 'RangeThreshold' })

export type RangeThreshold = typeof RangeThresholdSchema.infer

export const ThresholdSchema = type(
  type(type(GreaterThresholdSchema).and({ type: "'greater'" })).or(
    type(LesserThresholdSchema).and({ type: "'lesser'" }),
  ),
)
  .or(type(RangeThresholdSchema).and({ type: "'range'" }))
  .configure({ ref: 'Threshold' })

export type Threshold = typeof ThresholdSchema.infer

export const ThresholdCheckSchema = type(CheckBaseSchema)
  .and(
    type({
      'every?': type('string').describe('Check repetition interval.'),
      'offset?': type('string').describe(
        'Duration to delay after the schedule, before executing check.',
      ),
      'statusMessageTemplate?': type('string').describe(
        'The template used to generate and write a status message.',
      ),
      'tags?': type(type({ 'key?': 'string', 'value?': 'string' }))
        .array()
        .describe('List of tags to write to each status.'),
      'thresholds?': type(ThresholdSchema).array(),
      type: "'threshold'",
    }),
  )
  .configure({ ref: 'ThresholdCheck' })

export type ThresholdCheck = typeof ThresholdCheckSchema.infer

export const CustomCheckSchema = type(CheckBaseSchema)
  .and(type({ type: "'custom'" }))
  .configure({ ref: 'CustomCheck' })

export type CustomCheck = typeof CustomCheckSchema.infer

export const CheckDiscriminatorSchema = type(
  type(type(DeadmanCheckSchema).and({ type: "'deadman'" })).or(
    type(ThresholdCheckSchema).and({ type: "'threshold'" }),
  ),
)
  .or(type(CustomCheckSchema).and({ type: "'custom'" }))
  .configure({ ref: 'CheckDiscriminator' })

export type CheckDiscriminator = typeof CheckDiscriminatorSchema.infer

export const CheckSchema = CheckDiscriminatorSchema

export type Check = typeof CheckSchema.infer

export const CheckViewPropertiesSchema = type({
  'check?': CheckSchema,
  checkID: 'string',
  colors: type(DashboardColorSchema)
    .array()
    .describe('Colors define color encoding of data into a visualization'),
  'legendColorizeRows?': 'boolean',
  'legendHide?': 'boolean',
  'legendOpacity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'legendOrientationThreshold?': 'number.integer',
  queries: type(DashboardQuerySchema).array(),
  shape: "'chronograf-v2'",
  type: "'check'",
}).configure({ ref: 'CheckViewProperties' })

export type CheckViewProperties = typeof CheckViewPropertiesSchema.infer

export const ScatterViewPropertiesSchema = type({
  colors: type('string[]').describe('Colors define color encoding of data into a visualization'),
  fillColumns: 'string[]',
  'generateXAxisTicks?': 'string[]',
  'generateYAxisTicks?': 'string[]',
  'legendColorizeRows?': 'boolean',
  'legendHide?': 'boolean',
  'legendOpacity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'legendOrientationThreshold?': 'number.integer',
  note: 'string',
  queries: type(DashboardQuerySchema).array(),
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  symbolColumns: 'string[]',
  'timeFormat?': 'string',
  type: "'scatter'",
  xAxisLabel: 'string',
  xColumn: 'string',
  xDomain: type('number[]').and(type('unknown[] <= 2')),
  xPrefix: 'string',
  xSuffix: 'string',
  'xTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTotalTicks?': 'number.integer',
  yAxisLabel: 'string',
  yColumn: 'string',
  yDomain: type('number[]').and(type('unknown[] <= 2')),
  yPrefix: 'string',
  ySuffix: 'string',
  'yTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'yTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'yTotalTicks?': 'number.integer',
}).configure({ ref: 'ScatterViewProperties' })

export type ScatterViewProperties = typeof ScatterViewPropertiesSchema.infer

export const HeatmapViewPropertiesSchema = type({
  binSize: 'number',
  colors: type('string[]').describe('Colors define color encoding of data into a visualization'),
  'generateXAxisTicks?': 'string[]',
  'generateYAxisTicks?': 'string[]',
  'legendColorizeRows?': 'boolean',
  'legendHide?': 'boolean',
  'legendOpacity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'legendOrientationThreshold?': 'number.integer',
  note: 'string',
  queries: type(DashboardQuerySchema).array(),
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  'timeFormat?': 'string',
  type: "'heatmap'",
  xAxisLabel: 'string',
  xColumn: 'string',
  xDomain: type('number[]').and(type('unknown[] <= 2')),
  xPrefix: 'string',
  xSuffix: 'string',
  'xTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTotalTicks?': 'number.integer',
  yAxisLabel: 'string',
  yColumn: 'string',
  yDomain: type('number[]').and(type('unknown[] <= 2')),
  yPrefix: 'string',
  ySuffix: 'string',
  'yTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'yTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'yTotalTicks?': 'number.integer',
}).configure({ ref: 'HeatmapViewProperties' })

export type HeatmapViewProperties = typeof HeatmapViewPropertiesSchema.infer

export const MosaicViewPropertiesSchema = type({
  colors: type('string[]').describe('Colors define color encoding of data into a visualization'),
  fillColumns: 'string[]',
  'generateXAxisTicks?': 'string[]',
  'hoverDimension?': "'auto' | 'x' | 'y' | 'xy'",
  'legendColorizeRows?': 'boolean',
  'legendHide?': 'boolean',
  'legendOpacity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'legendOrientationThreshold?': 'number.integer',
  note: 'string',
  queries: type(DashboardQuerySchema).array(),
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  'timeFormat?': 'string',
  type: "'mosaic'",
  xAxisLabel: 'string',
  xColumn: 'string',
  xDomain: type('number[]').and(type('unknown[] <= 2')),
  xPrefix: 'string',
  xSuffix: 'string',
  'xTickStart?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTickStep?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'xTotalTicks?': 'number.integer',
  yAxisLabel: 'string',
  yDomain: type('number[]').and(type('unknown[] <= 2')),
  'yLabelColumnSeparator?': 'string',
  'yLabelColumns?': 'string[]',
  yPrefix: 'string',
  ySeriesColumns: 'string[]',
  ySuffix: 'string',
}).configure({ ref: 'MosaicViewProperties' })

export type MosaicViewProperties = typeof MosaicViewPropertiesSchema.infer

export const GeoViewLayerPropertiesSchema = type({
  type: "'heatmap' | 'circleMap' | 'pointMap' | 'trackMap'",
}).configure({ ref: 'GeoViewLayerProperties' })

export type GeoViewLayerProperties = typeof GeoViewLayerPropertiesSchema.infer

export const GeoCircleViewLayerSchema = type(GeoViewLayerPropertiesSchema)
  .and(
    type({
      colorDimension: AxisSchema,
      colorField: type('string').describe('Circle color field'),
      colors: type(DashboardColorSchema)
        .array()
        .describe('Colors define color encoding of data into a visualization'),
      'interpolateColors?': type('boolean').describe(
        'Interpolate circle color based on displayed value',
      ),
      'radius?': type('number.integer').describe('Maximum radius size in pixels'),
      radiusDimension: AxisSchema,
      radiusField: type('string').describe('Radius field'),
    }),
  )
  .configure({ ref: 'GeoCircleViewLayer' })

export type GeoCircleViewLayer = typeof GeoCircleViewLayerSchema.infer

export const GeoHeatMapViewLayerSchema = type(GeoViewLayerPropertiesSchema)
  .and(
    type({
      blur: type('number.integer').describe('Blur for heatmap points'),
      colors: type(DashboardColorSchema)
        .array()
        .describe('Colors define color encoding of data into a visualization'),
      intensityDimension: AxisSchema,
      intensityField: type('string').describe('Intensity field'),
      radius: type('number.integer').describe('Radius size in pixels'),
    }),
  )
  .configure({ ref: 'GeoHeatMapViewLayer' })

export type GeoHeatMapViewLayer = typeof GeoHeatMapViewLayerSchema.infer

export const GeoPointMapViewLayerSchema = type(GeoViewLayerPropertiesSchema)
  .and(
    type({
      colorDimension: AxisSchema,
      colorField: type('string').describe('Marker color field'),
      colors: type(DashboardColorSchema)
        .array()
        .describe('Colors define color encoding of data into a visualization'),
      'isClustered?': type('boolean').describe('Cluster close markers together'),
    }),
  )
  .configure({ ref: 'GeoPointMapViewLayer' })

export type GeoPointMapViewLayer = typeof GeoPointMapViewLayerSchema.infer

export const GeoTrackMapViewLayerSchema = type(GeoViewLayerPropertiesSchema)
  .and(
    type({
      trackWidth: 'unknown',
      speed: 'unknown',
      randomColors: 'unknown',
      trackPointVisualization: 'unknown',
    }),
  )
  .configure({ ref: 'GeoTrackMapViewLayer' })

export type GeoTrackMapViewLayer = typeof GeoTrackMapViewLayerSchema.infer

export const GeoViewLayerSchema = type(
  type(type(GeoCircleViewLayerSchema).or(GeoHeatMapViewLayerSchema)).or(GeoPointMapViewLayerSchema),
)
  .or(GeoTrackMapViewLayerSchema)
  .configure({ ref: 'GeoViewLayer' })

export type GeoViewLayer = typeof GeoViewLayerSchema.infer

export const GeoViewPropertiesSchema = type({
  allowPanAndZoom: type('boolean').describe(
    'If true, map zoom and pan controls are enabled on the dashboard view',
  ),
  center: type({
    lat: type('number').describe('Latitude of the center of the map'),
    lon: type('number').describe('Longitude of the center of the map'),
  }).describe('Coordinates of the center of the map'),
  'colors?': type(DashboardColorSchema)
    .array()
    .describe('Colors define color encoding of data into a visualization'),
  detectCoordinateFields: type('boolean').describe(
    'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
  ),
  layers: type(GeoViewLayerSchema).array().describe('List of individual layers shown in the map'),
  'mapStyle?': type('string').describe('Define map type - regular, satellite etc.'),
  note: 'string',
  queries: type(DashboardQuerySchema).array(),
  shape: "'chronograf-v2'",
  showNoteWhenEmpty: type('boolean').describe('If true, will display note when empty'),
  type: "'geo'",
  zoom: type('number >= 1 & number <= 28').describe(
    'Zoom level used for initial display of the map',
  ),
}).configure({ ref: 'GeoViewProperties' })

export type GeoViewProperties = typeof GeoViewPropertiesSchema.infer

export const ViewPropertiesSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(LinePlusSingleStatPropertiesSchema).or(XYViewPropertiesSchema)).or(
                      SingleStatViewPropertiesSchema,
                    ),
                  ).or(HistogramViewPropertiesSchema),
                ).or(GaugeViewPropertiesSchema),
              ).or(TableViewPropertiesSchema),
            ).or(MarkdownViewPropertiesSchema),
          ).or(CheckViewPropertiesSchema),
        ).or(ScatterViewPropertiesSchema),
      ).or(HeatmapViewPropertiesSchema),
    ).or(MosaicViewPropertiesSchema),
  ).or(BandViewPropertiesSchema),
)
  .or(GeoViewPropertiesSchema)
  .configure({ ref: 'ViewProperties' })

export type ViewProperties = typeof ViewPropertiesSchema.infer

export const CellWithViewPropertiesSchema = type(CellSchema)
  .and(type({ 'name?': 'string', 'properties?': ViewPropertiesSchema }))
  .configure({ ref: 'CellWithViewProperties' })

export type CellWithViewProperties = typeof CellWithViewPropertiesSchema.infer

export const CellsSchema = type(CellSchema).array().configure({ ref: 'Cells' })

export type Cells = typeof CellsSchema.infer

export const CellsWithViewPropertiesSchema = type(CellWithViewPropertiesSchema)
  .array()
  .configure({ ref: 'CellsWithViewProperties' })

export type CellsWithViewProperties = typeof CellsWithViewPropertiesSchema.infer

export const CheckPatchSchema = type({
  'description?': 'string',
  'name?': 'string',
  'status?': "'active' | 'inactive'",
}).configure({ ref: 'CheckPatch' })

export type CheckPatch = typeof CheckPatchSchema.infer

export const ChecksSchema = type({
  'checks?': type(CheckSchema).array(),
  'links?': LinksSchema,
}).configure({ ref: 'Checks' })

export type Checks = typeof ChecksSchema.infer

export const ConstantVariablePropertiesSchema = type({
  'type?': "'constant'",
  'values?': 'string[]',
}).configure({ ref: 'ConstantVariableProperties' })

export type ConstantVariableProperties = typeof ConstantVariablePropertiesSchema.infer

export const CreateCellSchema = type({
  'h?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
  'usingView?': type('string').describe('Makes a copy of the provided view.'),
  'w?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'x?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'y?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'CreateCell' })

export type CreateCell = typeof CreateCellSchema.infer

export const CreateDashboardRequestSchema = type({
  'description?': type('string').describe('The user-facing description of the dashboard.'),
  name: type('string').describe('The user-facing name of the dashboard.'),
  orgID: type('string').describe('The ID of the organization that owns the dashboard.'),
}).configure({ ref: 'CreateDashboardRequest' })

export type CreateDashboardRequest = typeof CreateDashboardRequestSchema.infer

export const DBRPSchema = type('unknown | unknown').configure({ ref: 'DBRP' })

export type DBRP = typeof DBRPSchema.infer

export const DBRPUpdateSchema = type({
  'database?': type('string').describe('InfluxDB v1 database'),
  'default?': 'boolean',
  'links?': LinksSchema,
  'retention_policy?': type('string').describe('InfluxDB v1 retention policy'),
}).configure({ ref: 'DBRPUpdate' })

export type DBRPUpdate = typeof DBRPUpdateSchema.infer

export const DBRPsSchema = type({ 'content?': type(DBRPSchema).array() }).configure({
  ref: 'DBRPs',
})

export type DBRPs = typeof DBRPsSchema.infer

export const DashboardSchema = type(CreateDashboardRequestSchema)
  .and(
    type({
      'cells?': CellsSchema,
      'id?': 'string',
      'labels?': LabelsSchema,
      'links?': type({
        'cells?': LinkSchema,
        'labels?': LinkSchema,
        'members?': LinkSchema,
        'org?': LinkSchema,
        'owners?': LinkSchema,
        'self?': LinkSchema,
      }),
      'meta?': type({
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    }),
  )
  .configure({ ref: 'Dashboard' })

export type Dashboard = typeof DashboardSchema.infer

export const DashboardWithViewPropertiesSchema = type(CreateDashboardRequestSchema)
  .and(
    type({
      'cells?': CellsWithViewPropertiesSchema,
      'id?': 'string',
      'labels?': LabelsSchema,
      'links?': type({
        'cells?': LinkSchema,
        'labels?': LinkSchema,
        'members?': LinkSchema,
        'org?': LinkSchema,
        'owners?': LinkSchema,
        'self?': LinkSchema,
      }),
      'meta?': type({
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    }),
  )
  .configure({ ref: 'DashboardWithViewProperties' })

export type DashboardWithViewProperties = typeof DashboardWithViewPropertiesSchema.infer

export const DashboardsSchema = type({
  'dashboards?': type(DashboardSchema).array(),
  'links?': LinksSchema,
}).configure({ ref: 'Dashboards' })

export type Dashboards = typeof DashboardsSchema.infer

export const DeletePredicateRequestSchema = type({
  'predicate?': type('string').describe('InfluxQL-like delete statement'),
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('RFC3339Nano'),
  stop: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('RFC3339Nano'),
})
  .describe('The delete predicate request.')
  .configure({ ref: 'DeletePredicateRequest' })

export type DeletePredicateRequest = typeof DeletePredicateRequestSchema.infer

export const DialectSchema = type({
  'annotations?': type("'group' | 'datatype' | 'default'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns'),
  'commentPrefix?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'))
    .describe('Character prefixed to comment strings'),
  'dateTimeFormat?': type("'RFC3339' | 'RFC3339Nano'").describe('Format of timestamps'),
  'delimiter?': type('string')
    .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))
    .describe('Separator between cells; the default is ,'),
  'header?': type('boolean').describe('If true, the results will contain a header row'),
})
  .describe(
    'Dialect are options to change the default CSV output format; https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions',
  )
  .configure({ ref: 'Dialect' })

export type Dialect = typeof DialectSchema.infer

export const DocumentMetaSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  name: 'string',
  'templateID?': 'string',
  'type?': 'string',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  version: 'string',
}).configure({ ref: 'DocumentMeta' })

export type DocumentMeta = typeof DocumentMetaSchema.infer

export const DocumentSchema = type({
  content: type({}),
  id: 'string',
  'labels?': LabelsSchema,
  'links?': type({ 'self?': LinkSchema.describe('The document URL.') }),
  meta: DocumentMetaSchema,
}).configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

export const DocumentCreateSchema = type({
  content: type({}),
  'labels?': type('string[]').describe(
    'An array of label IDs to be added as labels to the document.',
  ),
  meta: DocumentMetaSchema,
  'org?': type('string').describe('The organization Name. Specify either `orgID` or `org`.'),
  'orgID?': type('string').describe('The organization Name. Specify either `orgID` or `org`.'),
}).configure({ ref: 'DocumentCreate' })

export type DocumentCreate = typeof DocumentCreateSchema.infer

export const DocumentListEntrySchema = type({
  id: 'string',
  'labels?': LabelsSchema,
  'links?': type({ 'self?': LinkSchema.describe('The document URL.') }),
  meta: DocumentMetaSchema,
}).configure({ ref: 'DocumentListEntry' })

export type DocumentListEntry = typeof DocumentListEntrySchema.infer

export const DocumentUpdateSchema = type({
  'content?': type({}),
  'meta?': DocumentMetaSchema,
}).configure({ ref: 'DocumentUpdate' })

export type DocumentUpdate = typeof DocumentUpdateSchema.infer

export const DocumentsSchema = type({
  'documents?': type(DocumentListEntrySchema).array(),
}).configure({ ref: 'Documents' })

export type Documents = typeof DocumentsSchema.infer

export const ErrorSchema = type({
  code: type(
    "'internal error' | 'not found' | 'conflict' | 'invalid' | 'unprocessable entity' | 'empty value' | 'unavailable' | 'forbidden' | 'too many requests' | 'unauthorized' | 'method not allowed' | 'request too large' | 'unsupported media type'",
  ).describe('code is the machine-readable error code.'),
  'err?': type('string').describe(
    'err is a stack of errors that occurred during processing of the request. Useful for debugging.',
  ),
  message: type('string').describe('message is a human-readable message.'),
  'op?': type('string').describe(
    'op describes the logical code operation during error. Useful for debugging.',
  ),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const FieldSchema = scope({
  FieldSchema: {
    'alias?': [
      'string',
      '@',
      'Alias overrides the field name in the returned response.  Applies only if type is `func`',
    ],
    'args?': ['FieldSchema[]', '@', 'Args are the arguments to the function'],
    'type?': [
      "'func' | 'field' | 'integer' | 'number' | 'regex' | 'wildcard'",
      '@',
      '`type` describes the field type. `func` is a function. `field` is a field reference.',
    ],
    'value?': [
      'string',
      '@',
      'value is the value of the field.  Meaning of the value is implied by the `type` key',
    ],
  },
})
  .export()
  .FieldSchema.configure({ ref: 'Field' })

export type Field = typeof FieldSchema.infer

export const FlagsSchema = type('unknown').configure({ ref: 'Flags' })

export type Flags = typeof FlagsSchema.infer

export const FluxResponseSchema = type({ 'flux?': 'string' })
  .describe('Rendered flux that backs the check or notification.')
  .configure({ ref: 'FluxResponse' })

export type FluxResponse = typeof FluxResponseSchema.infer

export const FluxSuggestionSchema = type({
  'name?': 'string',
  'params?': type({ '[string]': 'string' }),
}).configure({ ref: 'FluxSuggestion' })

export type FluxSuggestion = typeof FluxSuggestionSchema.infer

export const FluxSuggestionsSchema = type({
  'funcs?': type(FluxSuggestionSchema).array(),
}).configure({ ref: 'FluxSuggestions' })

export type FluxSuggestions = typeof FluxSuggestionsSchema.infer

export const NotificationEndpointTypeSchema = type(
  "'slack' | 'pagerduty' | 'http' | 'telegram'",
).configure({ ref: 'NotificationEndpointType' })

export type NotificationEndpointType = typeof NotificationEndpointTypeSchema.infer

export const NotificationEndpointBaseSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').describe('An optional description of the notification endpoint.'),
  'id?': 'string',
  'labels?': LabelsSchema,
  'links?': type({
    'labels?': LinkSchema.describe('URL to retrieve labels for this endpoint.'),
    'members?': LinkSchema.describe('URL to retrieve members for this endpoint.'),
    'owners?': LinkSchema.describe('URL to retrieve owners for this endpoint.'),
    'self?': LinkSchema.describe('URL for this endpoint.'),
  }),
  name: 'string',
  'orgID?': 'string',
  'status?': type("'active' | 'inactive'").describe('The status of the endpoint.'),
  type: NotificationEndpointTypeSchema,
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userID?': 'string',
}).configure({ ref: 'NotificationEndpointBase' })

export type NotificationEndpointBase = typeof NotificationEndpointBaseSchema.infer

export const HTTPNotificationEndpointSchema = type(NotificationEndpointBaseSchema)
  .and(
    type({
      authMethod: "'none' | 'basic' | 'bearer'",
      'contentTemplate?': 'string',
      'headers?': type({ '[string]': 'string' }).describe('Customized headers.'),
      method: "'POST' | 'GET' | 'PUT'",
      'password?': 'string',
      'token?': 'string',
      url: 'string',
      'username?': 'string',
    }),
  )
  .configure({ ref: 'HTTPNotificationEndpoint' })

export type HTTPNotificationEndpoint = typeof HTTPNotificationEndpointSchema.infer

export const RuleStatusLevelSchema = type("'UNKNOWN' | 'OK' | 'INFO' | 'CRIT' | 'WARN' | 'ANY'")
  .describe('The state to record if check matches a criteria.')
  .configure({ ref: 'RuleStatusLevel' })

export type RuleStatusLevel = typeof RuleStatusLevelSchema.infer

export const StatusRuleSchema = type({
  'count?': 'number.integer',
  'currentLevel?': RuleStatusLevelSchema,
  'period?': 'string',
  'previousLevel?': RuleStatusLevelSchema,
}).configure({ ref: 'StatusRule' })

export type StatusRule = typeof StatusRuleSchema.infer

export const TagRuleSchema = type({
  'key?': 'string',
  'operator?': "'equal' | 'notequal' | 'equalregex' | 'notequalregex'",
  'value?': 'string',
}).configure({ ref: 'TagRule' })

export type TagRule = typeof TagRuleSchema.infer

export const NotificationRuleBaseSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').describe('An optional description of the notification rule.'),
  endpointID: 'string',
  'every?': type('string').describe('The notification repetition interval.'),
  'id?': 'string',
  'labels?': LabelsSchema,
  'lastRunError?': 'string',
  'lastRunStatus?': "'failed' | 'success' | 'canceled'",
  'latestCompleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of latest scheduled, completed run, RFC3339.'),
  'limit?': type('number.integer').describe(
    "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limitEvery cannot be empty.",
  ),
  'limitEvery?': type('number.integer').describe(
    "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limit cannot be empty.",
  ),
  'links?': type({
    'labels?': LinkSchema.describe('URL to retrieve labels for this notification rule.'),
    'members?': LinkSchema.describe('URL to retrieve members for this notification rule.'),
    'owners?': LinkSchema.describe('URL to retrieve owners for this notification rule.'),
    'query?': LinkSchema.describe('URL to retrieve flux script for this notification rule.'),
    'self?': LinkSchema.describe('URL for this endpoint.'),
  }),
  name: type('string').describe('Human-readable name describing the notification rule.'),
  'offset?': type('string').describe(
    'Duration to delay after the schedule, before executing check.',
  ),
  orgID: type('string').describe('The ID of the organization that owns this notification rule.'),
  'ownerID?': type('string').describe('The ID of creator used to create this notification rule.'),
  'runbookLink?': 'string',
  'sleepUntil?': 'string',
  status: TaskStatusTypeSchema,
  statusRules: type(type(StatusRuleSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of status rules the notification rule attempts to match.'),
  'tagRules?': type(TagRuleSchema)
    .array()
    .describe('List of tag rules the notification rule attempts to match.'),
  'taskID?': type('string').describe('The ID of the task associated with this notification rule.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'NotificationRuleBase' })

export type NotificationRuleBase = typeof NotificationRuleBaseSchema.infer

export const HTTPNotificationRuleBaseSchema = type({ type: "'http'", 'url?': 'string' }).configure({
  ref: 'HTTPNotificationRuleBase',
})

export type HTTPNotificationRuleBase = typeof HTTPNotificationRuleBaseSchema.infer

export const HTTPNotificationRuleSchema = type(NotificationRuleBaseSchema)
  .and(HTTPNotificationRuleBaseSchema)
  .configure({ ref: 'HTTPNotificationRule' })

export type HTTPNotificationRule = typeof HTTPNotificationRuleSchema.infer

export const HealthCheckSchema = scope({
  HealthCheckSchema: {
    'checks?': 'HealthCheckSchema[]',
    'commit?': 'string',
    'message?': 'string',
    name: 'string',
    status: "'pass' | 'fail'",
    'version?': 'string',
  },
})
  .export()
  .HealthCheckSchema.configure({ ref: 'HealthCheck' })

export type HealthCheck = typeof HealthCheckSchema.infer

export const InfluxQLQuerySchema = type({
  'bucket?': type('string').describe(
    'Bucket is to be used instead of the database and retention policy specified in the InfluxQL query.',
  ),
  query: type('string').describe('InfluxQL query execute.'),
  'type?': type("'influxql'").describe('The type of query. Must be "influxql".'),
})
  .describe('Query influx using the InfluxQL language')
  .configure({ ref: 'InfluxQLQuery' })

export type InfluxQLQuery = typeof InfluxQLQuerySchema.infer

export const IsOnboardingSchema = type({
  'allowed?': type('boolean').describe(
    'True means that the influxdb instance has NOT had initial setup; false means that the database has been setup.',
  ),
}).configure({ ref: 'IsOnboarding' })

export type IsOnboarding = typeof IsOnboardingSchema.infer

export const LabelCreateRequestSchema = type({
  name: 'string',
  orgID: 'string',
  'properties?': type({ '[string]': 'string' }).describe(
    'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
  ),
}).configure({ ref: 'LabelCreateRequest' })

export type LabelCreateRequest = typeof LabelCreateRequestSchema.infer

export const LabelMappingSchema = type({ 'labelID?': 'string' }).configure({ ref: 'LabelMapping' })

export type LabelMapping = typeof LabelMappingSchema.infer

export const LabelResponseSchema = type({ 'label?': LabelSchema, 'links?': LinksSchema }).configure(
  { ref: 'LabelResponse' },
)

export type LabelResponse = typeof LabelResponseSchema.infer

export const LabelUpdateSchema = type({
  'name?': 'string',
  'properties?': type({ '[string]': 'string' }).describe(
    'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
  ),
}).configure({ ref: 'LabelUpdate' })

export type LabelUpdate = typeof LabelUpdateSchema.infer

export const LabelsResponseSchema = type({
  'labels?': LabelsSchema,
  'links?': LinksSchema,
}).configure({ ref: 'LabelsResponse' })

export type LabelsResponse = typeof LabelsResponseSchema.infer

export const LanguageRequestSchema = type({
  query: type('string').describe('Flux query script to be analyzed'),
})
  .describe('Flux query to be analyzed.')
  .configure({ ref: 'LanguageRequest' })

export type LanguageRequest = typeof LanguageRequestSchema.infer

export const LineProtocolErrorSchema = type({
  code: type(
    "'internal error' | 'not found' | 'conflict' | 'invalid' | 'empty value' | 'unavailable'",
  ).describe('Code is the machine-readable error code.'),
  err: type('string').describe(
    'Err is a stack of errors that occurred during processing of the request. Useful for debugging.',
  ),
  'line?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'First line within sent body containing malformed data',
  ),
  message: type('string').describe('Message is a human-readable message.'),
  op: type('string').describe(
    'Op describes the logical code operation during error. Useful for debugging.',
  ),
}).configure({ ref: 'LineProtocolError' })

export type LineProtocolError = typeof LineProtocolErrorSchema.infer

export const LineProtocolLengthErrorSchema = type({
  code: type("'invalid'").describe('Code is the machine-readable error code.'),
  maxLength: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max length in bytes for a body of line-protocol.',
  ),
  message: type('string').describe('Message is a human-readable message.'),
}).configure({ ref: 'LineProtocolLengthError' })

export type LineProtocolLengthError = typeof LineProtocolLengthErrorSchema.infer

export const LogEventSchema = type({
  'message?': type('string').describe('A description of the event that occurred.'),
  'runID?': type('string').describe('the ID of the task that logged'),
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time event occurred, RFC3339Nano.'),
}).configure({ ref: 'LogEvent' })

export type LogEvent = typeof LogEventSchema.infer

export const LogsSchema = type({ 'events?': type(LogEventSchema).array() }).configure({
  ref: 'Logs',
})

export type Logs = typeof LogsSchema.infer

export const MapVariablePropertiesSchema = type({
  'type?': "'map'",
  'values?': type({ '[string]': 'string' }),
}).configure({ ref: 'MapVariableProperties' })

export type MapVariableProperties = typeof MapVariablePropertiesSchema.infer

export const SlackNotificationEndpointSchema = type(NotificationEndpointBaseSchema)
  .and(
    type({
      'token?': type('string').describe(
        'Specifies the API token string. Specify either `URL` or `Token`.',
      ),
      'url?': type('string').describe(
        'Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.',
      ),
    }),
  )
  .configure({ ref: 'SlackNotificationEndpoint' })

export type SlackNotificationEndpoint = typeof SlackNotificationEndpointSchema.infer

export const PagerDutyNotificationEndpointSchema = type(NotificationEndpointBaseSchema)
  .and(type({ 'clientURL?': 'string', routingKey: 'string' }))
  .configure({ ref: 'PagerDutyNotificationEndpoint' })

export type PagerDutyNotificationEndpoint = typeof PagerDutyNotificationEndpointSchema.infer

export const TelegramNotificationEndpointSchema = type(NotificationEndpointBaseSchema)
  .and(
    type({
      channel: type('string').describe(
        'ID of the telegram channel, a chat_id in https://core.telegram.org/bots/api#sendmessage .',
      ),
      token: type('string').describe(
        'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
      ),
    }),
  )
  .configure({ ref: 'TelegramNotificationEndpoint' })

export type TelegramNotificationEndpoint = typeof TelegramNotificationEndpointSchema.infer

export const NotificationEndpointDiscriminatorSchema = type(
  type(
    type(type(SlackNotificationEndpointSchema).and({ type: "'slack'" })).or(
      type(PagerDutyNotificationEndpointSchema).and({ type: "'pagerduty'" }),
    ),
  ).or(type(HTTPNotificationEndpointSchema).and({ type: "'http'" })),
)
  .or(type(TelegramNotificationEndpointSchema).and({ type: "'telegram'" }))
  .configure({ ref: 'NotificationEndpointDiscriminator' })

export type NotificationEndpointDiscriminator = typeof NotificationEndpointDiscriminatorSchema.infer

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type NotificationEndpoint = typeof NotificationEndpointSchema.infer

export const NotificationEndpointUpdateSchema = type({
  'description?': 'string',
  'name?': 'string',
  'status?': "'active' | 'inactive'",
}).configure({ ref: 'NotificationEndpointUpdate' })

export type NotificationEndpointUpdate = typeof NotificationEndpointUpdateSchema.infer

export const NotificationEndpointsSchema = type({
  'links?': LinksSchema,
  'notificationEndpoints?': type(NotificationEndpointSchema).array(),
}).configure({ ref: 'NotificationEndpoints' })

export type NotificationEndpoints = typeof NotificationEndpointsSchema.infer

export const SlackNotificationRuleBaseSchema = type({
  'channel?': 'string',
  messageTemplate: 'string',
  type: "'slack'",
}).configure({ ref: 'SlackNotificationRuleBase' })

export type SlackNotificationRuleBase = typeof SlackNotificationRuleBaseSchema.infer

export const SlackNotificationRuleSchema = type(NotificationRuleBaseSchema)
  .and(SlackNotificationRuleBaseSchema)
  .configure({ ref: 'SlackNotificationRule' })

export type SlackNotificationRule = typeof SlackNotificationRuleSchema.infer

export const SMTPNotificationRuleBaseSchema = type({
  'bodyTemplate?': 'string',
  subjectTemplate: 'string',
  to: 'string',
  type: "'smtp'",
}).configure({ ref: 'SMTPNotificationRuleBase' })

export type SMTPNotificationRuleBase = typeof SMTPNotificationRuleBaseSchema.infer

export const SMTPNotificationRuleSchema = type(NotificationRuleBaseSchema)
  .and(SMTPNotificationRuleBaseSchema)
  .configure({ ref: 'SMTPNotificationRule' })

export type SMTPNotificationRule = typeof SMTPNotificationRuleSchema.infer

export const PagerDutyNotificationRuleBaseSchema = type({
  messageTemplate: 'string',
  type: "'pagerduty'",
}).configure({ ref: 'PagerDutyNotificationRuleBase' })

export type PagerDutyNotificationRuleBase = typeof PagerDutyNotificationRuleBaseSchema.infer

export const PagerDutyNotificationRuleSchema = type(NotificationRuleBaseSchema)
  .and(PagerDutyNotificationRuleBaseSchema)
  .configure({ ref: 'PagerDutyNotificationRule' })

export type PagerDutyNotificationRule = typeof PagerDutyNotificationRuleSchema.infer

export const TelegramNotificationRuleBaseSchema = type({
  'disableWebPagePreview?': type('boolean').describe(
    'Disables preview of web links in the sent messages when "true". Defaults to "false" .',
  ),
  messageTemplate: type('string').describe('The message template as a flux interpolated string.'),
  'parseMode?': type("'MarkdownV2' | 'HTML' | 'Markdown'").describe(
    'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options . Defaults to "MarkdownV2" .',
  ),
  type: type("'telegram'").describe(
    'The discriminator between other types of notification rules is "telegram".',
  ),
  channel: 'unknown',
}).configure({ ref: 'TelegramNotificationRuleBase' })

export type TelegramNotificationRuleBase = typeof TelegramNotificationRuleBaseSchema.infer

export const TelegramNotificationRuleSchema = type(NotificationRuleBaseSchema)
  .and(TelegramNotificationRuleBaseSchema)
  .configure({ ref: 'TelegramNotificationRule' })

export type TelegramNotificationRule = typeof TelegramNotificationRuleSchema.infer

export const NotificationRuleDiscriminatorSchema = type(
  type(
    type(
      type(type(SlackNotificationRuleSchema).and({ type: "'slack'" })).or(
        type(SMTPNotificationRuleSchema).and({ type: "'smtp'" }),
      ),
    ).or(type(PagerDutyNotificationRuleSchema).and({ type: "'pagerduty'" })),
  ).or(type(HTTPNotificationRuleSchema).and({ type: "'http'" })),
)
  .or(type(TelegramNotificationRuleSchema).and({ type: "'telegram'" }))
  .configure({ ref: 'NotificationRuleDiscriminator' })

export type NotificationRuleDiscriminator = typeof NotificationRuleDiscriminatorSchema.infer

export const NotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type NotificationRule = typeof NotificationRuleSchema.infer

export const NotificationRuleUpdateSchema = type({
  'description?': 'string',
  'name?': 'string',
  'status?': "'active' | 'inactive'",
}).configure({ ref: 'NotificationRuleUpdate' })

export type NotificationRuleUpdate = typeof NotificationRuleUpdateSchema.infer

export const NotificationRulesSchema = type({
  'links?': LinksSchema,
  'notificationRules?': type(NotificationRuleSchema).array(),
}).configure({ ref: 'NotificationRules' })

export type NotificationRules = typeof NotificationRulesSchema.infer

export const OnboardingRequestSchema = type({
  bucket: 'string',
  org: 'string',
  'password?': 'string',
  'retentionPeriodHrs?': type('number.integer').describe(
    "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
  ),
  'retentionPeriodSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'token?': type('string').describe(
    'Authentication token to set on the initial user. If not specified, the server will generate a token.\n',
  ),
  username: 'string',
}).configure({ ref: 'OnboardingRequest' })

export type OnboardingRequest = typeof OnboardingRequestSchema.infer

export const OrganizationSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'id?': 'string',
  'links?': type({
    'buckets?': LinkSchema,
    'dashboards?': LinkSchema,
    'labels?': LinkSchema,
    'members?': LinkSchema,
    'owners?': LinkSchema,
    'secrets?': LinkSchema,
    'self?': LinkSchema,
    'tasks?': LinkSchema,
  }),
  name: 'string',
  'status?': type("'active' | 'inactive'").describe('If inactive the organization is inactive.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const UserResponseSchema = type({
  'id?': 'string',
  'links?': type({ 'self?': 'string.url' }),
  name: 'string',
  'oauthID?': 'string',
  'status?': type("'active' | 'inactive'").describe('If inactive the user is inactive.'),
}).configure({ ref: 'UserResponse' })

export type UserResponse = typeof UserResponseSchema.infer

export const OnboardingResponseSchema = type({
  'auth?': AuthorizationSchema,
  'bucket?': BucketSchema,
  'org?': OrganizationSchema,
  'user?': UserResponseSchema,
}).configure({ ref: 'OnboardingResponse' })

export type OnboardingResponse = typeof OnboardingResponseSchema.infer

export const OrganizationsSchema = type({
  'links?': LinksSchema,
  'orgs?': type(OrganizationSchema).array(),
}).configure({ ref: 'Organizations' })

export type Organizations = typeof OrganizationsSchema.infer

export const PasswordResetBodySchema = type({ password: 'string' }).configure({
  ref: 'PasswordResetBody',
})

export type PasswordResetBody = typeof PasswordResetBodySchema.infer

export const PatchRetentionRuleSchema = type({
  'everySeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
    ),
  'shardGroupDurationSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Shard duration measured in seconds.'),
  type: "'expire'",
})
  .describe('Updates to a rule to expire or retain data.')
  .configure({ ref: 'PatchRetentionRule' })

export type PatchRetentionRule = typeof PatchRetentionRuleSchema.infer

export const PatchRetentionRulesSchema = type(PatchRetentionRuleSchema)
  .array()
  .describe('Updates to rules to expire or retain data. No rules means no updates.')
  .configure({ ref: 'PatchRetentionRules' })

export type PatchRetentionRules = typeof PatchRetentionRulesSchema.infer

export const PatchBucketRequestSchema = type({
  'description?': 'string',
  'name?': 'string',
  'retentionRules?': PatchRetentionRulesSchema,
})
  .describe('Updates to an existing bucket resource.')
  .configure({ ref: 'PatchBucketRequest' })

export type PatchBucketRequest = typeof PatchBucketRequestSchema.infer

export const PatchOrganizationRequestSchema = type({
  'description?': type('string').describe('New description to set on the organization'),
  'name?': type('string').describe('New name to set on the organization'),
}).configure({ ref: 'PatchOrganizationRequest' })

export type PatchOrganizationRequest = typeof PatchOrganizationRequestSchema.infer

export const PostBucketRequestSchema = type({
  'description?': 'string',
  name: 'string',
  orgID: 'string',
  retentionRules: RetentionRulesSchema,
  'rp?': 'string',
  'schemaType?': SchemaTypeSchema,
}).configure({ ref: 'PostBucketRequest' })

export type PostBucketRequest = typeof PostBucketRequestSchema.infer

export const PostCheckSchema = CheckDiscriminatorSchema

export type PostCheck = typeof PostCheckSchema.infer

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type PostNotificationEndpoint = typeof PostNotificationEndpointSchema.infer

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type PostNotificationRule = typeof PostNotificationRuleSchema.infer

export const PostOrganizationRequestSchema = type({
  'description?': 'string',
  name: 'string',
}).configure({ ref: 'PostOrganizationRequest' })

export type PostOrganizationRequest = typeof PostOrganizationRequestSchema.infer

export const QuerySchema = type({
  'dialect?': DialectSchema,
  'extern?': FileSchema,
  'now?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Specifies the time that should be reported as "now" in the query. Default is the server\'s now time.',
  ),
  'params?': type('unknown').describe(
    'Enumeration of key/value pairs that respresent parameters to be injected into query (can only specify either this field or extern and not both)\n',
  ),
  query: type('string').describe('Query script to execute.'),
  'type?': type("'flux'").describe('The type of query. Must be "flux".'),
})
  .describe('Query influx using the Flux language')
  .configure({ ref: 'Query' })

export type Query = typeof QuerySchema.infer

export const QueryVariablePropertiesSchema = type({
  'type?': "'query'",
  'values?': type({ 'language?': 'string', 'query?': 'string' }),
}).configure({ ref: 'QueryVariableProperties' })

export type QueryVariableProperties = typeof QueryVariablePropertiesSchema.infer

export const ReadySchema = type({
  'started?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'ready'",
  'up?': 'string',
}).configure({ ref: 'Ready' })

export type Ready = typeof ReadySchema.infer

export const ResourceMemberSchema = type(UserResponseSchema)
  .and(type({ 'role?': "'member'" }))
  .configure({ ref: 'ResourceMember' })

export type ResourceMember = typeof ResourceMemberSchema.infer

export const ResourceMembersSchema = type({
  'links?': type({ 'self?': 'string.url' }),
  'users?': type(ResourceMemberSchema).array(),
}).configure({ ref: 'ResourceMembers' })

export type ResourceMembers = typeof ResourceMembersSchema.infer

export const ResourceOwnerSchema = type(UserResponseSchema)
  .and(type({ 'role?': "'owner'" }))
  .configure({ ref: 'ResourceOwner' })

export type ResourceOwner = typeof ResourceOwnerSchema.infer

export const ResourceOwnersSchema = type({
  'links?': type({ 'self?': 'string.url' }),
  'users?': type(ResourceOwnerSchema).array(),
}).configure({ ref: 'ResourceOwners' })

export type ResourceOwners = typeof ResourceOwnersSchema.infer

export const RoutesSchema = type({
  'authorizations?': 'string.url',
  'buckets?': 'string.url',
  'dashboards?': 'string.url',
  'external?': type({ 'statusFeed?': 'string.url' }),
  'flags?': 'string.url',
  'me?': 'string.url',
  'orgs?': 'string.url',
  'query?': type({
    'analyze?': 'string.url',
    'ast?': 'string.url',
    'self?': 'string.url',
    'suggestions?': 'string.url',
  }),
  'setup?': 'string.url',
  'signin?': 'string.url',
  'signout?': 'string.url',
  'sources?': 'string.url',
  'system?': type({ 'debug?': 'string.url', 'health?': 'string.url', 'metrics?': 'string.url' }),
  'tasks?': 'string.url',
  'telegrafs?': 'string.url',
  'users?': 'string.url',
  'variables?': 'string.url',
  'write?': 'string.url',
}).configure({ ref: 'Routes' })

export type Routes = typeof RoutesSchema.infer

export const RunSchema = type({
  'finishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time run finished executing, RFC3339Nano.'),
  'id?': 'string',
  'links?': type({ 'retry?': 'string.url', 'self?': 'string.url', 'task?': 'string.url' }),
  'log?': type(LogEventSchema).array().describe('An array of logs associated with the run.'),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time run was manually requested, RFC3339Nano.'),
  'scheduledFor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time used for run\'s "now" option, RFC3339.'),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time run started executing, RFC3339Nano.'),
  'status?': "'scheduled' | 'started' | 'failed' | 'success' | 'canceled'",
  'taskID?': 'string',
}).configure({ ref: 'Run' })

export type Run = typeof RunSchema.infer

export const RunManuallySchema = type({
  'scheduledFor?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.'),
}).configure({ ref: 'RunManually' })

export type RunManually = typeof RunManuallySchema.infer

export const RunsSchema = type({
  'links?': LinksSchema,
  'runs?': type(RunSchema).array(),
}).configure({ ref: 'Runs' })

export type Runs = typeof RunsSchema.infer

export const ScraperTargetRequestSchema = type({
  'allowInsecure?': type('boolean').describe('Skip TLS verification on endpoint.'),
  'bucketID?': type('string').describe('The ID of the bucket to write to.'),
  'name?': type('string').describe('The name of the scraper target.'),
  'orgID?': type('string').describe('The organization ID.'),
  'type?': type("'prometheus'").describe('The type of the metrics to be parsed.'),
  'url?': type('string').describe('The URL of the metrics endpoint.'),
}).configure({ ref: 'ScraperTargetRequest' })

export type ScraperTargetRequest = typeof ScraperTargetRequestSchema.infer

export const ScraperTargetResponseSchema = type(ScraperTargetRequestSchema)
  .and(
    type({
      'bucket?': type('string').describe('The bucket name.'),
      'id?': 'string',
      'links?': type({
        'bucket?': LinkSchema,
        'members?': LinkSchema,
        'organization?': LinkSchema,
        'owners?': LinkSchema,
        'self?': LinkSchema,
      }),
      'org?': type('string').describe('The name of the organization.'),
    }),
  )
  .configure({ ref: 'ScraperTargetResponse' })

export type ScraperTargetResponse = typeof ScraperTargetResponseSchema.infer

export const ScraperTargetResponsesSchema = type({
  'configurations?': type(ScraperTargetResponseSchema).array(),
}).configure({ ref: 'ScraperTargetResponses' })

export type ScraperTargetResponses = typeof ScraperTargetResponsesSchema.infer

export const SecretKeysSchema = type({ 'secrets?': 'string[]' }).configure({ ref: 'SecretKeys' })

export type SecretKeys = typeof SecretKeysSchema.infer

export const SecretKeysResponseSchema = type(SecretKeysSchema)
  .and(type({ 'links?': type({ 'org?': 'string', 'self?': 'string' }) }))
  .configure({ ref: 'SecretKeysResponse' })

export type SecretKeysResponse = typeof SecretKeysResponseSchema.infer

export const SecretsSchema = type({ '[string]': 'string' }).configure({ ref: 'Secrets' })

export type Secrets = typeof SecretsSchema.infer

export const SourceSchema = type({
  'default?': 'boolean',
  'defaultRP?': 'string',
  'id?': 'string',
  'insecureSkipVerify?': 'boolean',
  'languages?': type("'flux' | 'influxql'").array(),
  'links?': type({
    'buckets?': 'string',
    'health?': 'string',
    'query?': 'string',
    'self?': 'string',
  }),
  'metaUrl?': 'string.url',
  'name?': 'string',
  'orgID?': 'string',
  'password?': 'string',
  'sharedSecret?': 'string',
  'telegraf?': 'string',
  'token?': 'string',
  'type?': "'v1' | 'v2' | 'self'",
  'url?': 'string.url',
  'username?': 'string',
}).configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const SourcesSchema = type({
  'links?': type({ 'self?': 'string.url' }),
  'sources?': type(SourceSchema).array(),
}).configure({ ref: 'Sources' })

export type Sources = typeof SourcesSchema.infer

export const TemplateKindSchema = type(
  "'Bucket' | 'Check' | 'CheckDeadman' | 'CheckThreshold' | 'Dashboard' | 'Label' | 'NotificationEndpoint' | 'NotificationEndpointHTTP' | 'NotificationEndpointPagerDuty' | 'NotificationEndpointSlack' | 'NotificationRule' | 'Task' | 'Telegraf' | 'Variable'",
).configure({ ref: 'TemplateKind' })

export type TemplateKind = typeof TemplateKindSchema.infer

export const StackSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'events?': type(
    type({
      'description?': 'string',
      'eventType?': 'string',
      'name?': 'string',
      'resources?': type(
        type({
          'apiVersion?': 'string',
          'associations?': type(
            type({ 'kind?': TemplateKindSchema, 'metaName?': 'string' }),
          ).array(),
          'kind?': TemplateKindSchema,
          'links?': type({ 'self?': 'string' }),
          'resourceID?': 'string',
          'templateMetaName?': 'string',
        }),
      ).array(),
      'sources?': 'string[]',
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'urls?': 'string[]',
    }),
  ).array(),
  'id?': 'string',
  'orgID?': 'string',
}).configure({ ref: 'Stack' })

export type Stack = typeof StackSchema.infer

export const TaskSchema = type({
  'authorizationID?': type('string').describe(
    'The ID of the authorization used when this task communicates with the query engine.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'cron?': type('string').describe(
    "A task repetition schedule in the form '* * * * * *'; parsed from Flux.",
  ),
  'description?': type('string').describe('An optional description of the task.'),
  'every?': type('string').describe('A simple task repetition schedule; parsed from Flux.'),
  flux: type('string').describe('The Flux script to run for this task.'),
  id: 'string',
  'labels?': LabelsSchema,
  'lastRunError?': 'string',
  'lastRunStatus?': "'failed' | 'success' | 'canceled'",
  'latestCompleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of latest scheduled, completed run, RFC3339.'),
  'links?': type({
    'labels?': LinkSchema,
    'logs?': LinkSchema,
    'members?': LinkSchema,
    'owners?': LinkSchema,
    'runs?': LinkSchema,
    'self?': LinkSchema,
  }),
  name: type('string').describe('The name of the task.'),
  'offset?': type('string').describe(
    'Duration to delay after the schedule, before executing the task; parsed from flux, if set to zero it will remove this option and use 0 as the default.',
  ),
  'org?': type('string').describe('The name of the organization that owns this Task.'),
  orgID: type('string').describe('The ID of the organization that owns this Task.'),
  'status?': TaskStatusTypeSchema,
  'type?': type('string').describe(
    'The type of task, this can be used for filtering tasks on list actions.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Task' })

export type Task = typeof TaskSchema.infer

export const TaskCreateRequestSchema = type({
  'description?': type('string').describe('An optional description of the task.'),
  flux: type('string').describe('The Flux script to run for this task.'),
  'org?': type('string').describe('The name of the organization that owns this Task.'),
  'orgID?': type('string').describe('The ID of the organization that owns this Task.'),
  'status?': TaskStatusTypeSchema,
}).configure({ ref: 'TaskCreateRequest' })

export type TaskCreateRequest = typeof TaskCreateRequestSchema.infer

export const TaskUpdateRequestSchema = type({
  'cron?': type('string').describe("Override the 'cron' option in the flux script."),
  'description?': type('string').describe('An optional description of the task.'),
  'every?': type('string').describe("Override the 'every' option in the flux script."),
  'flux?': type('string').describe('The Flux script to run for this task.'),
  'name?': type('string').describe("Override the 'name' option in the flux script."),
  'offset?': type('string').describe("Override the 'offset' option in the flux script."),
  'status?': TaskStatusTypeSchema,
}).configure({ ref: 'TaskUpdateRequest' })

export type TaskUpdateRequest = typeof TaskUpdateRequestSchema.infer

export const TasksSchema = type({
  'links?': LinksSchema,
  'tasks?': type(TaskSchema).array(),
}).configure({ ref: 'Tasks' })

export type Tasks = typeof TasksSchema.infer

export const TelegrafRequestSchema = type({
  'config?': 'string',
  'description?': 'string',
  'metadata?': type({ 'buckets?': 'string[]' }),
  'name?': 'string',
  'orgID?': 'string',
}).configure({ ref: 'TelegrafRequest' })

export type TelegrafRequest = typeof TelegrafRequestSchema.infer

export const TelegrafSchema = type(TelegrafRequestSchema)
  .and(
    type({
      'id?': 'string',
      'labels?': LabelsSchema,
      'links?': type({
        'labels?': LinkSchema,
        'members?': LinkSchema,
        'owners?': LinkSchema,
        'self?': LinkSchema,
      }),
    }),
  )
  .configure({ ref: 'Telegraf' })

export type Telegraf = typeof TelegrafSchema.infer

export const TelegrafPluginSchema = type({
  'config?': 'string',
  'description?': 'string',
  'name?': 'string',
  'type?': 'string',
}).configure({ ref: 'TelegrafPlugin' })

export type TelegrafPlugin = typeof TelegrafPluginSchema.infer

export const TelegrafPluginsSchema = type({
  'os?': 'string',
  'plugins?': type(TelegrafPluginSchema).array(),
  'version?': 'string',
}).configure({ ref: 'TelegrafPlugins' })

export type TelegrafPlugins = typeof TelegrafPluginsSchema.infer

export const TelegrafsSchema = type({ 'configurations?': type(TelegrafSchema).array() }).configure({
  ref: 'Telegrafs',
})

export type Telegrafs = typeof TelegrafsSchema.infer

export const TemplateSchema = type(
  type({
    'apiVersion?': 'string',
    'kind?': TemplateKindSchema,
    'meta?': type({ 'name?': 'string' }),
    'spec?': type({}),
  }),
)
  .array()
  .configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const TemplateApplySchema = type({
  'actions?': type(
    type(type({ 'action?': "'skipKind'", 'properties?': type({ kind: TemplateKindSchema }) })).or(
      type({
        'action?': "'skipResource'",
        'properties?': type({ kind: TemplateKindSchema, resourceTemplateName: 'string' }),
      }),
    ),
  ).array(),
  'dryRun?': 'boolean',
  'envRefs?': type({ '[string]': 'string | number.integer | number | boolean' }),
  'orgID?': 'string',
  'remotes?': type(type({ 'contentType?': 'string', url: 'string' })).array(),
  'secrets?': type({ '[string]': 'string' }),
  'stackID?': 'string',
  'template?': type({
    'contentType?': 'string',
    'contents?': TemplateSchema,
    'sources?': 'string[]',
  }),
  'templates?': type(
    type({ 'contentType?': 'string', 'contents?': TemplateSchema, 'sources?': 'string[]' }),
  ).array(),
}).configure({ ref: 'TemplateApply' })

export type TemplateApply = typeof TemplateApplySchema.infer

export const TemplateChartSchema = type({
  'height?': 'number.integer',
  'properties?': ViewPropertiesSchema,
  'width?': 'number.integer',
  'xPos?': 'number.integer',
  'yPos?': 'number.integer',
}).configure({ ref: 'TemplateChart' })

export type TemplateChart = typeof TemplateChartSchema.infer

export const TemplateEnvReferencesSchema = type(
  type({
    'defaultValue?': type('string | number.integer | number | boolean | null').describe(
      'Default value that will be provided for the reference when no value is provided',
    ),
    envRefKey: type('string').describe(
      'Key identified as environment reference and is the key identified in the template',
    ),
    resourceField: type('string').describe('Field the environment reference corresponds too'),
    'value?': type('string | number.integer | number | boolean | null').describe(
      'Value provided to fulfill reference',
    ),
  }),
)
  .array()
  .configure({ ref: 'TemplateEnvReferences' })

export type TemplateEnvReferences = typeof TemplateEnvReferencesSchema.infer

export const TemplateExportByIDSchema = type({
  'orgIDs?': type(
    type({
      'orgID?': 'string',
      'resourceFilters?': type({
        'byLabel?': 'string[]',
        'byResourceKind?': type(TemplateKindSchema).array(),
      }),
    }),
  ).array(),
  'resources?': type({
    id: 'string',
    kind: TemplateKindSchema,
    'name?': type('string').describe(
      'if defined with id, name is used for resource exported by id. if defined independently, resources strictly matching name are exported',
    ),
  }),
  'stackID?': 'string',
}).configure({ ref: 'TemplateExportByID' })

export type TemplateExportByID = typeof TemplateExportByIDSchema.infer

export const TemplateExportByNameSchema = type({
  'orgIDs?': type(
    type({
      'orgID?': 'string',
      'resourceFilters?': type({
        'byLabel?': 'string[]',
        'byResourceKind?': type(TemplateKindSchema).array(),
      }),
    }),
  ).array(),
  'resources?': type({ kind: TemplateKindSchema, name: 'string' }),
  'stackID?': 'string',
}).configure({ ref: 'TemplateExportByName' })

export type TemplateExportByName = typeof TemplateExportByNameSchema.infer

export const VariablePropertiesSchema = type(
  type(QueryVariablePropertiesSchema).or(ConstantVariablePropertiesSchema),
)
  .or(MapVariablePropertiesSchema)
  .configure({ ref: 'VariableProperties' })

export type VariableProperties = typeof VariablePropertiesSchema.infer

export const TemplateSummaryLabelSchema = type({
  'envReferences?': TemplateEnvReferencesSchema,
  'id?': 'string',
  'kind?': TemplateKindSchema,
  'name?': 'string',
  'orgID?': 'string',
  'properties?': type({ 'color?': 'string', 'description?': 'string' }),
  'templateMetaName?': 'string',
}).configure({ ref: 'TemplateSummaryLabel' })

export type TemplateSummaryLabel = typeof TemplateSummaryLabelSchema.infer

export const TemplateSummarySchema = type({
  'diff?': type({
    'buckets?': type(
      type({
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'new?': type({
          'description?': 'string',
          'name?': 'string',
          'retentionRules?': RetentionRulesSchema,
        }),
        'old?': type({
          'description?': 'string',
          'name?': 'string',
          'retentionRules?': RetentionRulesSchema,
        }),
        'stateStatus?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'checks?': type(
      type({
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'new?': CheckDiscriminatorSchema,
        'old?': CheckDiscriminatorSchema,
        'stateStatus?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'dashboards?': type(
      type({
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'new?': type({
          'charts?': type(TemplateChartSchema).array(),
          'description?': 'string',
          'name?': 'string',
        }),
        'old?': type({
          'charts?': type(TemplateChartSchema).array(),
          'description?': 'string',
          'name?': 'string',
        }),
        'stateStatus?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'labelMappings?': type(
      type({
        'labelID?': 'string',
        'labelName?': 'string',
        'labelTemplateMetaName?': 'string',
        'resourceID?': 'string',
        'resourceName?': 'string',
        'resourceTemplateMetaName?': 'string',
        'resourceType?': 'string',
        'status?': 'string',
      }),
    ).array(),
    'labels?': type(
      type({
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'new?': type({ 'color?': 'string', 'description?': 'string', 'name?': 'string' }),
        'old?': type({ 'color?': 'string', 'description?': 'string', 'name?': 'string' }),
        'stateStatus?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'notificationEndpoints?': type(
      type({
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'new?': NotificationEndpointDiscriminatorSchema,
        'old?': NotificationEndpointDiscriminatorSchema,
        'stateStatus?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'notificationRules?': type(
      type({
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'new?': type({
          'description?': 'string',
          'endpointID?': 'string',
          'endpointName?': 'string',
          'endpointType?': 'string',
          'every?': 'string',
          'messageTemplate?': 'string',
          'name?': 'string',
          'offset?': 'string',
          'status?': 'string',
          'statusRules?': type(
            type({ 'currentLevel?': 'string', 'previousLevel?': 'string' }),
          ).array(),
          'tagRules?': type(
            type({ 'key?': 'string', 'operator?': 'string', 'value?': 'string' }),
          ).array(),
        }),
        'old?': type({
          'description?': 'string',
          'endpointID?': 'string',
          'endpointName?': 'string',
          'endpointType?': 'string',
          'every?': 'string',
          'messageTemplate?': 'string',
          'name?': 'string',
          'offset?': 'string',
          'status?': 'string',
          'statusRules?': type(
            type({ 'currentLevel?': 'string', 'previousLevel?': 'string' }),
          ).array(),
          'tagRules?': type(
            type({ 'key?': 'string', 'operator?': 'string', 'value?': 'string' }),
          ).array(),
        }),
        'stateStatus?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'tasks?': type(
      type({
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'new?': type({
          'cron?': 'string',
          'description?': 'string',
          'every?': 'string',
          'name?': 'string',
          'offset?': 'string',
          'query?': 'string',
          'status?': 'string',
        }),
        'old?': type({
          'cron?': 'string',
          'description?': 'string',
          'every?': 'string',
          'name?': 'string',
          'offset?': 'string',
          'query?': 'string',
          'status?': 'string',
        }),
        'stateStatus?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'telegrafConfigs?': type(
      type({
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'new?': TelegrafRequestSchema,
        'old?': TelegrafRequestSchema,
        'stateStatus?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'variables?': type(
      type({
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'new?': type({
          'args?': VariablePropertiesSchema,
          'description?': 'string',
          'name?': 'string',
        }),
        'old?': type({
          'args?': VariablePropertiesSchema,
          'description?': 'string',
          'name?': 'string',
        }),
        'stateStatus?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
  }),
  'errors?': type(
    type({
      'fields?': 'string[]',
      'indexes?': 'number.integer[]',
      'kind?': TemplateKindSchema,
      'reason?': 'string',
    }),
  ).array(),
  'sources?': 'string[]',
  'stackID?': 'string',
  'summary?': type({
    'buckets?': type(
      type({
        'description?': 'string',
        'envReferences?': TemplateEnvReferencesSchema,
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'labelAssociations?': type(TemplateSummaryLabelSchema).array(),
        'name?': 'string',
        'orgID?': 'string',
        'retentionPeriod?': 'number.integer',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'checks?': type(
      type(CheckDiscriminatorSchema).and(
        type({
          'envReferences?': TemplateEnvReferencesSchema,
          'kind?': TemplateKindSchema,
          'labelAssociations?': type(TemplateSummaryLabelSchema).array(),
          'templateMetaName?': 'string',
        }),
      ),
    ).array(),
    'dashboards?': type(
      type({
        'charts?': type(TemplateChartSchema).array(),
        'description?': 'string',
        'envReferences?': TemplateEnvReferencesSchema,
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'labelAssociations?': type(TemplateSummaryLabelSchema).array(),
        'name?': 'string',
        'orgID?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'labelMappings?': type(
      type({
        'labelID?': 'string',
        'labelName?': 'string',
        'labelTemplateMetaName?': 'string',
        'resourceID?': 'string',
        'resourceName?': 'string',
        'resourceTemplateMetaName?': 'string',
        'resourceType?': 'string',
        'status?': 'string',
      }),
    ).array(),
    'labels?': type(TemplateSummaryLabelSchema).array(),
    'missingEnvRefs?': 'string[]',
    'missingSecrets?': 'string[]',
    'notificationEndpoints?': type(
      type(NotificationEndpointDiscriminatorSchema).and(
        type({
          'envReferences?': TemplateEnvReferencesSchema,
          'kind?': TemplateKindSchema,
          'labelAssociations?': type(TemplateSummaryLabelSchema).array(),
          'templateMetaName?': 'string',
        }),
      ),
    ).array(),
    'notificationRules?': type(
      type({
        'description?': 'string',
        'endpointID?': 'string',
        'endpointTemplateMetaName?': 'string',
        'endpointType?': 'string',
        'envReferences?': TemplateEnvReferencesSchema,
        'every?': 'string',
        'kind?': TemplateKindSchema,
        'labelAssociations?': type(TemplateSummaryLabelSchema).array(),
        'messageTemplate?': 'string',
        'name?': 'string',
        'offset?': 'string',
        'status?': 'string',
        'statusRules?': type(
          type({ 'currentLevel?': 'string', 'previousLevel?': 'string' }),
        ).array(),
        'tagRules?': type(
          type({ 'key?': 'string', 'operator?': 'string', 'value?': 'string' }),
        ).array(),
        'templateMetaName?': 'string',
      }),
    ).array(),
    'tasks?': type(
      type({
        'cron?': 'string',
        'description?': 'string',
        'envReferences?': TemplateEnvReferencesSchema,
        'every?': 'string',
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'name?': 'string',
        'offset?': 'string',
        'query?': 'string',
        'status?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
    'telegrafConfigs?': type(
      type(TelegrafRequestSchema).and(
        type({
          'envReferences?': TemplateEnvReferencesSchema,
          'kind?': TemplateKindSchema,
          'labelAssociations?': type(TemplateSummaryLabelSchema).array(),
          'templateMetaName?': 'string',
        }),
      ),
    ).array(),
    'variables?': type(
      type({
        'arguments?': VariablePropertiesSchema,
        'description?': 'string',
        'envReferences?': TemplateEnvReferencesSchema,
        'id?': 'string',
        'kind?': TemplateKindSchema,
        'labelAssociations?': type(TemplateSummaryLabelSchema).array(),
        'name?': 'string',
        'orgID?': 'string',
        'templateMetaName?': 'string',
      }),
    ).array(),
  }),
}).configure({ ref: 'TemplateSummary' })

export type TemplateSummary = typeof TemplateSummarySchema.infer

export const UserSchema = type({
  'id?': 'string',
  name: 'string',
  'oauthID?': 'string',
  'status?': type("'active' | 'inactive'").describe('If inactive the user is inactive.'),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UsersSchema = type({
  'links?': type({ 'self?': 'string.url' }),
  'users?': type(UserResponseSchema).array(),
}).configure({ ref: 'Users' })

export type Users = typeof UsersSchema.infer

export const VariableSchema = type({
  arguments: VariablePropertiesSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'id?': 'string',
  'labels?': LabelsSchema,
  'links?': type({ 'labels?': 'string.url', 'org?': 'string.url', 'self?': 'string.url' }),
  name: 'string',
  orgID: 'string',
  'selected?': 'string[]',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Variable' })

export type Variable = typeof VariableSchema.infer

export const VariablesSchema = type({ 'variables?': type(VariableSchema).array() }).configure({
  ref: 'Variables',
})

export type Variables = typeof VariablesSchema.infer

export const ViewSchema = type({
  'id?': 'string',
  'links?': type({ 'self?': 'string' }),
  name: 'string',
  properties: ViewPropertiesSchema,
}).configure({ ref: 'View' })

export type View = typeof ViewSchema.infer

export const ViewsSchema = type({
  'links?': type({ 'self?': 'string' }),
  'views?': type(ViewSchema).array(),
}).configure({ ref: 'Views' })

export type Views = typeof ViewsSchema.infer

export const WritePrecisionSchema = type("'ms' | 's' | 'us' | 'ns'").configure({
  ref: 'WritePrecision',
})

export type WritePrecision = typeof WritePrecisionSchema.infer

export const AfterParamsSchema = resolver(type('string'))
export const DescendingParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 100'),
)
export const OffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const SortByParamsSchema = resolver(type('string'))
export const TraceSpanParamsSchema = resolver(type('string'))

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const ServerErrorResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Non 2XX error response from server.',
}
