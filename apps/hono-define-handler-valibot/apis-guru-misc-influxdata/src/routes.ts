import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NodeTypeSchema = v.pipe(v.string(), v.description('Type of AST node'))

export type NodeType = v.InferOutput<typeof NodeTypeSchema>

export const BadStatementSchema = v.pipe(
  v.partial(
    v.object({ text: v.pipe(v.string(), v.description('Raw source text')), type: NodeTypeSchema }),
  ),
  v.description('A placeholder for statements for which no correct statement nodes can be created'),
)

export type BadStatement = v.InferOutput<typeof BadStatementSchema>

export const IdentifierSchema = v.pipe(
  v.partial(v.object({ name: v.string(), type: NodeTypeSchema })),
  v.description('A valid Flux identifier'),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const StringLiteralSchema = v.pipe(
  v.partial(v.object({ type: NodeTypeSchema, value: v.string() })),
  v.description('Expressions begin and end with double quote marks'),
)

export type StringLiteral = v.InferOutput<typeof StringLiteralSchema>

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
    "Represents an instant in time with nanosecond precision using the syntax of golang's RFC3339 Nanosecond variant",
  ),
)

export type DateTimeLiteral = v.InferOutput<typeof DateTimeLiteralSchema>

export const DurationSchema = v.pipe(
  v.partial(
    v.object({
      magnitude: v.pipe(v.number(), v.integer()),
      type: NodeTypeSchema,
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
  v.partial(v.object({ id: IdentifierSchema, type: NodeTypeSchema })),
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
  id?: v.InferOutput<typeof IdentifierSchema> | undefined
  init?: v.InferOutput<typeof ExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const VariableAssignmentSchema: v.GenericSchema<VariableAssignmentType> = v.pipe(
  v.partial(
    v.object({ id: IdentifierSchema, init: v.lazy(() => ExpressionSchema), type: NodeTypeSchema }),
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
  elements?: v.InferOutput<typeof ExpressionSchema>[] | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const ArrayExpressionSchema: v.GenericSchema<ArrayExpressionType> = v.pipe(
  v.partial(
    v.object({
      elements: v.pipe(
        v.array(v.lazy(() => ExpressionSchema)),
        v.description('Elements of the array'),
      ),
      type: NodeTypeSchema,
    }),
  ),
  v.description('Used to create and directly specify the elements of an array object'),
)

export type ArrayExpression = v.InferOutput<typeof ArrayExpressionSchema>

type DictExpressionType = {
  elements?: v.InferOutput<typeof DictItemSchema>[] | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const DictExpressionSchema: v.GenericSchema<DictExpressionType> = v.pipe(
  v.partial(
    v.object({
      elements: v.pipe(
        v.array(v.lazy(() => DictItemSchema)),
        v.description('Elements of the dictionary'),
      ),
      type: NodeTypeSchema,
    }),
  ),
  v.description('Used to create and directly specify the elements of a dictionary'),
)

export type DictExpression = v.InferOutput<typeof DictExpressionSchema>

type DictItemType = {
  key?: v.InferOutput<typeof ExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  val?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const DictItemSchema: v.GenericSchema<DictItemType> = v.pipe(
  v.partial(
    v.object({
      key: v.lazy(() => ExpressionSchema),
      type: NodeTypeSchema,
      val: v.lazy(() => ExpressionSchema),
    }),
  ),
  v.description('A key/value pair in a dictionary'),
)

export type DictItem = v.InferOutput<typeof DictItemSchema>

type FunctionExpressionType = {
  body?: v.InferOutput<typeof NodeSchema> | undefined
  params?: v.InferOutput<typeof PropertySchema>[] | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const FunctionExpressionSchema: v.GenericSchema<FunctionExpressionType> = v.pipe(
  v.partial(
    v.object({
      body: v.lazy(() => NodeSchema),
      params: v.pipe(v.array(v.lazy(() => PropertySchema)), v.description('Function parameters')),
      type: NodeTypeSchema,
    }),
  ),
  v.description('Function expression'),
)

export type FunctionExpression = v.InferOutput<typeof FunctionExpressionSchema>

type NodeType2 = v.InferOutput<typeof ExpressionSchema> | v.InferOutput<typeof BlockSchema>

export const NodeSchema: v.GenericSchema<NodeType2> = v.union([
  v.lazy(() => ExpressionSchema),
  v.lazy(() => BlockSchema),
])

export type Node = v.InferOutput<typeof NodeSchema>

type BlockType = {
  body?: v.InferOutput<typeof StatementSchema>[] | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const BlockSchema: v.GenericSchema<BlockType> = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.array(v.lazy(() => StatementSchema)), v.description('Block body')),
      type: NodeTypeSchema,
    }),
  ),
  v.description('A set of statements'),
)

export type Block = v.InferOutput<typeof BlockSchema>

type PropertyType = {
  key?: v.InferOutput<typeof PropertyKeySchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
  value?: v.InferOutput<typeof ExpressionSchema> | undefined
}

export const PropertySchema: v.GenericSchema<PropertyType> = v.pipe(
  v.partial(
    v.object({
      key: PropertyKeySchema,
      type: NodeTypeSchema,
      value: v.lazy(() => ExpressionSchema),
    }),
  ),
  v.description('The value associated with a key'),
)

export type Property = v.InferOutput<typeof PropertySchema>

type BinaryExpressionType = {
  left?: v.InferOutput<typeof ExpressionSchema> | undefined
  operator?: string | undefined
  right?: v.InferOutput<typeof ExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const BinaryExpressionSchema: v.GenericSchema<BinaryExpressionType> = v.pipe(
  v.partial(
    v.object({
      left: v.lazy(() => ExpressionSchema),
      operator: v.string(),
      right: v.lazy(() => ExpressionSchema),
      type: NodeTypeSchema,
    }),
  ),
  v.description('uses binary operators to act on two operands in an expression'),
)

export type BinaryExpression = v.InferOutput<typeof BinaryExpressionSchema>

type CallExpressionType = {
  arguments?: v.InferOutput<typeof ExpressionSchema>[] | undefined
  callee?: v.InferOutput<typeof ExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const CallExpressionSchema: v.GenericSchema<CallExpressionType> = v.pipe(
  v.partial(
    v.object({
      arguments: v.pipe(
        v.array(v.lazy(() => ExpressionSchema)),
        v.description('Function arguments'),
      ),
      callee: v.lazy(() => ExpressionSchema),
      type: NodeTypeSchema,
    }),
  ),
  v.description('Represents a function call'),
)

export type CallExpression = v.InferOutput<typeof CallExpressionSchema>

type ConditionalExpressionType = {
  alternate?: v.InferOutput<typeof ExpressionSchema> | undefined
  consequent?: v.InferOutput<typeof ExpressionSchema> | undefined
  test?: v.InferOutput<typeof ExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const ConditionalExpressionSchema: v.GenericSchema<ConditionalExpressionType> = v.pipe(
  v.partial(
    v.object({
      alternate: v.lazy(() => ExpressionSchema),
      consequent: v.lazy(() => ExpressionSchema),
      test: v.lazy(() => ExpressionSchema),
      type: NodeTypeSchema,
    }),
  ),
  v.description(
    'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  ),
)

export type ConditionalExpression = v.InferOutput<typeof ConditionalExpressionSchema>

type LogicalExpressionType = {
  left?: v.InferOutput<typeof ExpressionSchema> | undefined
  operator?: string | undefined
  right?: v.InferOutput<typeof ExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const LogicalExpressionSchema: v.GenericSchema<LogicalExpressionType> = v.pipe(
  v.partial(
    v.object({
      left: v.lazy(() => ExpressionSchema),
      operator: v.string(),
      right: v.lazy(() => ExpressionSchema),
      type: NodeTypeSchema,
    }),
  ),
  v.description(
    'Represents the rule conditions that collectively evaluate to either true or false',
  ),
)

export type LogicalExpression = v.InferOutput<typeof LogicalExpressionSchema>

type MemberExpressionType = {
  object?: v.InferOutput<typeof ExpressionSchema> | undefined
  property?: v.InferOutput<typeof PropertyKeySchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const MemberExpressionSchema: v.GenericSchema<MemberExpressionType> = v.pipe(
  v.partial(
    v.object({
      object: v.lazy(() => ExpressionSchema),
      property: PropertyKeySchema,
      type: NodeTypeSchema,
    }),
  ),
  v.description('Represents accessing a property of an object'),
)

export type MemberExpression = v.InferOutput<typeof MemberExpressionSchema>

type IndexExpressionType = {
  array?: v.InferOutput<typeof ExpressionSchema> | undefined
  index?: v.InferOutput<typeof ExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const IndexExpressionSchema: v.GenericSchema<IndexExpressionType> = v.pipe(
  v.partial(
    v.object({
      array: v.lazy(() => ExpressionSchema),
      index: v.lazy(() => ExpressionSchema),
      type: NodeTypeSchema,
    }),
  ),
  v.description('Represents indexing into an array'),
)

export type IndexExpression = v.InferOutput<typeof IndexExpressionSchema>

type ObjectExpressionType = {
  properties?: v.InferOutput<typeof PropertySchema>[] | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const ObjectExpressionSchema: v.GenericSchema<ObjectExpressionType> = v.pipe(
  v.partial(
    v.object({
      properties: v.pipe(v.array(v.lazy(() => PropertySchema)), v.description('Object properties')),
      type: NodeTypeSchema,
    }),
  ),
  v.description('Allows the declaration of an anonymous object within a declaration'),
)

export type ObjectExpression = v.InferOutput<typeof ObjectExpressionSchema>

type ParenExpressionType = {
  expression?: v.InferOutput<typeof ExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const ParenExpressionSchema: v.GenericSchema<ParenExpressionType> = v.pipe(
  v.partial(v.object({ expression: v.lazy(() => ExpressionSchema), type: NodeTypeSchema })),
  v.description('Represents an expression wrapped in parenthesis'),
)

export type ParenExpression = v.InferOutput<typeof ParenExpressionSchema>

type PipeExpressionType = {
  argument?: v.InferOutput<typeof ExpressionSchema> | undefined
  call?: v.InferOutput<typeof CallExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const PipeExpressionSchema: v.GenericSchema<PipeExpressionType> = v.pipe(
  v.partial(
    v.object({
      argument: v.lazy(() => ExpressionSchema),
      call: v.lazy(() => CallExpressionSchema),
      type: NodeTypeSchema,
    }),
  ),
  v.description('Call expression with pipe argument'),
)

export type PipeExpression = v.InferOutput<typeof PipeExpressionSchema>

type UnaryExpressionType = {
  argument?: v.InferOutput<typeof ExpressionSchema> | undefined
  operator?: string | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const UnaryExpressionSchema: v.GenericSchema<UnaryExpressionType> = v.pipe(
  v.partial(
    v.object({
      argument: v.lazy(() => ExpressionSchema),
      operator: v.string(),
      type: NodeTypeSchema,
    }),
  ),
  v.description('Uses operators to act on a single operand in an expression'),
)

export type UnaryExpression = v.InferOutput<typeof UnaryExpressionSchema>

type MemberAssignmentType = {
  init?: v.InferOutput<typeof ExpressionSchema> | undefined
  member?: v.InferOutput<typeof MemberExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const MemberAssignmentSchema: v.GenericSchema<MemberAssignmentType> = v.pipe(
  v.partial(
    v.object({
      init: v.lazy(() => ExpressionSchema),
      member: v.lazy(() => MemberExpressionSchema),
      type: NodeTypeSchema,
    }),
  ),
  v.description('Object property assignment'),
)

export type MemberAssignment = v.InferOutput<typeof MemberAssignmentSchema>

type ExpressionStatementType = {
  expression?: v.InferOutput<typeof ExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const ExpressionStatementSchema: v.GenericSchema<ExpressionStatementType> = v.pipe(
  v.partial(v.object({ expression: v.lazy(() => ExpressionSchema), type: NodeTypeSchema })),
  v.description(
    'May consist of an expression that does not return a value and is executed solely for its side-effects',
  ),
)

export type ExpressionStatement = v.InferOutput<typeof ExpressionStatementSchema>

type ReturnStatementType = {
  argument?: v.InferOutput<typeof ExpressionSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const ReturnStatementSchema: v.GenericSchema<ReturnStatementType> = v.pipe(
  v.partial(v.object({ argument: v.lazy(() => ExpressionSchema), type: NodeTypeSchema })),
  v.description('Defines an expression to return'),
)

export type ReturnStatement = v.InferOutput<typeof ReturnStatementSchema>

type OptionStatementType = {
  assignment?:
    | (
        | v.InferOutput<typeof VariableAssignmentSchema>
        | v.InferOutput<typeof MemberAssignmentSchema>
      )
    | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const OptionStatementSchema: v.GenericSchema<OptionStatementType> = v.pipe(
  v.partial(
    v.object({
      assignment: v.union([
        v.lazy(() => VariableAssignmentSchema),
        v.lazy(() => MemberAssignmentSchema),
      ]),
      type: NodeTypeSchema,
    }),
  ),
  v.description('A single variable declaration'),
)

export type OptionStatement = v.InferOutput<typeof OptionStatementSchema>

type TestStatementType = {
  assignment?: v.InferOutput<typeof VariableAssignmentSchema> | undefined
  type?: v.InferOutput<typeof NodeTypeSchema> | undefined
}

export const TestStatementSchema: v.GenericSchema<TestStatementType> = v.pipe(
  v.partial(v.object({ assignment: v.lazy(() => VariableAssignmentSchema), type: NodeTypeSchema })),
  v.description('Declares a Flux test case'),
)

export type TestStatement = v.InferOutput<typeof TestStatementSchema>

export const ImportDeclarationSchema = v.pipe(
  v.partial(v.object({ as: IdentifierSchema, path: StringLiteralSchema, type: NodeTypeSchema })),
  v.description('Declares a package import'),
)

export type ImportDeclaration = v.InferOutput<typeof ImportDeclarationSchema>

export const PackageClauseSchema = v.pipe(
  v.partial(v.object({ name: IdentifierSchema, type: NodeTypeSchema })),
  v.description('Defines a package identifier'),
)

export type PackageClause = v.InferOutput<typeof PackageClauseSchema>

export const FileSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.array(StatementSchema), v.description('List of Flux statements')),
      imports: v.pipe(v.array(ImportDeclarationSchema), v.description('A list of package imports')),
      name: v.pipe(v.string(), v.description('The name of the file.')),
      package: PackageClauseSchema,
      type: NodeTypeSchema,
    }),
  ),
  v.description('Represents a source from a single file'),
)

export type File = v.InferOutput<typeof FileSchema>

export const PackageSchema = v.pipe(
  v.partial(
    v.object({
      files: v.pipe(v.array(FileSchema), v.description('Package files')),
      package: v.pipe(v.string(), v.description('Package name')),
      path: v.pipe(v.string(), v.description('Package import path')),
      type: NodeTypeSchema,
    }),
  ),
  v.description('Represents a complete package source tree.'),
)

export type Package = v.InferOutput<typeof PackageSchema>

export const ASTResponseSchema = v.pipe(
  v.partial(v.object({ ast: PackageSchema })),
  v.description('Contains the AST for the supplied Flux query'),
)

export type ASTResponse = v.InferOutput<typeof ASTResponseSchema>

export const AddResourceMemberRequestBodySchema = v.object({
  id: v.string(),
  name: v.optional(v.string()),
})

export type AddResourceMemberRequestBody = v.InferOutput<typeof AddResourceMemberRequestBodySchema>

export const AnalyzeQueryResponseSchema = v.partial(
  v.object({
    errors: v.array(
      v.partial(
        v.object({
          character: v.pipe(v.number(), v.integer()),
          column: v.pipe(v.number(), v.integer()),
          line: v.pipe(v.number(), v.integer()),
          message: v.string(),
        }),
      ),
    ),
  }),
)

export type AnalyzeQueryResponse = v.InferOutput<typeof AnalyzeQueryResponseSchema>

export const AuthorizationUpdateRequestSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.description('A description of the token.'))),
  status: v.pipe(
    v.optional(v.picklist(['active', 'inactive']), 'active'),
    v.description(
      'If inactive the token is inactive and requests using the token will be rejected.',
    ),
  ),
})

export type AuthorizationUpdateRequest = v.InferOutput<typeof AuthorizationUpdateRequestSchema>

export const LinkSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('URI of resource.'),
  v.metadata({ readOnly: true }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const ResourceSchema = v.object({
  id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'If ID is set that is a permission for a specific resource. if it is not set it is a permission for all resources of that resource type.',
      ),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional name of the resource if the resource has a name field.'),
    ),
  ),
  org: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional name of the organization of the organization with orgID.'),
    ),
  ),
  orgID: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'If orgID is set that is a permission for all resources owned my that org. if it is not set it is a permission for all resources of that resource type.',
      ),
    ),
  ),
  type: v.picklist([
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
})

export type Resource = v.InferOutput<typeof ResourceSchema>

export const PermissionSchema = v.object({
  action: v.picklist(['read', 'write']),
  resource: ResourceSchema,
})

export type Permission = v.InferOutput<typeof PermissionSchema>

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
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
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
      org: v.pipe(
        v.string(),
        v.description('Name of the org token is scoped to.'),
        v.metadata({ readOnly: true }),
      ),
      orgID: v.pipe(v.string(), v.description('ID of org that authorization is scoped to.')),
      permissions: v.pipe(
        v.pipe(v.array(PermissionSchema), v.minLength(1)),
        v.description(
          'List of permissions for an auth.  An auth must have at least one Permission.',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description('Passed via the Authorization Header and Token Authentication type.'),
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
      user: v.pipe(
        v.string(),
        v.description('Name of user that created and owns the token.'),
        v.metadata({ readOnly: true }),
      ),
      userID: v.pipe(
        v.string(),
        v.description('ID of user that created and owns the token.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type Authorization = v.InferOutput<typeof AuthorizationSchema>

export const AuthorizationPostRequestSchema = v.intersect([
  AuthorizationUpdateRequestSchema,
  v.partial(
    v.object({
      orgID: v.pipe(v.string(), v.description('ID of org that authorization is scoped to.')),
      permissions: v.pipe(
        v.pipe(v.array(PermissionSchema), v.minLength(1)),
        v.description(
          'List of permissions for an auth.  An auth must have at least one Permission.',
        ),
      ),
      userID: v.pipe(v.string(), v.description('ID of user that authorization is scoped to.')),
    }),
  ),
])

export type AuthorizationPostRequest = v.InferOutput<typeof AuthorizationPostRequestSchema>

export const LinksSchema = v.object({
  next: v.optional(LinkSchema),
  prev: v.optional(LinkSchema),
  self: LinkSchema,
})

export type Links = v.InferOutput<typeof LinksSchema>

export const AuthorizationsSchema = v.partial(
  v.object({
    authorizations: v.array(AuthorizationSchema),
    links: v.pipe(LinksSchema, v.metadata({ readOnly: true })),
  }),
)

export type Authorizations = v.InferOutput<typeof AuthorizationsSchema>

export const AxisScaleSchema = v.pipe(
  v.picklist(['log', 'linear']),
  v.description('Scale is the axis formatting scale. Supported: "log", "linear"'),
)

export type AxisScale = v.InferOutput<typeof AxisScaleSchema>

export const AxisSchema = v.pipe(
  v.partial(
    v.object({
      base: v.pipe(
        v.picklist(['', '2', '10']),
        v.description('Base represents the radix for formatting axis values.'),
      ),
      bounds: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(2)),
        v.description(
          'The extents of an axis in the form [lower, upper]. Clients determine whether bounds are to be inclusive or exclusive of their limits',
        ),
      ),
      label: v.pipe(v.string(), v.description('Label is a description of this Axis')),
      prefix: v.pipe(
        v.string(),
        v.description('Prefix represents a label prefix for formatting axis values.'),
      ),
      scale: AxisScaleSchema,
      suffix: v.pipe(
        v.string(),
        v.description('Suffix represents a label suffix for formatting axis values.'),
      ),
    }),
  ),
  v.description('The description of a particular axis for a visualization.'),
)

export type Axis = v.InferOutput<typeof AxisSchema>

export const AxesSchema = v.pipe(
  v.object({ x: AxisSchema, y: AxisSchema }),
  v.description("The viewport for a View's visualizations"),
)

export type Axes = v.InferOutput<typeof AxesSchema>

export const DashboardColorSchema = v.pipe(
  v.object({
    hex: v.pipe(v.pipe(v.string(), v.codePoints(7)), v.description('The hex number of the color')),
    id: v.pipe(v.string(), v.description('The unique ID of the view color.')),
    name: v.pipe(v.string(), v.description('The user-facing name of the hex color.')),
    type: v.pipe(
      v.picklist(['min', 'max', 'threshold', 'scale', 'text', 'background']),
      v.description('Type is how the color is used.'),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The data value mapped to this color.'),
    ),
  }),
  v.description('Defines an encoding of data value into color space.'),
)

export type DashboardColor = v.InferOutput<typeof DashboardColorSchema>

export const XYGeomSchema = v.picklist(['line', 'step', 'stacked', 'bar', 'monotoneX'])

export type XYGeom = v.InferOutput<typeof XYGeomSchema>

export const BuilderFunctionsTypeSchema = v.partial(v.object({ name: v.string() }))

export type BuilderFunctionsType = v.InferOutput<typeof BuilderFunctionsTypeSchema>

export const BuilderAggregateFunctionTypeSchema = v.picklist(['filter', 'group'])

export type BuilderAggregateFunctionType = v.InferOutput<typeof BuilderAggregateFunctionTypeSchema>

export const BuilderTagsTypeSchema = v.partial(
  v.object({
    aggregateFunctionType: BuilderAggregateFunctionTypeSchema,
    key: v.string(),
    values: v.array(v.string()),
  }),
)

export type BuilderTagsType = v.InferOutput<typeof BuilderTagsTypeSchema>

export const BuilderConfigSchema = v.partial(
  v.object({
    aggregateWindow: v.partial(v.object({ fillValues: v.boolean(), period: v.string() })),
    buckets: v.array(v.string()),
    functions: v.array(BuilderFunctionsTypeSchema),
    tags: v.array(BuilderTagsTypeSchema),
  }),
)

export type BuilderConfig = v.InferOutput<typeof BuilderConfigSchema>

export const QueryEditModeSchema = v.picklist(['builder', 'advanced'])

export type QueryEditMode = v.InferOutput<typeof QueryEditModeSchema>

export const DashboardQuerySchema = v.partial(
  v.object({
    builderConfig: BuilderConfigSchema,
    editMode: QueryEditModeSchema,
    name: v.string(),
    text: v.pipe(v.string(), v.description('The text of the Flux query.')),
  }),
)

export type DashboardQuery = v.InferOutput<typeof DashboardQuerySchema>

export const StaticLegendSchema = v.pipe(
  v.partial(
    v.object({
      colorizeRows: v.boolean(),
      heightRatio: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      hide: v.boolean(),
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

export const BandViewPropertiesSchema = v.object({
  axes: AxesSchema,
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  generateXAxisTicks: v.optional(v.array(v.string())),
  generateYAxisTicks: v.optional(v.array(v.string())),
  geom: XYGeomSchema,
  hoverDimension: v.optional(v.picklist(['auto', 'x', 'y', 'xy'])),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
  lowerColumn: v.optional(v.string()),
  mainColumn: v.optional(v.string()),
  note: v.string(),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  staticLegend: v.optional(StaticLegendSchema),
  timeFormat: v.optional(v.string()),
  type: v.literal('band'),
  upperColumn: v.optional(v.string()),
  xColumn: v.optional(v.string()),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yColumn: v.optional(v.string()),
  yTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
})

export type BandViewProperties = v.InferOutput<typeof BandViewPropertiesSchema>

export const LabelSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    name: v.string(),
    orgID: v.pipe(v.string(), v.metadata({ readOnly: true })),
    properties: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
      ),
      v.metadata({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] }),
    ),
  }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const LabelsSchema = v.array(LabelSchema)

export type Labels = v.InferOutput<typeof LabelsSchema>

export const RetentionRuleSchema = v.object({
  everySeconds: v.pipe(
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
    v.description(
      'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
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
      v.description('Shard duration measured in seconds.'),
    ),
  ),
  type: v.optional(v.literal('expire'), 'expire'),
})

export type RetentionRule = v.InferOutput<typeof RetentionRuleSchema>

export const RetentionRulesSchema = v.pipe(
  v.array(RetentionRuleSchema),
  v.description('Rules to expire or retain data.  No rules means data never expires.'),
)

export type RetentionRules = v.InferOutput<typeof RetentionRulesSchema>

export const SchemaTypeSchema = v.picklist(['implicit', 'explicit'])

export type SchemaType = v.InferOutput<typeof SchemaTypeSchema>

export const BucketSchema = v.object({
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
  description: v.optional(v.string()),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  labels: v.optional(LabelsSchema),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          labels: v.pipe(LinkSchema, v.description('URL to retrieve labels for this bucket')),
          members: v.pipe(
            LinkSchema,
            v.description('URL to retrieve members that can read this bucket'),
          ),
          org: v.pipe(
            LinkSchema,
            v.description('URL to retrieve parent organization for this bucket'),
          ),
          owners: v.pipe(
            LinkSchema,
            v.description('URL to retrieve owners that can read and write to this bucket.'),
          ),
          self: v.pipe(LinkSchema, v.description('URL for this bucket')),
          write: v.pipe(LinkSchema, v.description('URL to write line protocol for this bucket')),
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
            write: '/api/v2/write?org=2&amp;bucket=1',
          },
        ],
        readOnly: true,
      }),
    ),
  ),
  name: v.string(),
  orgID: v.optional(v.string()),
  retentionRules: RetentionRulesSchema,
  rp: v.optional(v.string()),
  schemaType: v.optional(SchemaTypeSchema, 'implicit'),
  type: v.pipe(v.optional(v.picklist(['user', 'system']), 'user'), v.metadata({ readOnly: true })),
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
})

export type Bucket = v.InferOutput<typeof BucketSchema>

export const BucketsSchema = v.partial(
  v.object({
    buckets: v.array(BucketSchema),
    links: v.pipe(LinksSchema, v.metadata({ readOnly: true })),
  }),
)

export type Buckets = v.InferOutput<typeof BucketsSchema>

export const CellSchema = v.partial(
  v.object({
    h: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.string(),
    links: v.partial(v.object({ self: v.string(), view: v.string() })),
    viewID: v.pipe(v.string(), v.description('The reference to a view from the views API.')),
    w: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    x: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    y: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type Cell = v.InferOutput<typeof CellSchema>

export const CellUpdateSchema = v.partial(
  v.object({
    h: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    w: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    x: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    y: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CellUpdate = v.InferOutput<typeof CellUpdateSchema>

export const DecimalPlacesSchema = v.pipe(
  v.partial(
    v.object({
      digits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of digits after decimal to display'),
      ),
      isEnforced: v.pipe(
        v.boolean(),
        v.description('Indicates whether decimal point setting should be enforced'),
      ),
    }),
  ),
  v.description(
    'Indicates whether decimal places should be enforced, and how many digits it should show.',
  ),
)

export type DecimalPlaces = v.InferOutput<typeof DecimalPlacesSchema>

export const LinePlusSingleStatPropertiesSchema = v.object({
  axes: AxesSchema,
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  decimalPlaces: DecimalPlacesSchema,
  generateXAxisTicks: v.optional(v.array(v.string())),
  generateYAxisTicks: v.optional(v.array(v.string())),
  hoverDimension: v.optional(v.picklist(['auto', 'x', 'y', 'xy'])),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
  note: v.string(),
  position: v.picklist(['overlaid', 'stacked']),
  prefix: v.string(),
  queries: v.array(DashboardQuerySchema),
  shadeBelow: v.optional(v.boolean()),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  staticLegend: v.optional(StaticLegendSchema),
  suffix: v.string(),
  timeFormat: v.optional(v.string()),
  type: v.literal('line-plus-single-stat'),
  xColumn: v.optional(v.string()),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yColumn: v.optional(v.string()),
  yTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
})

export type LinePlusSingleStatProperties = v.InferOutput<typeof LinePlusSingleStatPropertiesSchema>

export const XYViewPropertiesSchema = v.object({
  axes: AxesSchema,
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  generateXAxisTicks: v.optional(v.array(v.string())),
  generateYAxisTicks: v.optional(v.array(v.string())),
  geom: XYGeomSchema,
  hoverDimension: v.optional(v.picklist(['auto', 'x', 'y', 'xy'])),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
  note: v.string(),
  position: v.picklist(['overlaid', 'stacked']),
  queries: v.array(DashboardQuerySchema),
  shadeBelow: v.optional(v.boolean()),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  staticLegend: v.optional(StaticLegendSchema),
  timeFormat: v.optional(v.string()),
  type: v.literal('xy'),
  xColumn: v.optional(v.string()),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yColumn: v.optional(v.string()),
  yTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
})

export type XYViewProperties = v.InferOutput<typeof XYViewPropertiesSchema>

export const SingleStatViewPropertiesSchema = v.object({
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  decimalPlaces: DecimalPlacesSchema,
  note: v.string(),
  prefix: v.string(),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  staticLegend: v.optional(StaticLegendSchema),
  suffix: v.string(),
  tickPrefix: v.string(),
  tickSuffix: v.string(),
  type: v.literal('single-stat'),
})

export type SingleStatViewProperties = v.InferOutput<typeof SingleStatViewPropertiesSchema>

export const HistogramViewPropertiesSchema = v.object({
  binCount: v.pipe(v.number(), v.integer()),
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  fillColumns: v.array(v.string()),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
  note: v.string(),
  position: v.picklist(['overlaid', 'stacked']),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  type: v.literal('histogram'),
  xAxisLabel: v.string(),
  xColumn: v.string(),
  xDomain: v.array(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
})

export type HistogramViewProperties = v.InferOutput<typeof HistogramViewPropertiesSchema>

export const GaugeViewPropertiesSchema = v.object({
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  decimalPlaces: DecimalPlacesSchema,
  note: v.string(),
  prefix: v.string(),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  suffix: v.string(),
  tickPrefix: v.string(),
  tickSuffix: v.string(),
  type: v.literal('gauge'),
})

export type GaugeViewProperties = v.InferOutput<typeof GaugeViewPropertiesSchema>

export const RenamableFieldSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('The name that a field is renamed to by the user.'),
      ),
      internalName: v.pipe(
        v.string(),
        v.description('The calculated name of a field.'),
        v.metadata({ readOnly: true }),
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
  colors: v.pipe(
    v.array(DashboardColorSchema),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  decimalPlaces: DecimalPlacesSchema,
  fieldOptions: v.pipe(
    v.array(RenamableFieldSchema),
    v.description(
      'fieldOptions represent the fields retrieved by the query with customization options',
    ),
  ),
  note: v.string(),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  tableOptions: v.partial(
    v.object({
      fixFirstColumn: v.pipe(
        v.boolean(),
        v.description(
          'fixFirstColumn indicates whether the first column of the table should be locked',
        ),
      ),
      sortBy: RenamableFieldSchema,
      verticalTimeAxis: v.pipe(
        v.boolean(),
        v.description(
          'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
        ),
      ),
      wrapping: v.pipe(
        v.picklist(['truncate', 'wrap', 'single-line']),
        v.description('Wrapping describes the text wrapping style to be used in table views'),
      ),
    }),
  ),
  timeFormat: v.pipe(
    v.string(),
    v.description(
      'timeFormat describes the display format for time values according to moment.js date formatting',
    ),
  ),
  type: v.literal('table'),
})

export type TableViewProperties = v.InferOutput<typeof TableViewPropertiesSchema>

export const MarkdownViewPropertiesSchema = v.object({
  note: v.string(),
  shape: v.literal('chronograf-v2'),
  type: v.literal('markdown'),
})

export type MarkdownViewProperties = v.InferOutput<typeof MarkdownViewPropertiesSchema>

export const TaskStatusTypeSchema = v.picklist(['active', 'inactive'])

export type TaskStatusType = v.InferOutput<typeof TaskStatusTypeSchema>

export const CheckBaseSchema = v.object({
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
  description: v.optional(
    v.pipe(v.string(), v.description('An optional description of the check.')),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  labels: v.optional(LabelsSchema),
  lastRunError: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  lastRunStatus: v.optional(
    v.pipe(v.picklist(['failed', 'success', 'canceled']), v.metadata({ readOnly: true })),
  ),
  latestCompleted: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of latest scheduled, completed run, RFC3339.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          labels: v.pipe(LinkSchema, v.description('URL to retrieve labels for this check')),
          members: v.pipe(LinkSchema, v.description('URL to retrieve members for this check')),
          owners: v.pipe(LinkSchema, v.description('URL to retrieve owners for this check')),
          query: v.pipe(LinkSchema, v.description('URL to retrieve flux script for this check')),
          self: v.pipe(LinkSchema, v.description('URL for this check')),
        }),
      ),
      v.metadata({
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
      }),
    ),
  ),
  name: v.string(),
  orgID: v.pipe(v.string(), v.description('The ID of the organization that owns this check.')),
  ownerID: v.optional(
    v.pipe(
      v.string(),
      v.description('The ID of creator used to create this check.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  query: DashboardQuerySchema,
  status: v.optional(TaskStatusTypeSchema),
  taskID: v.optional(
    v.pipe(v.string(), v.description('The ID of the task associated with this check.')),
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
    every: v.optional(v.pipe(v.string(), v.description('Check repetition interval.'))),
    level: v.optional(CheckStatusLevelSchema),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.description('Duration to delay after the schedule, before executing check.'),
      ),
    ),
    reportZero: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If only zero values reported since time, trigger an alert'),
      ),
    ),
    staleTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'String duration for time that a series is considered stale and should not trigger deadman.',
        ),
      ),
    ),
    statusMessageTemplate: v.optional(
      v.pipe(
        v.string(),
        v.description('The template used to generate and write a status message.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.partial(v.object({ key: v.string(), value: v.string() }))),
        v.description('List of tags to write to each status.'),
      ),
    ),
    timeSince: v.optional(
      v.pipe(v.string(), v.description('String duration before deadman triggers.')),
    ),
    type: v.literal('deadman'),
  }),
])

