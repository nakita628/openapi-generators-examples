import { t } from 'elysia'

export const LanguageRequestSchema = t.Object(
  { query: t.String({ description: 'The Flux query script to be analyzed.\n' }) },
  { description: 'Flux query to be analyzed.' },
)

export const NodeTypeSchema = t.String({ description: 'Type of AST node' })

export const IdentifierSchema = t.Object(
  { type: t.Optional(NodeTypeSchema), name: t.Optional(t.String()) },
  { description: 'A valid Flux identifier' },
)

export const PackageClauseSchema = t.Object(
  { type: t.Optional(NodeTypeSchema), name: t.Optional(IdentifierSchema) },
  { description: 'Defines a package identifier' },
)

export const StringLiteralSchema = t.Object(
  { type: t.Optional(NodeTypeSchema), value: t.Optional(t.String()) },
  { description: 'Expressions begin and end with double quote marks' },
)

export const ImportDeclarationSchema = t.Object(
  {
    type: t.Optional(NodeTypeSchema),
    as: t.Optional(IdentifierSchema),
    path: t.Optional(StringLiteralSchema),
  },
  { description: 'Declares a package import' },
)

export const BadStatementSchema = t.Object(
  {
    type: t.Optional(NodeTypeSchema),
    text: t.Optional(t.String({ description: 'Raw source text' })),
  },
  {
    description: 'A placeholder for statements for which no correct statement nodes can be created',
  },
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
      'Represents an instant in time with nanosecond precision in [RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339nano-timestamp).',
  },
)

export const DurationSchema = t.Object(
  {
    type: t.Optional(NodeTypeSchema),
    magnitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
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
  { type: t.Optional(NodeTypeSchema), id: t.Optional(IdentifierSchema) },
  { description: 'Declares a builtin identifier and its type' },
)

const TestStatementModule = t.Module({
  TestStatement: t.Object(
    { type: t.Optional(NodeTypeSchema), assignment: t.Optional(t.Ref('VariableAssignment')) },
    { description: 'Declares a Flux test case' },
  ),
  OptionStatement: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      assignment: t.Optional(t.Union([t.Ref('VariableAssignment'), t.Ref('MemberAssignment')])),
    },
    { description: 'A single variable declaration' },
  ),
  ReturnStatement: t.Object(
    { type: t.Optional(NodeTypeSchema), argument: t.Optional(t.Ref('Expression')) },
    { description: 'Defines an expression to return' },
  ),
  ExpressionStatement: t.Object(
    { type: t.Optional(NodeTypeSchema), expression: t.Optional(t.Ref('Expression')) },
    {
      description:
        "May consist of an expression that doesn't return a value and is executed solely for its side-effects",
    },
  ),
  MemberAssignment: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      member: t.Optional(t.Ref('MemberExpression')),
      init: t.Optional(t.Ref('Expression')),
    },
    { description: 'Object property assignment' },
  ),
  UnaryExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      operator: t.Optional(t.String()),
      argument: t.Optional(t.Ref('Expression')),
    },
    { description: 'Uses operators to act on a single operand in an expression' },
  ),
  PipeExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      argument: t.Optional(t.Ref('Expression')),
      call: t.Optional(t.Ref('CallExpression')),
    },
    { description: 'Call expression with pipe argument' },
  ),
  ParenExpression: t.Object(
    { type: t.Optional(NodeTypeSchema), expression: t.Optional(t.Ref('Expression')) },
    { description: 'Represents an expression wrapped in parenthesis' },
  ),
  ObjectExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      properties: t.Optional(t.Array(t.Ref('Property'), { description: 'Object properties' })),
    },
    { description: 'Allows the declaration of an anonymous object within a declaration' },
  ),
  IndexExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      array: t.Optional(t.Ref('Expression')),
      index: t.Optional(t.Ref('Expression')),
    },
    { description: 'Represents indexing into an array' },
  ),
  MemberExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      object: t.Optional(t.Ref('Expression')),
      property: t.Optional(PropertyKeySchema),
    },
    { description: 'Represents accessing a property of an object' },
  ),
  LogicalExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      operator: t.Optional(t.String()),
      left: t.Optional(t.Ref('Expression')),
      right: t.Optional(t.Ref('Expression')),
    },
    {
      description:
        'Represents the rule conditions that collectively evaluate to either true or false',
    },
  ),
  ConditionalExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      test: t.Optional(t.Ref('Expression')),
      alternate: t.Optional(t.Ref('Expression')),
      consequent: t.Optional(t.Ref('Expression')),
    },
    {
      description:
        'Selects one of two expressions, `Alternate` or `Consequent`, depending on a third boolean expression, `Test`',
    },
  ),
  CallExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      callee: t.Optional(t.Ref('Expression')),
      arguments: t.Optional(t.Array(t.Ref('Expression'), { description: 'Function arguments' })),
    },
    { description: 'Represents a function call' },
  ),
  BinaryExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      operator: t.Optional(t.String()),
      left: t.Optional(t.Ref('Expression')),
      right: t.Optional(t.Ref('Expression')),
    },
    { description: 'uses binary operators to act on two operands in an expression' },
  ),
  Block: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      body: t.Optional(t.Array(t.Ref('Statement'), { description: 'Block body' })),
    },
    { description: 'A set of statements' },
  ),
  Node: t.Union([t.Ref('Expression'), t.Ref('Block')]),
  Property: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      key: t.Optional(PropertyKeySchema),
      value: t.Optional(t.Ref('Expression')),
    },
    { description: 'The value associated with a key' },
  ),
  FunctionExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      params: t.Optional(t.Array(t.Ref('Property'), { description: 'Function parameters' })),
      body: t.Optional(t.Ref('Node')),
    },
    { description: 'Function expression' },
  ),
  DictItem: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      key: t.Optional(t.Ref('Expression')),
      val: t.Optional(t.Ref('Expression')),
    },
    { description: 'A key-value pair in a dictionary.' },
  ),
  DictExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      elements: t.Optional(
        t.Array(t.Ref('DictItem'), { description: 'Elements of the dictionary' }),
      ),
    },
    { description: 'Used to create and directly specify the elements of a dictionary' },
  ),
  ArrayExpression: t.Object(
    {
      type: t.Optional(NodeTypeSchema),
      elements: t.Optional(t.Array(t.Ref('Expression'), { description: 'Elements of the array' })),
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
      type: t.Optional(NodeTypeSchema),
      id: t.Optional(IdentifierSchema),
      init: t.Optional(t.Ref('Expression')),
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

export const BlockSchema = TestStatementModule.Import('Block')

export const NodeSchema = TestStatementModule.Import('Node')

export const PropertySchema = TestStatementModule.Import('Property')

export const FunctionExpressionSchema = TestStatementModule.Import('FunctionExpression')

export const DictItemSchema = TestStatementModule.Import('DictItem')

export const DictExpressionSchema = TestStatementModule.Import('DictExpression')

export const ArrayExpressionSchema = TestStatementModule.Import('ArrayExpression')

export const ExpressionSchema = TestStatementModule.Import('Expression')

export const VariableAssignmentSchema = TestStatementModule.Import('VariableAssignment')

export const StatementSchema = TestStatementModule.Import('Statement')

export const FileSchema = t.Object(
  {
    type: t.Optional(NodeTypeSchema),
    name: t.Optional(t.String({ description: 'The name of the file.' })),
    package: t.Optional(PackageClauseSchema),
    imports: t.Optional(
      t.Array(ImportDeclarationSchema, { description: 'A list of package imports' }),
    ),
    body: t.Optional(t.Array(StatementSchema, { description: 'List of Flux statements' })),
  },
  { description: 'Represents a source from a single file' },
)

export const DialectSchema = t.Object(
  {
    header: t.Optional(
      t.Boolean({ description: 'If true, the results contain a header row.', default: true }),
    ),
    delimiter: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1,
        description: 'The separator used between cells. Default is a comma (`,`).',
        default: ',',
      }),
    ),
    annotations: t.Optional(
      t.Array(t.UnionEnum(['group', 'datatype', 'default'], { default: undefined }), {
        uniqueItems: true,
        description:
          'Annotation rows to include in the results.\nAn _annotation_ is metadata associated with an object (column) in the data model.\n\n#### Related guides\n\n- See [Annotated CSV annotations](https://docs.influxdata.com/influxdb/cloud/reference/syntax/annotated-csv/#annotations) for examples and more information.\n\nFor more information about **annotations** in tabular data,\nsee [W3 metadata vocabulary for tabular data](https://www.w3.org/TR/2015/REC-tabular-data-model-20151217/#columns).\n',
      }),
    ),
    commentPrefix: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1,
        description: 'The character prefixed to comment strings. Default is a number sign (`#`).',
        default: '#',
      }),
    ),
    dateTimeFormat: t.Optional(
      t.UnionEnum(['RFC3339', 'RFC3339Nano'], {
        description:
          'The format for timestamps in results.\nDefault is [`RFC3339` date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp).\nTo include nanoseconds in timestamps, use `RFC3339Nano`.\n\n#### Example formatted date/time values\n\n| Format      | Value                       |\n|:------------|:----------------------------|\n| `RFC3339`    | `"2006-01-02T15:04:05Z07:00"` |\n| `RFC3339Nano` | `"2006-01-02T15:04:05.999999999Z07:00"` |\n',
        default: 'RFC3339',
      }),
    ),
  },
  {
    description:
      'Options for tabular data output.\nDefault output is [annotated CSV](https://docs.influxdata.com/influxdb/cloud/reference/syntax/annotated-csv/#csv-response-format) with headers.\n\nFor more information about tabular data **dialect**,\nsee [W3 metadata vocabulary for tabular data](https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions).\n',
  },
)

export const QuerySchema = t.Object(
  {
    extern: t.Optional(FileSchema),
    query: t.String({ description: 'The query script to execute.' }),
    type: t.Optional(t.Literal('flux', { description: 'The type of query. Must be "flux".' })),
    params: t.Optional(
      t.Object(
        {},
        {
          description:
            'Key-value pairs passed as parameters during query execution.\n\nTo use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example:\n\n```json\n  query: "from(bucket: params.mybucket)\\\n              |> range(start: params.rangeStart) |> limit(n:1)"\n```\n\nand pass _`params`_ with the key-value pairs--for example:\n\n```json\n  params: {\n    "mybucket": "environment",\n    "rangeStart": "-30d"\n  }\n```\n\nDuring query execution, InfluxDB passes _`params`_ to your script and substitutes the values.\n\n#### Limitations\n\n- If you use _`params`_, you can\'t use _`extern`_.\n',
        },
      ),
    ),
    dialect: t.Optional(DialectSchema),
    now: t.Optional(
      t.Date({
        description:
          'Specifies the time that should be reported as `now` in the query.\nDefault is the server `now` time.\n',
      }),
    ),
  },
  { description: 'Query InfluxDB with the Flux language' },
)

export const PackageSchema = t.Object(
  {
    type: t.Optional(NodeTypeSchema),
    path: t.Optional(t.String({ description: 'Package import path' })),
    package: t.Optional(t.String({ description: 'Package name' })),
    files: t.Optional(t.Array(FileSchema, { description: 'Package files' })),
  },
  { description: 'Represents a complete package source tree.' },
)

export const DeletePredicateRequestSchema = t.Object(
  {
    start: t.Date({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)).\nThe earliest time to delete from.\n',
    }),
    stop: t.Date({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)).\nThe latest time to delete from.\n',
    }),
    predicate: t.Optional(
      t.String({
        example: 'tag1="value1" and (tag2="value2" and tag3!="value3")',
        description:
          'An expression in [delete predicate syntax](https://docs.influxdata.com/influxdb/cloud/reference/syntax/delete-predicate/).\n',
      }),
    ),
  },
  { description: 'The delete predicate request.' },
)

export const AuthorizationUpdateRequestSchema = t.Object({
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      description:
        'Status of the token. If `inactive`, InfluxDB rejects requests that use the token.',
      default: 'active',
    }),
  ),
  description: t.Optional(t.String({ description: 'A description of the token.' })),
})

export const ResourceSchema = t.Object({
  type: t.UnionEnum(
    [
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
    ],
    {
      description: "A resource type.\nIdentifies the API resource's type (or _kind_).\n",
      default: undefined,
    },
  ),
  id: t.Optional(t.String({ description: 'A resource ID.\nIdentifies a specific resource.\n' })),
  name: t.Optional(
    t.String({
      description:
        'The name of the resource.\n_Note: not all resource types have a `name` property_.\n',
    }),
  ),
  orgID: t.Optional(
    t.String({
      description: 'An organization ID.\nIdentifies the organization that owns the resource.\n',
    }),
  ),
  org: t.Optional(
    t.String({ description: 'An organization name.\nThe organization that owns the resource.\n' }),
  ),
})

export const PermissionSchema = t.Object({
  action: t.UnionEnum(['read', 'write'], { default: undefined }),
  resource: ResourceSchema,
})

export const LinkSchema = t.String({
  format: 'uri',
  description: 'URI of resource.',
  readOnly: true,
})

