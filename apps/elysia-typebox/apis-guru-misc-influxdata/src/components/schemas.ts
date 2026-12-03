import { t } from 'elysia'

export const NodeTypeSchema = t.String({ description: 'Type of AST node' })

export const BadStatementSchema = t.Object(
  {
    text: t.Optional(t.String({ description: 'Raw source text' })),
    type: t.Optional(NodeTypeSchema),
  },
  {
    description: 'A placeholder for statements for which no correct statement nodes can be created',
  },
)

export const IdentifierSchema = t.Object(
  { name: t.Optional(t.String()), type: t.Optional(NodeTypeSchema) },
  { description: 'A valid Flux identifier' },
)

export const StringLiteralSchema = t.Object(
  { type: t.Optional(NodeTypeSchema), value: t.Optional(t.String()) },
  { description: 'Expressions begin and end with double quote marks' },
)

export const PropertyKeySchema = t.Union([IdentifierSchema, StringLiteralSchema])

export const BooleanLiteralSchema = t.Object(
  { type: t.Optional(NodeTypeSchema), value: t.Optional(t.Boolean()) },
  { description: 'Represents boolean values' },
)

export const DateTimeLiteralSchema = t.Object(
  { type: t.Optional(NodeTypeSchema), value: t.Optional(t.Date()) },
  {
    description:
      "Represents an instant in time with nanosecond precision using the syntax of golang's RFC3339 Nanosecond variant",
  },
)

export const DurationSchema = t.Object(
  {
    magnitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(NodeTypeSchema),
    unit: t.Optional(t.String()),
  },
  {
    description:
      'A pair consisting of length of time and the unit of time measured. It is the atomic unit from which all duration literals are composed.',
  },
)

export const DurationLiteralSchema = t.Object(
  {
    type: t.Optional(NodeTypeSchema),
    values: t.Optional(t.Array(DurationSchema, { description: 'Duration values' })),
  },
  {
    description:
      "Represents the elapsed time between two instants as an int64 nanosecond count with syntax of golang's time.Duration",
  },
)

export const FloatLiteralSchema = t.Object(
  { type: t.Optional(NodeTypeSchema), value: t.Optional(t.Number()) },
  {
    description:
      'Represents floating point numbers according to the double representations defined by the IEEE-754-1985',
  },
)

export const IntegerLiteralSchema = t.Object(
  { type: t.Optional(NodeTypeSchema), value: t.Optional(t.String()) },
  { description: 'Represents integer numbers' },
)

export const PipeLiteralSchema = t.Object(
  { type: t.Optional(NodeTypeSchema) },
  {
    description:
      'Represents a specialized literal value, indicating the left hand value of a pipe expression',
  },
)

export const RegexpLiteralSchema = t.Object(
  { type: t.Optional(NodeTypeSchema), value: t.Optional(t.String()) },
  {
    description:
      'Expressions begin and end with `/` and are regular expressions with syntax accepted by RE2',
  },
)

export const UnsignedIntegerLiteralSchema = t.Object(
  { type: t.Optional(NodeTypeSchema), value: t.Optional(t.String()) },
  { description: 'Represents integer numbers' },
)

export const BuiltinStatementSchema = t.Object(
  { id: t.Optional(IdentifierSchema), type: t.Optional(NodeTypeSchema) },
  { description: 'Declares a builtin identifier and its type' },
)

