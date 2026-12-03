import { t } from 'elysia'

export const InputParameterSchema = t.Object(
  {
    dataType: t.Optional(
      t.UnionEnum(
        [
          'DATA_TYPE_UNSPECIFIED',
          'INT',
          'SMALLINT',
          'DOUBLE',
          'DATE',
          'DATETIME',
          'TIME',
          'STRING',
          'LONG',
          'BOOLEAN',
          'DECIMAL',
          'UUID',
          'BLOB',
          'BIT',
          'TINYINT',
          'INTEGER',
          'BIGINT',
          'FLOAT',
          'REAL',
          'NUMERIC',
          'CHAR',
          'VARCHAR',
          'LONGVARCHAR',
          'TIMESTAMP',
          'NCHAR',
          'NVARCHAR',
          'LONGNVARCHAR',
          'NULL',
          'OTHER',
          'JAVA_OBJECT',
          'DISTINCT',
          'STRUCT',
          'ARRAY',
          'CLOB',
          'REF',
          'DATALINK',
          'ROWID',
          'BINARY',
          'VARBINARY',
          'LONGVARBINARY',
          'NCLOB',
          'SQLXML',
          'REF_CURSOR',
          'TIME_WITH_TIMEZONE',
          'TIMESTAMP_WITH_TIMEZONE',
        ],
        { description: 'The data type of the Parameter', default: undefined },
      ),
    ),
    defaultValue: t.Optional(t.Unknown()),
    description: t.Optional(t.String({ description: 'A brief description of the Parameter.' })),
    name: t.Optional(t.String({ description: 'Name of the Parameter.' })),
    nullable: t.Optional(t.Boolean({ description: 'Specifies whether a null value is allowed.' })),
  },
  {
    description:
      'Input Parameter message contains metadata about the parameters required for executing an Action.',
  },
)

export const ResultMetadataSchema = t.Object(
  {
    dataType: t.Optional(
      t.UnionEnum(
        [
          'DATA_TYPE_UNSPECIFIED',
          'INT',
          'SMALLINT',
          'DOUBLE',
          'DATE',
          'DATETIME',
          'TIME',
          'STRING',
          'LONG',
          'BOOLEAN',
          'DECIMAL',
          'UUID',
          'BLOB',
          'BIT',
          'TINYINT',
          'INTEGER',
          'BIGINT',
          'FLOAT',
          'REAL',
          'NUMERIC',
          'CHAR',
          'VARCHAR',
          'LONGVARCHAR',
          'TIMESTAMP',
          'NCHAR',
          'NVARCHAR',
          'LONGNVARCHAR',
          'NULL',
          'OTHER',
          'JAVA_OBJECT',
          'DISTINCT',
          'STRUCT',
          'ARRAY',
          'CLOB',
          'REF',
          'DATALINK',
          'ROWID',
          'BINARY',
          'VARBINARY',
          'LONGVARBINARY',
          'NCLOB',
          'SQLXML',
          'REF_CURSOR',
          'TIME_WITH_TIMEZONE',
          'TIMESTAMP_WITH_TIMEZONE',
        ],
        { description: 'The data type of the metadata field', default: undefined },
      ),
    ),
    description: t.Optional(
      t.String({ description: 'A brief description of the metadata field.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the metadata field.' })),
  },
  {
    description:
      'Result Metadata message contains metadata about the result returned after executing an Action.',
  },
)

export const ActionSchema = t.Object(
  {
    inputParameters: t.Optional(
      t.Array(InputParameterSchema, { description: 'List containing input parameter metadata.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the action.' })),
    resultMetadata: t.Optional(
      t.Array(ResultMetadataSchema, {
        description: 'List containing the metadata of result fields.',
      }),
    ),
  },
  {
    description:
      'Action message contains metadata information about a single action present in the external system.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const EntitySchema = t.Object(
  {
    fields: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Fields of the entity. The key is name of the field and the value contains the applicable `google.protobuf.Value` entry for this field.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of the Entity. Format: projects/{project}/locations/{location}/connections/{connection}/entityTypes/{type}/entities/{id}',
        readOnly: true,
      }),
    ),
  },
  { description: "'Entity row'/ 'Entity' refers to a single row of an entity type." },
)

export const ReferenceSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the reference field.' })),
  type: t.Optional(t.String({ description: 'Name of reference entity type.' })),
})