export const AuthorizationSchema = t.Intersect([
  AuthorizationUpdateRequestSchema,
  t.Object({
    createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
    updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
    orgID: t.Optional(
      t.String({
        description:
          'The organization ID.\nSpecifies the [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization) that the authorization is scoped to.\n',
      }),
    ),
    permissions: t.Optional(
      t.Array(PermissionSchema, {
        minItems: 1,
        description:
          'The list of permissions.\nAn authorization must have at least one permission.\n',
      }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The authorization ID.', readOnly: true })),
    token: t.ReadonlyOptional(
      t.String({
        description:
          'The API token.\nThe token value is unique to the authorization.\n[API tokens](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#token) are\nused to authenticate and authorize InfluxDB API requests and `influx`\nCLI commands--after receiving the request, InfluxDB checks that the\ntoken is valid and that the `permissions` allow the requested action(s).\n',
        readOnly: true,
      }),
    ),
    userID: t.ReadonlyOptional(
      t.String({
        description:
          'The user ID. Specifies the [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) that owns the authorization. If _scoped_, the user that the authorization is scoped to; otherwise, the creator of the authorization.',
        readOnly: true,
      }),
    ),
    user: t.ReadonlyOptional(
      t.String({
        description:
          'The user name.\nSpecifies the [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) that owns the authorization.\nIf the authorization is _scoped_ to a user, the user;\notherwise, the creator of the authorization.\n',
        readOnly: true,
      }),
    ),
    org: t.ReadonlyOptional(
      t.String({
        description:
          'The organization name.\nSpecifies the [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization)\nthat the token is scoped to.\n',
        readOnly: true,
      }),
    ),
    links: t.ReadonlyOptional(
      t.Object(
        { self: t.ReadonlyOptional(LinkSchema), user: t.ReadonlyOptional(LinkSchema) },
        { example: { self: '/api/v2/authorizations/1', user: '/api/v2/users/12' }, readOnly: true },
      ),
    ),
  }),
])

export const LinksSchema = t.Object(
  { next: t.Optional(LinkSchema), self: LinkSchema, prev: t.Optional(LinkSchema) },
  { description: 'URI pointers for additional paged results.\n' },
)

export const AuthorizationsSchema = t.Object({
  links: t.ReadonlyOptional(LinksSchema),
  authorizations: t.Optional(t.Array(AuthorizationSchema)),
})

export const AuthorizationPostRequestSchema = t.Intersect([
  AuthorizationUpdateRequestSchema,
  t.Object({
    orgID: t.Optional(
      t.String({
        description:
          'An organization ID.\nSpecifies the organization that owns the authorization.\n',
      }),
    ),
    userID: t.Optional(
      t.String({
        description:
          "A user ID.\nSpecifies the user that the authorization is scoped to.\n\nWhen a user authenticates with username and password,\nInfluxDB generates a _user session_ with all the permissions\nspecified by all the user's authorizations.\n",
      }),
    ),
    permissions: t.Optional(
      t.Array(PermissionSchema, {
        minItems: 1,
        description:
          'A list of permissions for an authorization.\nIn the list, provide at least one `permission` object.\n\nIn a `permission`, the `resource.type` property grants access to all\nresources of the specified type.\nTo grant access to only a specific resource, specify the\n`resource.id` property.\n',
      }),
    ),
  }),
])

export const RetentionRuleSchema = t.Object({
  type: t.Optional(t.Literal('expire', { default: 'expire' })),
  everySeconds: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: 86400,
    description:
      'The duration in seconds for how long data will be kept in the database.\nThe default duration is 2592000 (30 days).\n0 represents infinite retention.\n',
    default: 2592000,
  }),
  shardGroupDurationSeconds: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The shard group duration.\nThe duration or interval (in seconds) that each shard group covers.\n\n#### InfluxDB Cloud\n\n- Does not use `shardGroupDurationsSeconds`.\n\n#### InfluxDB OSS\n\n- Default value depends on the\n[bucket retention period](https://docs.influxdata.com/influxdb/cloud/reference/internals/shards/#shard-group-duration).\n',
    }),
  ),
})

export const RetentionRulesSchema = t.Array(RetentionRuleSchema, {
  description:
    "Retention rules to expire or retain data.\nThe InfluxDB `/api/v2` API uses `RetentionRules` to configure the [retention period](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#retention-period).\n\n#### InfluxDB Cloud\n\n- `retentionRules` is required.\n\n#### InfluxDB OSS\n\n- `retentionRules` isn't required.\n",
})

export const SchemaTypeSchema = t.UnionEnum(['implicit', 'explicit'], { default: undefined })

export const PostBucketRequestSchema = t.Object({
  orgID: t.String({
    description: 'The organization ID.\nSpecifies the organization that owns the bucket.\n',
  }),
  name: t.String({ description: 'The bucket name.\n' }),
  description: t.Optional(t.String({ description: 'A description of the bucket.\n' })),
  rp: t.Optional(
    t.String({
      description:
        'The retention policy for the bucket.\nFor InfluxDB 1.x, specifies the duration of time that each data point\nin the retention policy persists.\n\nIf you need compatibility with InfluxDB 1.x, specify a value for the `rp` property;\notherwise, see the `retentionRules` property.\n\n[Retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp)\nis an InfluxDB 1.x concept.\nThe InfluxDB 2.x and Cloud equivalent is\n[retention period](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#retention-period).\nThe InfluxDB `/api/v2` API uses `RetentionRules` to configure the retention period.\n',
      default: '0',
    }),
  ),
  retentionRules: t.Optional(RetentionRulesSchema),
  schemaType: t.Optional(SchemaTypeSchema),
})

export const LabelSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  orgID: t.ReadonlyOptional(t.String({ readOnly: true })),
  name: t.Optional(t.String()),
  properties: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { color: 'ffb3b3', description: 'this is a description' },
      description:
        'Key-value pairs associated with this label.\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
    }),
  ),
})

export const LabelsSchema = t.Array(LabelSchema)

export const BucketSchema = t.Object({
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
          write: '/api/v2/write?org=2&bucket=1',
        },
        readOnly: true,
      },
    ),
  ),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.ReadonlyOptional(t.UnionEnum(['user', 'system'], { default: 'user', readOnly: true })),
  name: t.String(),
  description: t.Optional(t.String()),
  orgID: t.Optional(t.String()),
  rp: t.Optional(t.String()),
  schemaType: t.Optional(SchemaTypeSchema),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  retentionRules: RetentionRulesSchema,
  labels: t.Optional(LabelsSchema),
})

export const BucketsSchema = t.Object({
  links: t.ReadonlyOptional(LinksSchema),
  buckets: t.Optional(t.Array(BucketSchema)),
})

export const PatchRetentionRuleSchema = t.Object({
  type: t.Optional(t.Literal('expire', { default: 'expire' })),
  everySeconds: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: 86400,
    description:
      'The number of seconds to keep data.\nDefault duration is `2592000` (30 days).\n`0` represents infinite retention.\n',
    default: 2592000,
  }),
  shardGroupDurationSeconds: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "The [shard group duration](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#shard).\nThe number of seconds that each shard group covers.\n\n#### InfluxDB Cloud\n\n- Doesn't use `shardGroupDurationsSeconds`.\n\n#### InfluxDB OSS\n\n- Default value depends on the [bucket retention period](https://docs.influxdata.com/influxdb/cloud/reference/internals/shards/#shard-group-duration).\n\n#### Related guides\n\n- InfluxDB [shards and shard groups](https://docs.influxdata.com/influxdb/cloud/reference/internals/shards/)\n",
    }),
  ),
})

export const PatchRetentionRulesSchema = t.Array(PatchRetentionRuleSchema, {
  description: 'Updates to rules to expire or retain data. No rules means no updates.',
})

export const PatchBucketRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the bucket.\n' })),
    description: t.Optional(t.String({ description: 'A description of the bucket.\n' })),
    retentionRules: t.Optional(PatchRetentionRulesSchema),
  },
  { description: 'An object that contains updated bucket properties to apply.\n' },
)

export const LogEventSchema = t.Object({
  time: t.ReadonlyOptional(
    t.Date({
      example: '2006-01-02T15:04:05.999999999Z07:00',
      description:
        'The time ([RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339nano-timestamp)) that the event occurred.',
      readOnly: true,
    }),
  ),
  message: t.ReadonlyOptional(
    t.String({
      example: 'Halt and catch fire',
      description: 'A description of the event that occurred.',
      readOnly: true,
    }),
  ),
  runID: t.ReadonlyOptional(
    t.String({ description: 'The ID of the task run that generated the event.', readOnly: true }),
  ),
})

export const LogsSchema = t.Object({
  events: t.ReadonlyOptional(t.Array(LogEventSchema, { readOnly: true })),
})

export const OrganizationSchema = t.Object({
  links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
        labels: t.Optional(LinkSchema),
        secrets: t.Optional(LinkSchema),
        buckets: t.Optional(LinkSchema),
        tasks: t.Optional(LinkSchema),
        dashboards: t.Optional(LinkSchema),
      },
      {
        example: {
          self: '/api/v2/orgs/1',
          members: '/api/v2/orgs/1/members',
          owners: '/api/v2/orgs/1/owners',
          labels: '/api/v2/orgs/1/labels',
          secrets: '/api/v2/orgs/1/secrets',
          buckets: '/api/v2/buckets?org=myorg',
          tasks: '/api/v2/tasks?org=myorg',
          dashboards: '/api/v2/dashboards?org=myorg',
        },
        readOnly: true,
      },
    ),
  ),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  name: t.String(),
  defaultStorageType: t.Optional(
    t.UnionEnum(['tsm', 'iox'], {
      description: 'Discloses whether the organization uses TSM or IOx.',
      default: undefined,
    }),
  ),
  description: t.Optional(t.String()),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      description: 'If inactive, the organization is inactive.',
      default: 'active',
    }),
  ),
})

export const OrganizationsSchema = t.Object({
  links: t.Optional(LinksSchema),
  orgs: t.Optional(t.Array(OrganizationSchema)),
})

export const PostOrganizationRequestSchema = t.Object({
  name: t.String({ description: 'The name of the organization.\n' }),
  description: t.Optional(t.String({ description: 'The description of the organization.\n' })),
})

export const PatchOrganizationRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the organization.\n' })),
    description: t.Optional(t.String({ description: 'The description of the organization.\n' })),
  },
  { description: 'An object that contains updated organization properties to apply.\n' },
)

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

export const TemplateSchema = t.Array(
  t.Object(
    {
      apiVersion: t.Optional(t.String({ example: 'influxdata.com/v2alpha1' })),
      kind: t.Optional(TemplateKindSchema),
      metadata: t.Optional(
        t.Object(
          { name: t.Optional(t.String()) },
          {
            description:
              'Metadata properties used for the resource when the template is applied.\n',
          },
        ),
      ),
      spec: t.Optional(
        t.Object(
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
)

export const TemplateApplySchema = t.Object({
  dryRun: t.Optional(
    t.Boolean({
      description:
        "Only applies a dry run of the templates passed in the request.\n\n- Validates the template and generates a resource diff and summary.\n- Doesn't install templates or make changes to the InfluxDB instance.\n",
    }),
  ),
  orgID: t.Optional(
    t.String({
      description:
        'Organization ID.\nInfluxDB applies templates to this organization.\nThe organization owns all resources created by the template.\n\nTo find your organization, see how to\n[view organizations](https://docs.influxdata.com/influxdb/cloud/organizations/view-orgs/).\n',
    }),
  ),
  stackID: t.Optional(
    t.String({
      description:
        'ID of the stack to update.\n\nTo apply templates to an existing stack in the organization, use the `stackID` parameter.\nIf you apply templates without providing a stack ID,\nInfluxDB initializes a new stack with all new resources.\n\nTo find a stack ID, use the InfluxDB [`/api/v2/stacks` API endpoint](#operation/ListStacks) to list stacks.\n\n#### Related guides\n\n- [Stacks](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/stacks/)\n- [View stacks](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/stacks/view/)\n',
    }),
  ),
  template: t.Optional(
    t.Object(
      {
        contentType: t.Optional(t.String()),
        sources: t.Optional(t.Array(t.String())),
        contents: t.Optional(TemplateSchema),
      },
      {
        description:
          "A template object to apply.\nA template object has a `contents` property\nwith an array of InfluxDB resource configurations.\n\nPass `template` to apply only one template object.\nIf you use `template`, you can't use the `templates` parameter.\nIf you want to apply multiple template objects, use `templates` instead.\n",
      },
    ),
  ),
  templates: t.Optional(
    t.Array(
      t.Object({
        contentType: t.Optional(t.String()),
        sources: t.Optional(t.Array(t.String())),
        contents: t.Optional(TemplateSchema),
      }),
      {
        description:
          "A list of template objects to apply.\nA template object has a `contents` property\nwith an array of InfluxDB resource configurations.\n\nUse the `templates` parameter to apply multiple template objects.\nIf you use `templates`, you can't use the `template` parameter.\n",
      },
    ),
  ),
  envRefs: t.Optional(
    t.Record(
      t.String(),
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Boolean()]),
      {
        description:
          'An object with key-value pairs that map to **environment references** in templates.\n\nEnvironment references in templates are `envRef` objects with an `envRef.key`\nproperty.\nTo substitute a custom environment reference value when applying templates,\npass `envRefs` with the `envRef.key` and the value.\n\nWhen you apply a template, InfluxDB replaces `envRef` objects in the template\nwith the values that you provide in the `envRefs` parameter.\nFor more examples, see how to [define environment references](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/use/#define-environment-references).\n\nThe following template fields may use environment references:\n\n  - `metadata.name`\n  - `spec.endpointName`\n  - `spec.associations.name`\n\nFor more information about including environment references in template fields, see how to\n[include user-definable resource names](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/create/#include-user-definable-resource-names).\n',
      },
    ),
  ),
  secrets: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'An object with key-value pairs that map to **secrets** in queries.\n\nQueries may reference secrets stored in InfluxDB--for example,\nthe following Flux script retrieves `POSTGRES_USERNAME` and `POSTGRES_PASSWORD`\nsecrets and then uses them to connect to a PostgreSQL database:\n\n```js\nimport "sql"\nimport "influxdata/influxdb/secrets"\n\nusername = secrets.get(key: "POSTGRES_USERNAME")\npassword = secrets.get(key: "POSTGRES_PASSWORD")\n\nsql.from(\n  driverName: "postgres",\n  dataSourceName: "postgresql://${username}:${password}@localhost:5432",\n  query: "SELECT * FROM example_table",\n)\n```\n\nTo define secret values in your `/api/v2/templates/apply` request,\npass the `secrets` parameter with key-value pairs--for example:\n\n```json\n{\n  ...\n  "secrets": {\n    "POSTGRES_USERNAME": "pguser",\n    "POSTGRES_PASSWORD": "foo"\n  }\n  ...\n}\n```\n\nInfluxDB stores the key-value pairs as secrets that you can access with `secrets.get()`.\nOnce stored, you can\'t view secret values in InfluxDB.\n\n#### Related guides\n\n- [How to pass secrets when installing a template](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/use/#pass-secrets-when-installing-a-template)\n',
    }),
  ),
  remotes: t.Optional(
    t.Array(t.Object({ url: t.String(), contentType: t.Optional(t.String()) }), {
      description:
        'A list of URLs for template files.\n\nTo apply a template manifest file located at a URL, pass `remotes`\nwith an array that contains the URL.\n',
    }),
  ),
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
      {
        description:
          'A list of `action` objects.\nActions let you customize how InfluxDB applies templates in the request.\n\nYou can use the following actions to prevent creating or updating resources:\n\n- A `skipKind` action skips template resources of a specified `kind`.\n- A `skipResource` action skips template resources with a specified `metadata.name`\n  and `kind`.\n',
      },
    ),
  ),
})

