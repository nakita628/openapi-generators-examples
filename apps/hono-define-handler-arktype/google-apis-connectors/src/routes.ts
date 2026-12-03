import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const InputParameterSchema = type({
  'dataType?': type
    .enumerated(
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
    )
    .describe('The data type of the Parameter'),
  'defaultValue?': type('unknown').describe(
    'The following field specifies the default value of the Parameter provided by the external system if a value is not provided.',
  ),
  'description?': type('string').describe('A brief description of the Parameter.'),
  'name?': type('string').describe('Name of the Parameter.'),
  'nullable?': type('boolean').describe('Specifies whether a null value is allowed.'),
}).describe(
  'Input Parameter message contains metadata about the parameters required for executing an Action.',
)

export type InputParameter = typeof InputParameterSchema.infer

export const ResultMetadataSchema = type({
  'dataType?': type
    .enumerated(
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
    )
    .describe('The data type of the metadata field'),
  'description?': type('string').describe('A brief description of the metadata field.'),
  'name?': type('string').describe('Name of the metadata field.'),
}).describe(
  'Result Metadata message contains metadata about the result returned after executing an Action.',
)

export type ResultMetadata = typeof ResultMetadataSchema.infer

export const ActionSchema = type({
  'inputParameters?': type(InputParameterSchema)
    .array()
    .describe('List containing input parameter metadata.'),
  'name?': type('string').describe('Name of the action.'),
  'resultMetadata?': type(ResultMetadataSchema)
    .array()
    .describe('List containing the metadata of result fields.'),
}).describe(
  'Action message contains metadata information about a single action present in the external system.',
)

export type Action = typeof ActionSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const EntitySchema = type({
  'fields?': type({ '[string]': 'unknown' }).describe(
    'Fields of the entity. The key is name of the field and the value contains the applicable `google.protobuf.Value` entry for this field.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of the Entity. Format: projects/{project}/locations/{location}/connections/{connection}/entityTypes/{type}/entities/{id}',
  ),
}).describe("'Entity row'/ 'Entity' refers to a single row of an entity type.")

export type Entity = typeof EntitySchema.infer

export const ReferenceSchema = type({
  'name?': type('string').describe('Name of the reference field.'),
  'type?': type('string').describe('Name of reference entity type.'),
})

export type Reference = typeof ReferenceSchema.infer

export const FieldSchema = type({
  'additionalDetails?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'The following map contains fields that are not explicitly mentioned above,this give connectors the flexibility to add new metadata fields.',
  ),
  'dataType?': type
    .enumerated(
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
    )
    .describe('The data type of the Field.'),
  'defaultValue?': type('unknown').describe(
    'The following field specifies the default value of the Field provided by the external system if a value is not provided.',
  ),
  'description?': type('string').describe('A brief description of the Field.'),
  'key?': type('boolean').describe(
    'The following boolean field specifies if the current Field acts as a primary key or id if the parent is of type entity.',
  ),
  'name?': type('string').describe('Name of the Field.'),
  'nullable?': type('boolean').describe('Specifies whether a null value is allowed.'),
  'reference?': ReferenceSchema.describe(
    'Reference captures the association between two different entity types. Value links to the reference of another entity type.',
  ),
}).describe("Message contains EntityType's Field metadata.")

export type Field = typeof FieldSchema.infer

export const EntityTypeSchema = type({
  'fields?': type(FieldSchema)
    .array()
    .describe('List containing metadata information about each field of the entity type.'),
  'name?': type('string').describe('The name of the entity type.'),
}).describe(
  'EntityType message contains metadata information about a single entity type present in the external system.',
)

export type EntityType = typeof EntityTypeSchema.infer

export const ExecuteActionRequestSchema = type({
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Parameters for executing the action. The parameters can be key/value pairs or nested structs.',
  ),
}).describe('Request message for ActionService.ExecuteAction')

export type ExecuteActionRequest = typeof ExecuteActionRequestSchema.infer

export const ExecuteActionResponseSchema = type({
  'results?': type(type({ '[string]': type('unknown').describe('Properties of the object.') }))
    .array()
    .describe(
      "In the case of successful invocation of the specified action, the results Struct contains values based on the response of the action invoked. 1. If the action execution produces any entities as a result, they are returned as an array of Structs with the 'key' being the field name and the 'value' being the value of that field in each result row. { 'results': [{'key': 'value'}, ...] }",
    ),
}).describe('Response message for ActionService.ExecuteAction')