export type DeadmanCheck = v.InferOutput<typeof DeadmanCheckSchema>

export const ThresholdBaseSchema = v.partial(
  v.object({
    allValues: v.pipe(
      v.boolean(),
      v.description('If true, only alert if all values meet threshold.'),
    ),
    level: CheckStatusLevelSchema,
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
    max: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    min: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    type: v.literal('range'),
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
    every: v.optional(v.pipe(v.string(), v.description('Check repetition interval.'))),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.description('Duration to delay after the schedule, before executing check.'),
      ),
    ),
    statusMessageTemplate: v.optional(
      v.pipe(
        v.string(),
        v.description('The template used to generate and write a status message.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.partial(v.object({ key: v.string(), value: v.string() }))),
        v.description('List of tags to write to each status.'),
      ),
    ),
    thresholds: v.optional(v.array(ThresholdSchema)),
    type: v.literal('threshold'),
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

export const CheckSchema = CheckDiscriminatorSchema

export type Check = v.InferOutput<typeof CheckSchema>

export const CheckViewPropertiesSchema = v.object({
  check: v.optional(CheckSchema),
  checkID: v.string(),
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
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  type: v.literal('check'),
})

export type CheckViewProperties = v.InferOutput<typeof CheckViewPropertiesSchema>

export const ScatterViewPropertiesSchema = v.object({
  colors: v.pipe(
    v.array(v.string()),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  fillColumns: v.array(v.string()),
  generateXAxisTicks: v.optional(v.array(v.string())),
  generateYAxisTicks: v.optional(v.array(v.string())),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
  note: v.string(),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  symbolColumns: v.array(v.string()),
  timeFormat: v.optional(v.string()),
  type: v.literal('scatter'),
  xAxisLabel: v.string(),
  xColumn: v.string(),
  xDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  xPrefix: v.string(),
  xSuffix: v.string(),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yAxisLabel: v.string(),
  yColumn: v.string(),
  yDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  yPrefix: v.string(),
  ySuffix: v.string(),
  yTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
})

export type ScatterViewProperties = v.InferOutput<typeof ScatterViewPropertiesSchema>

export const HeatmapViewPropertiesSchema = v.object({
  binSize: v.number(),
  colors: v.pipe(
    v.array(v.string()),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  generateXAxisTicks: v.optional(v.array(v.string())),
  generateYAxisTicks: v.optional(v.array(v.string())),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
  note: v.string(),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  timeFormat: v.optional(v.string()),
  type: v.literal('heatmap'),
  xAxisLabel: v.string(),
  xColumn: v.string(),
  xDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  xPrefix: v.string(),
  xSuffix: v.string(),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yAxisLabel: v.string(),
  yColumn: v.string(),
  yDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  yPrefix: v.string(),
  ySuffix: v.string(),
  yTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  yTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
})

export type HeatmapViewProperties = v.InferOutput<typeof HeatmapViewPropertiesSchema>

export const MosaicViewPropertiesSchema = v.object({
  colors: v.pipe(
    v.array(v.string()),
    v.description('Colors define color encoding of data into a visualization'),
  ),
  fillColumns: v.array(v.string()),
  generateXAxisTicks: v.optional(v.array(v.string())),
  hoverDimension: v.optional(v.picklist(['auto', 'x', 'y', 'xy'])),
  legendColorizeRows: v.optional(v.boolean()),
  legendHide: v.optional(v.boolean()),
  legendOpacity: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  legendOrientationThreshold: v.optional(v.pipe(v.number(), v.integer())),
  note: v.string(),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  timeFormat: v.optional(v.string()),
  type: v.literal('mosaic'),
  xAxisLabel: v.string(),
  xColumn: v.string(),
  xDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  xPrefix: v.string(),
  xSuffix: v.string(),
  xTickStart: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTickStep: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  xTotalTicks: v.optional(v.pipe(v.number(), v.integer())),
  yAxisLabel: v.string(),
  yDomain: v.pipe(v.array(v.number()), v.maxLength(2)),
  yLabelColumnSeparator: v.optional(v.string()),
  yLabelColumns: v.optional(v.array(v.string())),
  yPrefix: v.string(),
  ySeriesColumns: v.array(v.string()),
  ySuffix: v.string(),
})

export type MosaicViewProperties = v.InferOutput<typeof MosaicViewPropertiesSchema>

export const GeoViewLayerPropertiesSchema = v.object({
  type: v.picklist(['heatmap', 'circleMap', 'pointMap', 'trackMap']),
})

export type GeoViewLayerProperties = v.InferOutput<typeof GeoViewLayerPropertiesSchema>

export const GeoCircleViewLayerSchema = v.intersect([
  GeoViewLayerPropertiesSchema,
  v.object({
    colorDimension: AxisSchema,
    colorField: v.pipe(v.string(), v.description('Circle color field')),
    colors: v.pipe(
      v.array(DashboardColorSchema),
      v.description('Colors define color encoding of data into a visualization'),
    ),
    interpolateColors: v.optional(
      v.pipe(v.boolean(), v.description('Interpolate circle color based on displayed value')),
    ),
    radius: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum radius size in pixels')),
    ),
    radiusDimension: AxisSchema,
    radiusField: v.pipe(v.string(), v.description('Radius field')),
  }),
])

export type GeoCircleViewLayer = v.InferOutput<typeof GeoCircleViewLayerSchema>

export const GeoHeatMapViewLayerSchema = v.intersect([
  GeoViewLayerPropertiesSchema,
  v.object({
    blur: v.pipe(v.pipe(v.number(), v.integer()), v.description('Blur for heatmap points')),
    colors: v.pipe(
      v.array(DashboardColorSchema),
      v.description('Colors define color encoding of data into a visualization'),
    ),
    intensityDimension: AxisSchema,
    intensityField: v.pipe(v.string(), v.description('Intensity field')),
    radius: v.pipe(v.pipe(v.number(), v.integer()), v.description('Radius size in pixels')),
  }),
])

export type GeoHeatMapViewLayer = v.InferOutput<typeof GeoHeatMapViewLayerSchema>

export const GeoPointMapViewLayerSchema = v.intersect([
  GeoViewLayerPropertiesSchema,
  v.object({
    colorDimension: AxisSchema,
    colorField: v.pipe(v.string(), v.description('Marker color field')),
    colors: v.pipe(
      v.array(DashboardColorSchema),
      v.description('Colors define color encoding of data into a visualization'),
    ),
    isClustered: v.optional(v.pipe(v.boolean(), v.description('Cluster close markers together'))),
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
  allowPanAndZoom: v.pipe(
    v.optional(v.boolean(), true),
    v.description('If true, map zoom and pan controls are enabled on the dashboard view'),
  ),
  center: v.pipe(
    v.object({
      lat: v.pipe(v.number(), v.description('Latitude of the center of the map')),
      lon: v.pipe(v.number(), v.description('Longitude of the center of the map')),
    }),
    v.description('Coordinates of the center of the map'),
  ),
  colors: v.optional(
    v.pipe(
      v.array(DashboardColorSchema),
      v.description('Colors define color encoding of data into a visualization'),
    ),
  ),
  detectCoordinateFields: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
    ),
  ),
  layers: v.pipe(
    v.array(GeoViewLayerSchema),
    v.description('List of individual layers shown in the map'),
  ),
  mapStyle: v.optional(
    v.pipe(v.string(), v.description('Define map type - regular, satellite etc.')),
  ),
  note: v.string(),
  queries: v.array(DashboardQuerySchema),
  shape: v.literal('chronograf-v2'),
  showNoteWhenEmpty: v.pipe(v.boolean(), v.description('If true, will display note when empty')),
  type: v.literal('geo'),
  zoom: v.pipe(
    v.pipe(v.number(), v.minValue(1), v.maxValue(28)),
    v.description('Zoom level used for initial display of the map'),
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
  MarkdownViewPropertiesSchema,
  CheckViewPropertiesSchema,
  ScatterViewPropertiesSchema,
  HeatmapViewPropertiesSchema,
  MosaicViewPropertiesSchema,
  BandViewPropertiesSchema,
  GeoViewPropertiesSchema,
])

export type ViewProperties = v.InferOutput<typeof ViewPropertiesSchema>

export const CellWithViewPropertiesSchema = v.intersect([
  CellSchema,
  v.partial(v.object({ name: v.string(), properties: ViewPropertiesSchema })),
])

export type CellWithViewProperties = v.InferOutput<typeof CellWithViewPropertiesSchema>

export const CellsSchema = v.array(CellSchema)

export type Cells = v.InferOutput<typeof CellsSchema>

export const CellsWithViewPropertiesSchema = v.array(CellWithViewPropertiesSchema)

export type CellsWithViewProperties = v.InferOutput<typeof CellsWithViewPropertiesSchema>

export const CheckPatchSchema = v.partial(
  v.object({
    description: v.string(),
    name: v.string(),
    status: v.picklist(['active', 'inactive']),
  }),
)

export type CheckPatch = v.InferOutput<typeof CheckPatchSchema>

export const ChecksSchema = v.partial(
  v.object({ checks: v.array(CheckSchema), links: LinksSchema }),
)

export type Checks = v.InferOutput<typeof ChecksSchema>

export const ConstantVariablePropertiesSchema = v.partial(
  v.object({ type: v.literal('constant'), values: v.array(v.string()) }),
)

export type ConstantVariableProperties = v.InferOutput<typeof ConstantVariablePropertiesSchema>

export const CreateCellSchema = v.partial(
  v.object({
    h: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
    usingView: v.pipe(v.string(), v.description('Makes a copy of the provided view.')),
    w: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    x: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    y: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CreateCell = v.InferOutput<typeof CreateCellSchema>

export const CreateDashboardRequestSchema = v.object({
  description: v.optional(
    v.pipe(v.string(), v.description('The user-facing description of the dashboard.')),
  ),
  name: v.pipe(v.string(), v.description('The user-facing name of the dashboard.')),
  orgID: v.pipe(v.string(), v.description('The ID of the organization that owns the dashboard.')),
})

export type CreateDashboardRequest = v.InferOutput<typeof CreateDashboardRequestSchema>

export const DBRPSchema = v.union([v.any(), v.any()])

export type DBRP = v.InferOutput<typeof DBRPSchema>

export const DBRPUpdateSchema = v.partial(
  v.object({
    database: v.pipe(v.string(), v.description('InfluxDB v1 database')),
    default: v.boolean(),
    links: LinksSchema,
    retention_policy: v.pipe(v.string(), v.description('InfluxDB v1 retention policy')),
  }),
)

export type DBRPUpdate = v.InferOutput<typeof DBRPUpdateSchema>

export const DBRPsSchema = v.partial(v.object({ content: v.array(DBRPSchema) }))

export type DBRPs = v.InferOutput<typeof DBRPsSchema>

export const DashboardSchema = v.intersect([
  CreateDashboardRequestSchema,
  v.partial(
    v.object({
      cells: CellsSchema,
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      labels: LabelsSchema,
      links: v.pipe(
        v.partial(
          v.object({
            cells: LinkSchema,
            labels: LinkSchema,
            members: LinkSchema,
            org: LinkSchema,
            owners: LinkSchema,
            self: LinkSchema,
          }),
        ),
        v.metadata({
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
        }),
      ),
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
    }),
  ),
])

export type Dashboard = v.InferOutput<typeof DashboardSchema>

export const DashboardWithViewPropertiesSchema = v.intersect([
  CreateDashboardRequestSchema,
  v.partial(
    v.object({
      cells: CellsWithViewPropertiesSchema,
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      labels: LabelsSchema,
      links: v.pipe(
        v.partial(
          v.object({
            cells: LinkSchema,
            labels: LinkSchema,
            members: LinkSchema,
            org: LinkSchema,
            owners: LinkSchema,
            self: LinkSchema,
          }),
        ),
        v.metadata({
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
        }),
      ),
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
    }),
  ),
])

export type DashboardWithViewProperties = v.InferOutput<typeof DashboardWithViewPropertiesSchema>

export const DashboardsSchema = v.partial(
  v.object({ dashboards: v.array(DashboardSchema), links: LinksSchema }),
)

export type Dashboards = v.InferOutput<typeof DashboardsSchema>

export const DeletePredicateRequestSchema = v.pipe(
  v.object({
    predicate: v.optional(
      v.pipe(
        v.string(),
        v.description('InfluxQL-like delete statement'),
        v.metadata({ examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'] }),
      ),
    ),
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('RFC3339Nano'),
    ),
    stop: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('RFC3339Nano'),
    ),
  }),
  v.description('The delete predicate request.'),
)

export type DeletePredicateRequest = v.InferOutput<typeof DeletePredicateRequestSchema>

export const DialectSchema = v.pipe(
  v.object({
    annotations: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.picklist(['group', 'datatype', 'default'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns'),
      ),
    ),
    commentPrefix: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1)), '#'),
      v.description('Character prefixed to comment strings'),
    ),
    dateTimeFormat: v.pipe(
      v.optional(v.picklist(['RFC3339', 'RFC3339Nano']), 'RFC3339'),
      v.description('Format of timestamps'),
    ),
    delimiter: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(1)), ','),
      v.description('Separator between cells; the default is ,'),
    ),
    header: v.pipe(
      v.optional(v.boolean(), true),
      v.description('If true, the results will contain a header row'),
    ),
  }),
  v.description(
    'Dialect are options to change the default CSV output format; https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions',
  ),
)