export const TemplateExportByIDSchema = t.Object({
  stackID: t.Optional(t.String()),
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
    t.Array(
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
  ),
})

export const TemplateExportByNameSchema = t.Object({
  stackID: t.Optional(t.String()),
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
  resources: t.Optional(t.Array(t.Object({ kind: TemplateKindSchema, name: t.String() }))),
})

export const TemplateEnvReferencesSchema = t.Array(
  t.Object({
    resourceField: t.String({ description: 'Field the environment reference corresponds too' }),
    envRefKey: t.String({
      description:
        'Key identified as environment reference and is the key identified in the template',
    }),
    value: t.Optional(
      t.Union(
        [
          t.Union([t.String(), t.Null()]),
          t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          t.Union([t.Number(), t.Null()]),
          t.Union([t.Boolean(), t.Null()]),
        ],
        { description: 'Value provided to fulfill reference' },
      ),
    ),
    defaultValue: t.Optional(
      t.Union(
        [
          t.Union([t.String(), t.Null()]),
          t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          t.Union([t.Number(), t.Null()]),
          t.Union([t.Boolean(), t.Null()]),
        ],
        {
          description:
            'Default value that will be provided for the reference when no value is provided',
        },
      ),
    ),
  }),
)

export const TemplateSummaryLabelSchema = t.Object({
  id: t.Optional(t.String()),
  orgID: t.Optional(t.String()),
  kind: t.Optional(TemplateKindSchema),
  templateMetaName: t.Optional(t.String()),
  name: t.Optional(t.String()),
  properties: t.Optional(
    t.Object({ color: t.Optional(t.String()), description: t.Optional(t.String()) }),
  ),
  envReferences: t.Optional(TemplateEnvReferencesSchema),
})

export const QueryEditModeSchema = t.UnionEnum(['builder', 'advanced'], { default: undefined })

export const BuilderAggregateFunctionTypeSchema = t.UnionEnum(['filter', 'group'], {
  default: undefined,
})

export const BuilderTagsTypeSchema = t.Object({
  key: t.Optional(t.String()),
  values: t.Optional(t.Array(t.String())),
  aggregateFunctionType: t.Optional(BuilderAggregateFunctionTypeSchema),
})

export const BuilderFunctionsTypeSchema = t.Object({ name: t.Optional(t.String()) })

export const BuilderConfigSchema = t.Object({
  buckets: t.Optional(t.Array(t.String())),
  tags: t.Optional(t.Array(BuilderTagsTypeSchema)),
  functions: t.Optional(t.Array(BuilderFunctionsTypeSchema)),
  aggregateWindow: t.Optional(
    t.Object({ period: t.Optional(t.String()), fillValues: t.Optional(t.Boolean()) }),
  ),
})

export const DashboardQuerySchema = t.Object({
  text: t.Optional(t.String({ description: 'The text of the Flux query.' })),
  editMode: t.Optional(QueryEditModeSchema),
  name: t.Optional(t.String()),
  builderConfig: t.Optional(BuilderConfigSchema),
})

export const TaskStatusTypeSchema = t.UnionEnum(['active', 'inactive'], {
  description: '`inactive` cancels scheduled runs and prevents manual runs of the task.\n',
  default: undefined,
})

export const CheckBaseSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  name: t.String(),
  orgID: t.String({ description: 'The ID of the organization that owns this check.' }),
  taskID: t.Optional(t.String({ description: 'The ID of the task associated with this check.' })),
  ownerID: t.ReadonlyOptional(
    t.String({ description: 'The ID of creator used to create this check.', readOnly: true }),
  ),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  query: DashboardQuerySchema,
  status: t.Optional(TaskStatusTypeSchema),
  description: t.Optional(t.String({ description: 'An optional description of the check.' })),
  latestCompleted: t.ReadonlyOptional(
    t.Date({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      readOnly: true,
    }),
  ),
  lastRunStatus: t.ReadonlyOptional(
    t.UnionEnum(['failed', 'success', 'canceled'], { readOnly: true, default: undefined }),
  ),
  lastRunError: t.ReadonlyOptional(t.String({ readOnly: true })),
  labels: t.Optional(LabelsSchema),
  links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(LinkSchema),
        labels: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
        query: t.Optional(LinkSchema),
      },
      {
        example: {
          self: '/api/v2/checks/1',
          labels: '/api/v2/checks/1/labels',
          members: '/api/v2/checks/1/members',
          owners: '/api/v2/checks/1/owners',
          query: '/api/v2/checks/1/query',
        },
        readOnly: true,
      },
    ),
  ),
})

export const CheckStatusLevelSchema = t.UnionEnum(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN'], {
  description: 'The state to record if check matches a criteria.',
  default: undefined,
})

export const DeadmanCheckSchema = t.Intersect([
  CheckBaseSchema,
  t.Object({
    type: t.Literal('deadman'),
    timeSince: t.Optional(t.String({ description: 'String duration before deadman triggers.' })),
    staleTime: t.Optional(
      t.String({
        description:
          'String duration for time that a series is considered stale and should not trigger deadman.',
      }),
    ),
    reportZero: t.Optional(
      t.Boolean({ description: 'If only zero values reported since time, trigger an alert' }),
    ),
    level: t.Optional(CheckStatusLevelSchema),
    every: t.Optional(t.String({ description: 'Check repetition interval.' })),
    offset: t.Optional(
      t.String({ description: 'Duration to delay after the schedule, before executing check.' }),
    ),
    tags: t.Optional(
      t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) }), {
        description: 'List of tags to write to each status.',
      }),
    ),
    statusMessageTemplate: t.Optional(
      t.String({ description: 'The template used to generate and write a status message.' }),
    ),
  }),
])

export const ThresholdBaseSchema = t.Object({
  level: t.Optional(CheckStatusLevelSchema),
  allValues: t.Optional(
    t.Boolean({ description: 'If true, only alert if all values meet threshold.' }),
  ),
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
    type: t.Literal('range'),
    min: t.Number({ format: 'float' }),
    max: t.Number({ format: 'float' }),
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
    type: t.Literal('threshold'),
    thresholds: t.Optional(t.Array(ThresholdSchema)),
    every: t.Optional(t.String({ description: 'Check repetition interval.' })),
    offset: t.Optional(
      t.String({ description: 'Duration to delay after the schedule, before executing check.' }),
    ),
    tags: t.Optional(
      t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) }), {
        description: 'List of tags to write to each status.',
      }),
    ),
    statusMessageTemplate: t.Optional(
      t.String({ description: 'The template used to generate and write a status message.' }),
    ),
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

export const DashboardColorSchema = t.Object(
  {
    id: t.String({ description: 'The unique ID of the view color.' }),
    type: t.UnionEnum(['min', 'max', 'threshold', 'scale', 'text', 'background'], {
      description: 'Type is how the color is used.',
      default: undefined,
    }),
    hex: t.String({ minLength: 7, maxLength: 7, description: 'The hex number of the color' }),
    name: t.String({ description: 'The user-facing name of the hex color.' }),
    value: t.Number({ format: 'float', description: 'The data value mapped to this color.' }),
  },
  { description: 'Defines an encoding of data value into color space.' },
)

export const AxisScaleSchema = t.UnionEnum(['log', 'linear'], {
  description: 'Scale is the axis formatting scale. Supported: "log", "linear"',
  default: undefined,
})

export const AxisSchema = t.Object(
  {
    bounds: t.Optional(
      t.Array(t.String(), {
        minItems: 0,
        maxItems: 2,
        description:
          'The extents of the axis in the form [lower, upper]. Clients determine whether bounds are inclusive or exclusive of their limits.',
      }),
    ),
    label: t.Optional(t.String({ description: 'Description of the axis.' })),
    prefix: t.Optional(t.String({ description: 'Label prefix for formatting axis values.' })),
    suffix: t.Optional(t.String({ description: 'Label suffix for formatting axis values.' })),
    base: t.Optional(
      t.UnionEnum(['', '2', '10'], {
        description: 'Radix for formatting axis values.',
        default: undefined,
      }),
    ),
    scale: t.Optional(AxisScaleSchema),
  },
  { description: 'Axis used in a visualization.' },
)

export const AxesSchema = t.Object(
  { x: AxisSchema, y: AxisSchema },
  { description: "The viewport for a View's visualizations" },
)

export const StaticLegendSchema = t.Object(
  {
    colorizeRows: t.Optional(t.Boolean()),
    heightRatio: t.Optional(t.Number({ format: 'float' })),
    show: t.Optional(t.Boolean()),
    opacity: t.Optional(t.Number({ format: 'float' })),
    orientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    valueAxis: t.Optional(t.String()),
    widthRatio: t.Optional(t.Number({ format: 'float' })),
  },
  { description: 'StaticLegend represents the options specific to the static legend' },
)

export const DecimalPlacesSchema = t.Object(
  {
    isEnforced: t.Optional(
      t.Boolean({ description: 'Indicates whether decimal point setting should be enforced' }),
    ),
    digits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of digits after decimal to display',
      }),
    ),
  },
  {
    description:
      'Indicates whether decimal places should be enforced, and how many digits it should show.',
  },
)

