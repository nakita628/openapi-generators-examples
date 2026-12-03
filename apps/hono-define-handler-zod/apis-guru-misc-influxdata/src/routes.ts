import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NodeTypeSchema = z.string().meta({ description: 'Type of AST node' })

export type NodeType = z.infer<typeof NodeTypeSchema>

export const BadStatementSchema = z
  .object({
    text: z.string().meta({ description: 'Raw source text' }).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({
    description: 'A placeholder for statements for which no correct statement nodes can be created',
  })

export type BadStatement = z.infer<typeof BadStatementSchema>

export const IdentifierSchema = z
  .object({ name: z.string().exactOptional(), type: NodeTypeSchema.exactOptional() })
  .meta({ description: 'A valid Flux identifier' })

export type Identifier = z.infer<typeof IdentifierSchema>

export const StringLiteralSchema = z
  .object({ type: NodeTypeSchema.exactOptional(), value: z.string().exactOptional() })
  .meta({ description: 'Expressions begin and end with double quote marks' })

export type StringLiteral = z.infer<typeof StringLiteralSchema>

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
      "Represents an instant in time with nanosecond precision using the syntax of golang's RFC3339 Nanosecond variant",
  })

export type DateTimeLiteral = z.infer<typeof DateTimeLiteralSchema>

