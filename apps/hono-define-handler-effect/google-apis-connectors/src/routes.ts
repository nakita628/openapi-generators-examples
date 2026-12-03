import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const InputParameterSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The data type of the Parameter' }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The following field specifies the default value of the Parameter provided by the external system if a value is not provided.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A brief description of the Parameter.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Parameter.' })),
  nullable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Specifies whether a null value is allowed.' }),
  ),
}).annotate({
  description:
    'Input Parameter message contains metadata about the parameters required for executing an Action.',
})

export type InputParameter = Schema.Schema.Type<typeof InputParameterSchema>

export const ResultMetadataSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The data type of the metadata field' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A brief description of the metadata field.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the metadata field.' })),
}).annotate({
  description:
    'Result Metadata message contains metadata about the result returned after executing an Action.',
})

export type ResultMetadata = Schema.Schema.Type<typeof ResultMetadataSchema>

export const ActionSchema = Schema.Struct({
  inputParameters: Schema.optionalKey(
    Schema.Array(InputParameterSchema).annotate({
      description: 'List containing input parameter metadata.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the action.' })),
  resultMetadata: Schema.optionalKey(
    Schema.Array(ResultMetadataSchema).annotate({
      description: 'List containing the metadata of result fields.',
    }),
  ),
}).annotate({
  description:
    'Action message contains metadata information about a single action present in the external system.',
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const EntitySchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'Fields of the entity. The key is name of the field and the value contains the applicable `google.protobuf.Value` entry for this field.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the Entity. Format: projects/{project}/locations/{location}/connections/{connection}/entityTypes/{type}/entities/{id}',
      readOnly: true,
    }),
  ),
}).annotate({ description: "'Entity row'/ 'Entity' refers to a single row of an entity type." })

export type Entity = Schema.Schema.Type<typeof EntitySchema>

export const ReferenceSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the reference field.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of reference entity type.' }),
  ),
})

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const FieldSchema = Schema.Struct({
  additionalDetails: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The following map contains fields that are not explicitly mentioned above,this give connectors the flexibility to add new metadata fields.',
    }),
  ),
  dataType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The data type of the Field.' }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The following field specifies the default value of the Field provided by the external system if a value is not provided.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A brief description of the Field.' }),
  ),
  key: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The following boolean field specifies if the current Field acts as a primary key or id if the parent is of type entity.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Field.' })),
  nullable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Specifies whether a null value is allowed.' }),
  ),
  reference: Schema.optionalKey(
    ReferenceSchema.annotate({
      description:
        'Reference captures the association between two different entity types. Value links to the reference of another entity type.',
    }),
  ),
}).annotate({ description: "Message contains EntityType's Field metadata." })

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const EntityTypeSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(FieldSchema).annotate({
      description: 'List containing metadata information about each field of the entity type.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the entity type.' })),
}).annotate({
  description:
    'EntityType message contains metadata information about a single entity type present in the external system.',
})

export type EntityType = Schema.Schema.Type<typeof EntityTypeSchema>

export const ExecuteActionRequestSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Parameters for executing the action. The parameters can be key/value pairs or nested structs.',
    }),
  ),
}).annotate({ description: 'Request message for ActionService.ExecuteAction' })

export type ExecuteActionRequest = Schema.Schema.Type<typeof ExecuteActionRequestSchema>

export const ExecuteActionResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ),
    ).annotate({
      description:
        "In the case of successful invocation of the specified action, the results Struct contains values based on the response of the action invoked. 1. If the action execution produces any entities as a result, they are returned as an array of Structs with the 'key' being the field name and the 'value' being the value of that field in each result row. { 'results': [{'key': 'value'}, ...] }",
    }),
  ),
}).annotate({ description: 'Response message for ActionService.ExecuteAction' })

export type ExecuteActionResponse = Schema.Schema.Type<typeof ExecuteActionResponseSchema>