export const LinePlusSingleStatPropertiesSchema = t.Object({
  adaptiveZoomHide: t.Optional(t.Boolean()),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('line-plus-single-stat'),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  axes: AxesSchema,
  staticLegend: t.Optional(StaticLegendSchema),
  xColumn: t.Optional(t.String()),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  yColumn: t.Optional(t.String()),
  generateYAxisTicks: t.Optional(t.Array(t.String())),
  yTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yTickStart: t.Optional(t.Number({ format: 'float' })),
  yTickStep: t.Optional(t.Number({ format: 'float' })),
  shadeBelow: t.Optional(t.Boolean()),
  hoverDimension: t.Optional(t.UnionEnum(['auto', 'x', 'y', 'xy'], { default: undefined })),
  position: t.UnionEnum(['overlaid', 'stacked'], { default: undefined }),
  prefix: t.String(),
  suffix: t.String(),
  decimalPlaces: DecimalPlacesSchema,
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ColorMappingSchema = t.Record(t.String(), t.String(), {
  example: {
    series_id_1: '#edf529',
    series_id_2: '#edf529',
    measurement_birdmigration_europe: '#663cd0',
    'configcat_deployments-autopromotionblocker': '#663cd0',
  },
  description:
    'A color mapping is an object that maps time series data to a UI color scheme to allow the UI to render graphs consistent colors across reloads.',
})

export const XYGeomSchema = t.UnionEnum(
  ['line', 'step', 'stacked', 'bar', 'monotoneX', 'stepBefore', 'stepAfter'],
  { default: undefined },
)

export const XYViewPropertiesSchema = t.Object({
  adaptiveZoomHide: t.Optional(t.Boolean()),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('xy'),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  colorMapping: t.Optional(ColorMappingSchema),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  axes: AxesSchema,
  staticLegend: t.Optional(StaticLegendSchema),
  xColumn: t.Optional(t.String()),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  yColumn: t.Optional(t.String()),
  generateYAxisTicks: t.Optional(t.Array(t.String())),
  yTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yTickStart: t.Optional(t.Number({ format: 'float' })),
  yTickStep: t.Optional(t.Number({ format: 'float' })),
  shadeBelow: t.Optional(t.Boolean()),
  hoverDimension: t.Optional(t.UnionEnum(['auto', 'x', 'y', 'xy'], { default: undefined })),
  position: t.UnionEnum(['overlaid', 'stacked'], { default: undefined }),
  geom: XYGeomSchema,
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SingleStatViewPropertiesSchema = t.Object({
  type: t.Literal('single-stat'),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  prefix: t.String(),
  tickPrefix: t.String(),
  suffix: t.String(),
  tickSuffix: t.String(),
  staticLegend: t.Optional(StaticLegendSchema),
  decimalPlaces: DecimalPlacesSchema,
})

export const HistogramViewPropertiesSchema = t.Object({
  type: t.Literal('histogram'),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  xColumn: t.String(),
  fillColumns: t.Array(t.String()),
  xDomain: t.Array(t.Number({ format: 'float' })),
  xAxisLabel: t.String(),
  position: t.UnionEnum(['overlaid', 'stacked'], { default: undefined }),
  binCount: t.Integer({ maximum: 9007199254740991 }),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GaugeViewPropertiesSchema = t.Object({
  type: t.Literal('gauge'),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  prefix: t.String(),
  tickPrefix: t.String(),
  suffix: t.String(),
  tickSuffix: t.String(),
  decimalPlaces: DecimalPlacesSchema,
})

export const RenamableFieldSchema = t.Object(
  {
    internalName: t.ReadonlyOptional(
      t.String({ description: 'The calculated name of a field.', readOnly: true }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The name that a field is renamed to by the user.' }),
    ),
    visible: t.Optional(
      t.Boolean({ description: 'Indicates whether this field should be visible on the table.' }),
    ),
  },
  { description: 'Describes a field that can be renamed and made visible or invisible.' },
)

export const TableViewPropertiesSchema = t.Object({
  type: t.Literal('table'),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  tableOptions: t.Object({
    verticalTimeAxis: t.Optional(
      t.Boolean({
        description:
          'verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically',
      }),
    ),
    sortBy: t.Optional(RenamableFieldSchema),
    wrapping: t.Optional(
      t.UnionEnum(['truncate', 'wrap', 'single-line'], {
        description: 'Wrapping describes the text wrapping style to be used in table views',
        default: undefined,
      }),
    ),
    fixFirstColumn: t.Optional(
      t.Boolean({
        description:
          'fixFirstColumn indicates whether the first column of the table should be locked',
      }),
    ),
  }),
  fieldOptions: t.Array(RenamableFieldSchema, {
    description:
      'fieldOptions represent the fields retrieved by the query with customization options',
  }),
  timeFormat: t.String({
    description:
      'timeFormat describes the display format for time values according to moment.js date formatting',
  }),
  decimalPlaces: DecimalPlacesSchema,
})

export const SimpleTableViewPropertiesSchema = t.Object({
  type: t.Literal('simple-table'),
  showAll: t.Boolean(),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
})

export const MarkdownViewPropertiesSchema = t.Object({
  type: t.Literal('markdown'),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
})

export const CheckSchema = CheckDiscriminatorSchema

export const CheckViewPropertiesSchema = t.Object({
  adaptiveZoomHide: t.Optional(t.Boolean()),
  type: t.Literal('check'),
  shape: t.Literal('chronograf-v2'),
  checkID: t.String(),
  check: t.Optional(CheckSchema),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ScatterViewPropertiesSchema = t.Object({
  adaptiveZoomHide: t.Optional(t.Boolean()),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('scatter'),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(t.String(), {
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  xColumn: t.String(),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  yColumn: t.String(),
  generateYAxisTicks: t.Optional(t.Array(t.String())),
  yTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yTickStart: t.Optional(t.Number({ format: 'float' })),
  yTickStep: t.Optional(t.Number({ format: 'float' })),
  fillColumns: t.Array(t.String()),
  symbolColumns: t.Array(t.String()),
  xDomain: t.Array(t.Number(), { maxItems: 2 }),
  yDomain: t.Array(t.Number(), { maxItems: 2 }),
  xAxisLabel: t.String(),
  yAxisLabel: t.String(),
  xPrefix: t.String(),
  xSuffix: t.String(),
  yPrefix: t.String(),
  ySuffix: t.String(),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const HeatmapViewPropertiesSchema = t.Object({
  adaptiveZoomHide: t.Optional(t.Boolean()),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('heatmap'),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(t.String(), {
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  xColumn: t.String(),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  yColumn: t.String(),
  generateYAxisTicks: t.Optional(t.Array(t.String())),
  yTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yTickStart: t.Optional(t.Number({ format: 'float' })),
  yTickStep: t.Optional(t.Number({ format: 'float' })),
  xDomain: t.Array(t.Number(), { maxItems: 2 }),
  yDomain: t.Array(t.Number(), { maxItems: 2 }),
  xAxisLabel: t.String(),
  yAxisLabel: t.String(),
  xPrefix: t.String(),
  xSuffix: t.String(),
  yPrefix: t.String(),
  ySuffix: t.String(),
  binSize: t.Number(),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MosaicViewPropertiesSchema = t.Object({
  timeFormat: t.Optional(t.String()),
  type: t.Literal('mosaic'),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(t.String(), {
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  xColumn: t.String(),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  yLabelColumnSeparator: t.Optional(t.String()),
  yLabelColumns: t.Optional(t.Array(t.String())),
  ySeriesColumns: t.Array(t.String()),
  fillColumns: t.Array(t.String()),
  xDomain: t.Array(t.Number(), { maxItems: 2 }),
  yDomain: t.Array(t.Number(), { maxItems: 2 }),
  xAxisLabel: t.String(),
  yAxisLabel: t.String(),
  xPrefix: t.String(),
  xSuffix: t.String(),
  yPrefix: t.String(),
  ySuffix: t.String(),
  hoverDimension: t.Optional(t.UnionEnum(['auto', 'x', 'y', 'xy'], { default: undefined })),
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const BandViewPropertiesSchema = t.Object({
  adaptiveZoomHide: t.Optional(t.Boolean()),
  timeFormat: t.Optional(t.String()),
  type: t.Literal('band'),
  queries: t.Array(DashboardQuerySchema),
  colors: t.Array(DashboardColorSchema, {
    description: 'Colors define color encoding of data into a visualization',
  }),
  shape: t.Literal('chronograf-v2'),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  axes: AxesSchema,
  staticLegend: t.Optional(StaticLegendSchema),
  xColumn: t.Optional(t.String()),
  generateXAxisTicks: t.Optional(t.Array(t.String())),
  xTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  xTickStart: t.Optional(t.Number({ format: 'float' })),
  xTickStep: t.Optional(t.Number({ format: 'float' })),
  yColumn: t.Optional(t.String()),
  generateYAxisTicks: t.Optional(t.Array(t.String())),
  yTotalTicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yTickStart: t.Optional(t.Number({ format: 'float' })),
  yTickStep: t.Optional(t.Number({ format: 'float' })),
  upperColumn: t.Optional(t.String()),
  mainColumn: t.Optional(t.String()),
  lowerColumn: t.Optional(t.String()),
  hoverDimension: t.Optional(t.UnionEnum(['auto', 'x', 'y', 'xy'], { default: undefined })),
  geom: XYGeomSchema,
  legendColorizeRows: t.Optional(t.Boolean()),
  legendHide: t.Optional(t.Boolean()),
  legendOpacity: t.Optional(t.Number({ format: 'float' })),
  legendOrientationThreshold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const LatLonColumnSchema = t.Object(
  {
    key: t.String({ description: 'Key to determine whether the column is tag/field' }),
    column: t.String({ description: 'Column to look up Lat/Lon' }),
  },
  { description: 'Object type for key and column definitions' },
)

export const LatLonColumnsSchema = t.Object(
  { lat: LatLonColumnSchema, lon: LatLonColumnSchema },
  { description: 'Object type to define lat/lon columns' },
)

export const GeoViewLayerPropertiesSchema = t.Object({
  type: t.UnionEnum(['heatmap', 'circleMap', 'pointMap', 'trackMap'], { default: undefined }),
})

export const GeoCircleViewLayerSchema = t.Intersect([
  GeoViewLayerPropertiesSchema,
  t.Object({
    radiusField: t.String({ description: 'Radius field' }),
    radiusDimension: AxisSchema,
    colorField: t.String({ description: 'Circle color field' }),
    colorDimension: AxisSchema,
    colors: t.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    radius: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum radius size in pixels' }),
    ),
    interpolateColors: t.Optional(
      t.Boolean({ description: 'Interpolate circle color based on displayed value' }),
    ),
  }),
])

export const GeoHeatMapViewLayerSchema = t.Intersect([
  GeoViewLayerPropertiesSchema,
  t.Object({
    intensityField: t.String({ description: 'Intensity field' }),
    intensityDimension: AxisSchema,
    radius: t.Integer({ maximum: 9007199254740991, description: 'Radius size in pixels' }),
    blur: t.Integer({ maximum: 9007199254740991, description: 'Blur for heatmap points' }),
    colors: t.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
  }),
])

export const GeoPointMapViewLayerSchema = t.Intersect([
  GeoViewLayerPropertiesSchema,
  t.Object({
    colorField: t.String({ description: 'Marker color field' }),
    colorDimension: AxisSchema,
    colors: t.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
    isClustered: t.Optional(t.Boolean({ description: 'Cluster close markers together' })),
    tooltipColumns: t.Optional(
      t.Array(t.String(), { description: 'An array for which columns to display in tooltip' }),
    ),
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
  type: t.Literal('geo'),
  queries: t.Array(DashboardQuerySchema),
  shape: t.Literal('chronograf-v2'),
  center: t.Object(
    {
      lat: t.Number({ format: 'double', description: 'Latitude of the center of the map' }),
      lon: t.Number({ format: 'double', description: 'Longitude of the center of the map' }),
    },
    { description: 'Coordinates of the center of the map' },
  ),
  zoom: t.Number({
    format: 'double',
    minimum: 1,
    maximum: 28,
    description: 'Zoom level used for initial display of the map',
  }),
  allowPanAndZoom: t.Boolean({
    description: 'If true, map zoom and pan controls are enabled on the dashboard view',
    default: true,
  }),
  detectCoordinateFields: t.Boolean({
    description:
      'If true, search results get automatically regroupped so that lon,lat and value are treated as columns',
    default: true,
  }),
  useS2CellID: t.Optional(
    t.Boolean({ description: 'If true, S2 column is used to calculate lat/lon' }),
  ),
  s2Column: t.Optional(t.String({ description: 'String to define the column' })),
  latLonColumns: t.Optional(LatLonColumnsSchema),
  mapStyle: t.Optional(t.String({ description: 'Define map type - regular, satellite etc.' })),
  note: t.String(),
  showNoteWhenEmpty: t.Boolean({ description: 'If true, will display note when empty' }),
  colors: t.Optional(
    t.Array(DashboardColorSchema, {
      description: 'Colors define color encoding of data into a visualization',
    }),
  ),
  layers: t.Array(GeoViewLayerSchema, {
    description: 'List of individual layers shown in the map',
  }),
})

export const ViewPropertiesSchema = t.Union([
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

export const TemplateChartSchema = t.Object({
  xPos: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yPos: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  properties: t.Optional(ViewPropertiesSchema),
})

export const NotificationEndpointTypeSchema = t.UnionEnum(
  ['slack', 'pagerduty', 'http', 'telegram'],
  { default: undefined },
)

export const NotificationEndpointBaseSchema = t.Object({
  id: t.Optional(t.String()),
  orgID: t.Optional(t.String()),
  userID: t.Optional(t.String()),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  description: t.Optional(
    t.String({ description: 'An optional description of the notification endpoint.' }),
  ),
  name: t.String(),
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      description: 'The status of the endpoint.',
      default: 'active',
    }),
  ),
  labels: t.Optional(LabelsSchema),
  links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(LinkSchema),
        labels: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
      },
      {
        example: {
          self: '/api/v2/notificationEndpoints/1',
          labels: '/api/v2/notificationEndpoints/1/labels',
          members: '/api/v2/notificationEndpoints/1/members',
          owners: '/api/v2/notificationEndpoints/1/owners',
        },
        readOnly: true,
      },
    ),
  ),
  type: NotificationEndpointTypeSchema,
})

export const SlackNotificationEndpointSchema = t.Intersect([
  NotificationEndpointBaseSchema,
  t.Object({
    url: t.Optional(
      t.String({
        description: 'Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`.',
      }),
    ),
    token: t.Optional(
      t.String({ description: 'Specifies the API token string. Specify either `URL` or `Token`.' }),
    ),
  }),
])

export const PagerDutyNotificationEndpointSchema = t.Intersect([
  NotificationEndpointBaseSchema,
  t.Object({ clientURL: t.Optional(t.String()), routingKey: t.String() }),
])

export const HTTPNotificationEndpointSchema = t.Intersect([
  NotificationEndpointBaseSchema,
  t.Object({
    url: t.String(),
    username: t.Optional(t.String()),
    password: t.Optional(t.String()),
    token: t.Optional(t.String()),
    method: t.UnionEnum(['POST', 'GET', 'PUT'], { default: undefined }),
    authMethod: t.UnionEnum(['none', 'basic', 'bearer'], { default: undefined }),
    contentTemplate: t.Optional(t.String()),
    headers: t.Optional(t.Record(t.String(), t.String(), { description: 'Customized headers.' })),
  }),
])

export const TelegramNotificationEndpointSchema = t.Intersect([
  NotificationEndpointBaseSchema,
  t.Object({
    token: t.String({
      description:
        'Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot .',
    }),
    channel: t.String({
      description:
        'The ID of the telegram channel; a chat_id in https://core.telegram.org/bots/api#sendmessage .',
    }),
  }),
])

export const NotificationEndpointDiscriminatorSchema = t.Union([
  SlackNotificationEndpointSchema,
  PagerDutyNotificationEndpointSchema,
  HTTPNotificationEndpointSchema,
  TelegramNotificationEndpointSchema,
])

export const TelegrafRequestSchema = t.Object({
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  metadata: t.Optional(t.Object({ buckets: t.Optional(t.Array(t.String())) })),
  config: t.Optional(t.String()),
  orgID: t.Optional(t.String()),
})

export const QueryVariablePropertiesSchema = t.Object({
  type: t.Optional(t.Literal('query')),
  values: t.Optional(t.Object({ query: t.Optional(t.String()), language: t.Optional(t.String()) })),
})

export const ConstantVariablePropertiesSchema = t.Object({
  type: t.Optional(t.Literal('constant')),
  values: t.Optional(t.Array(t.String())),
})

export const MapVariablePropertiesSchema = t.Object({
  type: t.Optional(t.Literal('map')),
  values: t.Optional(t.Record(t.String(), t.String())),
})

export const VariablePropertiesSchema = t.Union([
  QueryVariablePropertiesSchema,
  ConstantVariablePropertiesSchema,
  MapVariablePropertiesSchema,
])

export const TemplateSummarySchema = t.Object({
  sources: t.Optional(t.Array(t.String())),
  stackID: t.Optional(t.String()),
  summary: t.Optional(
    t.Object({
      buckets: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            orgID: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            templateMetaName: t.Optional(t.String()),
            name: t.Optional(t.String()),
            description: t.Optional(t.String()),
            retentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
            envReferences: t.Optional(TemplateEnvReferencesSchema),
          }),
        ),
      ),
      checks: t.Optional(
        t.Array(
          t.Intersect([
            CheckDiscriminatorSchema,
            t.Object({
              kind: t.Optional(TemplateKindSchema),
              templateMetaName: t.Optional(t.String()),
              labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
              envReferences: t.Optional(TemplateEnvReferencesSchema),
            }),
          ]),
        ),
      ),
      dashboards: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            orgID: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            templateMetaName: t.Optional(t.String()),
            name: t.Optional(t.String()),
            description: t.Optional(t.String()),
            labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
            charts: t.Optional(t.Array(TemplateChartSchema)),
            envReferences: t.Optional(TemplateEnvReferencesSchema),
          }),
        ),
      ),
      labels: t.Optional(t.Array(TemplateSummaryLabelSchema)),
      labelMappings: t.Optional(
        t.Array(
          t.Object({
            status: t.Optional(t.String()),
            resourceTemplateMetaName: t.Optional(t.String()),
            resourceName: t.Optional(t.String()),
            resourceID: t.Optional(t.String()),
            resourceType: t.Optional(t.String()),
            labelTemplateMetaName: t.Optional(t.String()),
            labelName: t.Optional(t.String()),
            labelID: t.Optional(t.String()),
          }),
        ),
      ),
      missingEnvRefs: t.Optional(t.Array(t.String())),
      missingSecrets: t.Optional(t.Array(t.String())),
      notificationEndpoints: t.Optional(
        t.Array(
          t.Intersect([
            NotificationEndpointDiscriminatorSchema,
            t.Object({
              kind: t.Optional(TemplateKindSchema),
              templateMetaName: t.Optional(t.String()),
              labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
              envReferences: t.Optional(TemplateEnvReferencesSchema),
            }),
          ]),
        ),
      ),
      notificationRules: t.Optional(
        t.Array(
          t.Object({
            kind: t.Optional(TemplateKindSchema),
            templateMetaName: t.Optional(t.String()),
            name: t.Optional(t.String()),
            description: t.Optional(t.String()),
            endpointTemplateMetaName: t.Optional(t.String()),
            endpointID: t.Optional(t.String()),
            endpointType: t.Optional(t.String()),
            every: t.Optional(t.String()),
            offset: t.Optional(t.String()),
            messageTemplate: t.Optional(t.String()),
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
                  value: t.Optional(t.String()),
                  operator: t.Optional(t.String()),
                }),
              ),
            ),
            labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
            envReferences: t.Optional(TemplateEnvReferencesSchema),
          }),
        ),
      ),
      tasks: t.Optional(
        t.Array(
          t.Object({
            kind: t.Optional(TemplateKindSchema),
            templateMetaName: t.Optional(t.String()),
            id: t.Optional(t.String()),
            name: t.Optional(t.String()),
            cron: t.Optional(t.String()),
            description: t.Optional(t.String()),
            every: t.Optional(t.String()),
            offset: t.Optional(t.String()),
            query: t.Optional(t.String()),
            status: t.Optional(t.String()),
            envReferences: t.Optional(TemplateEnvReferencesSchema),
          }),
        ),
      ),
      telegrafConfigs: t.Optional(
        t.Array(
          t.Intersect([
            TelegrafRequestSchema,
            t.Object({
              kind: t.Optional(TemplateKindSchema),
              templateMetaName: t.Optional(t.String()),
              labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
              envReferences: t.Optional(TemplateEnvReferencesSchema),
            }),
          ]),
        ),
      ),
      variables: t.Optional(
        t.Array(
          t.Object({
            kind: t.Optional(TemplateKindSchema),
            templateMetaName: t.Optional(t.String()),
            id: t.Optional(t.String()),
            orgID: t.Optional(t.String()),
            name: t.Optional(t.String()),
            description: t.Optional(t.String()),
            arguments: t.Optional(VariablePropertiesSchema),
            labelAssociations: t.Optional(t.Array(TemplateSummaryLabelSchema)),
            envReferences: t.Optional(TemplateEnvReferencesSchema),
          }),
        ),
      ),
    }),
  ),
  diff: t.Optional(
    t.Object({
      buckets: t.Optional(
        t.Array(
          t.Object({
            kind: t.Optional(TemplateKindSchema),
            stateStatus: t.Optional(t.String()),
            id: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
            new: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                retentionRules: t.Optional(RetentionRulesSchema),
              }),
            ),
            old: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                retentionRules: t.Optional(RetentionRulesSchema),
              }),
            ),
          }),
        ),
      ),
      checks: t.Optional(
        t.Array(
          t.Object({
            kind: t.Optional(TemplateKindSchema),
            stateStatus: t.Optional(t.String()),
            id: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
            new: t.Optional(CheckDiscriminatorSchema),
            old: t.Optional(CheckDiscriminatorSchema),
          }),
        ),
      ),
      dashboards: t.Optional(
        t.Array(
          t.Object({
            stateStatus: t.Optional(t.String()),
            id: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            templateMetaName: t.Optional(t.String()),
            new: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                charts: t.Optional(t.Array(TemplateChartSchema)),
              }),
            ),
            old: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                charts: t.Optional(t.Array(TemplateChartSchema)),
              }),
            ),
          }),
        ),
      ),
      labels: t.Optional(
        t.Array(
          t.Object({
            stateStatus: t.Optional(t.String()),
            kind: t.Optional(TemplateKindSchema),
            id: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
            new: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                color: t.Optional(t.String()),
                description: t.Optional(t.String()),
              }),
            ),
            old: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                color: t.Optional(t.String()),
                description: t.Optional(t.String()),
              }),
            ),
          }),
        ),
      ),
      labelMappings: t.Optional(
        t.Array(
          t.Object({
            status: t.Optional(t.String()),
            resourceType: t.Optional(t.String()),
            resourceID: t.Optional(t.String()),
            resourceTemplateMetaName: t.Optional(t.String()),
            resourceName: t.Optional(t.String()),
            labelID: t.Optional(t.String()),
            labelTemplateMetaName: t.Optional(t.String()),
            labelName: t.Optional(t.String()),
          }),
        ),
      ),
      notificationEndpoints: t.Optional(
        t.Array(
          t.Object({
            kind: t.Optional(TemplateKindSchema),
            stateStatus: t.Optional(t.String()),
            id: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
            new: t.Optional(NotificationEndpointDiscriminatorSchema),
            old: t.Optional(NotificationEndpointDiscriminatorSchema),
          }),
        ),
      ),
      notificationRules: t.Optional(
        t.Array(
          t.Object({
            kind: t.Optional(TemplateKindSchema),
            stateStatus: t.Optional(t.String()),
            id: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
            new: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                endpointName: t.Optional(t.String()),
                endpointID: t.Optional(t.String()),
                endpointType: t.Optional(t.String()),
                every: t.Optional(t.String()),
                offset: t.Optional(t.String()),
                messageTemplate: t.Optional(t.String()),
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
                      value: t.Optional(t.String()),
                      operator: t.Optional(t.String()),
                    }),
                  ),
                ),
              }),
            ),
            old: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                endpointName: t.Optional(t.String()),
                endpointID: t.Optional(t.String()),
                endpointType: t.Optional(t.String()),
                every: t.Optional(t.String()),
                offset: t.Optional(t.String()),
                messageTemplate: t.Optional(t.String()),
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
                      value: t.Optional(t.String()),
                      operator: t.Optional(t.String()),
                    }),
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
      tasks: t.Optional(
        t.Array(
          t.Object({
            kind: t.Optional(TemplateKindSchema),
            stateStatus: t.Optional(t.String()),
            id: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
            new: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                cron: t.Optional(t.String()),
                description: t.Optional(t.String()),
                every: t.Optional(t.String()),
                offset: t.Optional(t.String()),
                query: t.Optional(t.String()),
                status: t.Optional(t.String()),
              }),
            ),
            old: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                cron: t.Optional(t.String()),
                description: t.Optional(t.String()),
                every: t.Optional(t.String()),
                offset: t.Optional(t.String()),
                query: t.Optional(t.String()),
                status: t.Optional(t.String()),
              }),
            ),
          }),
        ),
      ),
      telegrafConfigs: t.Optional(
        t.Array(
          t.Object({
            kind: t.Optional(TemplateKindSchema),
            stateStatus: t.Optional(t.String()),
            id: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
            new: t.Optional(TelegrafRequestSchema),
            old: t.Optional(TelegrafRequestSchema),
          }),
        ),
      ),
      variables: t.Optional(
        t.Array(
          t.Object({
            kind: t.Optional(TemplateKindSchema),
            stateStatus: t.Optional(t.String()),
            id: t.Optional(t.String()),
            templateMetaName: t.Optional(t.String()),
            new: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                args: t.Optional(VariablePropertiesSchema),
              }),
            ),
            old: t.Optional(
              t.Object({
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                args: t.Optional(VariablePropertiesSchema),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  errors: t.Optional(
    t.Array(
      t.Object({
        kind: t.Optional(TemplateKindSchema),
        reason: t.Optional(t.String()),
        fields: t.Optional(t.Array(t.String())),
        indexes: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
      }),
    ),
  ),
})

export const StackSchema = t.Object({
  id: t.Optional(t.String()),
  orgID: t.Optional(t.String()),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  events: t.Optional(
    t.Array(
      t.Object({
        eventType: t.Optional(t.String()),
        name: t.Optional(t.String()),
        description: t.Optional(t.String()),
        sources: t.Optional(t.Array(t.String())),
        resources: t.Optional(
          t.Array(
            t.Object({
              apiVersion: t.Optional(t.String()),
              resourceID: t.Optional(t.String()),
              kind: t.Optional(TemplateKindSchema),
              templateMetaName: t.Optional(t.String()),
              associations: t.Optional(
                t.Array(
                  t.Object({
                    kind: t.Optional(TemplateKindSchema),
                    metaName: t.Optional(t.String()),
                  }),
                ),
              ),
              links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
            }),
          ),
        ),
        urls: t.Optional(t.Array(t.String())),
        updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
      }),
    ),
  ),
})

export const RunSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  taskID: t.ReadonlyOptional(t.String({ readOnly: true })),
  status: t.ReadonlyOptional(
    t.UnionEnum(['scheduled', 'started', 'failed', 'success', 'canceled'], {
      readOnly: true,
      default: undefined,
    }),
  ),
  scheduledFor: t.Optional(
    t.Date({
      description:
        "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp) used for the run's `now` option.",
    }),
  ),
  log: t.ReadonlyOptional(
    t.Array(LogEventSchema, {
      description: 'An array of logs associated with the run.',
      readOnly: true,
    }),
  ),
  flux: t.ReadonlyOptional(t.String({ description: 'Flux used for the task', readOnly: true })),
  startedAt: t.ReadonlyOptional(
    t.Date({
      example: '2006-01-02T15:04:05.999999999Z07:00',
      description:
        'The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run started executing.',
      readOnly: true,
    }),
  ),
  finishedAt: t.ReadonlyOptional(
    t.Date({
      example: '2006-01-02T15:04:05.999999999Z07:00',
      description:
        'The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run finished executing.',
      readOnly: true,
    }),
  ),
  requestedAt: t.ReadonlyOptional(
    t.Date({
      example: '2006-01-02T15:04:05.999999999Z07:00',
      description:
        'The time ([RFC3339Nano date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339nano-timestamp)) the run was manually requested.',
      readOnly: true,
    }),
  ),
  links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(t.String({ format: 'uri' })),
        task: t.Optional(t.String({ format: 'uri' })),
        retry: t.Optional(t.String({ format: 'uri' })),
      },
      {
        example: {
          self: '/api/v2/tasks/1/runs/1',
          task: '/api/v2/tasks/1',
          retry: '/api/v2/tasks/1/runs/1/retry',
        },
        readOnly: true,
      },
    ),
  ),
})