const TestStatementModule = t.Module({
  TestStatement: t.Object(
    { assignment: t.Optional(t.Ref('VariableAssignment')), type: t.Optional(NodeTypeSchema) },
    { description: 'Declares a Flux test case' },
  ),
  OptionStatement: t.Object(
    {
      assignment: t.Optional(t.Union([t.Ref('VariableAssignment'), t.Ref('MemberAssignment')])),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'A single variable declaration' },
  ),
  ReturnStatement: t.Object(
    { argument: t.Optional(t.Ref('Expression')), type: t.Optional(NodeTypeSchema) },
    { description: 'Defines an expression to return' },
  ),
  ExpressionStatement: t.Object(
    { expression: t.Optional(t.Ref('Expression')), type: t.Optional(NodeTypeSchema) },
    {
      description:
        'May consist of an expression that does not return a value and is executed solely for its side-effects',
    },
  ),
  MemberAssignment: t.Object(
    {
      init: t.Optional(t.Ref('Expression')),
      member: t.Optional(t.Ref('MemberExpression')),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Object property assignment' },
  ),
  UnaryExpression: t.Object(
    {
      argument: t.Optional(t.Ref('Expression')),
      operator: t.Optional(t.String()),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Uses operators to act on a single operand in an expression' },
  ),
  PipeExpression: t.Object(
    {
      argument: t.Optional(t.Ref('Expression')),
      call: t.Optional(t.Ref('CallExpression')),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Call expression with pipe argument' },
  ),
  ParenExpression: t.Object(
    { expression: t.Optional(t.Ref('Expression')), type: t.Optional(NodeTypeSchema) },
    { description: 'Represents an expression wrapped in parenthesis' },
  ),
  ObjectExpression: t.Object(
    {
      properties: t.Optional(t.Array(t.Ref('Property'), { description: 'Object properties' })),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Allows the declaration of an anonymous object within a declaration' },
  ),
  IndexExpression: t.Object(
    {
      array: t.Optional(t.Ref('Expression')),
      index: t.Optional(t.Ref('Expression')),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Represents indexing into an array' },
  ),
  MemberExpression: t.Object(
    {
      object: t.Optional(t.Ref('Expression')),
      property: t.Optional(PropertyKeySchema),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Represents accessing a property of an object' },
  ),
  LogicalExpression: t.Object(
    {
      left: t.Optional(t.Ref('Expression')),
      operator: t.Optional(t.String()),
      right: t.Optional(t.Ref('Expression')),
      type: t.Optional(NodeTypeSchema),
    },
    {
      description:
        'Represents the rule conditions that collectively evaluate to either true or false',
    },
  ),
  ConditionalExpression: t.Object(
    {
      alternate: t.Optional(t.Ref('Expression')),
      consequent: t.Optional(t.Ref('Expression')),
      test: t.Optional(t.Ref('Expression')),
      type: t.Optional(NodeTypeSchema),
    },
    {
      description:
        'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
    },
  ),
  CallExpression: t.Object(
    {
      arguments: t.Optional(t.Array(t.Ref('Expression'), { description: 'Function arguments' })),
      callee: t.Optional(t.Ref('Expression')),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Represents a function call' },
  ),
  BinaryExpression: t.Object(
    {
      left: t.Optional(t.Ref('Expression')),
      operator: t.Optional(t.String()),
      right: t.Optional(t.Ref('Expression')),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'uses binary operators to act on two operands in an expression' },
  ),
  Property: t.Object(
    {
      key: t.Optional(PropertyKeySchema),
      type: t.Optional(NodeTypeSchema),
      value: t.Optional(t.Ref('Expression')),
    },
    { description: 'The value associated with a key' },
  ),
  Block: t.Object(
    {
      body: t.Optional(t.Array(t.Ref('Statement'), { description: 'Block body' })),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'A set of statements' },
  ),
  Node: t.Union([t.Ref('Expression'), t.Ref('Block')]),
  FunctionExpression: t.Object(
    {
      body: t.Optional(t.Ref('Node')),
      params: t.Optional(t.Array(t.Ref('Property'), { description: 'Function parameters' })),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Function expression' },
  ),
  DictItem: t.Object(
    {
      key: t.Optional(t.Ref('Expression')),
      type: t.Optional(NodeTypeSchema),
      val: t.Optional(t.Ref('Expression')),
    },
    { description: 'A key/value pair in a dictionary' },
  ),
  DictExpression: t.Object(
    {
      elements: t.Optional(
        t.Array(t.Ref('DictItem'), { description: 'Elements of the dictionary' }),
      ),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Used to create and directly specify the elements of a dictionary' },
  ),
  ArrayExpression: t.Object(
    {
      elements: t.Optional(t.Array(t.Ref('Expression'), { description: 'Elements of the array' })),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Used to create and directly specify the elements of an array object' },
  ),
  Expression: t.Union([
    t.Ref('ArrayExpression'),
    t.Ref('DictExpression'),
    t.Ref('FunctionExpression'),
    t.Ref('BinaryExpression'),
    t.Ref('CallExpression'),
    t.Ref('ConditionalExpression'),
    t.Ref('LogicalExpression'),
    t.Ref('MemberExpression'),
    t.Ref('IndexExpression'),
    t.Ref('ObjectExpression'),
    t.Ref('ParenExpression'),
    t.Ref('PipeExpression'),
    t.Ref('UnaryExpression'),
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
  VariableAssignment: t.Object(
    {
      id: t.Optional(IdentifierSchema),
      init: t.Optional(t.Ref('Expression')),
      type: t.Optional(NodeTypeSchema),
    },
    { description: 'Represents the declaration of a variable' },
  ),
  Statement: t.Union([
    BadStatementSchema,
    t.Ref('VariableAssignment'),
    t.Ref('MemberAssignment'),
    t.Ref('ExpressionStatement'),
    t.Ref('ReturnStatement'),
    t.Ref('OptionStatement'),
    BuiltinStatementSchema,
    t.Ref('TestStatement'),
  ]),
})

export const TestStatementSchema = TestStatementModule.Import('TestStatement')

export const OptionStatementSchema = TestStatementModule.Import('OptionStatement')

export const ReturnStatementSchema = TestStatementModule.Import('ReturnStatement')

export const ExpressionStatementSchema = TestStatementModule.Import('ExpressionStatement')

export const MemberAssignmentSchema = TestStatementModule.Import('MemberAssignment')

export const UnaryExpressionSchema = TestStatementModule.Import('UnaryExpression')

export const PipeExpressionSchema = TestStatementModule.Import('PipeExpression')

export const ParenExpressionSchema = TestStatementModule.Import('ParenExpression')

export const ObjectExpressionSchema = TestStatementModule.Import('ObjectExpression')

export const IndexExpressionSchema = TestStatementModule.Import('IndexExpression')

export const MemberExpressionSchema = TestStatementModule.Import('MemberExpression')

export const LogicalExpressionSchema = TestStatementModule.Import('LogicalExpression')

export const ConditionalExpressionSchema = TestStatementModule.Import('ConditionalExpression')

export const CallExpressionSchema = TestStatementModule.Import('CallExpression')

export const BinaryExpressionSchema = TestStatementModule.Import('BinaryExpression')

export const PropertySchema = TestStatementModule.Import('Property')

export const BlockSchema = TestStatementModule.Import('Block')

export const NodeSchema = TestStatementModule.Import('Node')

export const FunctionExpressionSchema = TestStatementModule.Import('FunctionExpression')

export const DictItemSchema = TestStatementModule.Import('DictItem')

export const DictExpressionSchema = TestStatementModule.Import('DictExpression')

export const ArrayExpressionSchema = TestStatementModule.Import('ArrayExpression')

export const ExpressionSchema = TestStatementModule.Import('Expression')

export const VariableAssignmentSchema = TestStatementModule.Import('VariableAssignment')

export const StatementSchema = TestStatementModule.Import('Statement')

export const ImportDeclarationSchema = t.Object(
  {
    as: t.Optional(IdentifierSchema),
    path: t.Optional(StringLiteralSchema),
    type: t.Optional(NodeTypeSchema),
  },
  { description: 'Declares a package import' },
)

export const PackageClauseSchema = t.Object(
  { name: t.Optional(IdentifierSchema), type: t.Optional(NodeTypeSchema) },
  { description: 'Defines a package identifier' },
)

export const FileSchema = t.Object(
  {
    body: t.Optional(t.Array(StatementSchema, { description: 'List of Flux statements' })),
    imports: t.Optional(
      t.Array(ImportDeclarationSchema, { description: 'A list of package imports' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the file.' })),
    package: t.Optional(PackageClauseSchema),
    type: t.Optional(NodeTypeSchema),
  },
  { description: 'Represents a source from a single file' },
)

export const PackageSchema = t.Object(
  {
    files: t.Optional(t.Array(FileSchema, { description: 'Package files' })),
    package: t.Optional(t.String({ description: 'Package name' })),
    path: t.Optional(t.String({ description: 'Package import path' })),
    type: t.Optional(NodeTypeSchema),
  },
  { description: 'Represents a complete package source tree.' },
)

export const ASTResponseSchema = t.Object(
  { ast: t.Optional(PackageSchema) },
  { description: 'Contains the AST for the supplied Flux query' },
)

export const AddResourceMemberRequestBodySchema = t.Object({
  id: t.String(),
  name: t.Optional(t.String()),
})

export const AnalyzeQueryResponseSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        character: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        column: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        line: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        message: t.Optional(t.String()),
      }),
    ),
  ),
})

export const AuthorizationUpdateRequestSchema = t.Object({
  description: t.Optional(t.String({ description: 'A description of the token.' })),
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      description:
        'If inactive the token is inactive and requests using the token will be rejected.',
      default: 'active',
    }),
  ),
})

export const LinkSchema = t.String({
  format: 'uri',
  description: 'URI of resource.',
  readOnly: true,
})

export const ResourceSchema = t.Object({
  id: t.Optional(
    t.Union([
      t.String({
        description:
          'If ID is set that is a permission for a specific resource. if it is not set it is a permission for all resources of that resource type.',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({ description: 'Optional name of the resource if the resource has a name field.' }),
      t.Null(),
    ]),
  ),
  org: t.Optional(
    t.Union([
      t.String({
        description: 'Optional name of the organization of the organization with orgID.',
      }),
      t.Null(),
    ]),
  ),
  orgID: t.Optional(
    t.Union([
      t.String({
        description:
          'If orgID is set that is a permission for all resources owned my that org. if it is not set it is a permission for all resources of that resource type.',
      }),
      t.Null(),
    ]),
  ),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const PermissionSchema = t.Object({
  action: t.UnionEnum(['read', 'write'], { default: undefined }),
  resource: ResourceSchema,
})

export const AuthorizationSchema = t.Intersect([
  AuthorizationUpdateRequestSchema,
  t.Object({
    createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    links: t.ReadonlyOptional(
      t.Object(
        { self: t.ReadonlyOptional(LinkSchema), user: t.ReadonlyOptional(LinkSchema) },
        { example: { self: '/api/v2/authorizations/1', user: '/api/v2/users/12' }, readOnly: true },
      ),
    ),
    org: t.ReadonlyOptional(
      t.String({ description: 'Name of the org token is scoped to.', readOnly: true }),
    ),
    orgID: t.Optional(t.String({ description: 'ID of org that authorization is scoped to.' })),
    permissions: t.Optional(
      t.Array(PermissionSchema, {
        minItems: 1,
        description: 'List of permissions for an auth.  An auth must have at least one Permission.',
      }),
    ),
    token: t.ReadonlyOptional(
      t.String({
        description: 'Passed via the Authorization Header and Token Authentication type.',
        readOnly: true,
      }),
    ),
    updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
    user: t.ReadonlyOptional(
      t.String({ description: 'Name of user that created and owns the token.', readOnly: true }),
    ),
    userID: t.ReadonlyOptional(
      t.String({ description: 'ID of user that created and owns the token.', readOnly: true }),
    ),
  }),
])

export const AuthorizationPostRequestSchema = t.Intersect([
  AuthorizationUpdateRequestSchema,
  t.Object({
    orgID: t.Optional(t.String({ description: 'ID of org that authorization is scoped to.' })),
    permissions: t.Optional(
      t.Array(PermissionSchema, {
        minItems: 1,
        description: 'List of permissions for an auth.  An auth must have at least one Permission.',
      }),
    ),
    userID: t.Optional(t.String({ description: 'ID of user that authorization is scoped to.' })),
  }),
])

export const LinksSchema = t.Object({
  next: t.Optional(LinkSchema),
  prev: t.Optional(LinkSchema),
  self: LinkSchema,
})

export const AuthorizationsSchema = t.Object({
  authorizations: t.Optional(t.Array(AuthorizationSchema)),
  links: t.ReadonlyOptional(LinksSchema),
})

export const AxisScaleSchema = t.UnionEnum(['log', 'linear'], {
  description: 'Scale is the axis formatting scale. Supported: "log", "linear"',
  default: undefined,
})

export const AxisSchema = t.Object(
  {
    base: t.Optional(
      t.UnionEnum(['', '2', '10'], {
        description: 'Base represents the radix for formatting axis values.',
        default: undefined,
      }),
    ),
    bounds: t.Optional(
      t.Array(t.String(), {
        minItems: 0,
        maxItems: 2,
        description:
          'The extents of an axis in the form [lower, upper]. Clients determine whether bounds are to be inclusive or exclusive of their limits',
      }),
    ),
    label: t.Optional(t.String({ description: 'Label is a description of this Axis' })),
    prefix: t.Optional(
      t.String({ description: 'Prefix represents a label prefix for formatting axis values.' }),
    ),
    scale: t.Optional(AxisScaleSchema),
    suffix: t.Optional(
      t.String({ description: 'Suffix represents a label suffix for formatting axis values.' }),
    ),
  },
  { description: 'The description of a particular axis for a visualization.' },
)

export const AxesSchema = t.Object(
  { x: AxisSchema, y: AxisSchema },
  { description: "The viewport for a View's visualizations" },
)

export const DashboardColorSchema = t.Object(
  {
    hex: t.String({ minLength: 7, maxLength: 7, description: 'The hex number of the color' }),
    id: t.String({ description: 'The unique ID of the view color.' }),
    name: t.String({ description: 'The user-facing name of the hex color.' }),
    type: t.UnionEnum(['min', 'max', 'threshold', 'scale', 'text', 'background'], {
      description: 'Type is how the color is used.',
      default: undefined,
    }),
    value: t.Number({ format: 'float', description: 'The data value mapped to this color.' }),
  },
  { description: 'Defines an encoding of data value into color space.' },
)

export const XYGeomSchema = t.UnionEnum(['line', 'step', 'stacked', 'bar', 'monotoneX'], {
  default: undefined,
})

export const BuilderFunctionsTypeSchema = t.Object({ name: t.Optional(t.String()) })

export const BuilderAggregateFunctionTypeSchema = t.UnionEnum(['filter', 'group'], {
  default: undefined,
})

export const BuilderTagsTypeSchema = t.Object({
  aggregateFunctionType: t.Optional(BuilderAggregateFunctionTypeSchema),
  key: t.Optional(t.String()),
  values: t.Optional(t.Array(t.String())),
})

export const BuilderConfigSchema = t.Object({
  aggregateWindow: t.Optional(
    t.Object({ fillValues: t.Optional(t.Boolean()), period: t.Optional(t.String()) }),
  ),
  buckets: t.Optional(t.Array(t.String())),
  functions: t.Optional(t.Array(BuilderFunctionsTypeSchema)),
  tags: t.Optional(t.Array(BuilderTagsTypeSchema)),
})

export const QueryEditModeSchema = t.UnionEnum(['builder', 'advanced'], { default: undefined })

export const DashboardQuerySchema = t.Object({
  builderConfig: t.Optional(BuilderConfigSchema),
  editMode: t.Optional(QueryEditModeSchema),
  name: t.Optional(t.String()),
  text: t.Optional(t.String({ description: 'The text of the Flux query.' })),
})

export const StaticLegendSchema = t.Object(
  {
    colorizeRows: t.Optional(t.Boolean()),
    heightRatio: t.Optional(t.Number({ format: 'float' })),
    hide: t.Optional(t.Boolean()),
    opacity: t.Optional(t.Number({ format: 'float' })),
    orientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    valueAxis: t.Optional(t.String()),
    widthRatio: t.Optional(t.Number({ format: 'float' })),
  },
  { description: 'StaticLegend represents the options specific to the static legend' },
)

export const BandViewPropertiesSchema = t.Object({
  axes: AxesSchema,
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  generateYAxisTicks: t.Optional(t.Array(t.String())),
  geom: XYGeomSchema,
  hoverDimension: t.Optional(t.UnionEnum(['auto', 'x', 'y', 'xy'], { default: undefined })),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lowerColumn: t.Optional(t.String()),
  mainColumn: t.Optional(t.String()),
  note: t.String(),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  staticLegend: t.Optional(StaticLegendSchema),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('band'),
  upperColumn: t.Optional(t.String()),
  xColumn: t.Optional(t.String()),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yColumn: t.Optional(t.String()),
  yTickStart: t.Optional(t.Number({ format: 'float' })),
  yTickStep: t.Optional(t.Number({ format: 'float' })),
  yTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const LabelSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  name: t.Optional(t.String()),
  orgID: t.ReadonlyOptional(t.String({ readOnly: true })),
  properties: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { color: 'ffb3b3', description: 'this is a description' },
      description:
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
    }),
  ),
})

export const LabelsSchema = t.Array(LabelSchema)

export const RetentionRuleSchema = t.Object({
  everySeconds: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: 86400,
    description:
      'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
  }),
  shardGroupDurationSeconds: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Shard duration measured in seconds.',
    }),
  ),
  type: t.Literal('expire', { default: 'expire' }),
})

export const RetentionRulesSchema = t.Array(RetentionRuleSchema, {
  description: 'Rules to expire or retain data.  No rules means data never expires.',
})

export const SchemaTypeSchema = t.UnionEnum(['implicit', 'explicit'], { default: undefined })

export const BucketSchema = t.Object({
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  description: t.Optional(t.String()),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  labels: t.Optional(LabelsSchema),
  links: t.ReadonlyOptional(
    t.Object(
      {
        labels: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        org: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
        self: t.Optional(LinkSchema),
        write: t.Optional(LinkSchema),
      },
      {
        example: {
          labels: '/api/v2/buckets/1/labels',
          members: '/api/v2/buckets/1/members',
          org: '/api/v2/orgs/2',
          owners: '/api/v2/buckets/1/owners',
          self: '/api/v2/buckets/1',
          write: '/api/v2/write?org=2&amp;bucket=1',
        },
        readOnly: true,
      },
    ),
  ),
  name: t.String(),
  orgID: t.Optional(t.String()),
  retentionRules: RetentionRulesSchema,
  rp: t.Optional(t.String()),
  schemaType: t.Optional(SchemaTypeSchema),
  type: t.ReadonlyOptional(t.UnionEnum(['user', 'system'], { default: 'user', readOnly: true })),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const BucketsSchema = t.Object({
  buckets: t.Optional(t.Array(BucketSchema)),
  links: t.ReadonlyOptional(LinksSchema),
})

export const CellSchema = t.Object({
  h: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  id: t.Optional(t.String()),
  links: t.Optional(t.Object({ self: t.Optional(t.String()), view: t.Optional(t.String()) })),
  viewID: t.Optional(t.String({ description: 'The reference to a view from the views API.' })),
  w: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  x: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  y: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CellUpdateSchema = t.Object({
  h: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  w: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  x: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  y: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DecimalPlacesSchema = t.Object(
  {
    digits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of digits after decimal to display',
      }),
    ),
    isEnforced: t.Optional(
      t.Boolean({ description: 'Indicates whether decimal point setting should be enforced' }),
    ),
  },
  {
    description:
      'Indicates whether decimal places should be enforced, and how many digits it should show.',
  },
)

export const LinePlusSingleStatPropertiesSchema = t.Object({
  axes: AxesSchema,
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  decimalPlaces: DecimalPlacesSchema,
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  generateYAxisTicks: t.Optional(t.Array(t.String())),
  hoverDimension: t.Optional(t.UnionEnum(['auto', 'x', 'y', 'xy'], { default: undefined })),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  note: t.String(),
  position: t.UnionEnum(['overlaid', 'stacked'], { default: undefined }),
  prefix: t.String(),
  queries: t.Array(DashboardQuerySchema),
  shadeBelow: t.Optional(t.Boolean()),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  staticLegend: t.Optional(StaticLegendSchema),
  suffix: t.String(),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('line-plus-single-stat'),
  xColumn: t.Optional(t.String()),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yColumn: t.Optional(t.String()),
  yTickStart: t.Optional(t.Number({ format: 'float' })),
  yTickStep: t.Optional(t.Number({ format: 'float' })),
  yTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const XYViewPropertiesSchema = t.Object({
  axes: AxesSchema,
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  generateYAxisTicks: t.Optional(t.Array(t.String())),
  geom: XYGeomSchema,
  hoverDimension: t.Optional(t.UnionEnum(['auto', 'x', 'y', 'xy'], { default: undefined })),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  note: t.String(),
  position: t.UnionEnum(['overlaid', 'stacked'], { default: undefined }),
  queries: t.Array(DashboardQuerySchema),
  shadeBelow: t.Optional(t.Boolean()),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  staticLegend: t.Optional(StaticLegendSchema),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('xy'),
  xColumn: t.Optional(t.String()),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yColumn: t.Optional(t.String()),
  yTickStart: t.Optional(t.Number({ format: 'float' })),
  yTickStep: t.Optional(t.Number({ format: 'float' })),
  yTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SingleStatViewPropertiesSchema = t.Object({
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  decimalPlaces: DecimalPlacesSchema,
  note: t.String(),
  prefix: t.String(),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  staticLegend: t.Optional(StaticLegendSchema),
  suffix: t.String(),
  tickPrefix: t.String(),
  tickSuffix: t.String(),
  type: t.Literal('single-stat'),
})

export const HistogramViewPropertiesSchema = t.Object({
  binCount: t.Integer({ maximum: 9007199254740991 }),
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  fillColumns: t.Array(t.String()),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  note: t.String(),
  position: t.UnionEnum(['overlaid', 'stacked'], { default: undefined }),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  type: t.Literal('histogram'),
  xAxisLabel: t.String(),
  xColumn: t.String(),
  xDomain: t.Array(t.Number({ format: 'float' })),
})

export const GaugeViewPropertiesSchema = t.Object({
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  decimalPlaces: DecimalPlacesSchema,
  note: t.String(),
  prefix: t.String(),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  suffix: t.String(),
  tickPrefix: t.String(),
  tickSuffix: t.String(),
  type: t.Literal('gauge'),
})

export const RenamableFieldSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'The name that a field is renamed to by the user.' }),
    ),
    internalName: t.ReadonlyOptional(
      t.String({ description: 'The calculated name of a field.', readOnly: true }),
    ),
    visible: t.Optional(
      t.Boolean({ description: 'Indicates whether this field should be visible on the table.' }),
    ),
  },
  { description: 'Describes a field that can be renamed and made visible or invisible.' },
)

export const TableViewPropertiesSchema = t.Object({
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  decimalPlaces: DecimalPlacesSchema,
  fieldOptions: t.Array(RenamableFieldSchema, {
    description:
      'fieldOptions represent the fields retrieved by the query with customization options',
  }),
  note: t.String(),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  tableOptions: t.Object({
    fixFirstColumn: t.Optional(
      t.Boolean({
        description:
          'fixFirstColumn indicates whether the first column of the table should be locked',
      }),
    ),
    sortBy: t.Optional(RenamableFieldSchema),
    verticalTimeAxis: t.Optional(
      t.Boolean({
        description:
          'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
      }),
    ),
    wrapping: t.Optional(
      t.UnionEnum(['truncate', 'wrap', 'single-line'], {
        description: 'Wrapping describes the text wrapping style to be used in table views',
        default: undefined,
      }),
    ),
  }),
  timeFormat: t.String({
    description:
      'timeFormat describes the display format for time values according to moment.js date formatting',
  }),
  type: t.Literal('table'),
})

export const MarkdownViewPropertiesSchema = t.Object({
  note: t.String(),
  shape: t.Literal('chronograf-v2'),
  type: t.Literal('markdown'),
})

export const TaskStatusTypeSchema = t.UnionEnum(['active', 'inactive'], { default: undefined })

export const CheckBaseSchema = t.Object({
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  description: t.Optional(t.String({ description: 'An optional description of the check.' })),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  labels: t.Optional(LabelsSchema),
  lastRunError: t.ReadonlyOptional(t.String({ readOnly: true })),
  lastRunStatus: t.ReadonlyOptional(
    t.UnionEnum(['failed', 'success', 'canceled'], { readOnly: true, default: undefined }),
  ),
  latestCompleted: t.ReadonlyOptional(
    t.Date({
      description: 'Timestamp of latest scheduled, completed run, RFC3339.',
      readOnly: true,
    }),
  ),
  links: t.ReadonlyOptional(
    t.Object(
      {
        labels: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
        query: t.Optional(LinkSchema),
        self: t.Optional(LinkSchema),
      },
      {
        example: {
          labels: '/api/v2/checks/1/labels',
          members: '/api/v2/checks/1/members',
          owners: '/api/v2/checks/1/owners',
          query: '/api/v2/checks/1/query',
          self: '/api/v2/checks/1',
        },
        readOnly: true,
      },
    ),
  ),
  name: t.String(),
  orgID: t.String({ description: 'The ID of the organization that owns this check.' }),
  ownerID: t.ReadonlyOptional(
    t.String({ description: 'The ID of creator used to create this check.', readOnly: true }),
  ),
  query: DashboardQuerySchema,
  status: t.Optional(TaskStatusTypeSchema),
  taskID: t.Optional(t.String({ description: 'The ID of the task associated with this check.' })),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const CheckStatusLevelSchema = t.UnionEnum(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN'], {
  description: 'The state to record if check matches a criteria.',
  default: undefined,
})

export const DeadmanCheckSchema = t.Intersect([
  CheckBaseSchema,
  t.Object({
    every: t.Optional(t.String({ description: 'Check repetition interval.' })),
    level: t.Optional(CheckStatusLevelSchema),
    offset: t.Optional(
      t.String({ description: 'Duration to delay after the schedule, before executing check.' }),
    ),
    reportZero: t.Optional(
      t.Boolean({ description: 'If only zero values reported since time, trigger an alert' }),
    ),
    staleTime: t.Optional(
      t.String({
        description:
          'String duration for time that a series is considered stale and should not trigger deadman.',
      }),
    ),
    statusMessageTemplate: t.Optional(
      t.String({ description: 'The template used to generate and write a status message.' }),
    ),
    tags: t.Optional(
      t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) }), {
        description: 'List of tags to write to each status.',
      }),
    ),
    timeSince: t.Optional(t.String({ description: 'String duration before deadman triggers.' })),
    type: t.Literal('deadman'),
  }),
])

export const ThresholdBaseSchema = t.Object({
  allValues: t.Optional(
    t.Boolean({ description: 'If true, only alert if all values meet threshold.' }),
  ),
  level: t.Optional(CheckStatusLevelSchema),
})

export const GreaterThresholdSchema = t.Intersect([
  ThresholdBaseSchema,
  t.Object({ type: t.Literal('greater'), value: t.Number({ format: 'float' }) }),
])

export const LesserThresholdSchema = t.Intersect([
  ThresholdBaseSchema,
  t.Object({ type: t.Literal('lesser'), value: t.Number({ format: 'float' }) }),
])

export const RangeThresholdSchema = t.Intersect([
  ThresholdBaseSchema,
  t.Object({
    max: t.Number({ format: 'float' }),
    min: t.Number({ format: 'float' }),
    type: t.Literal('range'),
    within: t.Boolean(),
  }),
])

export const ThresholdSchema = t.Union([
  GreaterThresholdSchema,
  LesserThresholdSchema,
  RangeThresholdSchema,
])

export const ThresholdCheckSchema = t.Intersect([
  CheckBaseSchema,
  t.Object({
    every: t.Optional(t.String({ description: 'Check repetition interval.' })),
    offset: t.Optional(
      t.String({ description: 'Duration to delay after the schedule, before executing check.' }),
    ),
    statusMessageTemplate: t.Optional(
      t.String({ description: 'The template used to generate and write a status message.' }),
    ),
    tags: t.Optional(
      t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) }), {
        description: 'List of tags to write to each status.',
      }),
    ),
    thresholds: t.Optional(t.Array(ThresholdSchema)),
    type: t.Literal('threshold'),
  }),
])