export type Dialect = v.InferOutput<typeof DialectSchema>

export const DocumentMetaSchema = v.object({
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
  description: v.optional(v.string()),
  name: v.string(),
  templateID: v.optional(v.string()),
  type: v.optional(v.string()),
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
  version: v.string(),
})

export type DocumentMeta = v.InferOutput<typeof DocumentMetaSchema>

export const DocumentSchema = v.object({
  content: v.object({}),
  id: v.pipe(v.string(), v.metadata({ readOnly: true })),
  labels: v.optional(LabelsSchema),
  links: v.optional(
    v.pipe(
      v.partial(v.object({ self: v.pipe(LinkSchema, v.description('The document URL.')) })),
      v.metadata({ examples: [{ self: '/api/v2/documents/templates/1' }], readOnly: true }),
    ),
  ),
  meta: DocumentMetaSchema,
})

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentCreateSchema = v.object({
  content: v.object({}),
  labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('An array of label IDs to be added as labels to the document.'),
    ),
  ),
  meta: DocumentMetaSchema,
  org: v.optional(
    v.pipe(v.string(), v.description('The organization Name. Specify either `orgID` or `org`.')),
  ),
  orgID: v.optional(
    v.pipe(v.string(), v.description('The organization Name. Specify either `orgID` or `org`.')),
  ),
})