export const QuerySchema = Schema.Struct({
  query: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Sql query to execute.' }),
  ),
}).annotate({
  description:
    'A wrapper around the SQL query statement. This is needed so that the JSON representation of ExecuteSqlQueryRequest has the following format: `{"query":"select *"}`.',
})

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const ExecuteSqlQueryRequestSchema = Schema.Struct({
  query: Schema.optionalKey(
    QuerySchema.annotate({
      description:
        'Required. SQL statement passed by clients like Integration Platform, the query is passed as-is to the driver used for interfacing with external systems.',
    }),
  ),
}).annotate({
  description:
    'An execute sql query request containing the query and the connection to execute it on.',
})

export type ExecuteSqlQueryRequest = Schema.Schema.Type<typeof ExecuteSqlQueryRequestSchema>

export const ExecuteSqlQueryResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ),
    ).annotate({
      description:
        'In the case of successful execution of the query the response contains results returned by the external system. For example, the result rows of the query are contained in the \'results\' Struct list - "results": [ { "field1": "val1", "field2": "val2",.. },.. ] Each Struct row can contain fields any type of like nested Structs or lists.',
    }),
  ),
}).annotate({ description: 'A response returned by the connection after executing the sql query.' })

export type ExecuteSqlQueryResponse = Schema.Schema.Type<typeof ExecuteSqlQueryResponseSchema>

export const ListActionsResponseSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(ActionSchema).annotate({ description: 'List of action metadata.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Next page token if more actions available.' }),
  ),
  unsupportedActionNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of actions which contain unsupported Datatypes. Check datatype.proto for more information.',
    }),
  ),
}).annotate({ description: 'Response message for ActionService.ListActions' })

export type ListActionsResponse = Schema.Schema.Type<typeof ListActionsResponseSchema>

export const ListEntitiesResponseSchema = Schema.Struct({
  entities: Schema.optionalKey(
    Schema.Array(EntitySchema).annotate({ description: 'List containing entity rows.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Next page token if more records are available.' }),
  ),
}).annotate({ description: 'Response message for EntityService.ListEntities' })

export type ListEntitiesResponse = Schema.Schema.Type<typeof ListEntitiesResponseSchema>

export const ListEntityTypesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Next page token if more entity types available.' }),
  ),
  types: Schema.optionalKey(
    Schema.Array(EntityTypeSchema).annotate({
      description: 'List of metadata related to all entity types.',
    }),
  ),
  unsupportedTypeNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of entity type names which contain unsupported Datatypes. Check datatype.proto for more information.',
    }),
  ),
}).annotate({ description: 'Response message for EntityService.ListEntityTypes' })

export type ListEntityTypesResponse = Schema.Schema.Type<typeof ListEntityTypesResponseSchema>

export const UpdateEntitiesWithConditionsResponseSchema = Schema.Struct({
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Response returned by the external system.' }),
  ),
}).annotate({ description: 'Response message for EntityService.UpdateEntitiesWithConditions' })

export type UpdateEntitiesWithConditionsResponse = Schema.Schema.Type<
  typeof UpdateEntitiesWithConditionsResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV2ConnectionExecuteSqlQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connection: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExecuteSqlQueryRequestSchema),
  response: Schema.toStandardSchemaV1(ExecuteSqlQueryResponseSchema),
})

export const postV2EntityTypeEntitiesDeleteEntitiesWithConditionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entityType: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      conditions: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV2EntityTypeEntitiesUpdateEntitiesWithConditionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entityType: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      conditions: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntitySchema),
  response: Schema.toStandardSchemaV1(UpdateEntitiesWithConditionsResponseSchema),
})

export const getV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitySchema),
})

export const deleteV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntitySchema),
  response: Schema.toStandardSchemaV1(EntitySchema),
})

export const postV2NameExecuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExecuteActionRequestSchema),
  response: Schema.toStandardSchemaV1(ExecuteActionResponseSchema),
})

export const getV2ParentActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListActionsResponseSchema),
})

export const getV2ParentEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      conditions: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      sortBy: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEntitiesResponseSchema),
})

export const postV2ParentEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntitySchema),
  response: Schema.toStandardSchemaV1(EntitySchema),
})

export const getV2ParentEntityTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEntityTypesResponseSchema),
})