export const RunsSchema = t.Object({
  links: t.Optional(LinksSchema),
  runs: t.Optional(t.Array(RunSchema)),
})

export const RunManuallySchema = t.Object({
  scheduledFor: t.Optional(
    t.Union([
      t.Date({
        description:
          "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)\nused for the run's `now` option.\nDefault is the server _now_ time.\n",
      }),
      t.Null(),
    ]),
  ),
})

export const UserResponseSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ description: 'The user ID.\n', readOnly: true })),
  name: t.String({ description: 'The user name.\n' }),
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      description: "The status of a user.\nAn inactive user can't read or write resources.\n",
      default: 'active',
    }),
  ),
  links: t.ReadonlyOptional(
    t.Object(
      { self: t.Optional(t.String({ format: 'uri' })) },
      { example: { self: '/api/v2/users/1' }, readOnly: true },
    ),
  ),
})

export const FlagsSchema = t.Object({})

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

export const FluxSuggestionSchema = t.Object({
  name: t.Optional(t.String()),
  params: t.Optional(t.Record(t.String(), t.String())),
})

export const FluxSuggestionsSchema = t.Object({ funcs: t.Optional(t.Array(FluxSuggestionSchema)) })

export const RoutesSchema = t.Object({
  authorizations: t.Optional(t.String({ format: 'uri' })),
  backup: t.Optional(t.String({ format: 'uri' })),
  buckets: t.Optional(t.String({ format: 'uri' })),
  dashboards: t.Optional(t.String({ format: 'uri' })),
  external: t.Optional(t.Object({ statusFeed: t.Optional(t.String({ format: 'uri' })) })),
  variables: t.Optional(t.String({ format: 'uri' })),
  me: t.Optional(t.String({ format: 'uri' })),
  notificationRules: t.Optional(t.String({ format: 'uri' })),
  notificationEndpoints: t.Optional(t.String({ format: 'uri' })),
  flags: t.Optional(t.String({ format: 'uri' })),
  invocableScripts: t.Optional(t.String({ format: 'uri' })),
  labels: t.Optional(t.String({ format: 'uri' })),
  orgs: t.Optional(t.String({ format: 'uri' })),
  query: t.Optional(
    t.Object({
      self: t.Optional(t.String({ format: 'uri' })),
      ast: t.Optional(t.String({ format: 'uri' })),
      analyze: t.Optional(t.String({ format: 'uri' })),
      suggestions: t.Optional(t.String({ format: 'uri' })),
    }),
  ),
  restore: t.Optional(t.String({ format: 'uri' })),
  setup: t.Optional(t.String({ format: 'uri' })),
  signin: t.Optional(t.String({ format: 'uri' })),
  signout: t.Optional(t.String({ format: 'uri' })),
  sources: t.Optional(t.String({ format: 'uri' })),
  scrapers: t.Optional(t.String({ format: 'uri' })),
  swagger: t.Optional(t.String({ format: 'uri' })),
  system: t.Optional(
    t.Object({
      metrics: t.Optional(t.String({ format: 'uri' })),
      debug: t.Optional(t.String({ format: 'uri' })),
      health: t.Optional(t.String({ format: 'uri' })),
      ready: t.Optional(t.String({ format: 'uri' })),
    }),
  ),
  tasks: t.Optional(t.String({ format: 'uri' })),
  checks: t.Optional(t.String({ format: 'uri' })),
  telegraf: t.Optional(t.Object({ plugins: t.Optional(t.String({ format: 'uri' })) })),
  telegrafs: t.Optional(t.String({ format: 'uri' })),
  plugins: t.Optional(t.String({ format: 'uri' })),
  users: t.Optional(t.String({ format: 'uri' })),
  write: t.Optional(t.String({ format: 'uri' })),
  delete: t.Optional(t.String({ format: 'uri' })),
})