export type DocumentCreate = v.InferOutput<typeof DocumentCreateSchema>

export const DocumentListEntrySchema = v.object({
  id: v.pipe(v.string(), v.metadata({ readOnly: true })),
  labels: v.optional(LabelsSchema),
  links: v.optional(
    v.pipe(
      v.partial(v.object({ self: v.pipe(LinkSchema, v.description('The document URL.')) })),
      v.metadata({ examples: [{ self: '/api/v2/documents/templates/1' }], readOnly: true }),
    ),
  ),
  meta: DocumentMetaSchema,
})

export type DocumentListEntry = v.InferOutput<typeof DocumentListEntrySchema>

export const DocumentUpdateSchema = v.partial(
  v.object({ content: v.object({}), meta: DocumentMetaSchema }),
)

export type DocumentUpdate = v.InferOutput<typeof DocumentUpdateSchema>

export const DocumentsSchema = v.partial(v.object({ documents: v.array(DocumentListEntrySchema) }))

export type Documents = v.InferOutput<typeof DocumentsSchema>

export const ErrorSchema = v.object({
  code: v.pipe(
    v.picklist([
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
    ]),
    v.description('code is the machine-readable error code.'),
    v.metadata({ readOnly: true }),
  ),
  err: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'err is a stack of errors that occurred during processing of the request. Useful for debugging.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  message: v.pipe(
    v.string(),
    v.description('message is a human-readable message.'),
    v.metadata({ readOnly: true }),
  ),
  op: v.optional(
    v.pipe(
      v.string(),
      v.description('op describes the logical code operation during error. Useful for debugging.'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Error = v.InferOutput<typeof ErrorSchema>

type FieldType = {
  alias?: string | undefined
  args?: FieldType[] | undefined
  type?: 'func' | 'field' | 'integer' | 'number' | 'regex' | 'wildcard' | undefined
  value?: string | undefined
}

export const FieldSchema: v.GenericSchema<FieldType> = v.partial(
  v.object({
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
    type: v.pipe(
      v.picklist(['func', 'field', 'integer', 'number', 'regex', 'wildcard']),
      v.description(
        '`type` describes the field type. `func` is a function. `field` is a field reference.',
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'value is the value of the field.  Meaning of the value is implied by the `type` key',
      ),
    ),
  }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const FlagsSchema = v.any()

export type Flags = v.InferOutput<typeof FlagsSchema>

export const FluxResponseSchema = v.pipe(
  v.partial(v.object({ flux: v.string() })),
  v.description('Rendered flux that backs the check or notification.'),
)

export type FluxResponse = v.InferOutput<typeof FluxResponseSchema>

export const FluxSuggestionSchema = v.partial(
  v.object({ name: v.string(), params: v.record(v.string(), v.string()) }),
)

export type FluxSuggestion = v.InferOutput<typeof FluxSuggestionSchema>

export const FluxSuggestionsSchema = v.partial(v.object({ funcs: v.array(FluxSuggestionSchema) }))

export type FluxSuggestions = v.InferOutput<typeof FluxSuggestionsSchema>

export const NotificationEndpointTypeSchema = v.picklist(['slack', 'pagerduty', 'http', 'telegram'])

export type NotificationEndpointType = v.InferOutput<typeof NotificationEndpointTypeSchema>

export const NotificationEndpointBaseSchema = v.object({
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
  description: v.optional(
    v.pipe(v.string(), v.description('An optional description of the notification endpoint.')),
  ),
  id: v.optional(v.string()),
  labels: v.optional(LabelsSchema),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          labels: v.pipe(LinkSchema, v.description('URL to retrieve labels for this endpoint.')),
          members: v.pipe(LinkSchema, v.description('URL to retrieve members for this endpoint.')),
          owners: v.pipe(LinkSchema, v.description('URL to retrieve owners for this endpoint.')),
          self: v.pipe(LinkSchema, v.description('URL for this endpoint.')),
        }),
      ),
      v.metadata({
        examples: [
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
  ),
  name: v.string(),
  orgID: v.optional(v.string()),
  status: v.pipe(
    v.optional(v.picklist(['active', 'inactive']), 'active'),
    v.description('The status of the endpoint.'),
  ),
  type: NotificationEndpointTypeSchema,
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
  userID: v.optional(v.string()),
})

export type NotificationEndpointBase = v.InferOutput<typeof NotificationEndpointBaseSchema>

export const HTTPNotificationEndpointSchema = v.intersect([
  NotificationEndpointBaseSchema,
  v.object({
    authMethod: v.picklist(['none', 'basic', 'bearer']),
    contentTemplate: v.optional(v.string()),
    headers: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('Customized headers.')),
    ),
    method: v.picklist(['POST', 'GET', 'PUT']),
    password: v.optional(v.string()),
    token: v.optional(v.string()),
    url: v.string(),
    username: v.optional(v.string()),
  }),
])

export type HTTPNotificationEndpoint = v.InferOutput<typeof HTTPNotificationEndpointSchema>

export const RuleStatusLevelSchema = v.pipe(
  v.picklist(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN', 'ANY']),
  v.description('The state to record if check matches a criteria.'),
)

export type RuleStatusLevel = v.InferOutput<typeof RuleStatusLevelSchema>

export const StatusRuleSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer()),
    currentLevel: RuleStatusLevelSchema,
    period: v.string(),
    previousLevel: RuleStatusLevelSchema,
  }),
)