export const CustomCheckSchema = t.Intersect([
  CheckBaseSchema,
  t.Object({ type: t.Literal('custom') }),
])

export const CheckDiscriminatorSchema = t.Union([
  DeadmanCheckSchema,
  ThresholdCheckSchema,
  CustomCheckSchema,
])

export const CheckSchema = CheckDiscriminatorSchema

export const CheckViewPropertiesSchema = t.Object({
  check: t.Optional(CheckSchema),
  checkID: t.String(),
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  type: t.Literal('check'),
})

export const ScatterViewPropertiesSchema = t.Object({
  colors: t.Array(t.String(), {
    description: 'Colors define color encoding of data into a visualization',
  }),
  fillColumns: t.Array(t.String()),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  generateYAxisTicks: t.Optional(t.Array(t.String())),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  note: t.String(),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  symbolColumns: t.Array(t.String()),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('scatter'),
  xAxisLabel: t.String(),
  xColumn: t.String(),
  xDomain: t.Array(t.Number(), { maxItems: 2 }),
  xPrefix: t.String(),
  xSuffix: t.String(),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yAxisLabel: t.String(),
  yColumn: t.String(),
  yDomain: t.Array(t.Number(), { maxItems: 2 }),
  yPrefix: t.String(),
  ySuffix: t.String(),
  yTickStart: t.Optional(t.Number({ format: 'float' })),
  yTickStep: t.Optional(t.Number({ format: 'float' })),
  yTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const HeatmapViewPropertiesSchema = t.Object({
  binSize: t.Number(),
  colors: t.Array(t.String(), {
    description: 'Colors define color encoding of data into a visualization',
  }),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  generateYAxisTicks: t.Optional(t.Array(t.String())),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  note: t.String(),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('heatmap'),
  xAxisLabel: t.String(),
  xColumn: t.String(),
  xDomain: t.Array(t.Number(), { maxItems: 2 }),
  xPrefix: t.String(),
  xSuffix: t.String(),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yAxisLabel: t.String(),
  yColumn: t.String(),
  yDomain: t.Array(t.Number(), { maxItems: 2 }),
  yPrefix: t.String(),
  ySuffix: t.String(),
  yTickStart: t.Optional(t.Number({ format: 'float' })),
  yTickStep: t.Optional(t.Number({ format: 'float' })),
  yTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MosaicViewPropertiesSchema = t.Object({
  colors: t.Array(t.String(), {
    description: 'Colors define color encoding of data into a visualization',
  }),
  fillColumns: t.Array(t.String()),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  hoverDimension: t.Optional(t.UnionEnum(['auto', 'x', 'y', 'xy'], { default: undefined })),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  note: t.String(),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('mosaic'),
  xAxisLabel: t.String(),
  xColumn: t.String(),
  xDomain: t.Array(t.Number(), { maxItems: 2 }),
  xPrefix: t.String(),
  xSuffix: t.String(),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yAxisLabel: t.String(),
  yDomain: t.Array(t.Number(), { maxItems: 2 }),
  yLabelColumnSeparator: t.Optional(t.String()),
  yLabelColumns: t.Optional(t.Array(t.String())),
  yPrefix: t.String(),
  ySeriesColumns: t.Array(t.String()),
  ySuffix: t.String(),
})

export const GeoViewLayerPropertiesSchema = t.Object({
  type: t.UnionEnum(['heatmap', 'circleMap', 'pointMap', 'trackMap'], { default: undefined }),
})

export const GeoCircleViewLayerSchema = t.Intersect([
  GeoViewLayerPropertiesSchema,
  t.Object({
    colorDimension: AxisSchema,
    colorField: t.String({ description: 'Circle color field' }),
    colors: t.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    interpolateColors: t.Optional(
      t.Boolean({ description: 'Interpolate circle color based on displayed value' }),
    ),
    radius: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum radius size in pixels' }),
    ),
    radiusDimension: AxisSchema,
    radiusField: t.String({ description: 'Radius field' }),
  }),
])

export const GeoHeatMapViewLayerSchema = t.Intersect([
  GeoViewLayerPropertiesSchema,
  t.Object({
    blur: t.Integer({ maximum: 9007199254740991, description: 'Blur for heatmap points' }),
    colors: t.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    intensityDimension: AxisSchema,
    intensityField: t.String({ description: 'Intensity field' }),
    radius: t.Integer({ maximum: 9007199254740991, description: 'Radius size in pixels' }),
  }),
])

export const GeoPointMapViewLayerSchema = t.Intersect([
  GeoViewLayerPropertiesSchema,
  t.Object({
    colorDimension: AxisSchema,
    colorField: t.String({ description: 'Marker color field' }),
    colors: t.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    isClustered: t.Optional(t.Boolean({ description: 'Cluster close markers together' })),
  }),
])

export const GeoTrackMapViewLayerSchema = t.Intersect([GeoViewLayerPropertiesSchema, t.Object({})])

export const GeoViewLayerSchema = t.Union([
  GeoCircleViewLayerSchema,
  GeoHeatMapViewLayerSchema,
  GeoPointMapViewLayerSchema,
  GeoTrackMapViewLayerSchema,
])

export const GeoViewPropertiesSchema = t.Object({
  allowPanAndZoom: t.Boolean({
    description: 'If true, map zoom and pan controls are enabled on the dashboard view',
    default: true,
  }),
  center: t.Object(
    {
      lat: t.Number({ format: 'double', description: 'Latitude of the center of the map' }),
      lon: t.Number({ format: 'double', description: 'Longitude of the center of the map' }),
    },
    { description: 'Coordinates of the center of the map' },
  ),
  colors: t.Optional(
    t.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
  ),
  detectCoordinateFields: t.Boolean({
    description:
      'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
    default: true,
  }),
  layers: t.Array(GeoViewLayerSchema, {
    description: 'List of individual layers shown in the map',
  }),
  mapStyle: t.Optional(t.String({ description: 'Define map type - regular, satellite etc.' })),
  note: t.String(),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  type: t.Literal('geo'),
  zoom: t.Number({
    format: 'double',
    minimum: 1,
    maximum: 28,
    description: 'Zoom level used for initial display of the map',
  }),
})

export const ViewPropertiesSchema = t.Union([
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

export const CellWithViewPropertiesSchema = t.Intersect([
  CellSchema,
  t.Object({ name: t.Optional(t.String()), properties: t.Optional(ViewPropertiesSchema) }),
])

export const CellsSchema = t.Array(CellSchema)

export const CellsWithViewPropertiesSchema = t.Array(CellWithViewPropertiesSchema)

export const CheckPatchSchema = t.Object({
  description: t.Optional(t.String()),
  name: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
})

export const ChecksSchema = t.Object({
  checks: t.Optional(t.Array(CheckSchema)),
  links: t.Optional(LinksSchema),
})

export const ConstantVariablePropertiesSchema = t.Object({
  type: t.Optional(t.Literal('constant')),
  values: t.Optional(t.Array(t.String())),
})

export const CreateCellSchema = t.Object({
  h: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(t.String()),
  usingView: t.Optional(t.String({ description: 'Makes a copy of the provided view.' })),
  w: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  x: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  y: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CreateDashboardRequestSchema = t.Object({
  description: t.Optional(
    t.String({ description: 'The user-facing description of the dashboard.' }),
  ),
  name: t.String({ description: 'The user-facing name of the dashboard.' }),
  orgID: t.String({ description: 'The ID of the organization that owns the dashboard.' }),
})

export const DBRPSchema = t.Union([t.Unknown(), t.Unknown()])

export const DBRPUpdateSchema = t.Object({
  database: t.Optional(t.String({ description: 'InfluxDB v1 database' })),
  default: t.Optional(t.Boolean()),
  links: t.Optional(LinksSchema),
  retention_policy: t.Optional(t.String({ description: 'InfluxDB v1 retention policy' })),
})

export const DBRPsSchema = t.Object({ content: t.Optional(t.Array(DBRPSchema)) })

export const DashboardSchema = t.Intersect([
  CreateDashboardRequestSchema,
  t.Object({
    cells: t.Optional(CellsSchema),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    labels: t.Optional(LabelsSchema),
    links: t.Optional(
      t.Object(
        {
          cells: t.Optional(LinkSchema),
          labels: t.Optional(LinkSchema),
          members: t.Optional(LinkSchema),
          org: t.Optional(LinkSchema),
          owners: t.Optional(LinkSchema),
          self: t.Optional(LinkSchema),
        },
        {
          example: {
            cells: '/api/v2/dashboards/1/cells',
            labels: '/api/v2/dashboards/1/labels',
            members: '/api/v2/dashboards/1/members',
            org: '/api/v2/labels/1',
            owners: '/api/v2/dashboards/1/owners',
            self: '/api/v2/dashboards/1',
          },
        },
      ),
    ),
    meta: t.Optional(
      t.Object({ createdAt: t.Optional(t.Date()), updatedAt: t.Optional(t.Date()) }),
    ),
  }),
])

export const DashboardWithViewPropertiesSchema = t.Intersect([
  CreateDashboardRequestSchema,
  t.Object({
    cells: t.Optional(CellsWithViewPropertiesSchema),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    labels: t.Optional(LabelsSchema),
    links: t.Optional(
      t.Object(
        {
          cells: t.Optional(LinkSchema),
          labels: t.Optional(LinkSchema),
          members: t.Optional(LinkSchema),
          org: t.Optional(LinkSchema),
          owners: t.Optional(LinkSchema),
          self: t.Optional(LinkSchema),
        },
        {
          example: {
            cells: '/api/v2/dashboards/1/cells',
            labels: '/api/v2/dashboards/1/labels',
            members: '/api/v2/dashboards/1/members',
            org: '/api/v2/labels/1',
            owners: '/api/v2/dashboards/1/owners',
            self: '/api/v2/dashboards/1',
          },
        },
      ),
    ),
    meta: t.Optional(
      t.Object({ createdAt: t.Optional(t.Date()), updatedAt: t.Optional(t.Date()) }),
    ),
  }),
])

export const DashboardsSchema = t.Object({
  dashboards: t.Optional(t.Array(DashboardSchema)),
  links: t.Optional(LinksSchema),
})

export const DeletePredicateRequestSchema = t.Object(
  {
    predicate: t.Optional(
      t.String({
        example: 'tag1="value1" and (tag2="value2" and tag3!="value3")',
        description: 'InfluxQL-like delete statement',
      }),
    ),
    start: t.Date({ description: 'RFC3339Nano' }),
    stop: t.Date({ description: 'RFC3339Nano' }),
  },
  { description: 'The delete predicate request.' },
)

export const DialectSchema = t.Object(
  {
    annotations: t.Optional(
      t.Array(t.UnionEnum(['group', 'datatype', 'default'], { default: undefined }), {
        uniqueItems: true,
        description: 'https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns',
      }),
    ),
    commentPrefix: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1,
        description: 'Character prefixed to comment strings',
        default: '#',
      }),
    ),
    dateTimeFormat: t.Optional(
      t.UnionEnum(['RFC3339', 'RFC3339Nano'], {
        description: 'Format of timestamps',
        default: 'RFC3339',
      }),
    ),
    delimiter: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1,
        description: 'Separator between cells; the default is ,',
        default: ',',
      }),
    ),
    header: t.Optional(
      t.Boolean({ description: 'If true, the results will contain a header row', default: true }),
    ),
  },
  {
    description:
      'Dialect are options to change the default CSV output format; https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions',
  },
)

export const DocumentMetaSchema = t.Object({
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  description: t.Optional(t.String()),
  name: t.String(),
  templateID: t.Optional(t.String()),
  type: t.Optional(t.String()),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  version: t.String(),
})

export const DocumentSchema = t.Object({
  content: t.Object({}),
  id: t.Readonly(t.String({ readOnly: true })),
  labels: t.Optional(LabelsSchema),
  links: t.ReadonlyOptional(
    t.Object(
      { self: t.Optional(LinkSchema) },
      { example: { self: '/api/v2/documents/templates/1' }, readOnly: true },
    ),
  ),
  meta: DocumentMetaSchema,
})

export const DocumentCreateSchema = t.Object({
  content: t.Object({}),
  labels: t.Optional(
    t.Array(t.String(), {
      description: 'An array of label IDs to be added as labels to the document.',
    }),
  ),
  meta: DocumentMetaSchema,
  org: t.Optional(
    t.String({ description: 'The organization Name. Specify either `orgID` or `org`.' }),
  ),
  orgID: t.Optional(
    t.String({ description: 'The organization Name. Specify either `orgID` or `org`.' }),
  ),
})

export const DocumentListEntrySchema = t.Object({
  id: t.Readonly(t.String({ readOnly: true })),
  labels: t.Optional(LabelsSchema),
  links: t.ReadonlyOptional(
    t.Object(
      { self: t.Optional(LinkSchema) },
      { example: { self: '/api/v2/documents/templates/1' }, readOnly: true },
    ),
  ),
  meta: DocumentMetaSchema,
})

export const DocumentUpdateSchema = t.Object({
  content: t.Optional(t.Object({})),
  meta: t.Optional(DocumentMetaSchema),
})

export const DocumentsSchema = t.Object({ documents: t.Optional(t.Array(DocumentListEntrySchema)) })

export const ErrorSchema = t.Object({
  code: t.Readonly(
    t.UnionEnum(
      [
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
      ],
      {
        description: 'code is the machine-readable error code.',
        readOnly: true,
        default: undefined,
      },
    ),
  ),
  err: t.ReadonlyOptional(
    t.String({
      description:
        'err is a stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    }),
  ),
  message: t.Readonly(
    t.String({ description: 'message is a human-readable message.', readOnly: true }),
  ),
  op: t.ReadonlyOptional(
    t.String({
      description: 'op describes the logical code operation during error. Useful for debugging.',
      readOnly: true,
    }),
  ),
})

export const FieldSchema = t.Recursive((Self) =>
  t.Object({
    alias: t.Optional(
      t.String({
        description:
          'Alias overrides the field name in the returned response.  Applies only if type is `func`',
      }),
    ),
    args: t.Optional(t.Array(Self, { description: 'Args are the arguments to the function' })),
    type: t.Optional(
      t.UnionEnum(['func', 'field', 'integer', 'number', 'regex', 'wildcard'], {
        description:
          '`type` describes the field type. `func` is a function. `field` is a field reference.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'value is the value of the field.  Meaning of the value is implied by the `type` key',
      }),
    ),
  }),
)

export const FlagsSchema = t.Object({})

export const FluxResponseSchema = t.Object(
  { flux: t.Optional(t.String()) },
  { description: 'Rendered flux that backs the check or notification.' },
)

export const FluxSuggestionSchema = t.Object({
  name: t.Optional(t.String()),
  params: t.Optional(t.Record(t.String(), t.String())),
})

export const FluxSuggestionsSchema = t.Object({ funcs: t.Optional(t.Array(FluxSuggestionSchema)) })

export const NotificationEndpointTypeSchema = t.UnionEnum(
  ['slack', 'pagerduty', 'http', 'telegram'],
  { default: undefined },
)

export const NotificationEndpointBaseSchema = t.Object({
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  description: t.Optional(
    t.String({ description: 'An optional description of the notification endpoint.' }),
  ),
  id: t.Optional(t.String()),
  labels: t.Optional(LabelsSchema),
  links: t.ReadonlyOptional(
    t.Object(
      {
        labels: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
        self: t.Optional(LinkSchema),
      },
      {
        example: {
          labels: '/api/v2/notificationEndpoints/1/labels',
          members: '/api/v2/notificationEndpoints/1/members',
          owners: '/api/v2/notificationEndpoints/1/owners',
          self: '/api/v2/notificationEndpoints/1',
        },
        readOnly: true,
      },
    ),
  ),
  name: t.String(),
  orgID: t.Optional(t.String()),
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      description: 'The status of the endpoint.',
      default: 'active',
    }),
  ),
  type: NotificationEndpointTypeSchema,
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  userID: t.Optional(t.String()),
})