export const ErrorSchema = t.Object({
  code: t.Readonly(
    t.UnionEnum(
      [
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
      ],
      {
        description: 'code is the machine-readable error code.',
        readOnly: true,
        default: undefined,
      },
    ),
  ),
  message: t.ReadonlyOptional(t.String({ description: 'Human-readable message.', readOnly: true })),
  op: t.ReadonlyOptional(
    t.String({
      description:
        'Describes the logical code operation when the error occurred. Useful for debugging.',
      readOnly: true,
    }),
  ),
  err: t.ReadonlyOptional(
    t.String({
      description:
        'Stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    }),
  ),
})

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
  message: t.ReadonlyOptional(t.String({ description: 'Human-readable message.', readOnly: true })),
  op: t.ReadonlyOptional(
    t.String({
      description:
        'Describes the logical code operation when the error occurred. Useful for debugging.',
      readOnly: true,
    }),
  ),
  err: t.ReadonlyOptional(
    t.String({
      description:
        'Stack of errors that occurred during processing of the request. Useful for debugging.',
      readOnly: true,
    }),
  ),
  line: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'First line in the request body that contains malformed data.',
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
  message: t.Readonly(t.String({ description: 'Human-readable message.', readOnly: true })),
})

export const FieldSchema = t.Recursive((Self) =>
  t.Object({
    value: t.Optional(
      t.String({
        description:
          'value is the value of the field.  Meaning of the value is implied by the `type` key',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['func', 'field', 'integer', 'number', 'regex', 'wildcard'], {
        description:
          '`type` describes the field type. `func` is a function. `field` is a field reference.',
        default: undefined,
      }),
    ),
    alias: t.Optional(
      t.String({
        description:
          'Alias overrides the field name in the returned response.  Applies only if type is `func`',
      }),
    ),
    args: t.Optional(t.Array(Self, { description: 'Args are the arguments to the function' })),
  }),
)

export const ViewSchema = t.Object({
  links: t.ReadonlyOptional(t.Object({ self: t.Optional(t.String()) }, { readOnly: true })),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  name: t.String(),
  properties: ViewPropertiesSchema,
})

export const ViewsSchema = t.Object({
  links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
  views: t.Optional(t.Array(ViewSchema)),
})

export const CellUpdateSchema = t.Object({
  x: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  y: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  w: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  h: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CreateCellSchema = t.Object({
  name: t.Optional(t.String()),
  x: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  y: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  w: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  h: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  usingView: t.Optional(t.String({ description: 'Makes a copy of the provided view.' })),
})

export const AnalyzeQueryResponseSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        line: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        column: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        character: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        message: t.Optional(t.String()),
      }),
    ),
  ),
})

export const CellSchema = t.Object({
  id: t.Optional(t.String()),
  links: t.Optional(t.Object({ self: t.Optional(t.String()), view: t.Optional(t.String()) })),
  x: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  y: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  w: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  h: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  viewID: t.Optional(t.String({ description: 'The reference to a view from the views API.' })),
})

export const CellWithViewPropertiesSchema = t.Intersect([
  CellSchema,
  t.Object({ name: t.Optional(t.String()), properties: t.Optional(ViewPropertiesSchema) }),
])

export const CellsWithViewPropertiesSchema = t.Array(CellWithViewPropertiesSchema)

export const CellsSchema = t.Array(CellSchema)

export const SecretsSchema = t.Record(t.String(), t.String(), { example: { apikey: 'abc123xyz' } })

export const SecretKeysSchema = t.Object({ secrets: t.Optional(t.Array(t.String())) })

export const SecretKeysResponseSchema = t.Intersect([
  SecretKeysSchema,
  t.Object({
    links: t.ReadonlyOptional(
      t.Object({ self: t.Optional(t.String()), org: t.Optional(t.String()) }, { readOnly: true }),
    ),
  }),
])

export const CreateDashboardRequestSchema = t.Object({
  orgID: t.String({ description: 'The ID of the organization that owns the dashboard.' }),
  name: t.String({ description: 'The user-facing name of the dashboard.' }),
  description: t.Optional(
    t.String({ description: 'The user-facing description of the dashboard.' }),
  ),
})

export const DashboardWithViewPropertiesSchema = t.Intersect([
  CreateDashboardRequestSchema,
  t.Object({
    links: t.Optional(
      t.Object(
        {
          self: t.Optional(LinkSchema),
          cells: t.Optional(LinkSchema),
          members: t.Optional(LinkSchema),
          owners: t.Optional(LinkSchema),
          labels: t.Optional(LinkSchema),
          org: t.Optional(LinkSchema),
        },
        {
          example: {
            self: '/api/v2/dashboards/1',
            cells: '/api/v2/dashboards/1/cells',
            owners: '/api/v2/dashboards/1/owners',
            members: '/api/v2/dashboards/1/members',
            labels: '/api/v2/dashboards/1/labels',
            org: '/api/v2/labels/1',
          },
        },
      ),
    ),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    meta: t.Optional(
      t.Object({ createdAt: t.Optional(t.Date()), updatedAt: t.Optional(t.Date()) }),
    ),
    cells: t.Optional(CellsWithViewPropertiesSchema),
    labels: t.Optional(LabelsSchema),
  }),
])

export const DashboardSchema = t.Intersect([
  CreateDashboardRequestSchema,
  t.Object({
    links: t.Optional(
      t.Object(
        {
          self: t.Optional(LinkSchema),
          cells: t.Optional(LinkSchema),
          members: t.Optional(LinkSchema),
          owners: t.Optional(LinkSchema),
          labels: t.Optional(LinkSchema),
          org: t.Optional(LinkSchema),
        },
        {
          example: {
            self: '/api/v2/dashboards/1',
            cells: '/api/v2/dashboards/1/cells',
            owners: '/api/v2/dashboards/1/owners',
            members: '/api/v2/dashboards/1/members',
            labels: '/api/v2/dashboards/1/labels',
            org: '/api/v2/labels/1',
          },
        },
      ),
    ),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    meta: t.Optional(
      t.Object({ createdAt: t.Optional(t.Date()), updatedAt: t.Optional(t.Date()) }),
    ),
    cells: t.Optional(CellsSchema),
    labels: t.Optional(LabelsSchema),
  }),
])

export const DashboardsSchema = t.Object({
  links: t.Optional(LinksSchema),
  dashboards: t.Optional(t.Array(DashboardSchema)),
})

export const TelegrafPluginRequestSchema = t.Object({
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  plugins: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String()),
        name: t.Optional(t.String()),
        alias: t.Optional(t.String()),
        description: t.Optional(t.String()),
        config: t.Optional(t.String()),
      }),
    ),
  ),
  metadata: t.Optional(t.Object({ buckets: t.Optional(t.Array(t.String())) })),
  config: t.Optional(t.String()),
  orgID: t.Optional(t.String()),
})

export const TelegrafSchema = t.Intersect([
  TelegrafRequestSchema,
  t.Object({
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    links: t.ReadonlyOptional(
      t.Object(
        {
          self: t.Optional(LinkSchema),
          labels: t.Optional(LinkSchema),
          members: t.Optional(LinkSchema),
          owners: t.Optional(LinkSchema),
        },
        {
          example: {
            self: '/api/v2/telegrafs/1',
            lables: '/api/v2/telegrafs/1/labels',
            owners: '/api/v2/telegrafs/1/owners',
            members: '/api/v2/telegrafs/1/members',
          },
          readOnly: true,
        },
      ),
    ),
    labels: t.ReadonlyOptional(LabelsSchema),
  }),
])

export const TelegrafsSchema = t.Object({ configurations: t.Optional(t.Array(TelegrafSchema)) })

export const TelegrafPluginSchema = t.Object({
  type: t.Optional(t.String()),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  config: t.Optional(t.String()),
})

export const TelegrafPluginsSchema = t.Object({
  version: t.Optional(t.String()),
  os: t.Optional(t.String()),
  plugins: t.Optional(t.Array(TelegrafPluginSchema)),
})

export const IsOnboardingSchema = t.Object({
  allowed: t.Optional(
    t.Boolean({
      description:
        "If `true`, the InfluxDB instance hasn't had initial setup;\n`false` otherwise.\n",
    }),
  ),
})

export const PasswordResetBodySchema = t.Object({ password: t.String() })

export const AddResourceMemberRequestBodySchema = t.Object({
  id: t.String({ description: 'The ID of the user to add to the resource.\n' }),
  name: t.Optional(t.String({ description: 'The name of the user to add to the resource.\n' })),
})

export const HealthCheckMeasureSchema = t.Object(
  { unit: t.String({ example: 'shards' }) },
  {
    additionalProperties: t.Number(),
    example: { completed: 94, total: 200, unit: 'shards' },
    description:
      'A measure group: one or more numeric values that share a unit.\nDurations are float seconds with `unit: seconds`.\n',
  },
)

export const HealthCheckSchema = t.Recursive((Self) =>
  t.Object(
    {
      name: t.String(),
      message: t.Optional(
        t.String({
          description: 'Status detail. For a failing check, may contain the raw error text.\n',
        }),
      ),
      checks: t.Optional(t.Array(Self)),
      status: t.UnionEnum(['pass', 'fail'], { default: undefined }),
      version: t.Optional(
        t.String({ description: 'Build version. Returned only at the top level.' }),
      ),
      commit: t.Optional(
        t.String({ description: 'Build commit. Returned only at the top level.' }),
      ),
    },
    {
      additionalProperties: HealthCheckMeasureSchema,
      description:
        'A health check.\nA check can also report measure groups, such as `progress` or `failures`.\nEach key other than `name`, `status`, `message`, and `checks` whose value\nis an object is a measure group.\n',
    },
  ),
)