export type StatusRule = v.InferOutput<typeof StatusRuleSchema>

export const TagRuleSchema = v.partial(
  v.object({
    key: v.string(),
    operator: v.picklist(['equal', 'notequal', 'equalregex', 'notequalregex']),
    value: v.string(),
  }),
)

export type TagRule = v.InferOutput<typeof TagRuleSchema>

export const NotificationRuleBaseSchema = v.object({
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
  description: v.optional(
    v.pipe(v.string(), v.description('An optional description of the notification rule.')),
  ),
  endpointID: v.string(),
  every: v.optional(v.pipe(v.string(), v.description('The notification repetition interval.'))),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  labels: v.optional(LabelsSchema),
  lastRunError: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  lastRunStatus: v.optional(
    v.pipe(v.picklist(['failed', 'success', 'canceled']), v.metadata({ readOnly: true })),
  ),
  latestCompleted: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of latest scheduled, completed run, RFC3339.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limitEvery cannot be empty.",
      ),
    ),
  ),
  limitEvery: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limit cannot be empty.",
      ),
    ),
  ),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          labels: v.pipe(
            LinkSchema,
            v.description('URL to retrieve labels for this notification rule.'),
          ),
          members: v.pipe(
            LinkSchema,
            v.description('URL to retrieve members for this notification rule.'),
          ),
          owners: v.pipe(
            LinkSchema,
            v.description('URL to retrieve owners for this notification rule.'),
          ),
          query: v.pipe(
            LinkSchema,
            v.description('URL to retrieve flux script for this notification rule.'),
          ),
          self: v.pipe(LinkSchema, v.description('URL for this endpoint.')),
        }),
      ),
      v.metadata({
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
      }),
    ),
  ),
  name: v.pipe(v.string(), v.description('Human-readable name describing the notification rule.')),
  offset: v.optional(
    v.pipe(
      v.string(),
      v.description('Duration to delay after the schedule, before executing check.'),
    ),
  ),
  orgID: v.pipe(
    v.string(),
    v.description('The ID of the organization that owns this notification rule.'),
  ),
  ownerID: v.optional(
    v.pipe(
      v.string(),
      v.description('The ID of creator used to create this notification rule.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  runbookLink: v.optional(v.string()),
  sleepUntil: v.optional(v.string()),
  status: TaskStatusTypeSchema,
  statusRules: v.pipe(
    v.pipe(v.array(StatusRuleSchema), v.minLength(1)),
    v.description('List of status rules the notification rule attempts to match.'),
  ),
  tagRules: v.optional(
    v.pipe(
      v.array(TagRuleSchema),
      v.description('List of tag rules the notification rule attempts to match.'),
    ),
  ),
  taskID: v.optional(
    v.pipe(v.string(), v.description('The ID of the task associated with this notification rule.')),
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
})

export type NotificationRuleBase = v.InferOutput<typeof NotificationRuleBaseSchema>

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

type HealthCheckType = {
  checks?: HealthCheckType[] | undefined
  commit?: string | undefined
  message?: string | undefined
  name: string
  status: 'pass' | 'fail'
  version?: string | undefined
}

export const HealthCheckSchema: v.GenericSchema<HealthCheckType> = v.object({
  checks: v.optional(v.array(v.lazy(() => HealthCheckSchema))),
  commit: v.optional(v.string()),
  message: v.optional(v.string()),
  name: v.string(),
  status: v.picklist(['pass', 'fail']),
  version: v.optional(v.string()),
})

export type HealthCheck = v.InferOutput<typeof HealthCheckSchema>

export const InfluxQLQuerySchema = v.pipe(
  v.object({
    bucket: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Bucket is to be used instead of the database and retention policy specified in the InfluxQL query.',
        ),
      ),
    ),
    query: v.pipe(v.string(), v.description('InfluxQL query execute.')),
    type: v.optional(
      v.pipe(v.literal('influxql'), v.description('The type of query. Must be "influxql".')),
    ),
  }),
  v.description('Query influx using the InfluxQL language'),
)

export type InfluxQLQuery = v.InferOutput<typeof InfluxQLQuerySchema>

export const IsOnboardingSchema = v.partial(
  v.object({
    allowed: v.pipe(
      v.boolean(),
      v.description(
        'True means that the influxdb instance has NOT had initial setup; false means that the database has been setup.',
      ),
    ),
  }),
)

export type IsOnboarding = v.InferOutput<typeof IsOnboardingSchema>

export const LabelCreateRequestSchema = v.object({
  name: v.string(),
  orgID: v.string(),
  properties: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
      ),
      v.metadata({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] }),
    ),
  ),
})

export type LabelCreateRequest = v.InferOutput<typeof LabelCreateRequestSchema>

export const LabelMappingSchema = v.partial(v.object({ labelID: v.string() }))

export type LabelMapping = v.InferOutput<typeof LabelMappingSchema>

export const LabelResponseSchema = v.partial(v.object({ label: LabelSchema, links: LinksSchema }))

export type LabelResponse = v.InferOutput<typeof LabelResponseSchema>

export const LabelUpdateSchema = v.partial(
  v.object({
    name: v.string(),
    properties: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
      ),
      v.metadata({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] }),
    ),
  }),
)

export type LabelUpdate = v.InferOutput<typeof LabelUpdateSchema>

export const LabelsResponseSchema = v.partial(
  v.object({ labels: LabelsSchema, links: LinksSchema }),
)

export type LabelsResponse = v.InferOutput<typeof LabelsResponseSchema>

export const LanguageRequestSchema = v.pipe(
  v.object({ query: v.pipe(v.string(), v.description('Flux query script to be analyzed')) }),
  v.description('Flux query to be analyzed.'),
)

export type LanguageRequest = v.InferOutput<typeof LanguageRequestSchema>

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
  err: v.pipe(
    v.string(),
    v.description(
      'Err is a stack of errors that occurred during processing of the request. Useful for debugging.',
    ),
    v.metadata({ readOnly: true }),
  ),
  line: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('First line within sent body containing malformed data'),
      v.metadata({ readOnly: true }),
    ),
  ),
  message: v.pipe(
    v.string(),
    v.description('Message is a human-readable message.'),
    v.metadata({ readOnly: true }),
  ),
  op: v.pipe(
    v.string(),
    v.description('Op describes the logical code operation during error. Useful for debugging.'),
    v.metadata({ readOnly: true }),
  ),
})

export type LineProtocolError = v.InferOutput<typeof LineProtocolErrorSchema>

export const LineProtocolLengthErrorSchema = v.object({
  code: v.pipe(
    v.literal('invalid'),
    v.description('Code is the machine-readable error code.'),
    v.metadata({ readOnly: true }),
  ),
  maxLength: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Max length in bytes for a body of line-protocol.'),
    v.metadata({ readOnly: true }),
  ),
  message: v.pipe(
    v.string(),
    v.description('Message is a human-readable message.'),
    v.metadata({ readOnly: true }),
  ),
})

export type LineProtocolLengthError = v.InferOutput<typeof LineProtocolLengthErrorSchema>

export const LogEventSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('A description of the event that occurred.'),
      v.metadata({ examples: ['Halt and catch fire'], readOnly: true }),
    ),
    runID: v.pipe(
      v.string(),
      v.description('the ID of the task that logged'),
      v.metadata({ readOnly: true }),
    ),
    time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time event occurred, RFC3339Nano.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type LogEvent = v.InferOutput<typeof LogEventSchema>

export const LogsSchema = v.partial(
  v.object({ events: v.pipe(v.array(LogEventSchema), v.metadata({ readOnly: true })) }),
)

export type Logs = v.InferOutput<typeof LogsSchema>

export const MapVariablePropertiesSchema = v.partial(
  v.object({ type: v.literal('map'), values: v.record(v.string(), v.string()) }),
)

export type MapVariableProperties = v.InferOutput<typeof MapVariablePropertiesSchema>