export const HTTPNotificationEndpointSchema = t.Intersect([
  NotificationEndpointBaseSchema,
  t.Object({
    authMethod: t.UnionEnum(['none', 'basic', 'bearer'], { default: undefined }),
    contentTemplate: t.Optional(t.String()),
    headers: t.Optional(t.Record(t.String(), t.String(), { description: 'Customized headers.' })),
    method: t.UnionEnum(['POST', 'GET', 'PUT'], { default: undefined }),
    password: t.Optional(t.String()),
    token: t.Optional(t.String()),
    url: t.String(),
    username: t.Optional(t.String()),
  }),
])

export const RuleStatusLevelSchema = t.UnionEnum(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN', 'ANY'], {
  description: 'The state to record if check matches a criteria.',
  default: undefined,
})

export const StatusRuleSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  currentLevel: t.Optional(RuleStatusLevelSchema),
  period: t.Optional(t.String()),
  previousLevel: t.Optional(RuleStatusLevelSchema),
})

export const TagRuleSchema = t.Object({
  key: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(['equal', 'notequal', 'equalregex', 'notequalregex'], { default: undefined }),
  ),
  value: t.Optional(t.String()),
})

export const NotificationRuleBaseSchema = t.Object({
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  description: t.Optional(
    t.String({ description: 'An optional description of the notification rule.' }),
  ),
  endpointID: t.String(),
  every: t.Optional(t.String({ description: 'The notification repetition interval.' })),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  labels: t.Optional(LabelsSchema),
  lastRunError: t.ReadonlyOptional(t.String({ readOnly: true })),
  lastRunStatus: t.ReadonlyOptional(
    t.UnionEnum(['failed', 'success', 'canceled'], { readOnly: true, default: undefined }),
  ),
  latestCompleted: t.ReadonlyOptional(
    t.Date({
      description: 'Timestamp of latest scheduled, completed run, RFC3339.',
      readOnly: true,
    }),
  ),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limitEvery cannot be empty.",
    }),
  ),
  limitEvery: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Don't notify me more than &lt;limit&gt; times every &lt;limitEvery&gt; seconds. If set, limit cannot be empty.",
    }),
  ),
  links: t.ReadonlyOptional(
    t.Object(
      {
        labels: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
        query: t.Optional(LinkSchema),
        self: t.Optional(LinkSchema),
      },
      {
        example: {
          labels: '/api/v2/notificationRules/1/labels',
          members: '/api/v2/notificationRules/1/members',
          owners: '/api/v2/notificationRules/1/owners',
          query: '/api/v2/notificationRules/1/query',
          self: '/api/v2/notificationRules/1',
        },
        readOnly: true,
      },
    ),
  ),
  name: t.String({ description: 'Human-readable name describing the notification rule.' }),
  offset: t.Optional(
    t.String({ description: 'Duration to delay after the schedule, before executing check.' }),
  ),
  orgID: t.String({ description: 'The ID of the organization that owns this notification rule.' }),
  ownerID: t.ReadonlyOptional(
    t.String({
      description: 'The ID of creator used to create this notification rule.',
      readOnly: true,
    }),
  ),
  runbookLink: t.Optional(t.String()),
  sleepUntil: t.Optional(t.String()),
  status: TaskStatusTypeSchema,
  statusRules: t.Array(StatusRuleSchema, {
    minItems: 1,
    description: 'List of status rules the notification rule attempts to match.',
  }),
  tagRules: t.Optional(
    t.Array(TagRuleSchema, {
      description: 'List of tag rules the notification rule attempts to match.',
    }),
  ),
  taskID: t.Optional(
    t.String({ description: 'The ID of the task associated with this notification rule.' }),
  ),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const HTTPNotificationRuleBaseSchema = t.Object({
  type: t.Literal('http'),
  url: t.Optional(t.String()),
})