export const ReadySchema = t.Object({
  status: t.Optional(t.UnionEnum(['ready', 'starting'], { default: undefined })),
  started: t.Optional(t.Date({ example: '2019-03-13T10:09:33.891196-04:00' })),
  up: t.Optional(t.String({ example: '14m45.911966424s' })),
  uptime: t.Optional(HealthCheckMeasureSchema),
  checks: t.Optional(
    t.Array(HealthCheckSchema, {
      description: "Ready gates that haven't passed.\nOmitted when `status` is `ready`.\n",
    }),
  ),
})

export const LabelCreateRequestSchema = t.Object({
  orgID: t.String(),
  name: t.String(),
  properties: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { color: 'ffb3b3', description: 'this is a description' },
      description:
        'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
    }),
  ),
})

export const LabelUpdateSchema = t.Object({
  name: t.Optional(t.String()),
  properties: t.Optional(
    t.Record(
      t.String(),
      t.String({
        description:
          'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
      }),
      { example: { color: 'ffb3b3', description: 'this is a description' } },
    ),
  ),
})

export const LabelMappingSchema = t.Object(
  { labelID: t.String({ description: 'A label ID.\nSpecifies the label to attach.\n' }) },
  { description: 'A _label mapping_ contains a `label` ID to attach to a resource.' },
)

export const LabelsResponseSchema = t.Object({
  labels: t.Optional(LabelsSchema),
  links: t.Optional(LinksSchema),
})

export const LabelResponseSchema = t.Object({
  label: t.Optional(LabelSchema),
  links: t.Optional(LinksSchema),
})

export const ASTResponseSchema = t.Object(
  { ast: t.Optional(PackageSchema) },
  { description: 'Contains the AST for the supplied Flux query' },
)

export const WritePrecisionSchema = t.UnionEnum(['ms', 's', 'us', 'ns'], { default: undefined })

export const FluxResponseSchema = t.Object(
  { flux: t.Optional(t.String()) },
  { description: 'Rendered flux that backs the check or notification.' },
)

export const CheckPatchSchema = t.Object({
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
})

export const PostCheckSchema = CheckDiscriminatorSchema

export const ChecksSchema = t.Object({
  checks: t.Optional(t.Array(CheckSchema)),
  links: t.Optional(LinksSchema),
})

export const RuleStatusLevelSchema = t.UnionEnum(['UNKNOWN', 'OK', 'INFO', 'CRIT', 'WARN', 'ANY'], {
  description: 'The state to record if check matches a criteria.',
  default: undefined,
})

export const NotificationRuleUpdateSchema = t.Object({
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
})

export const TagRuleSchema = t.Object({
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(['equal', 'notequal', 'equalregex', 'notequalregex'], { default: undefined }),
  ),
})

export const StatusRuleSchema = t.Object({
  currentLevel: t.Optional(RuleStatusLevelSchema),
  previousLevel: t.Optional(RuleStatusLevelSchema),
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  period: t.Optional(t.String()),
})

export const NotificationRuleBaseSchema = t.Object({
  latestCompleted: t.ReadonlyOptional(
    t.Date({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      readOnly: true,
    }),
  ),
  lastRunStatus: t.ReadonlyOptional(
    t.UnionEnum(['failed', 'success', 'canceled'], { readOnly: true, default: undefined }),
  ),
  lastRunError: t.ReadonlyOptional(t.String({ readOnly: true })),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  endpointID: t.String(),
  orgID: t.String({ description: 'The ID of the organization that owns this notification rule.' }),
  taskID: t.Optional(
    t.String({ description: 'The ID of the task associated with this notification rule.' }),
  ),
  ownerID: t.ReadonlyOptional(
    t.String({
      description: 'The ID of creator used to create this notification rule.',
      readOnly: true,
    }),
  ),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  status: TaskStatusTypeSchema,
  name: t.String({ description: 'Human-readable name describing the notification rule.' }),
  sleepUntil: t.Optional(t.String()),
  every: t.Optional(t.String({ description: 'The notification repetition interval.' })),
  offset: t.Optional(
    t.String({ description: 'Duration to delay after the schedule, before executing check.' }),
  ),
  runbookLink: t.Optional(t.String()),
  limitEvery: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Don't notify me more than <limit> times every <limitEvery> seconds. If set, limit cannot be empty.",
    }),
  ),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Don't notify me more than <limit> times every <limitEvery> seconds. If set, limitEvery cannot be empty.",
    }),
  ),
  tagRules: t.Optional(
    t.Array(TagRuleSchema, {
      description: 'List of tag rules the notification rule attempts to match.',
    }),
  ),
  description: t.Optional(
    t.String({ description: 'An optional description of the notification rule.' }),
  ),
  statusRules: t.Array(StatusRuleSchema, {
    minItems: 1,
    description: 'List of status rules the notification rule attempts to match.',
  }),
  labels: t.Optional(LabelsSchema),
  links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(LinkSchema),
        labels: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
        query: t.Optional(LinkSchema),
      },
      {
        example: {
          self: '/api/v2/notificationRules/1',
          labels: '/api/v2/notificationRules/1/labels',
          members: '/api/v2/notificationRules/1/members',
          owners: '/api/v2/notificationRules/1/owners',
          query: '/api/v2/notificationRules/1/query',
        },
        readOnly: true,
      },
    ),
  ),
})

export const SlackNotificationRuleBaseSchema = t.Object({
  type: t.Literal('slack'),
  channel: t.Optional(t.String()),
  messageTemplate: t.String(),
})

export const SlackNotificationRuleSchema = t.Intersect([
  NotificationRuleBaseSchema,
  SlackNotificationRuleBaseSchema,
])

export const SMTPNotificationRuleBaseSchema = t.Object({
  type: t.Literal('smtp'),
  subjectTemplate: t.String(),
  bodyTemplate: t.Optional(t.String()),
  to: t.String(),
})

export const SMTPNotificationRuleSchema = t.Intersect([
  NotificationRuleBaseSchema,
  SMTPNotificationRuleBaseSchema,
])

export const PagerDutyNotificationRuleBaseSchema = t.Object({
  type: t.Literal('pagerduty'),
  messageTemplate: t.String(),
})

export const PagerDutyNotificationRuleSchema = t.Intersect([
  NotificationRuleBaseSchema,
  PagerDutyNotificationRuleBaseSchema,
])

export const HTTPNotificationRuleBaseSchema = t.Object({
  type: t.Literal('http'),
  url: t.Optional(t.String()),
})

export const HTTPNotificationRuleSchema = t.Intersect([
  NotificationRuleBaseSchema,
  HTTPNotificationRuleBaseSchema,
])

export const TelegramNotificationRuleBaseSchema = t.Object({
  type: t.Literal('telegram', {
    description: 'The discriminator between other types of notification rules is "telegram".',
  }),
  messageTemplate: t.String({ description: 'The message template as a flux interpolated string.' }),
  parseMode: t.Optional(
    t.UnionEnum(['MarkdownV2', 'HTML', 'Markdown'], {
      description:
        'Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options. Defaults to "MarkdownV2".',
      default: undefined,
    }),
  ),
  disableWebPagePreview: t.Optional(
    t.Boolean({
      description:
        'Disables preview of web links in the sent messages when "true". Defaults to "false".',
    }),
  ),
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

export const PostNotificationRuleSchema = NotificationRuleDiscriminatorSchema

export const NotificationRulesSchema = t.Object({
  notificationRules: t.Optional(t.Array(NotificationRuleSchema)),
  links: t.Optional(LinksSchema),
})

export const NotificationEndpointUpdateSchema = t.Object({
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
})

export const NotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export const PostNotificationEndpointSchema = NotificationEndpointDiscriminatorSchema

export const NotificationEndpointsSchema = t.Object({
  notificationEndpoints: t.Optional(t.Array(NotificationEndpointSchema)),
  links: t.Optional(LinksSchema),
})

export const DBRPSchema = t.Object({
  id: t.Readonly(
    t.String({
      description:
        'The resource ID that InfluxDB uses to uniquely identify the database retention policy (DBRP) mapping.\n',
      readOnly: true,
    }),
  ),
  orgID: t.String({
    description:
      'An organization ID.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization) that owns the mapping.\n',
  }),
  bucketID: t.String({
    description: 'A bucket ID.\nIdentifies the bucket used as the target for the translation.\n',
  }),
  database: t.String({ description: 'A database name.\nIdentifies the InfluxDB v1 database.\n' }),
  retention_policy: t.String({
    description:
      'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
  }),
  default: t.Boolean({
    description:
      "If set to `true`, this DBRP mapping is the default retention policy\nfor the database (specified by the `database` property's value).\n",
  }),
  virtual: t.Optional(
    t.Boolean({
      description:
        'Indicates an autogenerated, virtual mapping based on the bucket name. Currently only available in OSS.',
    }),
  ),
  links: t.Optional(LinksSchema),
})

export const DBRPsSchema = t.Object({ content: t.Optional(t.Array(DBRPSchema)) })

export const DBRPUpdateSchema = t.Object({
  retention_policy: t.Optional(
    t.String({
      description:
        'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
    }),
  ),
  default: t.Optional(
    t.Boolean({
      description:
        "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\nTo remove the default mapping, set to `false`.\n",
    }),
  ),
})

export const DBRPCreateSchema = t.Object({
  org: t.Optional(
    t.String({
      description:
        'An organization name.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization) that owns the mapping.\n',
    }),
  ),
  orgID: t.Optional(
    t.String({
      description:
        'An organization ID.\nIdentifies the [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization) that owns the mapping.\n',
    }),
  ),
  bucketID: t.String({
    description: 'A bucket ID.\nIdentifies the bucket used as the target for the translation.\n',
  }),
  database: t.String({ description: 'A database name.\nIdentifies the InfluxDB v1 database.\n' }),
  retention_policy: t.String({
    description:
      'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
  }),
  default: t.Optional(
    t.Boolean({
      description:
        "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\n",
    }),
  ),
})

export const DBRPGetSchema = t.Object({ content: t.Optional(DBRPSchema) })

export const UserSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  name: t.String(),
  status: t.Optional(
    t.UnionEnum(['active', 'inactive'], {
      description: 'If inactive the user is inactive.',
      default: 'active',
    }),
  ),
  role: t.Optional(t.UnionEnum(['owner', 'member'], { default: undefined })),
  org_id: t.Optional(t.String()),
})

export const UsersSchema = t.Object({
  links: t.Optional(t.Object({ self: t.Optional(t.String({ format: 'uri' })) })),
  users: t.Optional(t.Array(UserResponseSchema)),
})

export const LimitSchema = t.Object(
  {
    orgID: t.Optional(t.String()),
    rate: t.Object({
      queryTime: t.Integer({ maximum: 9007199254740991, description: 'Query Time in nanoseconds' }),
      readKBs: t.Integer({
        maximum: 9007199254740991,
        description: 'Query limit in kb/sec. 0 is unlimited.',
      }),
      concurrentReadRequests: t.Integer({
        maximum: 9007199254740991,
        description: 'Allowed concurrent queries. 0 is unlimited.',
      }),
      writeKBs: t.Integer({
        maximum: 9007199254740991,
        description: 'Write limit in kb/sec. 0 is unlimited.',
      }),
      concurrentWriteRequests: t.Integer({
        maximum: 9007199254740991,
        description: 'Allowed concurrent writes. 0 is unlimited.',
      }),
      cardinality: t.Integer({
        maximum: 9007199254740991,
        description: 'Allowed organization total cardinality. 0 is unlimited.',
      }),
      concurrentDeleteRequests: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Allowed organization concurrent outstanding delete requests.',
        }),
      ),
      deleteRequestsPerSecond: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Allowed organization delete request rate.',
        }),
      ),
    }),
    bucket: t.Object({
      maxBuckets: t.Integer({ maximum: 9007199254740991 }),
      maxRetentionDuration: t.Integer({
        maximum: 9007199254740991,
        description: 'Max bucket retention duration in nanoseconds. 0 is unlimited.',
      }),
    }),
    task: t.Object({ maxTasks: t.Integer({ maximum: 9007199254740991 }) }),
    dashboard: t.Object({ maxDashboards: t.Integer({ maximum: 9007199254740991 }) }),
    check: t.Object({ maxChecks: t.Integer({ maximum: 9007199254740991 }) }),
    notificationRule: t.Object({
      maxNotifications: t.Integer({ maximum: 9007199254740991 }),
      blockedNotificationRules: t.Optional(
        t.String({
          example: 'http,pagerduty',
          description: 'comma separated list of notification rules',
        }),
      ),
    }),
    notificationEndpoint: t.Object({
      blockedNotificationEndpoints: t.Optional(
        t.String({
          example: 'http,pagerduty',
          description: 'comma separated list of notification endpoints',
        }),
      ),
    }),
    stack: t.Optional(t.Object({ enabled: t.Boolean() })),
    timeout: t.Optional(
      t.Object({
        queryUnconditionalTimeoutSeconds: t.Integer({ maximum: 9007199254740991 }),
        queryidleWriteTimeoutSeconds: t.Integer({ maximum: 9007199254740991 }),
      }),
    ),
    ioxQuery: t.Optional(
      t.Object({
        partitions: t.Integer({ maximum: 9007199254740991 }),
        parquetFiles: t.Integer({ maximum: 9007199254740991 }),
      }),
    ),
    features: t.Optional(
      t.Object({
        allowDelete: t.Optional(t.Boolean({ description: 'allow delete predicate endpoint' })),
      }),
    ),
  },
  { description: 'These are org limits similar to those configured in/by quartz.' },
)