export const SlackNotificationEndpointSchema = v.intersect([
  NotificationEndpointBaseSchema,
  v.partial(
    v.object({
      token: v.pipe(
        v.string(),
        v.description('Specifies the API token string. Specify either `URL` or `Token`.'),
      ),
      url: v.pipe(
        v.string(),
        v.description('Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.'),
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

export const TelegramNotificationEndpointSchema = v.intersect([
  NotificationEndpointBaseSchema,
  v.object({
    channel: v.pipe(
      v.string(),
      v.description(
        'ID of the telegram channel, a chat_id in https://core.telegram.org/bots/api#sendmessage .',
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description(
        'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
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

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type NotificationEndpoint = v.InferOutput<typeof NotificationEndpointSchema>

export const NotificationEndpointUpdateSchema = v.partial(
  v.object({
    description: v.string(),
    name: v.string(),
    status: v.picklist(['active', 'inactive']),
  }),
)

export type NotificationEndpointUpdate = v.InferOutput<typeof NotificationEndpointUpdateSchema>

export const NotificationEndpointsSchema = v.partial(
  v.object({ links: LinksSchema, notificationEndpoints: v.array(NotificationEndpointSchema) }),
)

export type NotificationEndpoints = v.InferOutput<typeof NotificationEndpointsSchema>

export const SlackNotificationRuleBaseSchema = v.object({
  channel: v.optional(v.string()),
  messageTemplate: v.string(),
  type: v.literal('slack'),
})

export type SlackNotificationRuleBase = v.InferOutput<typeof SlackNotificationRuleBaseSchema>

export const SlackNotificationRuleSchema = v.intersect([
  NotificationRuleBaseSchema,
  SlackNotificationRuleBaseSchema,
])

export type SlackNotificationRule = v.InferOutput<typeof SlackNotificationRuleSchema>

export const SMTPNotificationRuleBaseSchema = v.object({
  bodyTemplate: v.optional(v.string()),
  subjectTemplate: v.string(),
  to: v.string(),
  type: v.literal('smtp'),
})

export type SMTPNotificationRuleBase = v.InferOutput<typeof SMTPNotificationRuleBaseSchema>

export const SMTPNotificationRuleSchema = v.intersect([
  NotificationRuleBaseSchema,
  SMTPNotificationRuleBaseSchema,
])

export type SMTPNotificationRule = v.InferOutput<typeof SMTPNotificationRuleSchema>

export const PagerDutyNotificationRuleBaseSchema = v.object({
  messageTemplate: v.string(),
  type: v.literal('pagerduty'),
})

export type PagerDutyNotificationRuleBase = v.InferOutput<
  typeof PagerDutyNotificationRuleBaseSchema
>

export const PagerDutyNotificationRuleSchema = v.intersect([
  NotificationRuleBaseSchema,
  PagerDutyNotificationRuleBaseSchema,
])

export type PagerDutyNotificationRule = v.InferOutput<typeof PagerDutyNotificationRuleSchema>

export const TelegramNotificationRuleBaseSchema = v.pipe(
  v.looseObject({
    disableWebPagePreview: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Disables preview of web links in the sent messages when "true". Defaults to "false" .',
        ),
      ),
    ),
    messageTemplate: v.pipe(
      v.string(),
      v.description('The message template as a flux interpolated string.'),
    ),
    parseMode: v.optional(
      v.pipe(
        v.picklist(['MarkdownV2', 'HTML', 'Markdown']),
        v.description(
          'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options . Defaults to "MarkdownV2" .',
        ),
      ),
    ),
    type: v.pipe(
      v.literal('telegram'),
      v.description('The discriminator between other types of notification rules is "telegram".'),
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

export const NotificationRuleUpdateSchema = v.partial(
  v.object({
    description: v.string(),
    name: v.string(),
    status: v.picklist(['active', 'inactive']),
  }),
)

export type NotificationRuleUpdate = v.InferOutput<typeof NotificationRuleUpdateSchema>

export const NotificationRulesSchema = v.partial(
  v.object({ links: LinksSchema, notificationRules: v.array(NotificationRuleSchema) }),
)

export type NotificationRules = v.InferOutput<typeof NotificationRulesSchema>

export const OnboardingRequestSchema = v.object({
  bucket: v.string(),
  org: v.string(),
  password: v.optional(v.string()),
  retentionPeriodHrs: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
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
  token: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Authentication token to set on the initial user. If not specified, the server will generate a token.\n',
      ),
    ),
  ),
  username: v.string(),
})

export type OnboardingRequest = v.InferOutput<typeof OnboardingRequestSchema>

export const OrganizationSchema = v.object({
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
  description: v.optional(v.string()),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          buckets: LinkSchema,
          dashboards: LinkSchema,
          labels: LinkSchema,
          members: LinkSchema,
          owners: LinkSchema,
          secrets: LinkSchema,
          self: LinkSchema,
          tasks: LinkSchema,
        }),
      ),
      v.metadata({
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
      }),
    ),
  ),
  name: v.string(),
  status: v.pipe(
    v.optional(v.picklist(['active', 'inactive']), 'active'),
    v.description('If inactive the organization is inactive.'),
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
})

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const UserResponseSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  links: v.optional(
    v.pipe(
      v.partial(v.object({ self: v.pipe(v.string(), v.url()) })),
      v.metadata({ examples: [{ self: '/api/v2/users/1' }], readOnly: true }),
    ),
  ),
  name: v.string(),
  oauthID: v.optional(v.string()),
  status: v.pipe(
    v.optional(v.picklist(['active', 'inactive']), 'active'),
    v.description('If inactive the user is inactive.'),
  ),
})

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const OnboardingResponseSchema = v.partial(
  v.object({
    auth: AuthorizationSchema,
    bucket: BucketSchema,
    org: OrganizationSchema,
    user: UserResponseSchema,
  }),
)

export type OnboardingResponse = v.InferOutput<typeof OnboardingResponseSchema>

export const OrganizationsSchema = v.partial(
  v.object({ links: LinksSchema, orgs: v.array(OrganizationSchema) }),
)

export type Organizations = v.InferOutput<typeof OrganizationsSchema>

export const PasswordResetBodySchema = v.object({ password: v.string() })

export type PasswordResetBody = v.InferOutput<typeof PasswordResetBodySchema>

export const PatchRetentionRuleSchema = v.pipe(
  v.object({
    everySeconds: v.optional(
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
          v.minValue(0n),
        ),
        v.description(
          'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
        ),
        v.metadata({ examples: [86400] }),
      ),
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
        v.description('Shard duration measured in seconds.'),
      ),
    ),
    type: v.optional(v.literal('expire'), 'expire'),
  }),
  v.description('Updates to a rule to expire or retain data.'),
)

export type PatchRetentionRule = v.InferOutput<typeof PatchRetentionRuleSchema>

export const PatchRetentionRulesSchema = v.pipe(
  v.array(PatchRetentionRuleSchema),
  v.description('Updates to rules to expire or retain data. No rules means no updates.'),
)

export type PatchRetentionRules = v.InferOutput<typeof PatchRetentionRulesSchema>

export const PatchBucketRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      name: v.string(),
      retentionRules: PatchRetentionRulesSchema,
    }),
  ),
  v.description('Updates to an existing bucket resource.'),
)

export type PatchBucketRequest = v.InferOutput<typeof PatchBucketRequestSchema>

export const PatchOrganizationRequestSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('New description to set on the organization')),
    name: v.pipe(v.string(), v.description('New name to set on the organization')),
  }),
)

export type PatchOrganizationRequest = v.InferOutput<typeof PatchOrganizationRequestSchema>

export const PostBucketRequestSchema = v.object({
  description: v.optional(v.string()),
  name: v.string(),
  orgID: v.string(),
  retentionRules: RetentionRulesSchema,
  rp: v.optional(v.string()),
  schemaType: v.optional(SchemaTypeSchema, 'implicit'),
})

export type PostBucketRequest = v.InferOutput<typeof PostBucketRequestSchema>

export const PostCheckSchema = CheckDiscriminatorSchema

export type PostCheck = v.InferOutput<typeof PostCheckSchema>

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type PostNotificationEndpoint = v.InferOutput<typeof PostNotificationEndpointSchema>

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type PostNotificationRule = v.InferOutput<typeof PostNotificationRuleSchema>

export const PostOrganizationRequestSchema = v.object({
  description: v.optional(v.string()),
  name: v.string(),
})

export type PostOrganizationRequest = v.InferOutput<typeof PostOrganizationRequestSchema>

export const QuerySchema = v.pipe(
  v.object({
    dialect: v.optional(DialectSchema),
    extern: v.optional(FileSchema),
    now: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specifies the time that should be reported as "now" in the query. Default is the server\'s now time.',
        ),
      ),
    ),
    params: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Enumeration of key/value pairs that respresent parameters to be injected into query (can only specify either this field or extern and not both)\n',
        ),
      ),
    ),
    query: v.pipe(v.string(), v.description('Query script to execute.')),
    type: v.optional(
      v.pipe(v.literal('flux'), v.description('The type of query. Must be "flux".')),
    ),
  }),
  v.description('Query influx using the Flux language'),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const QueryVariablePropertiesSchema = v.partial(
  v.object({
    type: v.literal('query'),
    values: v.partial(v.object({ language: v.string(), query: v.string() })),
  }),
)

export type QueryVariableProperties = v.InferOutput<typeof QueryVariablePropertiesSchema>

export const ReadySchema = v.partial(
  v.object({
    started: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2019-03-13T10:09:33.891196-04:00'] }),
    ),
    status: v.literal('ready'),
    up: v.pipe(v.string(), v.metadata({ examples: ['14m45.911966424s'] })),
  }),
)

export type Ready = v.InferOutput<typeof ReadySchema>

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

export const RoutesSchema = v.partial(
  v.object({
    authorizations: v.pipe(v.string(), v.url()),
    buckets: v.pipe(v.string(), v.url()),
    dashboards: v.pipe(v.string(), v.url()),
    external: v.partial(v.object({ statusFeed: v.pipe(v.string(), v.url()) })),
    flags: v.pipe(v.string(), v.url()),
    me: v.pipe(v.string(), v.url()),
    orgs: v.pipe(v.string(), v.url()),
    query: v.partial(
      v.object({
        analyze: v.pipe(v.string(), v.url()),
        ast: v.pipe(v.string(), v.url()),
        self: v.pipe(v.string(), v.url()),
        suggestions: v.pipe(v.string(), v.url()),
      }),
    ),
    setup: v.pipe(v.string(), v.url()),
    signin: v.pipe(v.string(), v.url()),
    signout: v.pipe(v.string(), v.url()),
    sources: v.pipe(v.string(), v.url()),
    system: v.partial(
      v.object({
        debug: v.pipe(v.string(), v.url()),
        health: v.pipe(v.string(), v.url()),
        metrics: v.pipe(v.string(), v.url()),
      }),
    ),
    tasks: v.pipe(v.string(), v.url()),
    telegrafs: v.pipe(v.string(), v.url()),
    users: v.pipe(v.string(), v.url()),
    variables: v.pipe(v.string(), v.url()),
    write: v.pipe(v.string(), v.url()),
  }),
)

export type Routes = v.InferOutput<typeof RoutesSchema>

export const RunSchema = v.partial(
  v.object({
    finishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time run finished executing, RFC3339Nano.'),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    links: v.pipe(
      v.partial(
        v.object({
          retry: v.pipe(v.string(), v.url()),
          self: v.pipe(v.string(), v.url()),
          task: v.pipe(v.string(), v.url()),
        }),
      ),
      v.metadata({
        examples: [
          {
            retry: '/api/v2/tasks/1/runs/1/retry',
            self: '/api/v2/tasks/1/runs/1',
            task: '/api/v2/tasks/1',
          },
        ],
        readOnly: true,
      }),
    ),
    log: v.pipe(
      v.array(LogEventSchema),
      v.description('An array of logs associated with the run.'),
      v.metadata({ readOnly: true }),
    ),
    requestedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time run was manually requested, RFC3339Nano.'),
      v.metadata({ readOnly: true }),
    ),
    scheduledFor: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time used for run\'s "now" option, RFC3339.'),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time run started executing, RFC3339Nano.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      v.picklist(['scheduled', 'started', 'failed', 'success', 'canceled']),
      v.metadata({ readOnly: true }),
    ),
    taskID: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type Run = v.InferOutput<typeof RunSchema>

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
        'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
      ),
    ),
  }),
)

export type RunManually = v.InferOutput<typeof RunManuallySchema>

export const RunsSchema = v.partial(v.object({ links: LinksSchema, runs: v.array(RunSchema) }))

export type Runs = v.InferOutput<typeof RunsSchema>

export const ScraperTargetRequestSchema = v.object({
  allowInsecure: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Skip TLS verification on endpoint.'),
  ),
  bucketID: v.optional(v.pipe(v.string(), v.description('The ID of the bucket to write to.'))),
  name: v.optional(v.pipe(v.string(), v.description('The name of the scraper target.'))),
  orgID: v.optional(v.pipe(v.string(), v.description('The organization ID.'))),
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
})

export type ScraperTargetRequest = v.InferOutput<typeof ScraperTargetRequestSchema>

export const ScraperTargetResponseSchema = v.intersect([
  ScraperTargetRequestSchema,
  v.partial(
    v.object({
      bucket: v.pipe(v.string(), v.description('The bucket name.')),
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      links: v.pipe(
        v.partial(
          v.object({
            bucket: LinkSchema,
            members: LinkSchema,
            organization: LinkSchema,
            owners: LinkSchema,
            self: LinkSchema,
          }),
        ),
        v.metadata({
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
        }),
      ),
      org: v.pipe(v.string(), v.description('The name of the organization.')),
    }),
  ),
])

export type ScraperTargetResponse = v.InferOutput<typeof ScraperTargetResponseSchema>

export const ScraperTargetResponsesSchema = v.partial(
  v.object({ configurations: v.array(ScraperTargetResponseSchema) }),
)

export type ScraperTargetResponses = v.InferOutput<typeof ScraperTargetResponsesSchema>

export const SecretKeysSchema = v.partial(v.object({ secrets: v.array(v.string()) }))

export type SecretKeys = v.InferOutput<typeof SecretKeysSchema>

export const SecretKeysResponseSchema = v.intersect([
  SecretKeysSchema,
  v.partial(
    v.object({
      links: v.pipe(
        v.partial(v.object({ org: v.string(), self: v.string() })),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type SecretKeysResponse = v.InferOutput<typeof SecretKeysResponseSchema>

export const SecretsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ examples: [{ apikey: 'abc123xyz' }] }),
)

export type Secrets = v.InferOutput<typeof SecretsSchema>

export const SourceSchema = v.partial(
  v.object({
    default: v.boolean(),
    defaultRP: v.string(),
    id: v.string(),
    insecureSkipVerify: v.boolean(),
    languages: v.pipe(v.array(v.picklist(['flux', 'influxql'])), v.metadata({ readOnly: true })),
    links: v.partial(
      v.object({ buckets: v.string(), health: v.string(), query: v.string(), self: v.string() }),
    ),
    metaUrl: v.pipe(v.string(), v.url()),
    name: v.string(),
    orgID: v.string(),
    password: v.string(),
    sharedSecret: v.string(),
    telegraf: v.string(),
    token: v.string(),
    type: v.picklist(['v1', 'v2', 'self']),
    url: v.pipe(v.string(), v.url()),
    username: v.string(),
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

export const StackSchema = v.partial(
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
    events: v.array(
      v.partial(
        v.object({
          description: v.string(),
          eventType: v.string(),
          name: v.string(),
          resources: v.array(
            v.partial(
              v.object({
                apiVersion: v.string(),
                associations: v.array(
                  v.partial(v.object({ kind: TemplateKindSchema, metaName: v.string() })),
                ),
                kind: TemplateKindSchema,
                links: v.partial(v.object({ self: v.string() })),
                resourceID: v.string(),
                templateMetaName: v.string(),
              }),
            ),
          ),
          sources: v.array(v.string()),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          urls: v.array(v.string()),
        }),
      ),
    ),
    id: v.string(),
    orgID: v.string(),
  }),
)

export type Stack = v.InferOutput<typeof StackSchema>

export const TaskSchema = v.object({
  authorizationID: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the authorization used when this task communicates with the query engine.',
      ),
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
  cron: v.optional(
    v.pipe(
      v.string(),
      v.description("A task repetition schedule in the form '* * * * * *'; parsed from Flux."),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('An optional description of the task.')),
  ),
  every: v.optional(
    v.pipe(v.string(), v.description('A simple task repetition schedule; parsed from Flux.')),
  ),
  flux: v.pipe(v.string(), v.description('The Flux script to run for this task.')),
  id: v.pipe(v.string(), v.metadata({ readOnly: true })),
  labels: v.optional(LabelsSchema),
  lastRunError: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  lastRunStatus: v.optional(
    v.pipe(v.picklist(['failed', 'success', 'canceled']), v.metadata({ readOnly: true })),
  ),
  latestCompleted: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of latest scheduled, completed run, RFC3339.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          labels: LinkSchema,
          logs: LinkSchema,
          members: LinkSchema,
          owners: LinkSchema,
          runs: LinkSchema,
          self: LinkSchema,
        }),
      ),
      v.metadata({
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
      }),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the task.')),
  offset: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Duration to delay after the schedule, before executing the task; parsed from flux, if set to zero it will remove this option and use 0 as the default.',
      ),
    ),
  ),
  org: v.optional(
    v.pipe(v.string(), v.description('The name of the organization that owns this Task.')),
  ),
  orgID: v.pipe(v.string(), v.description('The ID of the organization that owns this Task.')),
  status: v.optional(TaskStatusTypeSchema),
  type: v.optional(
    v.pipe(
      v.string(),
      v.description('The type of task, this can be used for filtering tasks on list actions.'),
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
})