export const HTTPNotificationRuleSchema = t.Intersect([
  NotificationRuleBaseSchema,
  HTTPNotificationRuleBaseSchema,
])

export const HealthCheckSchema = t.Recursive((Self) =>
  t.Object({
    checks: t.Optional(t.Array(Self)),
    commit: t.Optional(t.String()),
    message: t.Optional(t.String()),
    name: t.String(),
    status: t.UnionEnum(['pass', 'fail'], { default: undefined }),
    version: t.Optional(t.String()),
  }),
)

export const InfluxQLQuerySchema = t.Object(
  {
    bucket: t.Optional(
      t.String({
        description:
          'Bucket is to be used instead of the database and retention policy specified in the InfluxQL query.',
      }),
    ),
    query: t.String({ description: 'InfluxQL query execute.' }),
    type: t.Optional(
      t.Literal('influxql', { description: 'The type of query. Must be "influxql".' }),
    ),
  },
  { description: 'Query influx using the InfluxQL language' },
)

export const IsOnboardingSchema = t.Object({
  allowed: t.Optional(
    t.Boolean({
      description:
        'True means that the influxdb instance has NOT had initial setup; false means that the database has been setup.',
    }),
  ),
})

export const LabelCreateRequestSchema = t.Object({
  name: t.String(),
  orgID: t.String(),
  properties: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { color: 'ffb3b3', description: 'this is a description' },
      description:
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
    }),
  ),
})

export const LabelMappingSchema = t.Object({ labelID: t.Optional(t.String()) })

export const LabelResponseSchema = t.Object({
  label: t.Optional(LabelSchema),
  links: t.Optional(LinksSchema),
})

export const LabelUpdateSchema = t.Object({
  name: t.Optional(t.String()),
  properties: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { color: 'ffb3b3', description: 'this is a description' },
      description:
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
    }),
  ),
})

export const LabelsResponseSchema = t.Object({
  labels: t.Optional(LabelsSchema),
  links: t.Optional(LinksSchema),
})

export const LanguageRequestSchema = t.Object(
  { query: t.String({ description: 'Flux query script to be analyzed' }) },
  { description: 'Flux query to be analyzed.' },
)

export const LineProtocolErrorSchema = t.Object({
  code: t.Readonly(
    t.UnionEnum(
      ['internal error', 'not found', 'conflict', 'invalid', 'empty value', 'unavailable'],
      {
        description: 'Code is the machine-readable error code.',
        readOnly: true,
        default: undefined,
      },
    ),
  ),
  err: t.Readonly(
    t.String({
      description:
        'Err is a stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    }),
  ),
  line: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'First line within sent body containing malformed data',
      readOnly: true,
    }),
  ),
  message: t.Readonly(
    t.String({ description: 'Message is a human-readable message.', readOnly: true }),
  ),
  op: t.Readonly(
    t.String({
      description: 'Op describes the logical code operation during error. Useful for debugging.',
      readOnly: true,
    }),
  ),
})

export const LineProtocolLengthErrorSchema = t.Object({
  code: t.Readonly(
    t.Literal('invalid', {
      description: 'Code is the machine-readable error code.',
      readOnly: true,
    }),
  ),
  maxLength: t.Readonly(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Max length in bytes for a body of line-protocol.',
      readOnly: true,
    }),
  ),
  message: t.Readonly(
    t.String({ description: 'Message is a human-readable message.', readOnly: true }),
  ),
})

export const LogEventSchema = t.Object({
  message: t.ReadonlyOptional(
    t.String({
      example: 'Halt and catch fire',
      description: 'A description of the event that occurred.',
      readOnly: true,
    }),
  ),
  runID: t.ReadonlyOptional(
    t.String({ description: 'the ID of the task that logged', readOnly: true }),
  ),
  time: t.ReadonlyOptional(
    t.Date({ description: 'Time event occurred, RFC3339Nano.', readOnly: true }),
  ),
})

export const LogsSchema = t.Object({
  events: t.ReadonlyOptional(t.Array(LogEventSchema, { readOnly: true })),
})

export const MapVariablePropertiesSchema = t.Object({
  type: t.Optional(t.Literal('map')),
  values: t.Optional(t.Record(t.String(), t.String())),
})

export const SlackNotificationEndpointSchema = t.Intersect([
  NotificationEndpointBaseSchema,
  t.Object({
    token: t.Optional(
      t.String({ description: 'Specifies the API token string. Specify either `URL` or `Token`.' }),
    ),
    url: t.Optional(
      t.String({
        description: 'Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.',
      }),
    ),
  }),
])

export const PagerDutyNotificationEndpointSchema = t.Intersect([
  NotificationEndpointBaseSchema,
  t.Object({ clientURL: t.Optional(t.String()), routingKey: t.String() }),
])

export const TelegramNotificationEndpointSchema = t.Intersect([
  NotificationEndpointBaseSchema,
  t.Object({
    channel: t.String({
      description:
        'ID of the telegram channel, a chat_id in https://core.telegram.org/bots/api#sendmessage .',
    }),
    token: t.String({
      description:
        'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
    }),
  }),
])

export const NotificationEndpointDiscriminatorSchema = t.Union([
  SlackNotificationEndpointSchema,
  PagerDutyNotificationEndpointSchema,
  HTTPNotificationEndpointSchema,
  TelegramNotificationEndpointSchema,
])

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export const NotificationEndpointUpdateSchema = t.Object({
  description: t.Optional(t.String()),
  name: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
})

export const NotificationEndpointsSchema = t.Object({
  links: t.Optional(LinksSchema),
  notificationEndpoints: t.Optional(t.Array(NotificationEndpointSchema)),
})

export const SlackNotificationRuleBaseSchema = t.Object({
  channel: t.Optional(t.String()),
  messageTemplate: t.String(),
  type: t.Literal('slack'),
})

export const SlackNotificationRuleSchema = t.Intersect([
  NotificationRuleBaseSchema,
  SlackNotificationRuleBaseSchema,
])

export const SMTPNotificationRuleBaseSchema = t.Object({
  bodyTemplate: t.Optional(t.String()),
  subjectTemplate: t.String(),
  to: t.String(),
  type: t.Literal('smtp'),
})

export const SMTPNotificationRuleSchema = t.Intersect([
  NotificationRuleBaseSchema,
  SMTPNotificationRuleBaseSchema,
])

export const PagerDutyNotificationRuleBaseSchema = t.Object({
  messageTemplate: t.String(),
  type: t.Literal('pagerduty'),
})