export type ExecuteActionResponse = typeof ExecuteActionResponseSchema.infer

export const QuerySchema = type({
  'query?': type('string').describe('Required. Sql query to execute.'),
}).describe(
  'A wrapper around the SQL query statement. This is needed so that the JSON representation of ExecuteSqlQueryRequest has the following format: `{"query":"select *"}`.',
)

export type Query = typeof QuerySchema.infer

export const ExecuteSqlQueryRequestSchema = type({
  'query?': QuerySchema.describe(
    'Required. SQL statement passed by clients like Integration Platform, the query is passed as-is to the driver used for interfacing with external systems.',
  ),
}).describe(
  'An execute sql query request containing the query and the connection to execute it on.',
)

export type ExecuteSqlQueryRequest = typeof ExecuteSqlQueryRequestSchema.infer

export const ExecuteSqlQueryResponseSchema = type({
  'results?': type(type({ '[string]': type('unknown').describe('Properties of the object.') }))
    .array()
    .describe(
      'In the case of successful execution of the query the response contains results returned by the external system. For example, the result rows of the query are contained in the \'results\' Struct list - "results": [ { "field1": "val1", "field2": "val2",.. },.. ] Each Struct row can contain fields any type of like nested Structs or lists.',
    ),
}).describe('A response returned by the connection after executing the sql query.')

export type ExecuteSqlQueryResponse = typeof ExecuteSqlQueryResponseSchema.infer

export const ListActionsResponseSchema = type({
  'actions?': type(ActionSchema).array().describe('List of action metadata.'),
  'nextPageToken?': type('string').describe('Next page token if more actions available.'),
  'unsupportedActionNames?': type('string[]').describe(
    'List of actions which contain unsupported Datatypes. Check datatype.proto for more information.',
  ),
}).describe('Response message for ActionService.ListActions')

export type ListActionsResponse = typeof ListActionsResponseSchema.infer

export const ListEntitiesResponseSchema = type({
  'entities?': type(EntitySchema).array().describe('List containing entity rows.'),
  'nextPageToken?': type('string').describe('Next page token if more records are available.'),
}).describe('Response message for EntityService.ListEntities')

export type ListEntitiesResponse = typeof ListEntitiesResponseSchema.infer

export const ListEntityTypesResponseSchema = type({
  'nextPageToken?': type('string').describe('Next page token if more entity types available.'),
  'types?': type(EntityTypeSchema)
    .array()
    .describe('List of metadata related to all entity types.'),
  'unsupportedTypeNames?': type('string[]').describe(
    'List of entity type names which contain unsupported Datatypes. Check datatype.proto for more information.',
  ),
}).describe('Response message for EntityService.ListEntityTypes')

export type ListEntityTypesResponse = typeof ListEntityTypesResponseSchema.infer

export const UpdateEntitiesWithConditionsResponseSchema = type({
  'response?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Response returned by the external system.',
  ),
}).describe('Response message for EntityService.UpdateEntitiesWithConditions')

export type UpdateEntitiesWithConditionsResponse =
  typeof UpdateEntitiesWithConditionsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ connection: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExecuteSqlQueryRequestSchema['~standard'] },
  response: { '~standard': ExecuteSqlQueryResponseSchema['~standard'] },
})

export const postV2EntityTypeEntitiesDeleteEntitiesWithConditionsHandler = defineHandler({
  param: { '~standard': type({ entityType: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'conditions?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV2EntityTypeEntitiesUpdateEntitiesWithConditionsHandler = defineHandler({
  param: { '~standard': type({ entityType: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'conditions?': 'string',
    })['~standard'],
  },
  json: { '~standard': EntitySchema['~standard'] },
  response: { '~standard': UpdateEntitiesWithConditionsResponseSchema['~standard'] },
})

export const getV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntitySchema['~standard'] },
})

export const deleteV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EntitySchema['~standard'] },
  response: { '~standard': EntitySchema['~standard'] },
})

export const postV2NameExecuteHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExecuteActionRequestSchema['~standard'] },
  response: { '~standard': ExecuteActionResponseSchema['~standard'] },
})

export const getV2ParentActionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListActionsResponseSchema['~standard'] },
})

export const getV2ParentEntitiesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'conditions?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'sortBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ListEntitiesResponseSchema['~standard'] },
})

export const postV2ParentEntitiesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EntitySchema['~standard'] },
  response: { '~standard': EntitySchema['~standard'] },
})

export const getV2ParentEntityTypesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListEntityTypesResponseSchema['~standard'] },
})