export type Task = v.InferOutput<typeof TaskSchema>

export const TaskCreateRequestSchema = v.object({
  description: v.optional(
    v.pipe(v.string(), v.description('An optional description of the task.')),
  ),
  flux: v.pipe(v.string(), v.description('The Flux script to run for this task.')),
  org: v.optional(
    v.pipe(v.string(), v.description('The name of the organization that owns this Task.')),
  ),
  orgID: v.optional(
    v.pipe(v.string(), v.description('The ID of the organization that owns this Task.')),
  ),
  status: v.optional(TaskStatusTypeSchema),
})

export type TaskCreateRequest = v.InferOutput<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = v.partial(
  v.object({
    cron: v.pipe(v.string(), v.description("Override the 'cron' option in the flux script.")),
    description: v.pipe(v.string(), v.description('An optional description of the task.')),
    every: v.pipe(v.string(), v.description("Override the 'every' option in the flux script.")),
    flux: v.pipe(v.string(), v.description('The Flux script to run for this task.')),
    name: v.pipe(v.string(), v.description("Override the 'name' option in the flux script.")),
    offset: v.pipe(v.string(), v.description("Override the 'offset' option in the flux script.")),
    status: TaskStatusTypeSchema,
  }),
)

export type TaskUpdateRequest = v.InferOutput<typeof TaskUpdateRequestSchema>

export const TasksSchema = v.partial(
  v.object({
    links: v.pipe(LinksSchema, v.metadata({ readOnly: true })),
    tasks: v.array(TaskSchema),
  }),
)

export type Tasks = v.InferOutput<typeof TasksSchema>

export const TelegrafRequestSchema = v.partial(
  v.object({
    config: v.string(),
    description: v.string(),
    metadata: v.partial(v.object({ buckets: v.array(v.string()) })),
    name: v.string(),
    orgID: v.string(),
  }),
)

export type TelegrafRequest = v.InferOutput<typeof TelegrafRequestSchema>