export const PagerDutyNotificationRuleSchema = t.Intersect([
  NotificationRuleBaseSchema,
  PagerDutyNotificationRuleBaseSchema,
])

export const TelegramNotificationRuleBaseSchema = t.Object({
  disableWebPagePreview: t.Optional(
    t.Boolean({
      description:
        'Disables preview of web links in the sent messages when "true". Defaults to "false" .',
    }),
  ),
  messageTemplate: t.String({ description: 'The message template as a flux interpolated string.' }),
  parseMode: t.Optional(
    t.UnionEnum(['MarkdownV2', 'HTML', 'Markdown'], {
      description:
        'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options . Defaults to "MarkdownV2" .',
      default: undefined,
    }),
  ),
  type: t.Literal('telegram', {
    description: 'The discriminator between other types of notification rules is "telegram".',
  }),
})

export const TelegramNotificationRuleSchema = t.Intersect([
  NotificationRuleBaseSchema,
  TelegramNotificationRuleBaseSchema,
])

export const NotificationRuleDiscriminatorSchema = t.Union([
  SlackNotificationRuleSchema,
  SMTPNotificationRuleSchema,
  PagerDutyNotificationRuleSchema,
  HTTPNotificationRuleSchema,
  TelegramNotificationRuleSchema,
])

export const NotificationRuleSchema = NotificationRuleDiscriminatorSchema

export const NotificationRuleUpdateSchema = t.Object({
  description: t.Optional(t.String()),
  name: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
})

export const NotificationRulesSchema = t.Object({
  links: t.Optional(LinksSchema),
  notificationRules: t.Optional(t.Array(NotificationRuleSchema)),
})

export const OnboardingRequestSchema = t.Object({
  bucket: t.String(),
  org: t.String(),
  password: t.Optional(t.String()),
  retentionPeriodHrs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
      deprecated: true,
    }),
  ),
  retentionPeriodSeconds: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  token: t.Optional(
    t.String({
      description:
        'Authentication token to set on the initial user. If not specified, the server will generate a token.\n',
    }),
  ),
  username: t.String(),
})

export const OrganizationSchema = t.Object({
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  description: t.Optional(t.String()),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  links: t.ReadonlyOptional(
    t.Object(
      {
        buckets: t.Optional(LinkSchema),
        dashboards: t.Optional(LinkSchema),
        labels: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
        secrets: t.Optional(LinkSchema),
        self: t.Optional(LinkSchema),
        tasks: t.Optional(LinkSchema),
      },
      {
        example: {
          buckets: '/api/v2/buckets?org=myorg',
          dashboards: '/api/v2/dashboards?org=myorg',
          labels: '/api/v2/orgs/1/labels',
          members: '/api/v2/orgs/1/members',
          owners: '/api/v2/orgs/1/owners',
          secrets: '/api/v2/orgs/1/secrets',
          self: '/api/v2/orgs/1',
          tasks: '/api/v2/tasks?org=myorg',
        },
        readOnly: true,
      },
    ),
  ),
  name: t.String(),
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      description: 'If inactive the organization is inactive.',
      default: 'active',
    }),
  ),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const UserResponseSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  links: t.ReadonlyOptional(
    t.Object(
      { self: t.Optional(t.String({ format: 'uri' })) },
      { example: { self: '/api/v2/users/1' }, readOnly: true },
    ),
  ),
  name: t.String(),
  oauthID: t.Optional(t.String()),
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      description: 'If inactive the user is inactive.',
      default: 'active',
    }),
  ),
})

export const OnboardingResponseSchema = t.Object({
  auth: t.Optional(AuthorizationSchema),
  bucket: t.Optional(BucketSchema),
  org: t.Optional(OrganizationSchema),
  user: t.Optional(UserResponseSchema),
})

export const OrganizationsSchema = t.Object({
  links: t.Optional(LinksSchema),
  orgs: t.Optional(t.Array(OrganizationSchema)),
})

export const PasswordResetBodySchema = t.Object({ password: t.String() })

export const PatchRetentionRuleSchema = t.Object(
  {
    everySeconds: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 86400,
        description:
          'Duration in seconds for how long data will be kept in the database. 0 means infinite.',
      }),
    ),
    shardGroupDurationSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Shard duration measured in seconds.',
      }),
    ),
    type: t.Literal('expire', { default: 'expire' }),
  },
  { description: 'Updates to a rule to expire or retain data.' },
)

export const PatchRetentionRulesSchema = t.Array(PatchRetentionRuleSchema, {
  description: 'Updates to rules to expire or retain data. No rules means no updates.',
})

export const PatchBucketRequestSchema = t.Object(
  {
    description: t.Optional(t.String()),
    name: t.Optional(t.String()),
    retentionRules: t.Optional(PatchRetentionRulesSchema),
  },
  { description: 'Updates to an existing bucket resource.' },
)

export const PatchOrganizationRequestSchema = t.Object({
  description: t.Optional(t.String({ description: 'New description to set on the organization' })),
  name: t.Optional(t.String({ description: 'New name to set on the organization' })),
})

export const PostBucketRequestSchema = t.Object({
  description: t.Optional(t.String()),
  name: t.String(),
  orgID: t.String(),
  retentionRules: RetentionRulesSchema,
  rp: t.Optional(t.String()),
  schemaType: t.Optional(SchemaTypeSchema),
})

export const PostCheckSchema = CheckDiscriminatorSchema

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export const PostOrganizationRequestSchema = t.Object({
  description: t.Optional(t.String()),
  name: t.String(),
})

export const QuerySchema = t.Object(
  {
    dialect: t.Optional(DialectSchema),
    extern: t.Optional(FileSchema),
    now: t.Optional(
      t.Date({
        description:
          'Specifies the time that should be reported as "now" in the query. Default is the server\'s now time.',
      }),
    ),
    params: t.Optional(
      t.Object(
        {},
        {
          description:
            'Enumeration of key/value pairs that respresent parameters to be injected into query (can only specify either this field or extern and not both)\n',
        },
      ),
    ),
    query: t.String({ description: 'Query script to execute.' }),
    type: t.Optional(t.Literal('flux', { description: 'The type of query. Must be "flux".' })),
  },
  { description: 'Query influx using the Flux language' },
)

export const QueryVariablePropertiesSchema = t.Object({
  type: t.Optional(t.Literal('query')),
  values: t.Optional(t.Object({ language: t.Optional(t.String()), query: t.Optional(t.String()) })),
})

export const ReadySchema = t.Object({
  started: t.Optional(t.Date({ example: '2019-03-13T10:09:33.891196-04:00' })),
  status: t.Optional(t.Literal('ready')),
  up: t.Optional(t.String({ example: '14m45.911966424s' })),
})

export const ResourceMemberSchema = t.Intersect([
  UserResponseSchema,
  t.Object({ role: t.Optional(t.Literal('member', { default: 'member' })) }),
])

export const ResourceMembersSchema = t.Object({
  links: t.Optional(t.Object({ self: t.Optional(t.String({ format: 'uri' })) })),
  users: t.Optional(t.Array(ResourceMemberSchema)),
})

export const ResourceOwnerSchema = t.Intersect([
  UserResponseSchema,
  t.Object({ role: t.Optional(t.Literal('owner', { default: 'owner' })) }),
])

export const ResourceOwnersSchema = t.Object({
  links: t.Optional(t.Object({ self: t.Optional(t.String({ format: 'uri' })) })),
  users: t.Optional(t.Array(ResourceOwnerSchema)),
})

export const RoutesSchema = t.Object({
  authorizations: t.Optional(t.String({ format: 'uri' })),
  buckets: t.Optional(t.String({ format: 'uri' })),
  dashboards: t.Optional(t.String({ format: 'uri' })),
  external: t.Optional(t.Object({ statusFeed: t.Optional(t.String({ format: 'uri' })) })),
  flags: t.Optional(t.String({ format: 'uri' })),
  me: t.Optional(t.String({ format: 'uri' })),
  orgs: t.Optional(t.String({ format: 'uri' })),
  query: t.Optional(
    t.Object({
      analyze: t.Optional(t.String({ format: 'uri' })),
      ast: t.Optional(t.String({ format: 'uri' })),
      self: t.Optional(t.String({ format: 'uri' })),
      suggestions: t.Optional(t.String({ format: 'uri' })),
    }),
  ),
  setup: t.Optional(t.String({ format: 'uri' })),
  signin: t.Optional(t.String({ format: 'uri' })),
  signout: t.Optional(t.String({ format: 'uri' })),
  sources: t.Optional(t.String({ format: 'uri' })),
  system: t.Optional(
    t.Object({
      debug: t.Optional(t.String({ format: 'uri' })),
      health: t.Optional(t.String({ format: 'uri' })),
      metrics: t.Optional(t.String({ format: 'uri' })),
    }),
  ),
  tasks: t.Optional(t.String({ format: 'uri' })),
  telegrafs: t.Optional(t.String({ format: 'uri' })),
  users: t.Optional(t.String({ format: 'uri' })),
  variables: t.Optional(t.String({ format: 'uri' })),
  write: t.Optional(t.String({ format: 'uri' })),
})