export const FieldSchema = t.Object(
  {
    additionalDetails: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The following map contains fields that are not explicitly mentioned above,this give connectors the flexibility to add new metadata fields.',
      }),
    ),
    dataType: t.Optional(
      t.UnionEnum(
        [
          'DATA_TYPE_UNSPECIFIED',
          'INT',
          'SMALLINT',
          'DOUBLE',
          'DATE',
          'DATETIME',
          'TIME',
          'STRING',
          'LONG',
          'BOOLEAN',
          'DECIMAL',
          'UUID',
          'BLOB',
          'BIT',
          'TINYINT',
          'INTEGER',
          'BIGINT',
          'FLOAT',
          'REAL',
          'NUMERIC',
          'CHAR',
          'VARCHAR',
          'LONGVARCHAR',
          'TIMESTAMP',
          'NCHAR',
          'NVARCHAR',
          'LONGNVARCHAR',
          'NULL',
          'OTHER',
          'JAVA_OBJECT',
          'DISTINCT',
          'STRUCT',
          'ARRAY',
          'CLOB',
          'REF',
          'DATALINK',
          'ROWID',
          'BINARY',
          'VARBINARY',
          'LONGVARBINARY',
          'NCLOB',
          'SQLXML',
          'REF_CURSOR',
          'TIME_WITH_TIMEZONE',
          'TIMESTAMP_WITH_TIMEZONE',
        ],
        { description: 'The data type of the Field.', default: undefined },
      ),
    ),
    defaultValue: t.Optional(t.Unknown()),
    description: t.Optional(t.String({ description: 'A brief description of the Field.' })),
    key: t.Optional(
      t.Boolean({
        description:
          'The following boolean field specifies if the current Field acts as a primary key or id if the parent is of type entity.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the Field.' })),
    nullable: t.Optional(t.Boolean({ description: 'Specifies whether a null value is allowed.' })),
    reference: t.Optional(ReferenceSchema),
  },
  { description: "Message contains EntityType's Field metadata." },
)

export const EntityTypeSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(FieldSchema, {
        description: 'List containing metadata information about each field of the entity type.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the entity type.' })),
  },
  {
    description:
      'EntityType message contains metadata information about a single entity type present in the external system.',
  },
)

export const ExecuteActionRequestSchema = t.Object(
  {
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Parameters for executing the action. The parameters can be key/value pairs or nested structs.',
      }),
    ),
  },
  { description: 'Request message for ActionService.ExecuteAction' },
)

export const ExecuteActionResponseSchema = t.Object(
  {
    results: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          "In the case of successful invocation of the specified action, the results Struct contains values based on the response of the action invoked. 1. If the action execution produces any entities as a result, they are returned as an array of Structs with the 'key' being the field name and the 'value' being the value of that field in each result row. { 'results': [{'key': 'value'}, ...] }",
      }),
    ),
  },
  { description: 'Response message for ActionService.ExecuteAction' },
)

export const QuerySchema = t.Object(
  { query: t.Optional(t.String({ description: 'Required. Sql query to execute.' })) },
  {
    description:
      'A wrapper around the SQL query statement. This is needed so that the JSON representation of ExecuteSqlQueryRequest has the following format: `{"query":"select *"}`.',
  },
)

export const ExecuteSqlQueryRequestSchema = t.Object(
  { query: t.Optional(QuerySchema) },
  {
    description:
      'An execute sql query request containing the query and the connection to execute it on.',
  },
)

export const ExecuteSqlQueryResponseSchema = t.Object(
  {
    results: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'In the case of successful execution of the query the response contains results returned by the external system. For example, the result rows of the query are contained in the \'results\' Struct list - "results": [ { "field1": "val1", "field2": "val2",.. },.. ] Each Struct row can contain fields any type of like nested Structs or lists.',
      }),
    ),
  },
  { description: 'A response returned by the connection after executing the sql query.' },
)

export const ListActionsResponseSchema = t.Object(
  {
    actions: t.Optional(t.Array(ActionSchema, { description: 'List of action metadata.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'Next page token if more actions available.' }),
    ),
    unsupportedActionNames: t.Optional(
      t.Array(t.String(), {
        description:
          'List of actions which contain unsupported Datatypes. Check datatype.proto for more information.',
      }),
    ),
  },
  { description: 'Response message for ActionService.ListActions' },
)

export const ListEntitiesResponseSchema = t.Object(
  {
    entities: t.Optional(t.Array(EntitySchema, { description: 'List containing entity rows.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'Next page token if more records are available.' }),
    ),
  },
  { description: 'Response message for EntityService.ListEntities' },
)

export const ListEntityTypesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Next page token if more entity types available.' }),
    ),
    types: t.Optional(
      t.Array(EntityTypeSchema, { description: 'List of metadata related to all entity types.' }),
    ),
    unsupportedTypeNames: t.Optional(
      t.Array(t.String(), {
        description:
          'List of entity type names which contain unsupported Datatypes. Check datatype.proto for more information.',
      }),
    ),
  },
  { description: 'Response message for EntityService.ListEntityTypes' },
)

export const UpdateEntitiesWithConditionsResponseSchema = t.Object(
  {
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Response returned by the external system.',
      }),
    ),
  },
  { description: 'Response message for EntityService.UpdateEntitiesWithConditions' },
)