export const TelegrafSchema = v.intersect([
  TelegrafRequestSchema,
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      labels: v.pipe(LabelsSchema, v.metadata({ readOnly: true })),
      links: v.pipe(
        v.partial(
          v.object({
            labels: LinkSchema,
            members: LinkSchema,
            owners: LinkSchema,
            self: LinkSchema,
          }),
        ),
        v.metadata({
          examples: [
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
    }),
  ),
])

export type Telegraf = v.InferOutput<typeof TelegrafSchema>

export const TelegrafPluginSchema = v.partial(
  v.object({ config: v.string(), description: v.string(), name: v.string(), type: v.string() }),
)

export type TelegrafPlugin = v.InferOutput<typeof TelegrafPluginSchema>

export const TelegrafPluginsSchema = v.partial(
  v.object({ os: v.string(), plugins: v.array(TelegrafPluginSchema), version: v.string() }),
)

export type TelegrafPlugins = v.InferOutput<typeof TelegrafPluginsSchema>

export const TelegrafsSchema = v.partial(v.object({ configurations: v.array(TelegrafSchema) }))

export type Telegrafs = v.InferOutput<typeof TelegrafsSchema>

export const TemplateSchema = v.array(
  v.partial(
    v.object({
      apiVersion: v.string(),
      kind: TemplateKindSchema,
      meta: v.partial(v.object({ name: v.string() })),
      spec: v.object({}),
    }),
  ),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateApplySchema = v.partial(
  v.object({
    actions: v.array(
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
    dryRun: v.boolean(),
    envRefs: v.record(
      v.string(),
      v.union([v.string(), v.pipe(v.number(), v.integer()), v.number(), v.boolean()]),
    ),
    orgID: v.string(),
    remotes: v.array(v.object({ contentType: v.optional(v.string()), url: v.string() })),
    secrets: v.record(v.string(), v.string()),
    stackID: v.string(),
    template: v.partial(
      v.object({ contentType: v.string(), contents: TemplateSchema, sources: v.array(v.string()) }),
    ),
    templates: v.array(
      v.partial(
        v.object({
          contentType: v.string(),
          contents: TemplateSchema,
          sources: v.array(v.string()),
        }),
      ),
    ),
  }),
)

export type TemplateApply = v.InferOutput<typeof TemplateApplySchema>

export const TemplateChartSchema = v.partial(
  v.object({
    height: v.pipe(v.number(), v.integer()),
    properties: ViewPropertiesSchema,
    width: v.pipe(v.number(), v.integer()),
    xPos: v.pipe(v.number(), v.integer()),
    yPos: v.pipe(v.number(), v.integer()),
  }),
)

export type TemplateChart = v.InferOutput<typeof TemplateChartSchema>

export const TemplateEnvReferencesSchema = v.array(
  v.object({
    defaultValue: v.optional(
      v.pipe(
        v.nullable(v.union([v.string(), v.pipe(v.number(), v.integer()), v.number(), v.boolean()])),
        v.description(
          'Default value that will be provided for the reference when no value is provided',
        ),
      ),
    ),
    envRefKey: v.pipe(
      v.string(),
      v.description(
        'Key identified as environment reference and is the key identified in the template',
      ),
    ),
    resourceField: v.pipe(
      v.string(),
      v.description('Field the environment reference corresponds too'),
    ),
    value: v.optional(
      v.pipe(
        v.nullable(v.union([v.string(), v.pipe(v.number(), v.integer()), v.number(), v.boolean()])),
        v.description('Value provided to fulfill reference'),
      ),
    ),
  }),
)

export type TemplateEnvReferences = v.InferOutput<typeof TemplateEnvReferencesSchema>

export const TemplateExportByIDSchema = v.partial(
  v.object({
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
    resources: v.object({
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
    stackID: v.string(),
  }),
)

export type TemplateExportByID = v.InferOutput<typeof TemplateExportByIDSchema>

export const TemplateExportByNameSchema = v.partial(
  v.object({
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
    resources: v.object({ kind: TemplateKindSchema, name: v.string() }),
    stackID: v.string(),
  }),
)

export type TemplateExportByName = v.InferOutput<typeof TemplateExportByNameSchema>

export const VariablePropertiesSchema = v.union([
  QueryVariablePropertiesSchema,
  ConstantVariablePropertiesSchema,
  MapVariablePropertiesSchema,
])

export type VariableProperties = v.InferOutput<typeof VariablePropertiesSchema>

export const TemplateSummaryLabelSchema = v.partial(
  v.object({
    envReferences: TemplateEnvReferencesSchema,
    id: v.string(),
    kind: TemplateKindSchema,
    name: v.string(),
    orgID: v.string(),
    properties: v.partial(v.object({ color: v.string(), description: v.string() })),
    templateMetaName: v.string(),
  }),
)

export type TemplateSummaryLabel = v.InferOutput<typeof TemplateSummaryLabelSchema>

export const TemplateSummarySchema = v.partial(
  v.object({
    diff: v.partial(
      v.object({
        buckets: v.array(
          v.partial(
            v.object({
              id: v.string(),
              kind: TemplateKindSchema,
              new: v.partial(
                v.object({
                  description: v.string(),
                  name: v.string(),
                  retentionRules: RetentionRulesSchema,
                }),
              ),
              old: v.partial(
                v.object({
                  description: v.string(),
                  name: v.string(),
                  retentionRules: RetentionRulesSchema,
                }),
              ),
              stateStatus: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
        checks: v.array(
          v.partial(
            v.object({
              id: v.string(),
              kind: TemplateKindSchema,
              new: CheckDiscriminatorSchema,
              old: CheckDiscriminatorSchema,
              stateStatus: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
        dashboards: v.array(
          v.partial(
            v.object({
              id: v.string(),
              kind: TemplateKindSchema,
              new: v.partial(
                v.object({
                  charts: v.array(TemplateChartSchema),
                  description: v.string(),
                  name: v.string(),
                }),
              ),
              old: v.partial(
                v.object({
                  charts: v.array(TemplateChartSchema),
                  description: v.string(),
                  name: v.string(),
                }),
              ),
              stateStatus: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
        labelMappings: v.array(
          v.partial(
            v.object({
              labelID: v.string(),
              labelName: v.string(),
              labelTemplateMetaName: v.string(),
              resourceID: v.string(),
              resourceName: v.string(),
              resourceTemplateMetaName: v.string(),
              resourceType: v.string(),
              status: v.string(),
            }),
          ),
        ),
        labels: v.array(
          v.partial(
            v.object({
              id: v.string(),
              kind: TemplateKindSchema,
              new: v.partial(
                v.object({ color: v.string(), description: v.string(), name: v.string() }),
              ),
              old: v.partial(
                v.object({ color: v.string(), description: v.string(), name: v.string() }),
              ),
              stateStatus: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
        notificationEndpoints: v.array(
          v.partial(
            v.object({
              id: v.string(),
              kind: TemplateKindSchema,
              new: NotificationEndpointDiscriminatorSchema,
              old: NotificationEndpointDiscriminatorSchema,
              stateStatus: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
        notificationRules: v.array(
          v.partial(
            v.object({
              id: v.string(),
              kind: TemplateKindSchema,
              new: v.partial(
                v.object({
                  description: v.string(),
                  endpointID: v.string(),
                  endpointName: v.string(),
                  endpointType: v.string(),
                  every: v.string(),
                  messageTemplate: v.string(),
                  name: v.string(),
                  offset: v.string(),
                  status: v.string(),
                  statusRules: v.array(
                    v.partial(v.object({ currentLevel: v.string(), previousLevel: v.string() })),
                  ),
                  tagRules: v.array(
                    v.partial(
                      v.object({ key: v.string(), operator: v.string(), value: v.string() }),
                    ),
                  ),
                }),
              ),
              old: v.partial(
                v.object({
                  description: v.string(),
                  endpointID: v.string(),
                  endpointName: v.string(),
                  endpointType: v.string(),
                  every: v.string(),
                  messageTemplate: v.string(),
                  name: v.string(),
                  offset: v.string(),
                  status: v.string(),
                  statusRules: v.array(
                    v.partial(v.object({ currentLevel: v.string(), previousLevel: v.string() })),
                  ),
                  tagRules: v.array(
                    v.partial(
                      v.object({ key: v.string(), operator: v.string(), value: v.string() }),
                    ),
                  ),
                }),
              ),
              stateStatus: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
        tasks: v.array(
          v.partial(
            v.object({
              id: v.string(),
              kind: TemplateKindSchema,
              new: v.partial(
                v.object({
                  cron: v.string(),
                  description: v.string(),
                  every: v.string(),
                  name: v.string(),
                  offset: v.string(),
                  query: v.string(),
                  status: v.string(),
                }),
              ),
              old: v.partial(
                v.object({
                  cron: v.string(),
                  description: v.string(),
                  every: v.string(),
                  name: v.string(),
                  offset: v.string(),
                  query: v.string(),
                  status: v.string(),
                }),
              ),
              stateStatus: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
        telegrafConfigs: v.array(
          v.partial(
            v.object({
              id: v.string(),
              kind: TemplateKindSchema,
              new: TelegrafRequestSchema,
              old: TelegrafRequestSchema,
              stateStatus: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
        variables: v.array(
          v.partial(
            v.object({
              id: v.string(),
              kind: TemplateKindSchema,
              new: v.partial(
                v.object({
                  args: VariablePropertiesSchema,
                  description: v.string(),
                  name: v.string(),
                }),
              ),
              old: v.partial(
                v.object({
                  args: VariablePropertiesSchema,
                  description: v.string(),
                  name: v.string(),
                }),
              ),
              stateStatus: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
      }),
    ),
    errors: v.array(
      v.partial(
        v.object({
          fields: v.array(v.string()),
          indexes: v.array(v.pipe(v.number(), v.integer())),
          kind: TemplateKindSchema,
          reason: v.string(),
        }),
      ),
    ),
    sources: v.array(v.string()),
    stackID: v.string(),
    summary: v.partial(
      v.object({
        buckets: v.array(
          v.partial(
            v.object({
              description: v.string(),
              envReferences: TemplateEnvReferencesSchema,
              id: v.string(),
              kind: TemplateKindSchema,
              labelAssociations: v.array(TemplateSummaryLabelSchema),
              name: v.string(),
              orgID: v.string(),
              retentionPeriod: v.pipe(v.number(), v.integer()),
              templateMetaName: v.string(),
            }),
          ),
        ),
        checks: v.array(
          v.intersect([
            CheckDiscriminatorSchema,
            v.partial(
              v.object({
                envReferences: TemplateEnvReferencesSchema,
                kind: TemplateKindSchema,
                labelAssociations: v.array(TemplateSummaryLabelSchema),
                templateMetaName: v.string(),
              }),
            ),
          ]),
        ),
        dashboards: v.array(
          v.partial(
            v.object({
              charts: v.array(TemplateChartSchema),
              description: v.string(),
              envReferences: TemplateEnvReferencesSchema,
              id: v.string(),
              kind: TemplateKindSchema,
              labelAssociations: v.array(TemplateSummaryLabelSchema),
              name: v.string(),
              orgID: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
        labelMappings: v.array(
          v.partial(
            v.object({
              labelID: v.string(),
              labelName: v.string(),
              labelTemplateMetaName: v.string(),
              resourceID: v.string(),
              resourceName: v.string(),
              resourceTemplateMetaName: v.string(),
              resourceType: v.string(),
              status: v.string(),
            }),
          ),
        ),
        labels: v.array(TemplateSummaryLabelSchema),
        missingEnvRefs: v.array(v.string()),
        missingSecrets: v.array(v.string()),
        notificationEndpoints: v.array(
          v.intersect([
            NotificationEndpointDiscriminatorSchema,
            v.partial(
              v.object({
                envReferences: TemplateEnvReferencesSchema,
                kind: TemplateKindSchema,
                labelAssociations: v.array(TemplateSummaryLabelSchema),
                templateMetaName: v.string(),
              }),
            ),
          ]),
        ),
        notificationRules: v.array(
          v.partial(
            v.object({
              description: v.string(),
              endpointID: v.string(),
              endpointTemplateMetaName: v.string(),
              endpointType: v.string(),
              envReferences: TemplateEnvReferencesSchema,
              every: v.string(),
              kind: TemplateKindSchema,
              labelAssociations: v.array(TemplateSummaryLabelSchema),
              messageTemplate: v.string(),
              name: v.string(),
              offset: v.string(),
              status: v.string(),
              statusRules: v.array(
                v.partial(v.object({ currentLevel: v.string(), previousLevel: v.string() })),
              ),
              tagRules: v.array(
                v.partial(v.object({ key: v.string(), operator: v.string(), value: v.string() })),
              ),
              templateMetaName: v.string(),
            }),
          ),
        ),
        tasks: v.array(
          v.partial(
            v.object({
              cron: v.string(),
              description: v.string(),
              envReferences: TemplateEnvReferencesSchema,
              every: v.string(),
              id: v.string(),
              kind: TemplateKindSchema,
              name: v.string(),
              offset: v.string(),
              query: v.string(),
              status: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
        telegrafConfigs: v.array(
          v.intersect([
            TelegrafRequestSchema,
            v.partial(
              v.object({
                envReferences: TemplateEnvReferencesSchema,
                kind: TemplateKindSchema,
                labelAssociations: v.array(TemplateSummaryLabelSchema),
                templateMetaName: v.string(),
              }),
            ),
          ]),
        ),
        variables: v.array(
          v.partial(
            v.object({
              arguments: VariablePropertiesSchema,
              description: v.string(),
              envReferences: TemplateEnvReferencesSchema,
              id: v.string(),
              kind: TemplateKindSchema,
              labelAssociations: v.array(TemplateSummaryLabelSchema),
              name: v.string(),
              orgID: v.string(),
              templateMetaName: v.string(),
            }),
          ),
        ),
      }),
    ),
  }),
)

export type TemplateSummary = v.InferOutput<typeof TemplateSummarySchema>

export const UserSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  name: v.string(),
  oauthID: v.optional(v.string()),
  status: v.pipe(
    v.optional(v.picklist(['active', 'inactive']), 'active'),
    v.description('If inactive the user is inactive.'),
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

export const VariableSchema = v.object({
  arguments: VariablePropertiesSchema,
  createdAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: v.optional(v.string()),
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  labels: v.optional(LabelsSchema),
  links: v.optional(
    v.pipe(
      v.partial(
        v.object({
          labels: v.pipe(v.string(), v.url()),
          org: v.pipe(v.string(), v.url()),
          self: v.pipe(v.string(), v.url()),
        }),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.string(),
  orgID: v.string(),
  selected: v.optional(v.array(v.string())),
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
  }),
)

export type Variables = v.InferOutput<typeof VariablesSchema>

export const ViewSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  links: v.optional(
    v.pipe(v.partial(v.object({ self: v.string() })), v.metadata({ readOnly: true })),
  ),
  name: v.string(),
  properties: ViewPropertiesSchema,
})

export type View = v.InferOutput<typeof ViewSchema>

export const ViewsSchema = v.partial(
  v.object({ links: v.partial(v.object({ self: v.string() })), views: v.array(ViewSchema) }),
)

export type Views = v.InferOutput<typeof ViewsSchema>

export const WritePrecisionSchema = v.picklist(['ms', 's', 'us', 'ns'])

export type WritePrecision = v.InferOutput<typeof WritePrecisionSchema>

export const AfterParamsSchema = v.string()
export const DescendingParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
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
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const SortByParamsSchema = v.string()
export const TraceSpanParamsSchema = v.string()

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const ServerErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Non 2XX error response from server.',
}

export const getHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getAuthorizationsHandler = defineHandler({
  query: v.partial(
    v.object({ userID: v.string(), user: v.string(), orgID: v.string(), org: v.string() }),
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
      cells: v.pipe(
        CellWithViewPropertiesSchema,
        v.description(
          'optional, when provided will replace all existing cells with the cells provided',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('optional, when provided will replace the description'),
      ),
      name: v.pipe(v.string(), v.description('optional, when provided will replace the name')),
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

export const getDbrpsHandler = defineHandler({
  query: v.object({
    orgID: v.string(),
    id: v.optional(v.string()),
    bucketID: v.optional(v.string()),
    default: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    db: v.optional(v.string()),
    rp: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: DBRPsSchema,
})

export const postDbrpsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: DBRPSchema,
  response: DBRPSchema,
})

export const getDbrpsDbrpIDHandler = defineHandler({
  param: v.object({ dbrpID: v.string() }),
  query: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: DBRPSchema,
})

export const deleteDbrpsDbrpIDHandler = defineHandler({
  param: v.object({ dbrpID: v.string() }),
  query: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const patchDbrpsDbrpIDHandler = defineHandler({
  param: v.object({ dbrpID: v.string() }),
  query: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: DBRPUpdateSchema,
  response: DBRPSchema,
})

export const postDeleteHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.pipe(v.string(), v.description('Only points from this organization are deleted.')),
      bucket: v.pipe(v.string(), v.description('Only points from this bucket are deleted.')),
      orgID: v.string(),
      bucketID: v.pipe(v.string(), v.description('Only points from this bucket ID are deleted.')),
    }),
  ),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: DeletePredicateRequestSchema,
})

export const getDocumentsTemplatesHandler = defineHandler({
  query: v.partial(v.object({ org: v.string(), orgID: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: DocumentsSchema,
})

export const postDocumentsTemplatesHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: DocumentCreateSchema,
  response: DocumentSchema,
})

export const getDocumentsTemplatesTemplateIDHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: DocumentSchema,
})

export const putDocumentsTemplatesTemplateIDHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: DocumentUpdateSchema,
  response: DocumentSchema,
})

export const deleteDocumentsTemplatesTemplateIDHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getDocumentsTemplatesTemplateIDLabelsHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LabelsResponseSchema,
})

export const postDocumentsTemplatesTemplateIDLabelsHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteDocumentsTemplatesTemplateIDLabelsLabelIDHandler = defineHandler({
  param: v.object({ templateID: v.string(), labelID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const getFlagsHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: FlagsSchema,
})

export const getHealthHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: HealthCheckSchema,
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

export const getMeHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: UserResponseSchema,
})

export const putMePasswordHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: PasswordResetBodySchema,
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

export const postOrgsOrgIDSecretsDeleteHandler = defineHandler({
  param: v.object({ orgID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: SecretKeysSchema,
})

export const postQueryHandler = defineHandler({
  query: v.partial(v.object({ org: v.string(), orgID: v.string() })),
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    'accept-encoding': v.pipe(
      v.optional(v.picklist(['gzip', 'identity']), 'identity'),
      v.description(
        'Specifies that the query response in the body should be encoded with gzip or not encoded with identity.',
      ),
    ),
    'content-type': v.optional(v.picklist(['application/json', 'application/vnd.flux'])),
  }),
  json: v.union([QuerySchema, InfluxQLQuerySchema]),
})

export const postQueryAnalyzeHandler = defineHandler({
  header: v.partial(
    v.object({ 'zap-trace-span': v.string(), 'content-type': v.literal('application/json') }),
  ),
  json: QuerySchema,
  response: AnalyzeQueryResponseSchema,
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

export const getReadyHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: ReadySchema,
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

export const getSetupHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: IsOnboardingSchema,
})

export const postSetupHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: OnboardingRequestSchema,
  response: OnboardingResponseSchema,
})

export const postSigninHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
})

export const postSignoutHandler = defineHandler({
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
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

export const getSourcesSourceIDBucketsHandler = defineHandler({
  param: v.object({ sourceID: v.string() }),
  query: v.partial(v.object({ org: v.string() })),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: BucketsSchema,
})

export const getSourcesSourceIDHealthHandler = defineHandler({
  param: v.object({ sourceID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: HealthCheckSchema,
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
      description: v.string(),
      name: v.string(),
      orgID: v.string(),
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
      additionalResources: v.array(
        v.object({
          kind: v.string(),
          resourceID: v.string(),
          templateMetaName: v.optional(v.string()),
        }),
      ),
      description: v.nullable(v.string()),
      name: v.nullable(v.string()),
      templateURLs: v.nullable(v.array(v.string())),
    }),
  ),
  response: StackSchema,
})

export const postStacksStackIdUninstallHandler = defineHandler({
  param: v.object({ stack_id: v.string() }),
  response: StackSchema,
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

export const getTasksTaskIDLogsHandler = defineHandler({
  param: v.object({ taskID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LogsSchema,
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

export const getTasksTaskIDRunsRunIDLogsHandler = defineHandler({
  param: v.object({ taskID: v.string(), runID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: LogsSchema,
})

export const postTasksTaskIDRunsRunIDRetryHandler = defineHandler({
  param: v.object({ taskID: v.string(), runID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  response: RunSchema,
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
  json: TelegrafRequestSchema,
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
  json: TelegrafRequestSchema,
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

export const postTemplatesApplyHandler = defineHandler({
  json: TemplateApplySchema,
  response: TemplateSummarySchema,
})

export const postTemplatesExportHandler = defineHandler({
  json: v.union([TemplateExportByIDSchema, TemplateExportByNameSchema]),
  response: TemplateSchema,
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

export const postUsersUserIDPasswordHandler = defineHandler({
  param: v.object({ userID: v.string() }),
  header: v.partial(v.object({ 'zap-trace-span': v.string() })),
  json: PasswordResetBodySchema,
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

export const postWriteHandler = defineHandler({
  query: v.object({
    org: v.pipe(
      v.string(),
      v.description('All points within batch are written to this organization.'),
    ),
    orgID: v.optional(v.string()),
    bucket: v.pipe(
      v.string(),
      v.description('All points within batch are written to this bucket.'),
    ),
    precision: v.optional(WritePrecisionSchema),
  }),
  header: v.object({
    'zap-trace-span': v.optional(v.string()),
    'content-encoding': v.pipe(
      v.optional(v.picklist(['gzip', 'identity']), 'identity'),
      v.description(
        'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
      ),
    ),
    'content-type': v.pipe(
      v.optional(
        v.picklist(['text/plain', 'text/plain; charset=utf-8', 'application/vnd.influx.arrow']),
        'text/plain; charset=utf-8',
      ),
      v.description('Text/plain specifies the text line protocol; charset is assumed to be utf-8.'),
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
      v.description('The return format for errors.'),
    ),
  }),
})