export const RunSchema = t.Object({
  finishedAt: t.ReadonlyOptional(
    t.Date({ description: 'Time run finished executing, RFC3339Nano.', readOnly: true }),
  ),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  links: t.ReadonlyOptional(
    t.Object(
      {
        retry: t.Optional(t.String({ format: 'uri' })),
        self: t.Optional(t.String({ format: 'uri' })),
        task: t.Optional(t.String({ format: 'uri' })),
      },
      {
        example: {
          retry: '/api/v2/tasks/1/runs/1/retry',
          self: '/api/v2/tasks/1/runs/1',
          task: '/api/v2/tasks/1',
        },
        readOnly: true,
      },
    ),
  ),
  log: t.ReadonlyOptional(
    t.Array(LogEventSchema, {
      description: 'An array of logs associated with the run.',
      readOnly: true,
    }),
  ),
  requestedAt: t.ReadonlyOptional(
    t.Date({ description: 'Time run was manually requested, RFC3339Nano.', readOnly: true }),
  ),
  scheduledFor: t.Optional(t.Date({ description: 'Time used for run\'s "now" option, RFC3339.' })),
  startedAt: t.ReadonlyOptional(
    t.Date({ description: 'Time run started executing, RFC3339Nano.', readOnly: true }),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(['scheduled', 'started', 'failed', 'success', 'canceled'], {
      readOnly: true,
      default: undefined,
    }),
  ),
  taskID: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const RunManuallySchema = t.Object({
  scheduledFor: t.Optional(
    t.Union([
      t.Date({
        description:
          'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
      }),
      t.Null(),
    ]),
  ),
})

export const RunsSchema = t.Object({
  links: t.Optional(LinksSchema),
  runs: t.Optional(t.Array(RunSchema)),
})

export const ScraperTargetRequestSchema = t.Object({
  allowInsecure: t.Optional(
    t.Boolean({ description: 'Skip TLS verification on endpoint.', default: false }),
  ),
  bucketID: t.Optional(t.String({ description: 'The ID of the bucket to write to.' })),
  name: t.Optional(t.String({ description: 'The name of the scraper target.' })),
  orgID: t.Optional(t.String({ description: 'The organization ID.' })),
  type: t.Optional(
    t.Literal('prometheus', { description: 'The type of the metrics to be parsed.' }),
  ),
  url: t.Optional(
    t.String({
      example: 'http://localhost:9090/metrics',
      description: 'The URL of the metrics endpoint.',
    }),
  ),
})

export const ScraperTargetResponseSchema = t.Intersect([
  ScraperTargetRequestSchema,
  t.Object({
    bucket: t.Optional(t.String({ description: 'The bucket name.' })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    links: t.ReadonlyOptional(
      t.Object(
        {
          bucket: t.Optional(LinkSchema),
          members: t.Optional(LinkSchema),
          organization: t.Optional(LinkSchema),
          owners: t.Optional(LinkSchema),
          self: t.Optional(LinkSchema),
        },
        {
          example: {
            bucket: '/api/v2/buckets/1',
            members: '/api/v2/scrapers/1/members',
            organization: '/api/v2/orgs/1',
            owners: '/api/v2/scrapers/1/owners',
            self: '/api/v2/scrapers/1',
          },
          readOnly: true,
        },
      ),
    ),
    org: t.Optional(t.String({ description: 'The name of the organization.' })),
  }),
])

export const ScraperTargetResponsesSchema = t.Object({
  configurations: t.Optional(t.Array(ScraperTargetResponseSchema)),
})

export const SecretKeysSchema = t.Object({ secrets: t.Optional(t.Array(t.String())) })

export const SecretKeysResponseSchema = t.Intersect([
  SecretKeysSchema,
  t.Object({
    links: t.ReadonlyOptional(
      t.Object({ org: t.Optional(t.String()), self: t.Optional(t.String()) }, { readOnly: true }),
    ),
  }),
])

export const SecretsSchema = t.Record(t.String(), t.String(), { example: { apikey: 'abc123xyz' } })

export const SourceSchema = t.Object({
  default: t.Optional(t.Boolean()),
  defaultRP: t.Optional(t.String()),
  id: t.Optional(t.String()),
  insecureSkipVerify: t.Optional(t.Boolean()),
  languages: t.ReadonlyOptional(
    t.Array(t.UnionEnum(['flux', 'influxql'], { default: undefined }), { readOnly: true }),
  ),
  links: t.Optional(
    t.Object({
      buckets: t.Optional(t.String()),
      health: t.Optional(t.String()),
      query: t.Optional(t.String()),
      self: t.Optional(t.String()),
    }),
  ),
  metaUrl: t.Optional(t.String({ format: 'uri' })),
  name: t.Optional(t.String()),
  orgID: t.Optional(t.String()),
  password: t.Optional(t.String()),
  sharedSecret: t.Optional(t.String()),
  telegraf: t.Optional(t.String()),
  token: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['v1', 'v2', 'self'], { default: undefined })),
  url: t.Optional(t.String({ format: 'uri' })),
  username: t.Optional(t.String()),
})

export const SourcesSchema = t.Object({
  links: t.Optional(t.Object({ self: t.Optional(t.String({ format: 'uri' })) })),
  sources: t.Optional(t.Array(SourceSchema)),
})

export const TemplateKindSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StackSchema = t.Object({
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  events: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(t.String()),
        eventType: t.Optional(t.String()),
        name: t.Optional(t.String()),
        resources: t.Optional(
          t.Array(
            t.Object({
              apiVersion: t.Optional(t.String()),
              associations: t.Optional(
                t.Array(
                  t.Object({
                    kind: t.Optional(TemplateKindSchema),
                    metaName: t.Optional(t.String()),
                  }),
                ),
              ),
              kind: t.Optional(TemplateKindSchema),
              links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
              resourceID: t.Optional(t.String()),
              templateMetaName: t.Optional(t.String()),
            }),
          ),
        ),
        sources: t.Optional(t.Array(t.String())),
        updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
        urls: t.Optional(t.Array(t.String())),
      }),
    ),
  ),
  id: t.Optional(t.String()),
  orgID: t.Optional(t.String()),
})

export const TaskSchema = t.Object({
  authorizationID: t.Optional(
    t.String({
      description:
        'The ID of the authorization used when this task communicates with the query engine.',
    }),
  ),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  cron: t.Optional(
    t.String({
      description: "A task repetition schedule in the form '* * * * * *'; parsed from Flux.",
    }),
  ),
  description: t.Optional(t.String({ description: 'An optional description of the task.' })),
  every: t.Optional(
    t.String({ description: 'A simple task repetition schedule; parsed from Flux.' }),
  ),
  flux: t.String({ description: 'The Flux script to run for this task.' }),
  id: t.Readonly(t.String({ readOnly: true })),
  labels: t.Optional(LabelsSchema),
  lastRunError: t.ReadonlyOptional(t.String({ readOnly: true })),
  lastRunStatus: t.ReadonlyOptional(
    t.UnionEnum(['failed', 'success', 'canceled'], { readOnly: true, default: undefined }),
  ),
  latestCompleted: t.ReadonlyOptional(
    t.Date({
      description: 'Timestamp of latest scheduled, completed run, RFC3339.',
      readOnly: true,
    }),
  ),
  links: t.ReadonlyOptional(
    t.Object(
      {
        labels: t.Optional(LinkSchema),
        logs: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
        runs: t.Optional(LinkSchema),
        self: t.Optional(LinkSchema),
      },
      {
        example: {
          labels: '/api/v2/tasks/1/labels',
          logs: '/api/v2/tasks/1/logs',
          members: '/api/v2/tasks/1/members',
          owners: '/api/v2/tasks/1/owners',
          runs: '/api/v2/tasks/1/runs',
          self: '/api/v2/tasks/1',
        },
        readOnly: true,
      },
    ),
  ),
  name: t.String({ description: 'The name of the task.' }),
  offset: t.Optional(
    t.String({
      description:
        'Duration to delay after the schedule, before executing the task; parsed from flux, if set to zero it will remove this option and use 0 as the default.',
    }),
  ),
  org: t.Optional(t.String({ description: 'The name of the organization that owns this Task.' })),
  orgID: t.String({ description: 'The ID of the organization that owns this Task.' }),
  status: t.Optional(TaskStatusTypeSchema),
  type: t.Optional(
    t.String({
      description: 'The type of task, this can be used for filtering tasks on list actions.',
    }),
  ),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const TaskCreateRequestSchema = t.Object({
  description: t.Optional(t.String({ description: 'An optional description of the task.' })),
  flux: t.String({ description: 'The Flux script to run for this task.' }),
  org: t.Optional(t.String({ description: 'The name of the organization that owns this Task.' })),
  orgID: t.Optional(t.String({ description: 'The ID of the organization that owns this Task.' })),
  status: t.Optional(TaskStatusTypeSchema),
})

export const TaskUpdateRequestSchema = t.Object({
  cron: t.Optional(t.String({ description: "Override the 'cron' option in the flux script." })),
  description: t.Optional(t.String({ description: 'An optional description of the task.' })),
  every: t.Optional(t.String({ description: "Override the 'every' option in the flux script." })),
  flux: t.Optional(t.String({ description: 'The Flux script to run for this task.' })),
  name: t.Optional(t.String({ description: "Override the 'name' option in the flux script." })),
  offset: t.Optional(t.String({ description: "Override the 'offset' option in the flux script." })),
  status: t.Optional(TaskStatusTypeSchema),
})

export const TasksSchema = t.Object({
  links: t.ReadonlyOptional(LinksSchema),
  tasks: t.Optional(t.Array(TaskSchema)),
})

export const TelegrafRequestSchema = t.Object({
  config: t.Optional(t.String()),
  description: t.Optional(t.String()),
  metadata: t.Optional(t.Object({ buckets: t.Optional(t.Array(t.String())) })),
  name: t.Optional(t.String()),
  orgID: t.Optional(t.String()),
})

export const TelegrafSchema = t.Intersect([
  TelegrafRequestSchema,
  t.Object({
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    labels: t.ReadonlyOptional(LabelsSchema),
    links: t.ReadonlyOptional(
      t.Object(
        {
          labels: t.Optional(LinkSchema),
          members: t.Optional(LinkSchema),
          owners: t.Optional(LinkSchema),
          self: t.Optional(LinkSchema),
        },
        {
          example: {
            lables: '/api/v2/telegrafs/1/labels',
            members: '/api/v2/telegrafs/1/members',
            owners: '/api/v2/telegrafs/1/owners',
            self: '/api/v2/telegrafs/1',
          },
          readOnly: true,
        },
      ),
    ),
  }),
])

export const TelegrafPluginSchema = t.Object({
  config: t.Optional(t.String()),
  description: t.Optional(t.String()),
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const TelegrafPluginsSchema = t.Object({
  os: t.Optional(t.String()),
  plugins: t.Optional(t.Array(TelegrafPluginSchema)),
  version: t.Optional(t.String()),
})

export const TelegrafsSchema = t.Object({ configurations: t.Optional(t.Array(TelegrafSchema)) })

export const TemplateSchema = t.Array(
  t.Object({
    apiVersion: t.Optional(t.String()),
    kind: t.Optional(TemplateKindSchema),
    meta: t.Optional(t.Object({ name: t.Optional(t.String()) })),
    spec: t.Optional(t.Object({})),
  }),
)

export const TemplateApplySchema = t.Object({
  actions: t.Optional(
    t.Array(
      t.Union([
        t.Object({
          action: t.Optional(t.Literal('skipKind')),
          properties: t.Optional(t.Object({ kind: TemplateKindSchema })),
        }),
        t.Object({
          action: t.Optional(t.Literal('skipResource')),
          properties: t.Optional(
            t.Object({ kind: TemplateKindSchema, resourceTemplateName: t.String() }),
          ),
        }),
      ]),
    ),
  ),
  dryRun: t.Optional(t.Boolean()),
  envRefs: t.Optional(
    t.Record(
      t.String(),
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Boolean()]),
    ),
  ),
  orgID: t.Optional(t.String()),
  remotes: t.Optional(t.Array(t.Object({ contentType: t.Optional(t.String()), url: t.String() }))),
  secrets: t.Optional(t.Record(t.String(), t.String())),
  stackID: t.Optional(t.String()),
  template: t.Optional(
    t.Object({
      contentType: t.Optional(t.String()),
      contents: t.Optional(TemplateSchema),
      sources: t.Optional(t.Array(t.String())),
    }),
  ),
  templates: t.Optional(
    t.Array(
      t.Object({
        contentType: t.Optional(t.String()),
        contents: t.Optional(TemplateSchema),
        sources: t.Optional(t.Array(t.String())),
      }),
    ),
  ),
})

export const TemplateChartSchema = t.Object({
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  properties: t.Optional(ViewPropertiesSchema),
  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  xPos: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yPos: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TemplateEnvReferencesSchema = t.Array(
  t.Object({
    defaultValue: t.Optional(
      t.Union([
        t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Boolean()], {
          description:
            'Default value that will be provided for the reference when no value is provided',
        }),
        t.Null(),
      ]),
    ),
    envRefKey: t.String({
      description:
        'Key identified as environment reference and is the key identified in the template',
    }),
    resourceField: t.String({ description: 'Field the environment reference corresponds too' }),
    value: t.Optional(
      t.Union([
        t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Boolean()], {
          description: 'Value provided to fulfill reference',
        }),
        t.Null(),
      ]),
    ),
  }),
)

export const TemplateExportByIDSchema = t.Object({
  orgIDs: t.Optional(
    t.Array(
      t.Object({
        orgID: t.Optional(t.String()),
        resourceFilters: t.Optional(
          t.Object({
            byLabel: t.Optional(t.Array(t.String())),
            byResourceKind: t.Optional(t.Array(TemplateKindSchema)),
          }),
        ),
      }),
    ),
  ),
  resources: t.Optional(
    t.Object({
      id: t.String(),
      kind: TemplateKindSchema,
      name: t.Optional(
        t.String({
          description:
            'if defined with id, name is used for resource exported by id. if defined independently, resources strictly matching name are exported',
        }),
      ),
    }),
  ),
  stackID: t.Optional(t.String()),
})