export const OnboardingRequestSchema = t.Object({
  username: t.String(),
  password: t.Optional(t.String()),
  org: t.String(),
  bucket: t.String(),
  retentionPeriodHrs: t.Optional(t.Integer({ maximum: 9007199254740991, deprecated: true })),
  retentionPeriodSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  limit: t.Optional(LimitSchema),
})

export const OnboardingResponseSchema = t.Object({
  user: t.Optional(UserResponseSchema),
  org: t.Optional(OrganizationSchema),
  bucket: t.Optional(BucketSchema),
  auth: t.Optional(AuthorizationSchema),
})

export const VariableSchema = t.Object({
  links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(t.String({ format: 'uri' })),
        org: t.Optional(t.String({ format: 'uri' })),
        labels: t.Optional(t.String({ format: 'uri' })),
      },
      { readOnly: true },
    ),
  ),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  orgID: t.String(),
  name: t.String(),
  description: t.Optional(t.String()),
  selected: t.Optional(t.Array(t.String())),
  sort_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  labels: t.Optional(LabelsSchema),
  arguments: VariablePropertiesSchema,
  createdAt: t.Optional(t.Date()),
  updatedAt: t.Optional(t.Date()),
})

export const VariablesSchema = t.Object(
  { variables: t.Optional(t.Array(VariableSchema)) },
  {
    example: {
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
  },
)

export const ColumnDataTypeSchema = t.UnionEnum(
  ['integer', 'float', 'boolean', 'string', 'unsigned'],
  { default: undefined },
)

export const ColumnSemanticTypeSchema = t.UnionEnum(['timestamp', 'tag', 'field'], {
  default: undefined,
})

export const MeasurementSchemaColumnSchema = t.Object(
  { name: t.String(), type: ColumnSemanticTypeSchema, dataType: t.Optional(ColumnDataTypeSchema) },
  {
    example: { name: 'time', type: 'integer', format: 'unix timestamp' },
    description: 'Definition of a measurement schema column.',
  },
)

export const MeasurementSchemaSchema = t.Object(
  {
    id: t.Readonly(t.String({ readOnly: true })),
    orgID: t.Optional(t.String({ description: 'The ID of the organization.' })),
    bucketID: t.Optional(
      t.String({
        description: 'The ID of the bucket that the measurement schema is associated with.',
      }),
    ),
    name: t.String(),
    columns: t.Array(MeasurementSchemaColumnSchema, {
      description: 'Ordered collection of column definitions.',
    }),
    createdAt: t.Readonly(t.Date({ readOnly: true })),
    updatedAt: t.Readonly(t.Date({ readOnly: true })),
  },
  {
    example: {
      id: '1a3c5e7f9b0a8642',
      orgID: '0a3c5e7f9b0a0001',
      bucketID: 'ba3c5e7f9b0a0010',
      name: 'cpu',
      columns: [
        { name: 'time', type: 'integer', format: 'unix timestamp' },
        { name: 'host', type: 'tag' },
        { name: 'region', type: 'tag' },
        { name: 'usage_user', type: 'field', dataType: 'float' },
        { name: 'usage_user', type: 'field', dataType: 'float' },
      ],
      createdAt: '2021-01-21T00:48:40.993Z',
      updatedAt: '2021-01-21T00:48:40.993Z',
    },
    description: 'Definition of a measurement schema.',
  },
)

export const MeasurementSchemaCreateRequestSchema = t.Object(
  {
    name: t.String({
      description:
        'The [measurement](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#measurement)\nname.\n',
    }),
    columns: t.Array(MeasurementSchemaColumnSchema, {
      description: 'Ordered collection of column definitions.',
    }),
  },
  {
    example: {
      name: 'cpu',
      columns: [
        { name: 'time', type: 'integer', format: 'unix timestamp' },
        { name: 'host', type: 'tag' },
        { name: 'region', type: 'tag' },
        { name: 'usage_user', type: 'field', dataType: 'float' },
        { name: 'usage_user', type: 'field', dataType: 'float' },
      ],
    },
    description: 'Create a new measurement schema.',
  },
)

export const MeasurementSchemaListSchema = t.Object(
  { measurementSchemas: t.Array(MeasurementSchemaSchema) },
  {
    example: {
      measurementSchemas: [
        {
          id: '1a3c5e7f9b0a8642',
          orgID: '0a3c5e7f9b0a0001',
          bucketID: 'ba3c5e7f9b0a0010',
          name: 'cpu',
          createdAt: '2021-01-21T00:48:40.993Z',
          updatedAt: '2021-01-21T00:48:40.993Z',
        },
        {
          id: '1a3c5e7f9b0a8643',
          orgID: '0a3c5e7f9b0a0001',
          bucketID: 'ba3c5e7f9b0a0010',
          name: 'memory',
          createdAt: '2021-01-21T00:48:40.993Z',
          updatedAt: '2021-01-21T00:48:40.993Z',
        },
        {
          id: '1a3c5e7f9b0a8644',
          orgID: '0a3c5e7f9b0a0001',
          bucketID: 'ba3c5e7f9b0a0010',
          name: 'disk',
          createdAt: '2021-01-21T00:48:40.993Z',
          updatedAt: '2021-01-21T00:48:40.993Z',
        },
      ],
    },
    description: 'A list of measurement schemas returning summary information',
  },
)

export const MeasurementSchemaUpdateRequestSchema = t.Object(
  {
    columns: t.Array(MeasurementSchemaColumnSchema, {
      description: 'An ordered collection of column definitions',
    }),
  },
  {
    example: {
      columns: [
        { name: 'time', type: 'integer', format: 'unix timestamp' },
        { name: 'host', type: 'tag' },
        { name: 'region', type: 'tag' },
        { name: 'usage_user', type: 'field', dataType: 'float' },
        { name: 'usage_user', type: 'field', dataType: 'float' },
      ],
    },
    description: 'Update an existing measurement schema',
  },
)

export const TaskSchema = t.Object({
  id: t.Readonly(t.String({ readOnly: true })),
  orgID: t.String({
    description:
      'An [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization) ID.\nSpecifies the organization that owns the task.\n',
  }),
  org: t.Optional(
    t.String({
      description:
        'An [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization) name.\nSpecifies the organization that owns the task.\n',
    }),
  ),
  name: t.String({ description: 'The name of the task.' }),
  ownerID: t.Optional(
    t.String({
      description:
        'A [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) ID.\nSpecifies the owner of the task.\n\nTo find a user ID, you can use the\n[`GET /api/v2/users` endpoint](#operation/GetUsers) to\nlist users.\n',
    }),
  ),
  description: t.Optional(t.String({ description: 'A description of the task.' })),
  status: t.Optional(TaskStatusTypeSchema),
  labels: t.Optional(LabelsSchema),
  authorizationID: t.Optional(
    t.String({
      description:
        'An authorization ID.\nSpecifies the authorization used when the task communicates with the query engine.\n\nTo find an authorization ID, use the\n[`GET /api/v2/authorizations` endpoint](#operation/GetAuthorizations) to\nlist authorizations.\n',
    }),
  ),
  flux: t.Optional(
    t.String({
      description:
        "The Flux script that the task executes.\n\n#### Limitations\n  - If you use the `flux` property, you can't use the `scriptID` and `scriptParameters` properties.\n",
    }),
  ),
  every: t.Optional(
    t.String({
      format: 'duration',
      description:
        'The interval ([duration literal](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)) at which the task runs. `every` also determines when the task first runs, depending on the specified time.',
    }),
  ),
  cron: t.Optional(
    t.String({
      description:
        'A [Cron expression](https://en.wikipedia.org/wiki/Cron#Overview) that defines the schedule on which the task runs. InfluxDB uses the system time when evaluating Cron expressions.',
    }),
  ),
  offset: t.Optional(
    t.String({
      format: 'duration',
      description:
        'A [duration](https://docs.influxdata.com/flux/v0.x/spec/lexical-elements/#duration-literals) to delay execution of the task after the scheduled time has elapsed. `0` removes the offset.',
    }),
  ),
  latestCompleted: t.ReadonlyOptional(
    t.Date({
      description:
        'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run.',
      readOnly: true,
    }),
  ),
  lastRunStatus: t.ReadonlyOptional(
    t.UnionEnum(['failed', 'success', 'canceled'], { readOnly: true, default: undefined }),
  ),
  lastRunError: t.ReadonlyOptional(t.String({ readOnly: true })),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(LinkSchema),
        owners: t.Optional(LinkSchema),
        members: t.Optional(LinkSchema),
        runs: t.Optional(LinkSchema),
        logs: t.Optional(LinkSchema),
        labels: t.Optional(LinkSchema),
      },
      {
        example: {
          self: '/api/v2/tasks/1',
          owners: '/api/v2/tasks/1/owners',
          members: '/api/v2/tasks/1/members',
          labels: '/api/v2/tasks/1/labels',
          runs: '/api/v2/tasks/1/runs',
          logs: '/api/v2/tasks/1/logs',
        },
        readOnly: true,
      },
    ),
  ),
  scriptID: t.Optional(
    t.String({
      description:
        "A script ID.\nSpecifies the [invokable script](#tag/Invokable-Scripts) that the task executes.\n\n#### Limitations\n\n- If you use the `scriptID` property, you can't use the `flux` property.\n\n#### Related guides\n\n- [Create a task that references a script](https://docs.influxdata.com/influxdb/cloud/process-data/manage-tasks/create-task/#create-a-task-that-references-a-script)\n",
    }),
  ),
  scriptParameters: t.Optional(
    t.Object(
      {},
      {
        description:
          "Key-value pairs for `params` in the script.\nDefines the invocation parameter values passed to the script specified by `scriptID`.\nWhen running the task, InfluxDB executes the script with the parameters\nyou provide.\n\n#### Limitations\n\n- To use `scriptParameters`, you must provide a `scriptID`.\n- If you use the `scriptID` and `scriptParameters` properties, you can't use the `flux` property.\n",
      },
    ),
  ),
})

export const TasksSchema = t.Object({
  links: t.ReadonlyOptional(LinksSchema),
  tasks: t.Optional(t.Array(TaskSchema)),
})

export const TaskCreateRequestSchema = t.Object({
  orgID: t.Optional(t.String({ description: 'The ID of the organization that owns the task.' })),
  org: t.Optional(t.String({ description: 'The name of the organization that owns the task.' })),
  status: t.Optional(TaskStatusTypeSchema),
  flux: t.Optional(
    t.String({
      description:
        "The Flux script that the task runs.\n\n#### Limitations\n\n- If you use the `flux` property, you can't use the `scriptID` and `scriptParameters` properties.\n",
    }),
  ),
  description: t.Optional(t.String({ description: 'The description of the task.' })),
  scriptID: t.Optional(
    t.String({
      description:
        "The ID of the script that the task runs.\n\n#### Limitations\n\n- If you use the `scriptID` property, you can't use the `flux` property.\n",
    }),
  ),
  scriptParameters: t.Optional(
    t.Object(
      {},
      {
        description:
          "The parameter key-value pairs passed to the script (referenced by `scriptID`) during the task run.\n\n#### Limitations\n\n- `scriptParameters` requires `scriptID`.\n- If you use the `scriptID` and `scriptParameters` properties, you can't use the `flux` property.\n",
      },
    ),
  ),
  name: t.Optional(t.String({ description: 'The name of the task' })),
  every: t.Optional(
    t.String({
      description:
        'The interval ([duration literal](https://docs.influxdata.com/flux/v0.x/spec/lexical-elements/#duration-literals))) at which the task runs.\n`every` also determines when the task first runs, depending on the specified time.\n',
    }),
  ),
  cron: t.Optional(
    t.String({
      description:
        'A [Cron expression](https://en.wikipedia.org/wiki/Cron#Overview) that defines the schedule on which the task runs. InfluxDB bases cron runs on the system time.',
    }),
  ),
  offset: t.Optional(
    t.String({
      format: 'duration',
      description:
        'A [duration](https://docs.influxdata.com/flux/v0.x/spec/lexical-elements/#duration-literals) to delay execution of the task after the scheduled time has elapsed. `0` removes the offset.',
    }),
  ),
})

export const TaskUpdateRequestSchema = t.Object({
  status: t.Optional(TaskStatusTypeSchema),
  flux: t.Optional(t.String({ description: 'Update the Flux script that the task runs.' })),
  name: t.Optional(t.String({ description: "Update the 'name' option in the flux script." })),
  every: t.Optional(t.String({ description: "Update the 'every' option in the flux script." })),
  cron: t.Optional(t.String({ description: "Update the 'cron' option in the flux script." })),
  offset: t.Optional(t.String({ description: "Update the 'offset' option in the flux script." })),
  description: t.Optional(t.String({ description: 'Update the description of the task.' })),
  scriptID: t.Optional(t.String({ description: "Update the 'scriptID' of the task." })),
  scriptParameters: t.Optional(
    t.Object({}, { description: "Update the 'scriptParameters' of the task." }),
  ),
})