export const DurationSchema = z
  .object({
    magnitude: z.int().exactOptional(),
    type: NodeTypeSchema.exactOptional(),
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
  .object({ id: IdentifierSchema.exactOptional(), type: NodeTypeSchema.exactOptional() })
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
  id?: z.infer<typeof IdentifierSchema>
  init?: z.infer<typeof ExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const VariableAssignmentSchema: z.ZodType<VariableAssignmentType> = z
  .object({
    id: IdentifierSchema.exactOptional(),
    init: z.lazy(() => ExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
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
  elements?: z.infer<typeof ExpressionSchema>[]
  type?: z.infer<typeof NodeTypeSchema>
}

export const ArrayExpressionSchema: z.ZodType<ArrayExpressionType> = z
  .object({
    elements: z
      .array(z.lazy(() => ExpressionSchema))
      .meta({ description: 'Elements of the array' })
      .exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Used to create and directly specify the elements of an array object' })

export type ArrayExpression = z.infer<typeof ArrayExpressionSchema>

type DictExpressionType = {
  elements?: z.infer<typeof DictItemSchema>[]
  type?: z.infer<typeof NodeTypeSchema>
}

export const DictExpressionSchema: z.ZodType<DictExpressionType> = z
  .object({
    elements: z
      .array(z.lazy(() => DictItemSchema))
      .meta({ description: 'Elements of the dictionary' })
      .exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Used to create and directly specify the elements of a dictionary' })

export type DictExpression = z.infer<typeof DictExpressionSchema>

type DictItemType = {
  key?: z.infer<typeof ExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
  val?: z.infer<typeof ExpressionSchema>
}

export const DictItemSchema: z.ZodType<DictItemType> = z
  .object({
    key: z.lazy(() => ExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
    val: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'A key/value pair in a dictionary' })

export type DictItem = z.infer<typeof DictItemSchema>

type FunctionExpressionType = {
  body?: z.infer<typeof NodeSchema>
  params?: z.infer<typeof PropertySchema>[]
  type?: z.infer<typeof NodeTypeSchema>
}

export const FunctionExpressionSchema: z.ZodType<FunctionExpressionType> = z
  .object({
    body: z.lazy(() => NodeSchema).exactOptional(),
    params: z
      .array(z.lazy(() => PropertySchema))
      .meta({ description: 'Function parameters' })
      .exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Function expression' })

export type FunctionExpression = z.infer<typeof FunctionExpressionSchema>

type NodeType2 = z.infer<typeof ExpressionSchema> | z.infer<typeof BlockSchema>

export const NodeSchema: z.ZodType<NodeType2> = z.xor([
  z.lazy(() => ExpressionSchema),
  z.lazy(() => BlockSchema),
])

export type Node = z.infer<typeof NodeSchema>

type BlockType = { body?: z.infer<typeof StatementSchema>[]; type?: z.infer<typeof NodeTypeSchema> }

export const BlockSchema: z.ZodType<BlockType> = z
  .object({
    body: z
      .array(z.lazy(() => StatementSchema))
      .meta({ description: 'Block body' })
      .exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'A set of statements' })

export type Block = z.infer<typeof BlockSchema>

type PropertyType = {
  key?: z.infer<typeof PropertyKeySchema>
  type?: z.infer<typeof NodeTypeSchema>
  value?: z.infer<typeof ExpressionSchema>
}

export const PropertySchema: z.ZodType<PropertyType> = z
  .object({
    key: PropertyKeySchema.exactOptional(),
    type: NodeTypeSchema.exactOptional(),
    value: z.lazy(() => ExpressionSchema).exactOptional(),
  })
  .meta({ description: 'The value associated with a key' })

export type Property = z.infer<typeof PropertySchema>

type BinaryExpressionType = {
  left?: z.infer<typeof ExpressionSchema>
  operator?: string
  right?: z.infer<typeof ExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const BinaryExpressionSchema: z.ZodType<BinaryExpressionType> = z
  .object({
    left: z.lazy(() => ExpressionSchema).exactOptional(),
    operator: z.string().exactOptional(),
    right: z.lazy(() => ExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'uses binary operators to act on two operands in an expression' })

export type BinaryExpression = z.infer<typeof BinaryExpressionSchema>

type CallExpressionType = {
  arguments?: z.infer<typeof ExpressionSchema>[]
  callee?: z.infer<typeof ExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const CallExpressionSchema: z.ZodType<CallExpressionType> = z
  .object({
    arguments: z
      .array(z.lazy(() => ExpressionSchema))
      .meta({ description: 'Function arguments' })
      .exactOptional(),
    callee: z.lazy(() => ExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Represents a function call' })

export type CallExpression = z.infer<typeof CallExpressionSchema>

type ConditionalExpressionType = {
  alternate?: z.infer<typeof ExpressionSchema>
  consequent?: z.infer<typeof ExpressionSchema>
  test?: z.infer<typeof ExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const ConditionalExpressionSchema: z.ZodType<ConditionalExpressionType> = z
  .object({
    alternate: z.lazy(() => ExpressionSchema).exactOptional(),
    consequent: z.lazy(() => ExpressionSchema).exactOptional(),
    test: z.lazy(() => ExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
  })

export type ConditionalExpression = z.infer<typeof ConditionalExpressionSchema>

type LogicalExpressionType = {
  left?: z.infer<typeof ExpressionSchema>
  operator?: string
  right?: z.infer<typeof ExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const LogicalExpressionSchema: z.ZodType<LogicalExpressionType> = z
  .object({
    left: z.lazy(() => ExpressionSchema).exactOptional(),
    operator: z.string().exactOptional(),
    right: z.lazy(() => ExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Represents the rule conditions that collectively evaluate to either true or false',
  })

export type LogicalExpression = z.infer<typeof LogicalExpressionSchema>

type MemberExpressionType = {
  object?: z.infer<typeof ExpressionSchema>
  property?: z.infer<typeof PropertyKeySchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const MemberExpressionSchema: z.ZodType<MemberExpressionType> = z
  .object({
    object: z.lazy(() => ExpressionSchema).exactOptional(),
    property: PropertyKeySchema.exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Represents accessing a property of an object' })

export type MemberExpression = z.infer<typeof MemberExpressionSchema>

type IndexExpressionType = {
  array?: z.infer<typeof ExpressionSchema>
  index?: z.infer<typeof ExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const IndexExpressionSchema: z.ZodType<IndexExpressionType> = z
  .object({
    array: z.lazy(() => ExpressionSchema).exactOptional(),
    index: z.lazy(() => ExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Represents indexing into an array' })

export type IndexExpression = z.infer<typeof IndexExpressionSchema>

type ObjectExpressionType = {
  properties?: z.infer<typeof PropertySchema>[]
  type?: z.infer<typeof NodeTypeSchema>
}

export const ObjectExpressionSchema: z.ZodType<ObjectExpressionType> = z
  .object({
    properties: z
      .array(z.lazy(() => PropertySchema))
      .meta({ description: 'Object properties' })
      .exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Allows the declaration of an anonymous object within a declaration' })

export type ObjectExpression = z.infer<typeof ObjectExpressionSchema>

type ParenExpressionType = {
  expression?: z.infer<typeof ExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const ParenExpressionSchema: z.ZodType<ParenExpressionType> = z
  .object({
    expression: z.lazy(() => ExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Represents an expression wrapped in parenthesis' })

export type ParenExpression = z.infer<typeof ParenExpressionSchema>

type PipeExpressionType = {
  argument?: z.infer<typeof ExpressionSchema>
  call?: z.infer<typeof CallExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const PipeExpressionSchema: z.ZodType<PipeExpressionType> = z
  .object({
    argument: z.lazy(() => ExpressionSchema).exactOptional(),
    call: z.lazy(() => CallExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Call expression with pipe argument' })

export type PipeExpression = z.infer<typeof PipeExpressionSchema>

type UnaryExpressionType = {
  argument?: z.infer<typeof ExpressionSchema>
  operator?: string
  type?: z.infer<typeof NodeTypeSchema>
}

export const UnaryExpressionSchema: z.ZodType<UnaryExpressionType> = z
  .object({
    argument: z.lazy(() => ExpressionSchema).exactOptional(),
    operator: z.string().exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Uses operators to act on a single operand in an expression' })

export type UnaryExpression = z.infer<typeof UnaryExpressionSchema>

type MemberAssignmentType = {
  init?: z.infer<typeof ExpressionSchema>
  member?: z.infer<typeof MemberExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const MemberAssignmentSchema: z.ZodType<MemberAssignmentType> = z
  .object({
    init: z.lazy(() => ExpressionSchema).exactOptional(),
    member: z.lazy(() => MemberExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Object property assignment' })

export type MemberAssignment = z.infer<typeof MemberAssignmentSchema>

type ExpressionStatementType = {
  expression?: z.infer<typeof ExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const ExpressionStatementSchema: z.ZodType<ExpressionStatementType> = z
  .object({
    expression: z.lazy(() => ExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'May consist of an expression that does not return a value and is executed solely for its side-effects',
  })

export type ExpressionStatement = z.infer<typeof ExpressionStatementSchema>

type ReturnStatementType = {
  argument?: z.infer<typeof ExpressionSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const ReturnStatementSchema: z.ZodType<ReturnStatementType> = z
  .object({
    argument: z.lazy(() => ExpressionSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Defines an expression to return' })

export type ReturnStatement = z.infer<typeof ReturnStatementSchema>

type OptionStatementType = {
  assignment?: z.infer<typeof VariableAssignmentSchema> | z.infer<typeof MemberAssignmentSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const OptionStatementSchema: z.ZodType<OptionStatementType> = z
  .object({
    assignment: z
      .xor([z.lazy(() => VariableAssignmentSchema), z.lazy(() => MemberAssignmentSchema)])
      .exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'A single variable declaration' })

export type OptionStatement = z.infer<typeof OptionStatementSchema>

type TestStatementType = {
  assignment?: z.infer<typeof VariableAssignmentSchema>
  type?: z.infer<typeof NodeTypeSchema>
}

export const TestStatementSchema: z.ZodType<TestStatementType> = z
  .object({
    assignment: z.lazy(() => VariableAssignmentSchema).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Declares a Flux test case' })

export type TestStatement = z.infer<typeof TestStatementSchema>

export const ImportDeclarationSchema = z
  .object({
    as: IdentifierSchema.exactOptional(),
    path: StringLiteralSchema.exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Declares a package import' })

export type ImportDeclaration = z.infer<typeof ImportDeclarationSchema>

export const PackageClauseSchema = z
  .object({ name: IdentifierSchema.exactOptional(), type: NodeTypeSchema.exactOptional() })
  .meta({ description: 'Defines a package identifier' })

export type PackageClause = z.infer<typeof PackageClauseSchema>

export const FileSchema = z
  .object({
    body: z.array(StatementSchema).meta({ description: 'List of Flux statements' }).exactOptional(),
    imports: z
      .array(ImportDeclarationSchema)
      .meta({ description: 'A list of package imports' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the file.' }).exactOptional(),
    package: PackageClauseSchema.exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Represents a source from a single file' })

export type File = z.infer<typeof FileSchema>

export const PackageSchema = z
  .object({
    files: z.array(FileSchema).meta({ description: 'Package files' }).exactOptional(),
    package: z.string().meta({ description: 'Package name' }).exactOptional(),
    path: z.string().meta({ description: 'Package import path' }).exactOptional(),
    type: NodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Represents a complete package source tree.' })

export type Package = z.infer<typeof PackageSchema>

export const ASTResponseSchema = z
  .object({ ast: PackageSchema.exactOptional() })
  .meta({ description: 'Contains the AST for the supplied Flux query' })

export type ASTResponse = z.infer<typeof ASTResponseSchema>

export const AddResourceMemberRequestBodySchema = z.object({
  id: z.string(),
  name: z.string().exactOptional(),
})

export type AddResourceMemberRequestBody = z.infer<typeof AddResourceMemberRequestBodySchema>

export const AnalyzeQueryResponseSchema = z.object({
  errors: z
    .array(
      z.object({
        character: z.int().exactOptional(),
        column: z.int().exactOptional(),
        line: z.int().exactOptional(),
        message: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type AnalyzeQueryResponse = z.infer<typeof AnalyzeQueryResponseSchema>

export const AuthorizationUpdateRequestSchema = z.object({
  description: z.string().meta({ description: 'A description of the token.' }).exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .default('active')
    .meta({
      description:
        'If inactive the token is inactive and requests using the token will be rejected.',
    })
    .exactOptional(),
})

export type AuthorizationUpdateRequest = z.infer<typeof AuthorizationUpdateRequestSchema>

export const LinkSchema = z.url().meta({ description: 'URI of resource.', readOnly: true })

export type Link = z.infer<typeof LinkSchema>

export const ResourceSchema = z.object({
  id: z
    .string()
    .nullable()
    .meta({
      description:
        'If ID is set that is a permission for a specific resource. if it is not set it is a permission for all resources of that resource type.',
    })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Optional name of the resource if the resource has a name field.' })
    .exactOptional(),
  org: z
    .string()
    .nullable()
    .meta({ description: 'Optional name of the organization of the organization with orgID.' })
    .exactOptional(),
  orgID: z
    .string()
    .nullable()
    .meta({
      description:
        'If orgID is set that is a permission for all resources owned my that org. if it is not set it is a permission for all resources of that resource type.',
    })
    .exactOptional(),
  type: z.enum([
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

export type Resource = z.infer<typeof ResourceSchema>

export const PermissionSchema = z.object({
  action: z.enum(['read', 'write']),
  resource: ResourceSchema,
})

export type Permission = z.infer<typeof PermissionSchema>

export const AuthorizationSchema = z.intersection(
  AuthorizationUpdateRequestSchema,
  z.object({
    createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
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
    org: z
      .string()
      .meta({ description: 'Name of the org token is scoped to.', readOnly: true })
      .exactOptional(),
    orgID: z
      .string()
      .meta({ description: 'ID of org that authorization is scoped to.' })
      .exactOptional(),
    permissions: z
      .array(PermissionSchema)
      .min(1)
      .meta({
        description: 'List of permissions for an auth.  An auth must have at least one Permission.',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'Passed via the Authorization Header and Token Authentication type.',
        readOnly: true,
      })
      .exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    user: z
      .string()
      .meta({ description: 'Name of user that created and owns the token.', readOnly: true })
      .exactOptional(),
    userID: z
      .string()
      .meta({ description: 'ID of user that created and owns the token.', readOnly: true })
      .exactOptional(),
  }),
)

export type Authorization = z.infer<typeof AuthorizationSchema>

export const AuthorizationPostRequestSchema = z.intersection(
  AuthorizationUpdateRequestSchema,
  z.object({
    orgID: z
      .string()
      .meta({ description: 'ID of org that authorization is scoped to.' })
      .exactOptional(),
    permissions: z
      .array(PermissionSchema)
      .min(1)
      .meta({
        description: 'List of permissions for an auth.  An auth must have at least one Permission.',
      })
      .exactOptional(),
    userID: z
      .string()
      .meta({ description: 'ID of user that authorization is scoped to.' })
      .exactOptional(),
  }),
)

export type AuthorizationPostRequest = z.infer<typeof AuthorizationPostRequestSchema>

export const LinksSchema = z.object({
  next: LinkSchema.exactOptional(),
  prev: LinkSchema.exactOptional(),
  self: LinkSchema,
})

export type Links = z.infer<typeof LinksSchema>

export const AuthorizationsSchema = z.object({
  authorizations: z.array(AuthorizationSchema).exactOptional(),
  links: LinksSchema.meta({ readOnly: true }).exactOptional(),
})

export type Authorizations = z.infer<typeof AuthorizationsSchema>

export const AxisScaleSchema = z
  .enum(['log', 'linear'])
  .meta({ description: 'Scale is the axis formatting scale. Supported: "log", "linear"' })

export type AxisScale = z.infer<typeof AxisScaleSchema>

export const AxisSchema = z
  .object({
    base: z
      .enum(['', '2', '10'])
      .meta({ description: 'Base represents the radix for formatting axis values.' })
      .exactOptional(),
    bounds: z
      .array(z.string())
      .min(0)
      .max(2)
      .meta({
        description:
          'The extents of an axis in the form [lower, upper]. Clients determine whether bounds are to be inclusive or exclusive of their limits',
      })
      .exactOptional(),
    label: z.string().meta({ description: 'Label is a description of this Axis' }).exactOptional(),
    prefix: z
      .string()
      .meta({ description: 'Prefix represents a label prefix for formatting axis values.' })
      .exactOptional(),
    scale: AxisScaleSchema.exactOptional(),
    suffix: z
      .string()
      .meta({ description: 'Suffix represents a label suffix for formatting axis values.' })
      .exactOptional(),
  })
  .meta({ description: 'The description of a particular axis for a visualization.' })

export type Axis = z.infer<typeof AxisSchema>

export const AxesSchema = z
  .object({ x: AxisSchema, y: AxisSchema })
  .meta({ description: "The viewport for a View's visualizations" })

export type Axes = z.infer<typeof AxesSchema>

export const DashboardColorSchema = z
  .object({
    hex: z.string().length(7).meta({ description: 'The hex number of the color' }),
    id: z.string().meta({ description: 'The unique ID of the view color.' }),
    name: z.string().meta({ description: 'The user-facing name of the hex color.' }),
    type: z
      .enum(['min', 'max', 'threshold', 'scale', 'text', 'background'])
      .meta({ description: 'Type is how the color is used.' }),
    value: z.float32().meta({ description: 'The data value mapped to this color.' }),
  })
  .meta({ description: 'Defines an encoding of data value into color space.' })

export type DashboardColor = z.infer<typeof DashboardColorSchema>

export const XYGeomSchema = z.enum(['line', 'step', 'stacked', 'bar', 'monotoneX'])

export type XYGeom = z.infer<typeof XYGeomSchema>

export const BuilderFunctionsTypeSchema = z.object({ name: z.string().exactOptional() })

export type BuilderFunctionsType = z.infer<typeof BuilderFunctionsTypeSchema>

export const BuilderAggregateFunctionTypeSchema = z.enum(['filter', 'group'])

export type BuilderAggregateFunctionType = z.infer<typeof BuilderAggregateFunctionTypeSchema>

export const BuilderTagsTypeSchema = z.object({
  aggregateFunctionType: BuilderAggregateFunctionTypeSchema.exactOptional(),
  key: z.string().exactOptional(),
  values: z.array(z.string()).exactOptional(),
})

export type BuilderTagsType = z.infer<typeof BuilderTagsTypeSchema>

export const BuilderConfigSchema = z.object({
  aggregateWindow: z
    .object({ fillValues: z.boolean().exactOptional(), period: z.string().exactOptional() })
    .exactOptional(),
  buckets: z.array(z.string()).exactOptional(),
  functions: z.array(BuilderFunctionsTypeSchema).exactOptional(),
  tags: z.array(BuilderTagsTypeSchema).exactOptional(),
})

export type BuilderConfig = z.infer<typeof BuilderConfigSchema>

export const QueryEditModeSchema = z.enum(['builder', 'advanced'])

export type QueryEditMode = z.infer<typeof QueryEditModeSchema>

export const DashboardQuerySchema = z.object({
  builderConfig: BuilderConfigSchema.exactOptional(),
  editMode: QueryEditModeSchema.exactOptional(),
  name: z.string().exactOptional(),
  text: z.string().meta({ description: 'The text of the Flux query.' }).exactOptional(),
})

export type DashboardQuery = z.infer<typeof DashboardQuerySchema>

export const StaticLegendSchema = z
  .object({
    colorizeRows: z.boolean().exactOptional(),
    heightRatio: z.float32().exactOptional(),
    hide: z.boolean().exactOptional(),
    opacity: z.float32().exactOptional(),
    orientationThreshold: z.int().exactOptional(),
    valueAxis: z.string().exactOptional(),
    widthRatio: z.float32().exactOptional(),
  })
  .meta({ description: 'StaticLegend represents the options specific to the static legend' })

export type StaticLegend = z.infer<typeof StaticLegendSchema>

export const BandViewPropertiesSchema = z.object({
  axes: AxesSchema,
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  generateYAxisTicks: z.array(z.string()).exactOptional(),
  geom: XYGeomSchema,
  hoverDimension: z.enum(['auto', 'x', 'y', 'xy']).exactOptional(),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
  lowerColumn: z.string().exactOptional(),
  mainColumn: z.string().exactOptional(),
  note: z.string(),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  staticLegend: StaticLegendSchema.exactOptional(),
  timeFormat: z.string().exactOptional(),
  type: z.literal('band'),
  upperColumn: z.string().exactOptional(),
  xColumn: z.string().exactOptional(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  yColumn: z.string().exactOptional(),
  yTickStart: z.float32().exactOptional(),
  yTickStep: z.float32().exactOptional(),
  yTotalTicks: z.int().exactOptional(),
})

export type BandViewProperties = z.infer<typeof BandViewPropertiesSchema>

export const LabelSchema = z.object({
  id: z.string().meta({ readOnly: true }).exactOptional(),
  name: z.string().exactOptional(),
  orgID: z.string().meta({ readOnly: true }).exactOptional(),
  properties: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
      examples: [{ color: 'ffb3b3', description: 'this is a description' }],
    })
    .exactOptional(),
})

export type Label = z.infer<typeof LabelSchema>

export const LabelsSchema = z.array(LabelSchema)

export type Labels = z.infer<typeof LabelsSchema>

export const RetentionRuleSchema = z.object({
  everySeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .meta({
      description:
        'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
      examples: [86400],
    }),
  shardGroupDurationSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Shard duration measured in seconds.' })
    .exactOptional(),
  type: z.literal('expire').default('expire'),
})

export type RetentionRule = z.infer<typeof RetentionRuleSchema>

export const RetentionRulesSchema = z
  .array(RetentionRuleSchema)
  .meta({ description: 'Rules to expire or retain data.  No rules means data never expires.' })

export type RetentionRules = z.infer<typeof RetentionRulesSchema>

export const SchemaTypeSchema = z.enum(['implicit', 'explicit'])

export type SchemaType = z.infer<typeof SchemaTypeSchema>

export const BucketSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  labels: LabelsSchema.exactOptional(),
  links: z
    .object({
      labels: LinkSchema.meta({
        description: 'URL to retrieve labels for this bucket',
      }).exactOptional(),
      members: LinkSchema.meta({
        description: 'URL to retrieve members that can read this bucket',
      }).exactOptional(),
      org: LinkSchema.meta({
        description: 'URL to retrieve parent organization for this bucket',
      }).exactOptional(),
      owners: LinkSchema.meta({
        description: 'URL to retrieve owners that can read and write to this bucket.',
      }).exactOptional(),
      self: LinkSchema.meta({ description: 'URL for this bucket' }).exactOptional(),
      write: LinkSchema.meta({
        description: 'URL to write line protocol for this bucket',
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
          write: '/api/v2/write?org=2&amp;bucket=1',
        },
      ],
      readOnly: true,
    })
    .exactOptional(),
  name: z.string(),
  orgID: z.string().exactOptional(),
  retentionRules: RetentionRulesSchema,
  rp: z.string().exactOptional(),
  schemaType: SchemaTypeSchema.default('implicit').exactOptional(),
  type: z.enum(['user', 'system']).default('user').meta({ readOnly: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type Bucket = z.infer<typeof BucketSchema>

export const BucketsSchema = z.object({
  buckets: z.array(BucketSchema).exactOptional(),
  links: LinksSchema.meta({ readOnly: true }).exactOptional(),
})

export type Buckets = z.infer<typeof BucketsSchema>

export const CellSchema = z.object({
  h: z.int32().exactOptional(),
  id: z.string().exactOptional(),
  links: z
    .object({ self: z.string().exactOptional(), view: z.string().exactOptional() })
    .exactOptional(),
  viewID: z
    .string()
    .meta({ description: 'The reference to a view from the views API.' })
    .exactOptional(),
  w: z.int32().exactOptional(),
  x: z.int32().exactOptional(),
  y: z.int32().exactOptional(),
})

export type Cell = z.infer<typeof CellSchema>

export const CellUpdateSchema = z.object({
  h: z.int32().exactOptional(),
  w: z.int32().exactOptional(),
  x: z.int32().exactOptional(),
  y: z.int32().exactOptional(),
})

export type CellUpdate = z.infer<typeof CellUpdateSchema>

export const DecimalPlacesSchema = z
  .object({
    digits: z
      .int32()
      .meta({ description: 'The number of digits after decimal to display' })
      .exactOptional(),
    isEnforced: z
      .boolean()
      .meta({ description: 'Indicates whether decimal point setting should be enforced' })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether decimal places should be enforced, and how many digits it should show.',
  })

export type DecimalPlaces = z.infer<typeof DecimalPlacesSchema>

export const LinePlusSingleStatPropertiesSchema = z.object({
  axes: AxesSchema,
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  decimalPlaces: DecimalPlacesSchema,
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  generateYAxisTicks: z.array(z.string()).exactOptional(),
  hoverDimension: z.enum(['auto', 'x', 'y', 'xy']).exactOptional(),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
  note: z.string(),
  position: z.enum(['overlaid', 'stacked']),
  prefix: z.string(),
  queries: z.array(DashboardQuerySchema),
  shadeBelow: z.boolean().exactOptional(),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  staticLegend: StaticLegendSchema.exactOptional(),
  suffix: z.string(),
  timeFormat: z.string().exactOptional(),
  type: z.literal('line-plus-single-stat'),
  xColumn: z.string().exactOptional(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  yColumn: z.string().exactOptional(),
  yTickStart: z.float32().exactOptional(),
  yTickStep: z.float32().exactOptional(),
  yTotalTicks: z.int().exactOptional(),
})

export type LinePlusSingleStatProperties = z.infer<typeof LinePlusSingleStatPropertiesSchema>

export const XYViewPropertiesSchema = z.object({
  axes: AxesSchema,
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  generateYAxisTicks: z.array(z.string()).exactOptional(),
  geom: XYGeomSchema,
  hoverDimension: z.enum(['auto', 'x', 'y', 'xy']).exactOptional(),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
  note: z.string(),
  position: z.enum(['overlaid', 'stacked']),
  queries: z.array(DashboardQuerySchema),
  shadeBelow: z.boolean().exactOptional(),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  staticLegend: StaticLegendSchema.exactOptional(),
  timeFormat: z.string().exactOptional(),
  type: z.literal('xy'),
  xColumn: z.string().exactOptional(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  yColumn: z.string().exactOptional(),
  yTickStart: z.float32().exactOptional(),
  yTickStep: z.float32().exactOptional(),
  yTotalTicks: z.int().exactOptional(),
})

export type XYViewProperties = z.infer<typeof XYViewPropertiesSchema>

export const SingleStatViewPropertiesSchema = z.object({
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  decimalPlaces: DecimalPlacesSchema,
  note: z.string(),
  prefix: z.string(),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  staticLegend: StaticLegendSchema.exactOptional(),
  suffix: z.string(),
  tickPrefix: z.string(),
  tickSuffix: z.string(),
  type: z.literal('single-stat'),
})

export type SingleStatViewProperties = z.infer<typeof SingleStatViewPropertiesSchema>

export const HistogramViewPropertiesSchema = z.object({
  binCount: z.int(),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  fillColumns: z.array(z.string()),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
  note: z.string(),
  position: z.enum(['overlaid', 'stacked']),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  type: z.literal('histogram'),
  xAxisLabel: z.string(),
  xColumn: z.string(),
  xDomain: z.array(z.float32()),
})

export type HistogramViewProperties = z.infer<typeof HistogramViewPropertiesSchema>

export const GaugeViewPropertiesSchema = z.object({
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  decimalPlaces: DecimalPlacesSchema,
  note: z.string(),
  prefix: z.string(),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  suffix: z.string(),
  tickPrefix: z.string(),
  tickSuffix: z.string(),
  type: z.literal('gauge'),
})

export type GaugeViewProperties = z.infer<typeof GaugeViewPropertiesSchema>

export const RenamableFieldSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The name that a field is renamed to by the user.' })
      .exactOptional(),
    internalName: z
      .string()
      .meta({ description: 'The calculated name of a field.', readOnly: true })
      .exactOptional(),
    visible: z
      .boolean()
      .meta({ description: 'Indicates whether this field should be visible on the table.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes a field that can be renamed and made visible or invisible.' })

export type RenamableField = z.infer<typeof RenamableFieldSchema>

export const TableViewPropertiesSchema = z.object({
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  decimalPlaces: DecimalPlacesSchema,
  fieldOptions: z
    .array(RenamableFieldSchema)
    .meta({
      description:
        'fieldOptions represent the fields retrieved by the query with customization options',
    }),
  note: z.string(),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  tableOptions: z.object({
    fixFirstColumn: z
      .boolean()
      .meta({
        description:
          'fixFirstColumn indicates whether the first column of the table should be locked',
      })
      .exactOptional(),
    sortBy: RenamableFieldSchema.exactOptional(),
    verticalTimeAxis: z
      .boolean()
      .meta({
        description:
          'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
      })
      .exactOptional(),
    wrapping: z
      .enum(['truncate', 'wrap', 'single-line'])
      .meta({ description: 'Wrapping describes the text wrapping style to be used in table views' })
      .exactOptional(),
  }),
  timeFormat: z
    .string()
    .meta({
      description:
        'timeFormat describes the display format for time values according to moment.js date formatting',
    }),
  type: z.literal('table'),
})

export type TableViewProperties = z.infer<typeof TableViewPropertiesSchema>

export const MarkdownViewPropertiesSchema = z.object({
  note: z.string(),
  shape: z.literal('chronograf-v2'),
  type: z.literal('markdown'),
})

export type MarkdownViewProperties = z.infer<typeof MarkdownViewPropertiesSchema>

export const TaskStatusTypeSchema = z.enum(['active', 'inactive'])

export type TaskStatusType = z.infer<typeof TaskStatusTypeSchema>

export const CheckBaseSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'An optional description of the check.' })
    .exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  labels: LabelsSchema.exactOptional(),
  lastRunError: z.string().meta({ readOnly: true }).exactOptional(),
  lastRunStatus: z.enum(['failed', 'success', 'canceled']).meta({ readOnly: true }).exactOptional(),
  latestCompleted: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp of latest scheduled, completed run, RFC3339.', readOnly: true })
    .exactOptional(),
  links: z
    .object({
      labels: LinkSchema.meta({
        description: 'URL to retrieve labels for this check',
      }).exactOptional(),
      members: LinkSchema.meta({
        description: 'URL to retrieve members for this check',
      }).exactOptional(),
      owners: LinkSchema.meta({
        description: 'URL to retrieve owners for this check',
      }).exactOptional(),
      query: LinkSchema.meta({
        description: 'URL to retrieve flux script for this check',
      }).exactOptional(),
      self: LinkSchema.meta({ description: 'URL for this check' }).exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
  name: z.string(),
  orgID: z.string().meta({ description: 'The ID of the organization that owns this check.' }),
  ownerID: z
    .string()
    .meta({ description: 'The ID of creator used to create this check.', readOnly: true })
    .exactOptional(),
  query: DashboardQuerySchema,
  status: TaskStatusTypeSchema.exactOptional(),
  taskID: z
    .string()
    .meta({ description: 'The ID of the task associated with this check.' })
    .exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type CheckBase = z.infer<typeof CheckBaseSchema>

export const CheckStatusLevelSchema = z
  .enum(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN'])
  .meta({ description: 'The state to record if check matches a criteria.' })

export type CheckStatusLevel = z.infer<typeof CheckStatusLevelSchema>

export const DeadmanCheckSchema = z.intersection(
  CheckBaseSchema,
  z.object({
    every: z.string().meta({ description: 'Check repetition interval.' }).exactOptional(),
    level: CheckStatusLevelSchema.exactOptional(),
    offset: z
      .string()
      .meta({ description: 'Duration to delay after the schedule, before executing check.' })
      .exactOptional(),
    reportZero: z
      .boolean()
      .meta({ description: 'If only zero values reported since time, trigger an alert' })
      .exactOptional(),
    staleTime: z
      .string()
      .meta({
        description:
          'String duration for time that a series is considered stale and should not trigger deadman.',
      })
      .exactOptional(),
    statusMessageTemplate: z
      .string()
      .meta({ description: 'The template used to generate and write a status message.' })
      .exactOptional(),
    tags: z
      .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
      .meta({ description: 'List of tags to write to each status.' })
      .exactOptional(),
    timeSince: z
      .string()
      .meta({ description: 'String duration before deadman triggers.' })
      .exactOptional(),
    type: z.literal('deadman'),
  }),
)

export type DeadmanCheck = z.infer<typeof DeadmanCheckSchema>

export const ThresholdBaseSchema = z.object({
  allValues: z
    .boolean()
    .meta({ description: 'If true, only alert if all values meet threshold.' })
    .exactOptional(),
  level: CheckStatusLevelSchema.exactOptional(),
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
  z.object({ max: z.float32(), min: z.float32(), type: z.literal('range'), within: z.boolean() }),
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
    every: z.string().meta({ description: 'Check repetition interval.' }).exactOptional(),
    offset: z
      .string()
      .meta({ description: 'Duration to delay after the schedule, before executing check.' })
      .exactOptional(),
    statusMessageTemplate: z
      .string()
      .meta({ description: 'The template used to generate and write a status message.' })
      .exactOptional(),
    tags: z
      .array(z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }))
      .meta({ description: 'List of tags to write to each status.' })
      .exactOptional(),
    thresholds: z.array(ThresholdSchema).exactOptional(),
    type: z.literal('threshold'),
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

export const CheckSchema = CheckDiscriminatorSchema

export type Check = z.infer<typeof CheckSchema>

export const CheckViewPropertiesSchema = z.object({
  check: CheckSchema.exactOptional(),
  checkID: z.string(),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  type: z.literal('check'),
})

export type CheckViewProperties = z.infer<typeof CheckViewPropertiesSchema>

export const ScatterViewPropertiesSchema = z.object({
  colors: z
    .array(z.string())
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  fillColumns: z.array(z.string()),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  generateYAxisTicks: z.array(z.string()).exactOptional(),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
  note: z.string(),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  symbolColumns: z.array(z.string()),
  timeFormat: z.string().exactOptional(),
  type: z.literal('scatter'),
  xAxisLabel: z.string(),
  xColumn: z.string(),
  xDomain: z.array(z.number()).max(2),
  xPrefix: z.string(),
  xSuffix: z.string(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  yAxisLabel: z.string(),
  yColumn: z.string(),
  yDomain: z.array(z.number()).max(2),
  yPrefix: z.string(),
  ySuffix: z.string(),
  yTickStart: z.float32().exactOptional(),
  yTickStep: z.float32().exactOptional(),
  yTotalTicks: z.int().exactOptional(),
})

export type ScatterViewProperties = z.infer<typeof ScatterViewPropertiesSchema>

export const HeatmapViewPropertiesSchema = z.object({
  binSize: z.number(),
  colors: z
    .array(z.string())
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  generateYAxisTicks: z.array(z.string()).exactOptional(),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
  note: z.string(),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  timeFormat: z.string().exactOptional(),
  type: z.literal('heatmap'),
  xAxisLabel: z.string(),
  xColumn: z.string(),
  xDomain: z.array(z.number()).max(2),
  xPrefix: z.string(),
  xSuffix: z.string(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  yAxisLabel: z.string(),
  yColumn: z.string(),
  yDomain: z.array(z.number()).max(2),
  yPrefix: z.string(),
  ySuffix: z.string(),
  yTickStart: z.float32().exactOptional(),
  yTickStep: z.float32().exactOptional(),
  yTotalTicks: z.int().exactOptional(),
})

export type HeatmapViewProperties = z.infer<typeof HeatmapViewPropertiesSchema>

export const MosaicViewPropertiesSchema = z.object({
  colors: z
    .array(z.string())
    .meta({ description: 'Colors define color encoding of data into a visualization' }),
  fillColumns: z.array(z.string()),
  generateXAxisTicks: z.array(z.string()).exactOptional(),
  hoverDimension: z.enum(['auto', 'x', 'y', 'xy']).exactOptional(),
  legendColorizeRows: z.boolean().exactOptional(),
  legendHide: z.boolean().exactOptional(),
  legendOpacity: z.float32().exactOptional(),
  legendOrientationThreshold: z.int().exactOptional(),
  note: z.string(),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  timeFormat: z.string().exactOptional(),
  type: z.literal('mosaic'),
  xAxisLabel: z.string(),
  xColumn: z.string(),
  xDomain: z.array(z.number()).max(2),
  xPrefix: z.string(),
  xSuffix: z.string(),
  xTickStart: z.float32().exactOptional(),
  xTickStep: z.float32().exactOptional(),
  xTotalTicks: z.int().exactOptional(),
  yAxisLabel: z.string(),
  yDomain: z.array(z.number()).max(2),
  yLabelColumnSeparator: z.string().exactOptional(),
  yLabelColumns: z.array(z.string()).exactOptional(),
  yPrefix: z.string(),
  ySeriesColumns: z.array(z.string()),
  ySuffix: z.string(),
})

export type MosaicViewProperties = z.infer<typeof MosaicViewPropertiesSchema>

export const GeoViewLayerPropertiesSchema = z.object({
  type: z.enum(['heatmap', 'circleMap', 'pointMap', 'trackMap']),
})

export type GeoViewLayerProperties = z.infer<typeof GeoViewLayerPropertiesSchema>

export const GeoCircleViewLayerSchema = z.intersection(
  GeoViewLayerPropertiesSchema,
  z.object({
    colorDimension: AxisSchema,
    colorField: z.string().meta({ description: 'Circle color field' }),
    colors: z
      .array(DashboardColorSchema)
      .meta({ description: 'Colors define color encoding of data into a visualization' }),
    interpolateColors: z
      .boolean()
      .meta({ description: 'Interpolate circle color based on displayed value' })
      .exactOptional(),
    radius: z.int().meta({ description: 'Maximum radius size in pixels' }).exactOptional(),
    radiusDimension: AxisSchema,
    radiusField: z.string().meta({ description: 'Radius field' }),
  }),
)

export type GeoCircleViewLayer = z.infer<typeof GeoCircleViewLayerSchema>

export const GeoHeatMapViewLayerSchema = z.intersection(
  GeoViewLayerPropertiesSchema,
  z.object({
    blur: z.int().meta({ description: 'Blur for heatmap points' }),
    colors: z
      .array(DashboardColorSchema)
      .meta({ description: 'Colors define color encoding of data into a visualization' }),
    intensityDimension: AxisSchema,
    intensityField: z.string().meta({ description: 'Intensity field' }),
    radius: z.int().meta({ description: 'Radius size in pixels' }),
  }),
)

export type GeoHeatMapViewLayer = z.infer<typeof GeoHeatMapViewLayerSchema>

export const GeoPointMapViewLayerSchema = z.intersection(
  GeoViewLayerPropertiesSchema,
  z.object({
    colorDimension: AxisSchema,
    colorField: z.string().meta({ description: 'Marker color field' }),
    colors: z
      .array(DashboardColorSchema)
      .meta({ description: 'Colors define color encoding of data into a visualization' }),
    isClustered: z
      .boolean()
      .meta({ description: 'Cluster close markers together' })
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
  allowPanAndZoom: z
    .boolean()
    .default(true)
    .meta({ description: 'If true, map zoom and pan controls are enabled on the dashboard view' }),
  center: z
    .object({
      lat: z.number().meta({ description: 'Latitude of the center of the map' }),
      lon: z.number().meta({ description: 'Longitude of the center of the map' }),
    })
    .meta({ description: 'Coordinates of the center of the map' }),
  colors: z
    .array(DashboardColorSchema)
    .meta({ description: 'Colors define color encoding of data into a visualization' })
    .exactOptional(),
  detectCoordinateFields: z
    .boolean()
    .default(true)
    .meta({
      description:
        'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
    }),
  layers: z
    .array(GeoViewLayerSchema)
    .meta({ description: 'List of individual layers shown in the map' }),
  mapStyle: z
    .string()
    .meta({ description: 'Define map type - regular, satellite etc.' })
    .exactOptional(),
  note: z.string(),
  queries: z.array(DashboardQuerySchema),
  shape: z.literal('chronograf-v2'),
  showNoteWhenEmpty: z.boolean().meta({ description: 'If true, will display note when empty' }),
  type: z.literal('geo'),
  zoom: z
    .number()
    .min(1)
    .max(28)
    .meta({ description: 'Zoom level used for initial display of the map' }),
})

export type GeoViewProperties = z.infer<typeof GeoViewPropertiesSchema>

export const ViewPropertiesSchema = z.xor([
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

export type ViewProperties = z.infer<typeof ViewPropertiesSchema>

export const CellWithViewPropertiesSchema = z.intersection(
  CellSchema,
  z.object({ name: z.string().exactOptional(), properties: ViewPropertiesSchema.exactOptional() }),
)

export type CellWithViewProperties = z.infer<typeof CellWithViewPropertiesSchema>

export const CellsSchema = z.array(CellSchema)

export type Cells = z.infer<typeof CellsSchema>

export const CellsWithViewPropertiesSchema = z.array(CellWithViewPropertiesSchema)

export type CellsWithViewProperties = z.infer<typeof CellsWithViewPropertiesSchema>

export const CheckPatchSchema = z.object({
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
  status: z.enum(['active', 'inactive']).exactOptional(),
})

export type CheckPatch = z.infer<typeof CheckPatchSchema>

export const ChecksSchema = z.object({
  checks: z.array(CheckSchema).exactOptional(),
  links: LinksSchema.exactOptional(),
})

export type Checks = z.infer<typeof ChecksSchema>

export const ConstantVariablePropertiesSchema = z.object({
  type: z.literal('constant').exactOptional(),
  values: z.array(z.string()).exactOptional(),
})

export type ConstantVariableProperties = z.infer<typeof ConstantVariablePropertiesSchema>

export const CreateCellSchema = z.object({
  h: z.int32().exactOptional(),
  name: z.string().exactOptional(),
  usingView: z.string().meta({ description: 'Makes a copy of the provided view.' }).exactOptional(),
  w: z.int32().exactOptional(),
  x: z.int32().exactOptional(),
  y: z.int32().exactOptional(),
})

export type CreateCell = z.infer<typeof CreateCellSchema>

export const CreateDashboardRequestSchema = z.object({
  description: z
    .string()
    .meta({ description: 'The user-facing description of the dashboard.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The user-facing name of the dashboard.' }),
  orgID: z.string().meta({ description: 'The ID of the organization that owns the dashboard.' }),
})

export type CreateDashboardRequest = z.infer<typeof CreateDashboardRequestSchema>

export const DBRPSchema = z.xor([z.any(), z.any()])

export type DBRP = z.infer<typeof DBRPSchema>

export const DBRPUpdateSchema = z.object({
  database: z.string().meta({ description: 'InfluxDB v1 database' }).exactOptional(),
  default: z.boolean().exactOptional(),
  links: LinksSchema.exactOptional(),
  retention_policy: z
    .string()
    .meta({ description: 'InfluxDB v1 retention policy' })
    .exactOptional(),
})

export type DBRPUpdate = z.infer<typeof DBRPUpdateSchema>

export const DBRPsSchema = z.object({ content: z.array(DBRPSchema).exactOptional() })

export type DBRPs = z.infer<typeof DBRPsSchema>

export const DashboardSchema = z.intersection(
  CreateDashboardRequestSchema,
  z.object({
    cells: CellsSchema.exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    labels: LabelsSchema.exactOptional(),
    links: z
      .object({
        cells: LinkSchema.exactOptional(),
        labels: LinkSchema.exactOptional(),
        members: LinkSchema.exactOptional(),
        org: LinkSchema.exactOptional(),
        owners: LinkSchema.exactOptional(),
        self: LinkSchema.exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
    meta: z
      .object({
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
  }),
)

export type Dashboard = z.infer<typeof DashboardSchema>

export const DashboardWithViewPropertiesSchema = z.intersection(
  CreateDashboardRequestSchema,
  z.object({
    cells: CellsWithViewPropertiesSchema.exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    labels: LabelsSchema.exactOptional(),
    links: z
      .object({
        cells: LinkSchema.exactOptional(),
        labels: LinkSchema.exactOptional(),
        members: LinkSchema.exactOptional(),
        org: LinkSchema.exactOptional(),
        owners: LinkSchema.exactOptional(),
        self: LinkSchema.exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
    meta: z
      .object({
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
  }),
)

export type DashboardWithViewProperties = z.infer<typeof DashboardWithViewPropertiesSchema>

export const DashboardsSchema = z.object({
  dashboards: z.array(DashboardSchema).exactOptional(),
  links: LinksSchema.exactOptional(),
})

export type Dashboards = z.infer<typeof DashboardsSchema>

export const DeletePredicateRequestSchema = z
  .object({
    predicate: z
      .string()
      .meta({
        description: 'InfluxQL-like delete statement',
        examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
      })
      .exactOptional(),
    start: z.iso.datetime({ offset: true }).meta({ description: 'RFC3339Nano' }),
    stop: z.iso.datetime({ offset: true }).meta({ description: 'RFC3339Nano' }),
  })
  .meta({ description: 'The delete predicate request.' })

export type DeletePredicateRequest = z.infer<typeof DeletePredicateRequestSchema>

export const DialectSchema = z
  .object({
    annotations: z
      .array(z.enum(['group', 'datatype', 'default']))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns' })
      .exactOptional(),
    commentPrefix: z
      .string()
      .min(0)
      .max(1)
      .default('#')
      .meta({ description: 'Character prefixed to comment strings' })
      .exactOptional(),
    dateTimeFormat: z
      .enum(['RFC3339', 'RFC3339Nano'])
      .default('RFC3339')
      .meta({ description: 'Format of timestamps' })
      .exactOptional(),
    delimiter: z
      .string()
      .length(1)
      .default(',')
      .meta({ description: 'Separator between cells; the default is ,' })
      .exactOptional(),
    header: z
      .boolean()
      .default(true)
      .meta({ description: 'If true, the results will contain a header row' })
      .exactOptional(),
  })
  .meta({
    description:
      'Dialect are options to change the default CSV output format; https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions',
  })

export type Dialect = z.infer<typeof DialectSchema>

export const DocumentMetaSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().exactOptional(),
  name: z.string(),
  templateID: z.string().exactOptional(),
  type: z.string().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  version: z.string(),
})

export type DocumentMeta = z.infer<typeof DocumentMetaSchema>

export const DocumentSchema = z.object({
  content: z.object({}),
  id: z.string().meta({ readOnly: true }),
  labels: LabelsSchema.exactOptional(),
  links: z
    .object({ self: LinkSchema.meta({ description: 'The document URL.' }).exactOptional() })
    .meta({ examples: [{ self: '/api/v2/documents/templates/1' }], readOnly: true })
    .exactOptional(),
  meta: DocumentMetaSchema,
})

export type Document = z.infer<typeof DocumentSchema>

export const DocumentCreateSchema = z.object({
  content: z.object({}),
  labels: z
    .array(z.string())
    .meta({ description: 'An array of label IDs to be added as labels to the document.' })
    .exactOptional(),
  meta: DocumentMetaSchema,
  org: z
    .string()
    .meta({ description: 'The organization Name. Specify either `orgID` or `org`.' })
    .exactOptional(),
  orgID: z
    .string()
    .meta({ description: 'The organization Name. Specify either `orgID` or `org`.' })
    .exactOptional(),
})

export type DocumentCreate = z.infer<typeof DocumentCreateSchema>

export const DocumentListEntrySchema = z.object({
  id: z.string().meta({ readOnly: true }),
  labels: LabelsSchema.exactOptional(),
  links: z
    .object({ self: LinkSchema.meta({ description: 'The document URL.' }).exactOptional() })
    .meta({ examples: [{ self: '/api/v2/documents/templates/1' }], readOnly: true })
    .exactOptional(),
  meta: DocumentMetaSchema,
})

export type DocumentListEntry = z.infer<typeof DocumentListEntrySchema>

export const DocumentUpdateSchema = z.object({
  content: z.object({}).exactOptional(),
  meta: DocumentMetaSchema.exactOptional(),
})

export type DocumentUpdate = z.infer<typeof DocumentUpdateSchema>

export const DocumentsSchema = z.object({
  documents: z.array(DocumentListEntrySchema).exactOptional(),
})

export type Documents = z.infer<typeof DocumentsSchema>

export const ErrorSchema = z.object({
  code: z
    .enum([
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
    ])
    .meta({ description: 'code is the machine-readable error code.', readOnly: true }),
  err: z
    .string()
    .meta({
      description:
        'err is a stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    })
    .exactOptional(),
  message: z.string().meta({ description: 'message is a human-readable message.', readOnly: true }),
  op: z
    .string()
    .meta({
      description: 'op describes the logical code operation during error. Useful for debugging.',
      readOnly: true,
    })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

type FieldType = {
  alias?: string
  args?: FieldType[]
  type?: 'func' | 'field' | 'integer' | 'number' | 'regex' | 'wildcard'
  value?: string
}

export const FieldSchema: z.ZodType<FieldType> = z.object({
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
  type: z
    .enum(['func', 'field', 'integer', 'number', 'regex', 'wildcard'])
    .meta({
      description:
        '`type` describes the field type. `func` is a function. `field` is a field reference.',
    })
    .exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'value is the value of the field.  Meaning of the value is implied by the `type` key',
    })
    .exactOptional(),
})

export type Field = z.infer<typeof FieldSchema>

export const FlagsSchema = z.any()

export type Flags = z.infer<typeof FlagsSchema>

export const FluxResponseSchema = z
  .object({ flux: z.string().exactOptional() })
  .meta({ description: 'Rendered flux that backs the check or notification.' })

export type FluxResponse = z.infer<typeof FluxResponseSchema>

export const FluxSuggestionSchema = z.object({
  name: z.string().exactOptional(),
  params: z.record(z.string(), z.string()).exactOptional(),
})

export type FluxSuggestion = z.infer<typeof FluxSuggestionSchema>

export const FluxSuggestionsSchema = z.object({
  funcs: z.array(FluxSuggestionSchema).exactOptional(),
})

export type FluxSuggestions = z.infer<typeof FluxSuggestionsSchema>

export const NotificationEndpointTypeSchema = z.enum(['slack', 'pagerduty', 'http', 'telegram'])

export type NotificationEndpointType = z.infer<typeof NotificationEndpointTypeSchema>

export const NotificationEndpointBaseSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'An optional description of the notification endpoint.' })
    .exactOptional(),
  id: z.string().exactOptional(),
  labels: LabelsSchema.exactOptional(),
  links: z
    .object({
      labels: LinkSchema.meta({
        description: 'URL to retrieve labels for this endpoint.',
      }).exactOptional(),
      members: LinkSchema.meta({
        description: 'URL to retrieve members for this endpoint.',
      }).exactOptional(),
      owners: LinkSchema.meta({
        description: 'URL to retrieve owners for this endpoint.',
      }).exactOptional(),
      self: LinkSchema.meta({ description: 'URL for this endpoint.' }).exactOptional(),
    })
    .meta({
      examples: [
        {
          labels: '/api/v2/notificationEndpoints/1/labels',
          members: '/api/v2/notificationEndpoints/1/members',
          owners: '/api/v2/notificationEndpoints/1/owners',
          self: '/api/v2/notificationEndpoints/1',
        },
      ],
      readOnly: true,
    })
    .exactOptional(),
  name: z.string(),
  orgID: z.string().exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .default('active')
    .meta({ description: 'The status of the endpoint.' })
    .exactOptional(),
  type: NotificationEndpointTypeSchema,
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  userID: z.string().exactOptional(),
})

export type NotificationEndpointBase = z.infer<typeof NotificationEndpointBaseSchema>

export const HTTPNotificationEndpointSchema = z.intersection(
  NotificationEndpointBaseSchema,
  z.object({
    authMethod: z.enum(['none', 'basic', 'bearer']),
    contentTemplate: z.string().exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Customized headers.' })
      .exactOptional(),
    method: z.enum(['POST', 'GET', 'PUT']),
    password: z.string().exactOptional(),
    token: z.string().exactOptional(),
    url: z.string(),
    username: z.string().exactOptional(),
  }),
)

export type HTTPNotificationEndpoint = z.infer<typeof HTTPNotificationEndpointSchema>

export const RuleStatusLevelSchema = z
  .enum(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN', 'ANY'])
  .meta({ description: 'The state to record if check matches a criteria.' })

export type RuleStatusLevel = z.infer<typeof RuleStatusLevelSchema>

export const StatusRuleSchema = z.object({
  count: z.int().exactOptional(),
  currentLevel: RuleStatusLevelSchema.exactOptional(),
  period: z.string().exactOptional(),
  previousLevel: RuleStatusLevelSchema.exactOptional(),
})

export type StatusRule = z.infer<typeof StatusRuleSchema>

export const TagRuleSchema = z.object({
  key: z.string().exactOptional(),
  operator: z.enum(['equal', 'notequal', 'equalregex', 'notequalregex']).exactOptional(),
  value: z.string().exactOptional(),
})

export type TagRule = z.infer<typeof TagRuleSchema>

export const NotificationRuleBaseSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'An optional description of the notification rule.' })
    .exactOptional(),
  endpointID: z.string(),
  every: z.string().meta({ description: 'The notification repetition interval.' }).exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  labels: LabelsSchema.exactOptional(),
  lastRunError: z.string().meta({ readOnly: true }).exactOptional(),
  lastRunStatus: z.enum(['failed', 'success', 'canceled']).meta({ readOnly: true }).exactOptional(),
  latestCompleted: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp of latest scheduled, completed run, RFC3339.', readOnly: true })
    .exactOptional(),
  limit: z
    .int()
    .meta({
      description:
        "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limitEvery cannot be empty.",
    })
    .exactOptional(),
  limitEvery: z
    .int()
    .meta({
      description:
        "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limit cannot be empty.",
    })
    .exactOptional(),
  links: z
    .object({
      labels: LinkSchema.meta({
        description: 'URL to retrieve labels for this notification rule.',
      }).exactOptional(),
      members: LinkSchema.meta({
        description: 'URL to retrieve members for this notification rule.',
      }).exactOptional(),
      owners: LinkSchema.meta({
        description: 'URL to retrieve owners for this notification rule.',
      }).exactOptional(),
      query: LinkSchema.meta({
        description: 'URL to retrieve flux script for this notification rule.',
      }).exactOptional(),
      self: LinkSchema.meta({ description: 'URL for this endpoint.' }).exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Human-readable name describing the notification rule.' }),
  offset: z
    .string()
    .meta({ description: 'Duration to delay after the schedule, before executing check.' })
    .exactOptional(),
  orgID: z
    .string()
    .meta({ description: 'The ID of the organization that owns this notification rule.' }),
  ownerID: z
    .string()
    .meta({
      description: 'The ID of creator used to create this notification rule.',
      readOnly: true,
    })
    .exactOptional(),
  runbookLink: z.string().exactOptional(),
  sleepUntil: z.string().exactOptional(),
  status: TaskStatusTypeSchema,
  statusRules: z
    .array(StatusRuleSchema)
    .min(1)
    .meta({ description: 'List of status rules the notification rule attempts to match.' }),
  tagRules: z
    .array(TagRuleSchema)
    .meta({ description: 'List of tag rules the notification rule attempts to match.' })
    .exactOptional(),
  taskID: z
    .string()
    .meta({ description: 'The ID of the task associated with this notification rule.' })
    .exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type NotificationRuleBase = z.infer<typeof NotificationRuleBaseSchema>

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

type HealthCheckType = {
  checks?: HealthCheckType[]
  commit?: string
  message?: string
  name: string
  status: 'pass' | 'fail'
  version?: string
}

export const HealthCheckSchema: z.ZodType<HealthCheckType> = z.object({
  checks: z.array(z.lazy(() => HealthCheckSchema)).exactOptional(),
  commit: z.string().exactOptional(),
  message: z.string().exactOptional(),
  name: z.string(),
  status: z.enum(['pass', 'fail']),
  version: z.string().exactOptional(),
})

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const InfluxQLQuerySchema = z
  .object({
    bucket: z
      .string()
      .meta({
        description:
          'Bucket is to be used instead of the database and retention policy specified in the InfluxQL query.',
      })
      .exactOptional(),
    query: z.string().meta({ description: 'InfluxQL query execute.' }),
    type: z
      .literal('influxql')
      .meta({ description: 'The type of query. Must be "influxql".' })
      .exactOptional(),
  })
  .meta({ description: 'Query influx using the InfluxQL language' })

export type InfluxQLQuery = z.infer<typeof InfluxQLQuerySchema>

export const IsOnboardingSchema = z.object({
  allowed: z
    .boolean()
    .meta({
      description:
        'True means that the influxdb instance has NOT had initial setup; false means that the database has been setup.',
    })
    .exactOptional(),
})

export type IsOnboarding = z.infer<typeof IsOnboardingSchema>

export const LabelCreateRequestSchema = z.object({
  name: z.string(),
  orgID: z.string(),
  properties: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
      examples: [{ color: 'ffb3b3', description: 'this is a description' }],
    })
    .exactOptional(),
})

export type LabelCreateRequest = z.infer<typeof LabelCreateRequestSchema>

export const LabelMappingSchema = z.object({ labelID: z.string().exactOptional() })

export type LabelMapping = z.infer<typeof LabelMappingSchema>

export const LabelResponseSchema = z.object({
  label: LabelSchema.exactOptional(),
  links: LinksSchema.exactOptional(),
})

export type LabelResponse = z.infer<typeof LabelResponseSchema>

export const LabelUpdateSchema = z.object({
  name: z.string().exactOptional(),
  properties: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
      examples: [{ color: 'ffb3b3', description: 'this is a description' }],
    })
    .exactOptional(),
})

export type LabelUpdate = z.infer<typeof LabelUpdateSchema>

export const LabelsResponseSchema = z.object({
  labels: LabelsSchema.exactOptional(),
  links: LinksSchema.exactOptional(),
})

export type LabelsResponse = z.infer<typeof LabelsResponseSchema>

export const LanguageRequestSchema = z
  .object({ query: z.string().meta({ description: 'Flux query script to be analyzed' }) })
  .meta({ description: 'Flux query to be analyzed.' })

export type LanguageRequest = z.infer<typeof LanguageRequestSchema>

export const LineProtocolErrorSchema = z.object({
  code: z
    .enum(['internal error', 'not found', 'conflict', 'invalid', 'empty value', 'unavailable'])
    .meta({ description: 'Code is the machine-readable error code.', readOnly: true }),
  err: z
    .string()
    .meta({
      description:
        'Err is a stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    }),
  line: z
    .int32()
    .meta({ description: 'First line within sent body containing malformed data', readOnly: true })
    .exactOptional(),
  message: z.string().meta({ description: 'Message is a human-readable message.', readOnly: true }),
  op: z
    .string()
    .meta({
      description: 'Op describes the logical code operation during error. Useful for debugging.',
      readOnly: true,
    }),
})

export type LineProtocolError = z.infer<typeof LineProtocolErrorSchema>

export const LineProtocolLengthErrorSchema = z.object({
  code: z
    .literal('invalid')
    .meta({ description: 'Code is the machine-readable error code.', readOnly: true }),
  maxLength: z
    .int32()
    .meta({ description: 'Max length in bytes for a body of line-protocol.', readOnly: true }),
  message: z.string().meta({ description: 'Message is a human-readable message.', readOnly: true }),
})

export type LineProtocolLengthError = z.infer<typeof LineProtocolLengthErrorSchema>

export const LogEventSchema = z.object({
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
    .meta({ description: 'the ID of the task that logged', readOnly: true })
    .exactOptional(),
  time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time event occurred, RFC3339Nano.', readOnly: true })
    .exactOptional(),
})

export type LogEvent = z.infer<typeof LogEventSchema>

export const LogsSchema = z.object({
  events: z.array(LogEventSchema).meta({ readOnly: true }).exactOptional(),
})

export type Logs = z.infer<typeof LogsSchema>

export const MapVariablePropertiesSchema = z.object({
  type: z.literal('map').exactOptional(),
  values: z.record(z.string(), z.string()).exactOptional(),
})

export type MapVariableProperties = z.infer<typeof MapVariablePropertiesSchema>

export const SlackNotificationEndpointSchema = z.intersection(
  NotificationEndpointBaseSchema,
  z.object({
    token: z
      .string()
      .meta({ description: 'Specifies the API token string. Specify either `URL` or `Token`.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.',
      })
      .exactOptional(),
  }),
)

export type SlackNotificationEndpoint = z.infer<typeof SlackNotificationEndpointSchema>

export const PagerDutyNotificationEndpointSchema = z.intersection(
  NotificationEndpointBaseSchema,
  z.object({ clientURL: z.string().exactOptional(), routingKey: z.string() }),
)

export type PagerDutyNotificationEndpoint = z.infer<typeof PagerDutyNotificationEndpointSchema>

export const TelegramNotificationEndpointSchema = z.intersection(
  NotificationEndpointBaseSchema,
  z.object({
    channel: z
      .string()
      .meta({
        description:
          'ID of the telegram channel, a chat_id in https://core.telegram.org/bots/api#sendmessage .',
      }),
    token: z
      .string()
      .meta({
        description:
          'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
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

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type NotificationEndpoint = z.infer<typeof NotificationEndpointSchema>

export const NotificationEndpointUpdateSchema = z.object({
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
  status: z.enum(['active', 'inactive']).exactOptional(),
})

export type NotificationEndpointUpdate = z.infer<typeof NotificationEndpointUpdateSchema>

export const NotificationEndpointsSchema = z.object({
  links: LinksSchema.exactOptional(),
  notificationEndpoints: z.array(NotificationEndpointSchema).exactOptional(),
})

export type NotificationEndpoints = z.infer<typeof NotificationEndpointsSchema>

export const SlackNotificationRuleBaseSchema = z.object({
  channel: z.string().exactOptional(),
  messageTemplate: z.string(),
  type: z.literal('slack'),
})

export type SlackNotificationRuleBase = z.infer<typeof SlackNotificationRuleBaseSchema>

export const SlackNotificationRuleSchema = z.intersection(
  NotificationRuleBaseSchema,
  SlackNotificationRuleBaseSchema,
)

export type SlackNotificationRule = z.infer<typeof SlackNotificationRuleSchema>

export const SMTPNotificationRuleBaseSchema = z.object({
  bodyTemplate: z.string().exactOptional(),
  subjectTemplate: z.string(),
  to: z.string(),
  type: z.literal('smtp'),
})

export type SMTPNotificationRuleBase = z.infer<typeof SMTPNotificationRuleBaseSchema>

export const SMTPNotificationRuleSchema = z.intersection(
  NotificationRuleBaseSchema,
  SMTPNotificationRuleBaseSchema,
)

export type SMTPNotificationRule = z.infer<typeof SMTPNotificationRuleSchema>

export const PagerDutyNotificationRuleBaseSchema = z.object({
  messageTemplate: z.string(),
  type: z.literal('pagerduty'),
})

export type PagerDutyNotificationRuleBase = z.infer<typeof PagerDutyNotificationRuleBaseSchema>

export const PagerDutyNotificationRuleSchema = z.intersection(
  NotificationRuleBaseSchema,
  PagerDutyNotificationRuleBaseSchema,
)

export type PagerDutyNotificationRule = z.infer<typeof PagerDutyNotificationRuleSchema>

export const TelegramNotificationRuleBaseSchema = z
  .looseObject({
    disableWebPagePreview: z
      .boolean()
      .meta({
        description:
          'Disables preview of web links in the sent messages when "true". Defaults to "false" .',
      })
      .exactOptional(),
    messageTemplate: z
      .string()
      .meta({ description: 'The message template as a flux interpolated string.' }),
    parseMode: z
      .enum(['MarkdownV2', 'HTML', 'Markdown'])
      .meta({
        description:
          'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options . Defaults to "MarkdownV2" .',
      })
      .exactOptional(),
    type: z
      .literal('telegram')
      .meta({
        description: 'The discriminator between other types of notification rules is "telegram".',
      }),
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

export const NotificationRuleUpdateSchema = z.object({
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
  status: z.enum(['active', 'inactive']).exactOptional(),
})

export type NotificationRuleUpdate = z.infer<typeof NotificationRuleUpdateSchema>

export const NotificationRulesSchema = z.object({
  links: LinksSchema.exactOptional(),
  notificationRules: z.array(NotificationRuleSchema).exactOptional(),
})

export type NotificationRules = z.infer<typeof NotificationRulesSchema>

export const OnboardingRequestSchema = z.object({
  bucket: z.string(),
  org: z.string(),
  password: z.string().exactOptional(),
  retentionPeriodHrs: z
    .int()
    .meta({
      description:
        "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
      deprecated: true,
    })
    .exactOptional(),
  retentionPeriodSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        'Authentication token to set on the initial user. If not specified, the server will generate a token.\n',
    })
    .exactOptional(),
  username: z.string(),
})

export type OnboardingRequest = z.infer<typeof OnboardingRequestSchema>

export const OrganizationSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  links: z
    .object({
      buckets: LinkSchema.exactOptional(),
      dashboards: LinkSchema.exactOptional(),
      labels: LinkSchema.exactOptional(),
      members: LinkSchema.exactOptional(),
      owners: LinkSchema.exactOptional(),
      secrets: LinkSchema.exactOptional(),
      self: LinkSchema.exactOptional(),
      tasks: LinkSchema.exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
  name: z.string(),
  status: z
    .enum(['active', 'inactive'])
    .default('active')
    .meta({ description: 'If inactive the organization is inactive.' })
    .exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const UserResponseSchema = z.object({
  id: z.string().meta({ readOnly: true }).exactOptional(),
  links: z
    .object({ self: z.url().exactOptional() })
    .meta({ examples: [{ self: '/api/v2/users/1' }], readOnly: true })
    .exactOptional(),
  name: z.string(),
  oauthID: z.string().exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .default('active')
    .meta({ description: 'If inactive the user is inactive.' })
    .exactOptional(),
})

export type UserResponse = z.infer<typeof UserResponseSchema>

export const OnboardingResponseSchema = z.object({
  auth: AuthorizationSchema.exactOptional(),
  bucket: BucketSchema.exactOptional(),
  org: OrganizationSchema.exactOptional(),
  user: UserResponseSchema.exactOptional(),
})

export type OnboardingResponse = z.infer<typeof OnboardingResponseSchema>

export const OrganizationsSchema = z.object({
  links: LinksSchema.exactOptional(),
  orgs: z.array(OrganizationSchema).exactOptional(),
})

export type Organizations = z.infer<typeof OrganizationsSchema>

export const PasswordResetBodySchema = z.object({ password: z.string() })

export type PasswordResetBody = z.infer<typeof PasswordResetBodySchema>

export const PatchRetentionRuleSchema = z
  .object({
    everySeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
        examples: [86400],
      })
      .exactOptional(),
    shardGroupDurationSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Shard duration measured in seconds.' })
      .exactOptional(),
    type: z.literal('expire').default('expire'),
  })
  .meta({ description: 'Updates to a rule to expire or retain data.' })

export type PatchRetentionRule = z.infer<typeof PatchRetentionRuleSchema>

export const PatchRetentionRulesSchema = z
  .array(PatchRetentionRuleSchema)
  .meta({ description: 'Updates to rules to expire or retain data. No rules means no updates.' })

export type PatchRetentionRules = z.infer<typeof PatchRetentionRulesSchema>

export const PatchBucketRequestSchema = z
  .object({
    description: z.string().exactOptional(),
    name: z.string().exactOptional(),
    retentionRules: PatchRetentionRulesSchema.exactOptional(),
  })
  .meta({ description: 'Updates to an existing bucket resource.' })

export type PatchBucketRequest = z.infer<typeof PatchBucketRequestSchema>

export const PatchOrganizationRequestSchema = z.object({
  description: z
    .string()
    .meta({ description: 'New description to set on the organization' })
    .exactOptional(),
  name: z.string().meta({ description: 'New name to set on the organization' }).exactOptional(),
})

export type PatchOrganizationRequest = z.infer<typeof PatchOrganizationRequestSchema>

export const PostBucketRequestSchema = z.object({
  description: z.string().exactOptional(),
  name: z.string(),
  orgID: z.string(),
  retentionRules: RetentionRulesSchema,
  rp: z.string().exactOptional(),
  schemaType: SchemaTypeSchema.default('implicit').exactOptional(),
})

export type PostBucketRequest = z.infer<typeof PostBucketRequestSchema>

export const PostCheckSchema = CheckDiscriminatorSchema

export type PostCheck = z.infer<typeof PostCheckSchema>

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export type PostNotificationEndpoint = z.infer<typeof PostNotificationEndpointSchema>

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export type PostNotificationRule = z.infer<typeof PostNotificationRuleSchema>

export const PostOrganizationRequestSchema = z.object({
  description: z.string().exactOptional(),
  name: z.string(),
})

export type PostOrganizationRequest = z.infer<typeof PostOrganizationRequestSchema>

export const QuerySchema = z
  .object({
    dialect: DialectSchema.exactOptional(),
    extern: FileSchema.exactOptional(),
    now: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Specifies the time that should be reported as "now" in the query. Default is the server\'s now time.',
      })
      .exactOptional(),
    params: z
      .any()
      .meta({
        description:
          'Enumeration of key/value pairs that respresent parameters to be injected into query (can only specify either this field or extern and not both)\n',
      })
      .exactOptional(),
    query: z.string().meta({ description: 'Query script to execute.' }),
    type: z
      .literal('flux')
      .meta({ description: 'The type of query. Must be "flux".' })
      .exactOptional(),
  })
  .meta({ description: 'Query influx using the Flux language' })

export type Query = z.infer<typeof QuerySchema>

export const QueryVariablePropertiesSchema = z.object({
  type: z.literal('query').exactOptional(),
  values: z
    .object({ language: z.string().exactOptional(), query: z.string().exactOptional() })
    .exactOptional(),
})

export type QueryVariableProperties = z.infer<typeof QueryVariablePropertiesSchema>

export const ReadySchema = z.object({
  started: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2019-03-13T10:09:33.891196-04:00'] })
    .exactOptional(),
  status: z.literal('ready').exactOptional(),
  up: z
    .string()
    .meta({ examples: ['14m45.911966424s'] })
    .exactOptional(),
})

export type Ready = z.infer<typeof ReadySchema>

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

export const RoutesSchema = z.object({
  authorizations: z.url().exactOptional(),
  buckets: z.url().exactOptional(),
  dashboards: z.url().exactOptional(),
  external: z.object({ statusFeed: z.url().exactOptional() }).exactOptional(),
  flags: z.url().exactOptional(),
  me: z.url().exactOptional(),
  orgs: z.url().exactOptional(),
  query: z
    .object({
      analyze: z.url().exactOptional(),
      ast: z.url().exactOptional(),
      self: z.url().exactOptional(),
      suggestions: z.url().exactOptional(),
    })
    .exactOptional(),
  setup: z.url().exactOptional(),
  signin: z.url().exactOptional(),
  signout: z.url().exactOptional(),
  sources: z.url().exactOptional(),
  system: z
    .object({
      debug: z.url().exactOptional(),
      health: z.url().exactOptional(),
      metrics: z.url().exactOptional(),
    })
    .exactOptional(),
  tasks: z.url().exactOptional(),
  telegrafs: z.url().exactOptional(),
  users: z.url().exactOptional(),
  variables: z.url().exactOptional(),
  write: z.url().exactOptional(),
})

export type Routes = z.infer<typeof RoutesSchema>

export const RunSchema = z.object({
  finishedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time run finished executing, RFC3339Nano.', readOnly: true })
    .exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  links: z
    .object({
      retry: z.url().exactOptional(),
      self: z.url().exactOptional(),
      task: z.url().exactOptional(),
    })
    .meta({
      examples: [
        {
          retry: '/api/v2/tasks/1/runs/1/retry',
          self: '/api/v2/tasks/1/runs/1',
          task: '/api/v2/tasks/1',
        },
      ],
      readOnly: true,
    })
    .exactOptional(),
  log: z
    .array(LogEventSchema)
    .meta({ description: 'An array of logs associated with the run.', readOnly: true })
    .exactOptional(),
  requestedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time run was manually requested, RFC3339Nano.', readOnly: true })
    .exactOptional(),
  scheduledFor: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time used for run\'s "now" option, RFC3339.' })
    .exactOptional(),
  startedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time run started executing, RFC3339Nano.', readOnly: true })
    .exactOptional(),
  status: z
    .enum(['scheduled', 'started', 'failed', 'success', 'canceled'])
    .meta({ readOnly: true })
    .exactOptional(),
  taskID: z.string().meta({ readOnly: true }).exactOptional(),
})

export type Run = z.infer<typeof RunSchema>

export const RunManuallySchema = z.object({
  scheduledFor: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
    })
    .exactOptional(),
})

export type RunManually = z.infer<typeof RunManuallySchema>

export const RunsSchema = z.object({
  links: LinksSchema.exactOptional(),
  runs: z.array(RunSchema).exactOptional(),
})

export type Runs = z.infer<typeof RunsSchema>

export const ScraperTargetRequestSchema = z.object({
  allowInsecure: z
    .boolean()
    .default(false)
    .meta({ description: 'Skip TLS verification on endpoint.' })
    .exactOptional(),
  bucketID: z.string().meta({ description: 'The ID of the bucket to write to.' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the scraper target.' }).exactOptional(),
  orgID: z.string().meta({ description: 'The organization ID.' }).exactOptional(),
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
})

export type ScraperTargetRequest = z.infer<typeof ScraperTargetRequestSchema>

export const ScraperTargetResponseSchema = z.intersection(
  ScraperTargetRequestSchema,
  z.object({
    bucket: z.string().meta({ description: 'The bucket name.' }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    links: z
      .object({
        bucket: LinkSchema.exactOptional(),
        members: LinkSchema.exactOptional(),
        organization: LinkSchema.exactOptional(),
        owners: LinkSchema.exactOptional(),
        self: LinkSchema.exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
    org: z.string().meta({ description: 'The name of the organization.' }).exactOptional(),
  }),
)

export type ScraperTargetResponse = z.infer<typeof ScraperTargetResponseSchema>

export const ScraperTargetResponsesSchema = z.object({
  configurations: z.array(ScraperTargetResponseSchema).exactOptional(),
})

export type ScraperTargetResponses = z.infer<typeof ScraperTargetResponsesSchema>

export const SecretKeysSchema = z.object({ secrets: z.array(z.string()).exactOptional() })

export type SecretKeys = z.infer<typeof SecretKeysSchema>

export const SecretKeysResponseSchema = z.intersection(
  SecretKeysSchema,
  z.object({
    links: z
      .object({ org: z.string().exactOptional(), self: z.string().exactOptional() })
      .meta({ readOnly: true })
      .exactOptional(),
  }),
)

export type SecretKeysResponse = z.infer<typeof SecretKeysResponseSchema>

export const SecretsSchema = z
  .record(z.string(), z.string())
  .meta({ examples: [{ apikey: 'abc123xyz' }] })

export type Secrets = z.infer<typeof SecretsSchema>

export const SourceSchema = z.object({
  default: z.boolean().exactOptional(),
  defaultRP: z.string().exactOptional(),
  id: z.string().exactOptional(),
  insecureSkipVerify: z.boolean().exactOptional(),
  languages: z
    .array(z.enum(['flux', 'influxql']))
    .meta({ readOnly: true })
    .exactOptional(),
  links: z
    .object({
      buckets: z.string().exactOptional(),
      health: z.string().exactOptional(),
      query: z.string().exactOptional(),
      self: z.string().exactOptional(),
    })
    .exactOptional(),
  metaUrl: z.url().exactOptional(),
  name: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
  password: z.string().exactOptional(),
  sharedSecret: z.string().exactOptional(),
  telegraf: z.string().exactOptional(),
  token: z.string().exactOptional(),
  type: z.enum(['v1', 'v2', 'self']).exactOptional(),
  url: z.url().exactOptional(),
  username: z.string().exactOptional(),
})

export type Source = z.infer<typeof SourceSchema>

export const SourcesSchema = z.object({
  links: z.object({ self: z.url().exactOptional() }).exactOptional(),
  sources: z.array(SourceSchema).exactOptional(),
})

export type Sources = z.infer<typeof SourcesSchema>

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

export const StackSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  events: z
    .array(
      z.object({
        description: z.string().exactOptional(),
        eventType: z.string().exactOptional(),
        name: z.string().exactOptional(),
        resources: z
          .array(
            z.object({
              apiVersion: z.string().exactOptional(),
              associations: z
                .array(
                  z.object({
                    kind: TemplateKindSchema.exactOptional(),
                    metaName: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              kind: TemplateKindSchema.exactOptional(),
              links: z.object({ self: z.string().exactOptional() }).exactOptional(),
              resourceID: z.string().exactOptional(),
              templateMetaName: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        sources: z.array(z.string()).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        urls: z.array(z.string()).exactOptional(),
      }),
    )
    .exactOptional(),
  id: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
})

export type Stack = z.infer<typeof StackSchema>

export const TaskSchema = z.object({
  authorizationID: z
    .string()
    .meta({
      description:
        'The ID of the authorization used when this task communicates with the query engine.',
    })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  cron: z
    .string()
    .meta({
      description: "A task repetition schedule in the form '* * * * * *'; parsed from Flux.",
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'An optional description of the task.' })
    .exactOptional(),
  every: z
    .string()
    .meta({ description: 'A simple task repetition schedule; parsed from Flux.' })
    .exactOptional(),
  flux: z.string().meta({ description: 'The Flux script to run for this task.' }),
  id: z.string().meta({ readOnly: true }),
  labels: LabelsSchema.exactOptional(),
  lastRunError: z.string().meta({ readOnly: true }).exactOptional(),
  lastRunStatus: z.enum(['failed', 'success', 'canceled']).meta({ readOnly: true }).exactOptional(),
  latestCompleted: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp of latest scheduled, completed run, RFC3339.', readOnly: true })
    .exactOptional(),
  links: z
    .object({
      labels: LinkSchema.exactOptional(),
      logs: LinkSchema.exactOptional(),
      members: LinkSchema.exactOptional(),
      owners: LinkSchema.exactOptional(),
      runs: LinkSchema.exactOptional(),
      self: LinkSchema.exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the task.' }),
  offset: z
    .string()
    .meta({
      description:
        'Duration to delay after the schedule, before executing the task; parsed from flux, if set to zero it will remove this option and use 0 as the default.',
    })
    .exactOptional(),
  org: z
    .string()
    .meta({ description: 'The name of the organization that owns this Task.' })
    .exactOptional(),
  orgID: z.string().meta({ description: 'The ID of the organization that owns this Task.' }),
  status: TaskStatusTypeSchema.exactOptional(),
  type: z
    .string()
    .meta({
      description: 'The type of task, this can be used for filtering tasks on list actions.',
    })
    .exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type Task = z.infer<typeof TaskSchema>

export const TaskCreateRequestSchema = z.object({
  description: z
    .string()
    .meta({ description: 'An optional description of the task.' })
    .exactOptional(),
  flux: z.string().meta({ description: 'The Flux script to run for this task.' }),
  org: z
    .string()
    .meta({ description: 'The name of the organization that owns this Task.' })
    .exactOptional(),
  orgID: z
    .string()
    .meta({ description: 'The ID of the organization that owns this Task.' })
    .exactOptional(),
  status: TaskStatusTypeSchema.exactOptional(),
})

export type TaskCreateRequest = z.infer<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = z.object({
  cron: z
    .string()
    .meta({ description: "Override the 'cron' option in the flux script." })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'An optional description of the task.' })
    .exactOptional(),
  every: z
    .string()
    .meta({ description: "Override the 'every' option in the flux script." })
    .exactOptional(),
  flux: z.string().meta({ description: 'The Flux script to run for this task.' }).exactOptional(),
  name: z
    .string()
    .meta({ description: "Override the 'name' option in the flux script." })
    .exactOptional(),
  offset: z
    .string()
    .meta({ description: "Override the 'offset' option in the flux script." })
    .exactOptional(),
  status: TaskStatusTypeSchema.exactOptional(),
})

export type TaskUpdateRequest = z.infer<typeof TaskUpdateRequestSchema>

export const TasksSchema = z.object({
  links: LinksSchema.meta({ readOnly: true }).exactOptional(),
  tasks: z.array(TaskSchema).exactOptional(),
})

export type Tasks = z.infer<typeof TasksSchema>

export const TelegrafRequestSchema = z.object({
  config: z.string().exactOptional(),
  description: z.string().exactOptional(),
  metadata: z.object({ buckets: z.array(z.string()).exactOptional() }).exactOptional(),
  name: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
})

export type TelegrafRequest = z.infer<typeof TelegrafRequestSchema>

export const TelegrafSchema = z.intersection(
  TelegrafRequestSchema,
  z.object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    labels: LabelsSchema.meta({ readOnly: true }).exactOptional(),
    links: z
      .object({
        labels: LinkSchema.exactOptional(),
        members: LinkSchema.exactOptional(),
        owners: LinkSchema.exactOptional(),
        self: LinkSchema.exactOptional(),
      })
      .meta({
        examples: [
          {
            lables: '/api/v2/telegrafs/1/labels',
            members: '/api/v2/telegrafs/1/members',
            owners: '/api/v2/telegrafs/1/owners',
            self: '/api/v2/telegrafs/1',
          },
        ],
        readOnly: true,
      })
      .exactOptional(),
  }),
)

export type Telegraf = z.infer<typeof TelegrafSchema>

export const TelegrafPluginSchema = z.object({
  config: z.string().exactOptional(),
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type TelegrafPlugin = z.infer<typeof TelegrafPluginSchema>

export const TelegrafPluginsSchema = z.object({
  os: z.string().exactOptional(),
  plugins: z.array(TelegrafPluginSchema).exactOptional(),
  version: z.string().exactOptional(),
})

export type TelegrafPlugins = z.infer<typeof TelegrafPluginsSchema>

export const TelegrafsSchema = z.object({ configurations: z.array(TelegrafSchema).exactOptional() })

export type Telegrafs = z.infer<typeof TelegrafsSchema>

export const TemplateSchema = z.array(
  z.object({
    apiVersion: z.string().exactOptional(),
    kind: TemplateKindSchema.exactOptional(),
    meta: z.object({ name: z.string().exactOptional() }).exactOptional(),
    spec: z.object({}).exactOptional(),
  }),
)

export type Template = z.infer<typeof TemplateSchema>

export const TemplateApplySchema = z.object({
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
    .exactOptional(),
  dryRun: z.boolean().exactOptional(),
  envRefs: z
    .record(z.string(), z.xor([z.string(), z.int(), z.number(), z.boolean()]))
    .exactOptional(),
  orgID: z.string().exactOptional(),
  remotes: z
    .array(z.object({ contentType: z.string().exactOptional(), url: z.string() }))
    .exactOptional(),
  secrets: z.record(z.string(), z.string()).exactOptional(),
  stackID: z.string().exactOptional(),
  template: z
    .object({
      contentType: z.string().exactOptional(),
      contents: TemplateSchema.exactOptional(),
      sources: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  templates: z
    .array(
      z.object({
        contentType: z.string().exactOptional(),
        contents: TemplateSchema.exactOptional(),
        sources: z.array(z.string()).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type TemplateApply = z.infer<typeof TemplateApplySchema>

export const TemplateChartSchema = z.object({
  height: z.int().exactOptional(),
  properties: ViewPropertiesSchema.exactOptional(),
  width: z.int().exactOptional(),
  xPos: z.int().exactOptional(),
  yPos: z.int().exactOptional(),
})

export type TemplateChart = z.infer<typeof TemplateChartSchema>

export const TemplateEnvReferencesSchema = z.array(
  z.object({
    defaultValue: z
      .xor([z.string(), z.int(), z.number(), z.boolean()])
      .nullable()
      .meta({
        description:
          'Default value that will be provided for the reference when no value is provided',
      })
      .exactOptional(),
    envRefKey: z
      .string()
      .meta({
        description:
          'Key identified as environment reference and is the key identified in the template',
      }),
    resourceField: z
      .string()
      .meta({ description: 'Field the environment reference corresponds too' }),
    value: z
      .xor([z.string(), z.int(), z.number(), z.boolean()])
      .nullable()
      .meta({ description: 'Value provided to fulfill reference' })
      .exactOptional(),
  }),
)

export type TemplateEnvReferences = z.infer<typeof TemplateEnvReferencesSchema>

export const TemplateExportByIDSchema = z.object({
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
    .object({
      id: z.string(),
      kind: TemplateKindSchema,
      name: z
        .string()
        .meta({
          description:
            'if defined with id, name is used for resource exported by id. if defined independently, resources strictly matching name are exported',
        })
        .exactOptional(),
    })
    .exactOptional(),
  stackID: z.string().exactOptional(),
})

export type TemplateExportByID = z.infer<typeof TemplateExportByIDSchema>

export const TemplateExportByNameSchema = z.object({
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
  resources: z.object({ kind: TemplateKindSchema, name: z.string() }).exactOptional(),
  stackID: z.string().exactOptional(),
})

export type TemplateExportByName = z.infer<typeof TemplateExportByNameSchema>

export const VariablePropertiesSchema = z.xor([
  QueryVariablePropertiesSchema,
  ConstantVariablePropertiesSchema,
  MapVariablePropertiesSchema,
])

export type VariableProperties = z.infer<typeof VariablePropertiesSchema>

export const TemplateSummaryLabelSchema = z.object({
  envReferences: TemplateEnvReferencesSchema.exactOptional(),
  id: z.string().exactOptional(),
  kind: TemplateKindSchema.exactOptional(),
  name: z.string().exactOptional(),
  orgID: z.string().exactOptional(),
  properties: z
    .object({ color: z.string().exactOptional(), description: z.string().exactOptional() })
    .exactOptional(),
  templateMetaName: z.string().exactOptional(),
})

export type TemplateSummaryLabel = z.infer<typeof TemplateSummaryLabelSchema>

export const TemplateSummarySchema = z.object({
  diff: z
    .object({
      buckets: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            new: z
              .object({
                description: z.string().exactOptional(),
                name: z.string().exactOptional(),
                retentionRules: RetentionRulesSchema.exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                description: z.string().exactOptional(),
                name: z.string().exactOptional(),
                retentionRules: RetentionRulesSchema.exactOptional(),
              })
              .exactOptional(),
            stateStatus: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      checks: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            new: CheckDiscriminatorSchema.exactOptional(),
            old: CheckDiscriminatorSchema.exactOptional(),
            stateStatus: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      dashboards: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            new: z
              .object({
                charts: z.array(TemplateChartSchema).exactOptional(),
                description: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                charts: z.array(TemplateChartSchema).exactOptional(),
                description: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            stateStatus: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      labelMappings: z
        .array(
          z.object({
            labelID: z.string().exactOptional(),
            labelName: z.string().exactOptional(),
            labelTemplateMetaName: z.string().exactOptional(),
            resourceID: z.string().exactOptional(),
            resourceName: z.string().exactOptional(),
            resourceTemplateMetaName: z.string().exactOptional(),
            resourceType: z.string().exactOptional(),
            status: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      labels: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            new: z
              .object({
                color: z.string().exactOptional(),
                description: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                color: z.string().exactOptional(),
                description: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            stateStatus: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      notificationEndpoints: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            new: NotificationEndpointDiscriminatorSchema.exactOptional(),
            old: NotificationEndpointDiscriminatorSchema.exactOptional(),
            stateStatus: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      notificationRules: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            new: z
              .object({
                description: z.string().exactOptional(),
                endpointID: z.string().exactOptional(),
                endpointName: z.string().exactOptional(),
                endpointType: z.string().exactOptional(),
                every: z.string().exactOptional(),
                messageTemplate: z.string().exactOptional(),
                name: z.string().exactOptional(),
                offset: z.string().exactOptional(),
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
                      operator: z.string().exactOptional(),
                      value: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                description: z.string().exactOptional(),
                endpointID: z.string().exactOptional(),
                endpointName: z.string().exactOptional(),
                endpointType: z.string().exactOptional(),
                every: z.string().exactOptional(),
                messageTemplate: z.string().exactOptional(),
                name: z.string().exactOptional(),
                offset: z.string().exactOptional(),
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
                      operator: z.string().exactOptional(),
                      value: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            stateStatus: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      tasks: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            new: z
              .object({
                cron: z.string().exactOptional(),
                description: z.string().exactOptional(),
                every: z.string().exactOptional(),
                name: z.string().exactOptional(),
                offset: z.string().exactOptional(),
                query: z.string().exactOptional(),
                status: z.string().exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                cron: z.string().exactOptional(),
                description: z.string().exactOptional(),
                every: z.string().exactOptional(),
                name: z.string().exactOptional(),
                offset: z.string().exactOptional(),
                query: z.string().exactOptional(),
                status: z.string().exactOptional(),
              })
              .exactOptional(),
            stateStatus: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      telegrafConfigs: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            new: TelegrafRequestSchema.exactOptional(),
            old: TelegrafRequestSchema.exactOptional(),
            stateStatus: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      variables: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            new: z
              .object({
                args: VariablePropertiesSchema.exactOptional(),
                description: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            old: z
              .object({
                args: VariablePropertiesSchema.exactOptional(),
                description: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            stateStatus: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  errors: z
    .array(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        indexes: z.array(z.int()).exactOptional(),
        kind: TemplateKindSchema.exactOptional(),
        reason: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  sources: z.array(z.string()).exactOptional(),
  stackID: z.string().exactOptional(),
  summary: z
    .object({
      buckets: z
        .array(
          z.object({
            description: z.string().exactOptional(),
            envReferences: TemplateEnvReferencesSchema.exactOptional(),
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
            name: z.string().exactOptional(),
            orgID: z.string().exactOptional(),
            retentionPeriod: z.int().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      checks: z
        .array(
          z.intersection(
            CheckDiscriminatorSchema,
            z.object({
              envReferences: TemplateEnvReferencesSchema.exactOptional(),
              kind: TemplateKindSchema.exactOptional(),
              labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
              templateMetaName: z.string().exactOptional(),
            }),
          ),
        )
        .exactOptional(),
      dashboards: z
        .array(
          z.object({
            charts: z.array(TemplateChartSchema).exactOptional(),
            description: z.string().exactOptional(),
            envReferences: TemplateEnvReferencesSchema.exactOptional(),
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
            name: z.string().exactOptional(),
            orgID: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      labelMappings: z
        .array(
          z.object({
            labelID: z.string().exactOptional(),
            labelName: z.string().exactOptional(),
            labelTemplateMetaName: z.string().exactOptional(),
            resourceID: z.string().exactOptional(),
            resourceName: z.string().exactOptional(),
            resourceTemplateMetaName: z.string().exactOptional(),
            resourceType: z.string().exactOptional(),
            status: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      labels: z.array(TemplateSummaryLabelSchema).exactOptional(),
      missingEnvRefs: z.array(z.string()).exactOptional(),
      missingSecrets: z.array(z.string()).exactOptional(),
      notificationEndpoints: z
        .array(
          z.intersection(
            NotificationEndpointDiscriminatorSchema,
            z.object({
              envReferences: TemplateEnvReferencesSchema.exactOptional(),
              kind: TemplateKindSchema.exactOptional(),
              labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
              templateMetaName: z.string().exactOptional(),
            }),
          ),
        )
        .exactOptional(),
      notificationRules: z
        .array(
          z.object({
            description: z.string().exactOptional(),
            endpointID: z.string().exactOptional(),
            endpointTemplateMetaName: z.string().exactOptional(),
            endpointType: z.string().exactOptional(),
            envReferences: TemplateEnvReferencesSchema.exactOptional(),
            every: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
            messageTemplate: z.string().exactOptional(),
            name: z.string().exactOptional(),
            offset: z.string().exactOptional(),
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
                  operator: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      tasks: z
        .array(
          z.object({
            cron: z.string().exactOptional(),
            description: z.string().exactOptional(),
            envReferences: TemplateEnvReferencesSchema.exactOptional(),
            every: z.string().exactOptional(),
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            name: z.string().exactOptional(),
            offset: z.string().exactOptional(),
            query: z.string().exactOptional(),
            status: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      telegrafConfigs: z
        .array(
          z.intersection(
            TelegrafRequestSchema,
            z.object({
              envReferences: TemplateEnvReferencesSchema.exactOptional(),
              kind: TemplateKindSchema.exactOptional(),
              labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
              templateMetaName: z.string().exactOptional(),
            }),
          ),
        )
        .exactOptional(),
      variables: z
        .array(
          z.object({
            arguments: VariablePropertiesSchema.exactOptional(),
            description: z.string().exactOptional(),
            envReferences: TemplateEnvReferencesSchema.exactOptional(),
            id: z.string().exactOptional(),
            kind: TemplateKindSchema.exactOptional(),
            labelAssociations: z.array(TemplateSummaryLabelSchema).exactOptional(),
            name: z.string().exactOptional(),
            orgID: z.string().exactOptional(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
})

export type TemplateSummary = z.infer<typeof TemplateSummarySchema>

export const UserSchema = z.object({
  id: z.string().meta({ readOnly: true }).exactOptional(),
  name: z.string(),
  oauthID: z.string().exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .default('active')
    .meta({ description: 'If inactive the user is inactive.' })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UsersSchema = z.object({
  links: z.object({ self: z.url().exactOptional() }).exactOptional(),
  users: z.array(UserResponseSchema).exactOptional(),
})

export type Users = z.infer<typeof UsersSchema>

export const VariableSchema = z.object({
  arguments: VariablePropertiesSchema,
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().meta({ readOnly: true }).exactOptional(),
  labels: LabelsSchema.exactOptional(),
  links: z
    .object({
      labels: z.url().exactOptional(),
      org: z.url().exactOptional(),
      self: z.url().exactOptional(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string(),
  orgID: z.string(),
  selected: z.array(z.string()).exactOptional(),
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

export type Variables = z.infer<typeof VariablesSchema>

export const ViewSchema = z.object({
  id: z.string().meta({ readOnly: true }).exactOptional(),
  links: z.object({ self: z.string().exactOptional() }).meta({ readOnly: true }).exactOptional(),
  name: z.string(),
  properties: ViewPropertiesSchema,
})

export type View = z.infer<typeof ViewSchema>

export const ViewsSchema = z.object({
  links: z.object({ self: z.string().exactOptional() }).exactOptional(),
  views: z.array(ViewSchema).exactOptional(),
})

export type Views = z.infer<typeof ViewsSchema>

export const WritePrecisionSchema = z.enum(['ms', 's', 'us', 'ns'])

export type WritePrecision = z.infer<typeof WritePrecisionSchema>

export const AfterParamsSchema = z.string()
export const DescendingParamsSchema = z.stringbool().default(false)
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(20)
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const SortByParamsSchema = z.string()
export const TraceSpanParamsSchema = z.string()

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const ServerErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Non 2XX error response from server.',
}

export const getHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getAuthorizationsHandler = defineHandler({
  query: z.object({
    userID: z.string().exactOptional(),
    user: z.string().exactOptional(),
    orgID: z.string().exactOptional(),
    org: z.string().exactOptional(),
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
    cells: CellWithViewPropertiesSchema.meta({
      description:
        'optional, when provided will replace all existing cells with the cells provided',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'optional, when provided will replace the description' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'optional, when provided will replace the name' })
      .exactOptional(),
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

export const getDbrpsHandler = defineHandler({
  query: z.object({
    orgID: z.string(),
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
  json: DBRPSchema,
  response: DBRPSchema,
})

export const getDbrpsDbrpIDHandler = defineHandler({
  param: z.object({ dbrpID: z.string() }),
  query: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: DBRPSchema,
})

export const deleteDbrpsDbrpIDHandler = defineHandler({
  param: z.object({ dbrpID: z.string() }),
  query: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const patchDbrpsDbrpIDHandler = defineHandler({
  param: z.object({ dbrpID: z.string() }),
  query: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: DBRPUpdateSchema,
  response: DBRPSchema,
})

export const postDeleteHandler = defineHandler({
  query: z.object({
    org: z
      .string()
      .meta({ description: 'Only points from this organization are deleted.' })
      .exactOptional(),
    bucket: z
      .string()
      .meta({ description: 'Only points from this bucket are deleted.' })
      .exactOptional(),
    orgID: z.string().exactOptional(),
    bucketID: z
      .string()
      .meta({ description: 'Only points from this bucket ID are deleted.' })
      .exactOptional(),
  }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: DeletePredicateRequestSchema,
})

export const getDocumentsTemplatesHandler = defineHandler({
  query: z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: DocumentsSchema,
})

export const postDocumentsTemplatesHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: DocumentCreateSchema,
  response: DocumentSchema,
})

export const getDocumentsTemplatesTemplateIDHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: DocumentSchema,
})

export const putDocumentsTemplatesTemplateIDHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: DocumentUpdateSchema,
  response: DocumentSchema,
})

export const deleteDocumentsTemplatesTemplateIDHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getDocumentsTemplatesTemplateIDLabelsHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LabelsResponseSchema,
})

export const postDocumentsTemplatesTemplateIDLabelsHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: LabelMappingSchema,
  response: LabelResponseSchema,
})

export const deleteDocumentsTemplatesTemplateIDLabelsLabelIDHandler = defineHandler({
  param: z.object({ templateID: z.string(), labelID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const getFlagsHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: FlagsSchema,
})

export const getHealthHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: HealthCheckSchema,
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

export const getMeHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: UserResponseSchema,
})

export const putMePasswordHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: PasswordResetBodySchema,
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

export const postOrgsOrgIDSecretsDeleteHandler = defineHandler({
  param: z.object({ orgID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: SecretKeysSchema,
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
          'Specifies that the query response in the body should be encoded with gzip or not encoded with identity.',
      })
      .exactOptional(),
    'content-type': z.enum(['application/json', 'application/vnd.flux']).exactOptional(),
  }),
  json: z.xor([QuerySchema, InfluxQLQuerySchema]),
})

export const postQueryAnalyzeHandler = defineHandler({
  header: z.object({
    'zap-trace-span': z.string().exactOptional(),
    'content-type': z.literal('application/json').exactOptional(),
  }),
  json: QuerySchema,
  response: AnalyzeQueryResponseSchema,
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

export const getReadyHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: ReadySchema,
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

export const getSetupHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: IsOnboardingSchema,
})

export const postSetupHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: OnboardingRequestSchema,
  response: OnboardingResponseSchema,
})

export const postSigninHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
})

export const postSignoutHandler = defineHandler({
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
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

export const getSourcesSourceIDBucketsHandler = defineHandler({
  param: z.object({ sourceID: z.string() }),
  query: z.object({ org: z.string().exactOptional() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: BucketsSchema,
})

export const getSourcesSourceIDHealthHandler = defineHandler({
  param: z.object({ sourceID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: HealthCheckSchema,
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
    description: z.string().exactOptional(),
    name: z.string().exactOptional(),
    orgID: z.string().exactOptional(),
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
    additionalResources: z
      .array(
        z.object({
          kind: z.string(),
          resourceID: z.string(),
          templateMetaName: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    description: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    templateURLs: z.array(z.string()).nullable().exactOptional(),
  }),
  response: StackSchema,
})

export const postStacksStackIdUninstallHandler = defineHandler({
  param: z.object({ stack_id: z.string() }),
  response: StackSchema,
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

export const getTasksTaskIDLogsHandler = defineHandler({
  param: z.object({ taskID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LogsSchema,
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

export const getTasksTaskIDRunsRunIDLogsHandler = defineHandler({
  param: z.object({ taskID: z.string(), runID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: LogsSchema,
})

export const postTasksTaskIDRunsRunIDRetryHandler = defineHandler({
  param: z.object({ taskID: z.string(), runID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  response: RunSchema,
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
  json: TelegrafRequestSchema,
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
  json: TelegrafRequestSchema,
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

export const postTemplatesApplyHandler = defineHandler({
  json: TemplateApplySchema,
  response: TemplateSummarySchema,
})

export const postTemplatesExportHandler = defineHandler({
  json: z.xor([TemplateExportByIDSchema, TemplateExportByNameSchema]),
  response: TemplateSchema,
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

export const postUsersUserIDPasswordHandler = defineHandler({
  param: z.object({ userID: z.string() }),
  header: z.object({ 'zap-trace-span': z.string().exactOptional() }),
  json: PasswordResetBodySchema,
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

export const postWriteHandler = defineHandler({
  query: z.object({
    org: z
      .string()
      .meta({ description: 'All points within batch are written to this organization.' }),
    orgID: z.string().exactOptional(),
    bucket: z.string().meta({ description: 'All points within batch are written to this bucket.' }),
    precision: WritePrecisionSchema.exactOptional(),
  }),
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
      .enum(['text/plain', 'text/plain; charset=utf-8', 'application/vnd.influx.arrow'])
      .default('text/plain; charset=utf-8')
      .meta({
        description: 'Text/plain specifies the text line protocol; charset is assumed to be utf-8.',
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
      .meta({ description: 'The return format for errors.' })
      .exactOptional(),
  }),
})