export const TemplateExportByNameSchema = t.Object({
  orgIDs: t.Optional(
    t.Array(
      t.Object({
        orgID: t.Optional(t.String()),
        resourceFilters: t.Optional(
          t.Object({
            byLabel: t.Optional(t.Array(t.String())),
            byResourceKind: t.Optional(t.Array(TemplateKindSchema)),
          }),
        ),
      }),
    ),
  ),
  resources: t.Optional(t.Object({ kind: TemplateKindSchema, name: t.String() })),
  stackID: t.Optional(t.String()),
})

export const VariablePropertiesSchema = t.Union([
  QueryVariablePropertiesSchema,
  ConstantVariablePropertiesSchema,
  MapVariablePropertiesSchema,
])

export const TemplateSummaryLabelSchema = t.Object({
  envReferences: t.Optional(TemplateEnvReferencesSchema),
  id: t.Optional(t.String()),
  kind: t.Optional(TemplateKindSchema),
  name: t.Optional(t.String()),
  orgID: t.Optional(t.String()),
  properties: t.Optional(
    t.Object({ color: t.Optional(t.String()), description: t.Optional(t.String()) }),
  ),
  templateMetaName: t.Optional(t.String()),
})

export const TemplateSummarySchema = t.Object({
  diff: t.Optional(
    t.Object({
      buckets: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            new: t.Optional(
              t.Object({
                description: t.Optional(t.String()),
                name: t.Optional(t.String()),
                retentionRules: t.Optional(RetentionRulesSchema),
              }),
            ),
            old: t.Optional(
              t.Object({
                description: t.Optional(t.String()),
                name: t.Optional(t.String()),
                retentionRules: t.Optional(RetentionRulesSchema),
              }),
            ),
            stateStatus: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      checks: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            new: t.Optional(CheckDiscriminatorSchema),
            old: t.Optional(CheckDiscriminatorSchema),
            stateStatus: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      dashboards: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            new: t.Optional(
              t.Object({
                charts: t.Optional(t.Array(TemplateChartSchema)),
                description: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            old: t.Optional(
              t.Object({
                charts: t.Optional(t.Array(TemplateChartSchema)),
                description: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            stateStatus: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      labelMappings: t.Optional(
        t.Array(
          t.Object({
            labelID: t.Optional(t.String()),
            labelName: t.Optional(t.String()),
            labelTemplateMetaName: t.Optional(t.String()),
            resourceID: t.Optional(t.String()),
            resourceName: t.Optional(t.String()),
            resourceTemplateMetaName: t.Optional(t.String()),
            resourceType: t.Optional(t.String()),
            status: t.Optional(t.String()),
          }),
        ),
      ),
      labels: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            new: t.Optional(
              t.Object({
                color: t.Optional(t.String()),
                description: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            old: t.Optional(
              t.Object({
                color: t.Optional(t.String()),
                description: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            stateStatus: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      notificationEndpoints: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            new: t.Optional(NotificationEndpointDiscriminatorSchema),
            old: t.Optional(NotificationEndpointDiscriminatorSchema),
            stateStatus: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      notificationRules: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            new: t.Optional(
              t.Object({
                description: t.Optional(t.String()),
                endpointID: t.Optional(t.String()),
                endpointName: t.Optional(t.String()),
                endpointType: t.Optional(t.String()),
                every: t.Optional(t.String()),
                messageTemplate: t.Optional(t.String()),
                name: t.Optional(t.String()),
                offset: t.Optional(t.String()),
                status: t.Optional(t.String()),
                statusRules: t.Optional(
                  t.Array(
                    t.Object({
                      currentLevel: t.Optional(t.String()),
                      previousLevel: t.Optional(t.String()),
                    }),
                  ),
                ),
                tagRules: t.Optional(
                  t.Array(
                    t.Object({
                      key: t.Optional(t.String()),
                      operator: t.Optional(t.String()),
                      value: t.Optional(t.String()),
                    }),
                  ),
                ),
              }),
            ),
            old: t.Optional(
              t.Object({
                description: t.Optional(t.String()),
                endpointID: t.Optional(t.String()),
                endpointName: t.Optional(t.String()),
                endpointType: t.Optional(t.String()),
                every: t.Optional(t.String()),
                messageTemplate: t.Optional(t.String()),
                name: t.Optional(t.String()),
                offset: t.Optional(t.String()),
                status: t.Optional(t.String()),
                statusRules: t.Optional(
                  t.Array(
                    t.Object({
                      currentLevel: t.Optional(t.String()),
                      previousLevel: t.Optional(t.String()),
                    }),
                  ),
                ),
                tagRules: t.Optional(
                  t.Array(
                    t.Object({
                      key: t.Optional(t.String()),
                      operator: t.Optional(t.String()),
                      value: t.Optional(t.String()),
                    }),
                  ),
                ),
              }),
            ),
            stateStatus: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      tasks: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            new: t.Optional(
              t.Object({
                cron: t.Optional(t.String()),
                description: t.Optional(t.String()),
                every: t.Optional(t.String()),
                name: t.Optional(t.String()),
                offset: t.Optional(t.String()),
                query: t.Optional(t.String()),
                status: t.Optional(t.String()),
              }),
            ),
            old: t.Optional(
              t.Object({
                cron: t.Optional(t.String()),
                description: t.Optional(t.String()),
                every: t.Optional(t.String()),
                name: t.Optional(t.String()),
                offset: t.Optional(t.String()),
                query: t.Optional(t.String()),
                status: t.Optional(t.String()),
              }),
            ),
            stateStatus: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      telegrafConfigs: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            new: t.Optional(TelegrafRequestSchema),
            old: t.Optional(TelegrafRequestSchema),
            stateStatus: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      variables: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            new: t.Optional(
              t.Object({
                args: t.Optional(VariablePropertiesSchema),
                description: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            old: t.Optional(
              t.Object({
                args: t.Optional(VariablePropertiesSchema),
                description: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            stateStatus: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
  errors: t.Optional(
    t.Array(
      t.Object({
        fields: t.Optional(t.Array(t.String())),
        indexes: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
        kind: t.Optional(TemplateKindSchema),
        reason: t.Optional(t.String()),
      }),
    ),
  ),
  sources: t.Optional(t.Array(t.String())),
  stackID: t.Optional(t.String()),
  summary: t.Optional(
    t.Object({
      buckets: t.Optional(
        t.Array(
          t.Object({
            description: t.Optional(t.String()),
            envReferences: t.Optional(TemplateEnvReferencesSchema),
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
            name: t.Optional(t.String()),
            orgID: t.Optional(t.String()),
            retentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      checks: t.Optional(
        t.Array(
          t.Intersect([
            CheckDiscriminatorSchema,
            t.Object({
              envReferences: t.Optional(TemplateEnvReferencesSchema),
              kind: t.Optional(TemplateKindSchema),
              labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
              templateMetaName: t.Optional(t.String()),
            }),
          ]),
        ),
      ),
      dashboards: t.Optional(
        t.Array(
          t.Object({
            charts: t.Optional(t.Array(TemplateChartSchema)),
            description: t.Optional(t.String()),
            envReferences: t.Optional(TemplateEnvReferencesSchema),
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
            name: t.Optional(t.String()),
            orgID: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      labelMappings: t.Optional(
        t.Array(
          t.Object({
            labelID: t.Optional(t.String()),
            labelName: t.Optional(t.String()),
            labelTemplateMetaName: t.Optional(t.String()),
            resourceID: t.Optional(t.String()),
            resourceName: t.Optional(t.String()),
            resourceTemplateMetaName: t.Optional(t.String()),
            resourceType: t.Optional(t.String()),
            status: t.Optional(t.String()),
          }),
        ),
      ),
      labels: t.Optional(t.Array(TemplateSummaryLabelSchema)),
      missingEnvRefs: t.Optional(t.Array(t.String())),
      missingSecrets: t.Optional(t.Array(t.String())),
      notificationEndpoints: t.Optional(
        t.Array(
          t.Intersect([
            NotificationEndpointDiscriminatorSchema,
            t.Object({
              envReferences: t.Optional(TemplateEnvReferencesSchema),
              kind: t.Optional(TemplateKindSchema),
              labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
              templateMetaName: t.Optional(t.String()),
            }),
          ]),
        ),
      ),
      notificationRules: t.Optional(
        t.Array(
          t.Object({
            description: t.Optional(t.String()),
            endpointID: t.Optional(t.String()),
            endpointTemplateMetaName: t.Optional(t.String()),
            endpointType: t.Optional(t.String()),
            envReferences: t.Optional(TemplateEnvReferencesSchema),
            every: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
            messageTemplate: t.Optional(t.String()),
            name: t.Optional(t.String()),
            offset: t.Optional(t.String()),
            status: t.Optional(t.String()),
            statusRules: t.Optional(
              t.Array(
                t.Object({
                  currentLevel: t.Optional(t.String()),
                  previousLevel: t.Optional(t.String()),
                }),
              ),
            ),
            tagRules: t.Optional(
              t.Array(
                t.Object({
                  key: t.Optional(t.String()),
                  operator: t.Optional(t.String()),
                  value: t.Optional(t.String()),
                }),
              ),
            ),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      tasks: t.Optional(
        t.Array(
          t.Object({
            cron: t.Optional(t.String()),
            description: t.Optional(t.String()),
            envReferences: t.Optional(TemplateEnvReferencesSchema),
            every: t.Optional(t.String()),
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            name: t.Optional(t.String()),
            offset: t.Optional(t.String()),
            query: t.Optional(t.String()),
            status: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      telegrafConfigs: t.Optional(
        t.Array(
          t.Intersect([
            TelegrafRequestSchema,
            t.Object({
              envReferences: t.Optional(TemplateEnvReferencesSchema),
              kind: t.Optional(TemplateKindSchema),
              labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
              templateMetaName: t.Optional(t.String()),
            }),
          ]),
        ),
      ),
      variables: t.Optional(
        t.Array(
          t.Object({
            arguments: t.Optional(VariablePropertiesSchema),
            description: t.Optional(t.String()),
            envReferences: t.Optional(TemplateEnvReferencesSchema),
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
            name: t.Optional(t.String()),
            orgID: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
})

export const UserSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  name: t.String(),
  oauthID: t.Optional(t.String()),
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      description: 'If inactive the user is inactive.',
      default: 'active',
    }),
  ),
})

export const UsersSchema = t.Object({
  links: t.Optional(t.Object({ self: t.Optional(t.String({ format: 'uri' })) })),
  users: t.Optional(t.Array(UserResponseSchema)),
})

export const VariableSchema = t.Object({
  arguments: VariablePropertiesSchema,
  createdAt: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  labels: t.Optional(LabelsSchema),
  links: t.ReadonlyOptional(
    t.Object(
      {
        labels: t.Optional(t.String({ format: 'uri' })),
        org: t.Optional(t.String({ format: 'uri' })),
        self: t.Optional(t.String({ format: 'uri' })),
      },
      { readOnly: true },
    ),
  ),
  name: t.String(),
  orgID: t.String(),
  selected: t.Optional(t.Array(t.String())),
  updatedAt: t.Optional(t.Date()),
})

export const VariablesSchema = t.Object(
  { variables: t.Optional(t.Array(VariableSchema)) },
  {
    example: {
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
  },
)

export const ViewSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  links: t.ReadonlyOptional(t.Object({ self: t.Optional(t.String()) }, { readOnly: true })),
  name: t.String(),
  properties: ViewPropertiesSchema,
})

export const ViewsSchema = t.Object({
  links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
  views: t.Optional(t.Array(ViewSchema)),
})

export const WritePrecisionSchema = t.UnionEnum(['ms', 's', 'us', 'ns'], { default: undefined })
