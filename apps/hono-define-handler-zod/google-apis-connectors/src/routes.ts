import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const InputParameterSchema = z
  .object({
    dataType: z
      .enum([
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
      ])
      .meta({ description: 'The data type of the Parameter' })
      .exactOptional(),
    defaultValue: z
      .any()
      .meta({
        description:
          'The following field specifies the default value of the Parameter provided by the external system if a value is not provided.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A brief description of the Parameter.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the Parameter.' }).exactOptional(),
    nullable: z
      .boolean()
      .meta({ description: 'Specifies whether a null value is allowed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Input Parameter message contains metadata about the parameters required for executing an Action.',
  })

export type InputParameter = z.infer<typeof InputParameterSchema>

export const ResultMetadataSchema = z
  .object({
    dataType: z
      .enum([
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
      ])
      .meta({ description: 'The data type of the metadata field' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A brief description of the metadata field.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the metadata field.' }).exactOptional(),
  })
  .meta({
    description:
      'Result Metadata message contains metadata about the result returned after executing an Action.',
  })

export type ResultMetadata = z.infer<typeof ResultMetadataSchema>

export const ActionSchema = z
  .object({
    inputParameters: z
      .array(InputParameterSchema)
      .meta({ description: 'List containing input parameter metadata.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the action.' }).exactOptional(),
    resultMetadata: z
      .array(ResultMetadataSchema)
      .meta({ description: 'List containing the metadata of result fields.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Action message contains metadata information about a single action present in the external system.',
  })

export type Action = z.infer<typeof ActionSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const EntitySchema = z
  .object({
    fields: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Fields of the entity. The key is name of the field and the value contains the applicable `google.protobuf.Value` entry for this field.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of the Entity. Format: projects/{project}/locations/{location}/connections/{connection}/entityTypes/{type}/entities/{id}',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: "'Entity row'/ 'Entity' refers to a single row of an entity type." })

export type Entity = z.infer<typeof EntitySchema>

export const ReferenceSchema = z.object({
  name: z.string().meta({ description: 'Name of the reference field.' }).exactOptional(),
  type: z.string().meta({ description: 'Name of reference entity type.' }).exactOptional(),
})

export type Reference = z.infer<typeof ReferenceSchema>

export const FieldSchema = z
  .object({
    additionalDetails: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The following map contains fields that are not explicitly mentioned above,this give connectors the flexibility to add new metadata fields.',
      })
      .exactOptional(),
    dataType: z
      .enum([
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
      ])
      .meta({ description: 'The data type of the Field.' })
      .exactOptional(),
    defaultValue: z
      .any()
      .meta({
        description:
          'The following field specifies the default value of the Field provided by the external system if a value is not provided.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A brief description of the Field.' })
      .exactOptional(),
    key: z
      .boolean()
      .meta({
        description:
          'The following boolean field specifies if the current Field acts as a primary key or id if the parent is of type entity.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the Field.' }).exactOptional(),
    nullable: z
      .boolean()
      .meta({ description: 'Specifies whether a null value is allowed.' })
      .exactOptional(),
    reference: ReferenceSchema.meta({
      description:
        'Reference captures the association between two different entity types. Value links to the reference of another entity type.',
    }).exactOptional(),
  })
  .meta({ description: "Message contains EntityType's Field metadata." })

export type Field = z.infer<typeof FieldSchema>

export const EntityTypeSchema = z
  .object({
    fields: z
      .array(FieldSchema)
      .meta({
        description: 'List containing metadata information about each field of the entity type.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the entity type.' }).exactOptional(),
  })
  .meta({
    description:
      'EntityType message contains metadata information about a single entity type present in the external system.',
  })

export type EntityType = z.infer<typeof EntityTypeSchema>

export const ExecuteActionRequestSchema = z
  .object({
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Parameters for executing the action. The parameters can be key/value pairs or nested structs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ActionService.ExecuteAction' })

export type ExecuteActionRequest = z.infer<typeof ExecuteActionRequestSchema>

export const ExecuteActionResponseSchema = z
  .object({
    results: z
      .array(z.record(z.string(), z.any().meta({ description: 'Properties of the object.' })))
      .meta({
        description:
          "In the case of successful invocation of the specified action, the results Struct contains values based on the response of the action invoked. 1. If the action execution produces any entities as a result, they are returned as an array of Structs with the 'key' being the field name and the 'value' being the value of that field in each result row. { 'results': [{'key': 'value'}, ...] }",
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ActionService.ExecuteAction' })

export type ExecuteActionResponse = z.infer<typeof ExecuteActionResponseSchema>

export const QuerySchema = z
  .object({
    query: z.string().meta({ description: 'Required. Sql query to execute.' }).exactOptional(),
  })
  .meta({
    description:
      'A wrapper around the SQL query statement. This is needed so that the JSON representation of ExecuteSqlQueryRequest has the following format: `{"query":"select *"}`.',
  })

export type Query = z.infer<typeof QuerySchema>

export const ExecuteSqlQueryRequestSchema = z
  .object({
    query: QuerySchema.meta({
      description:
        'Required. SQL statement passed by clients like Integration Platform, the query is passed as-is to the driver used for interfacing with external systems.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An execute sql query request containing the query and the connection to execute it on.',
  })

export type ExecuteSqlQueryRequest = z.infer<typeof ExecuteSqlQueryRequestSchema>

export const ExecuteSqlQueryResponseSchema = z
  .object({
    results: z
      .array(z.record(z.string(), z.any().meta({ description: 'Properties of the object.' })))
      .meta({
        description:
          'In the case of successful execution of the query the response contains results returned by the external system. For example, the result rows of the query are contained in the \'results\' Struct list - "results": [ { "field1": "val1", "field2": "val2",.. },.. ] Each Struct row can contain fields any type of like nested Structs or lists.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A response returned by the connection after executing the sql query.' })

export type ExecuteSqlQueryResponse = z.infer<typeof ExecuteSqlQueryResponseSchema>

export const ListActionsResponseSchema = z
  .object({
    actions: z
      .array(ActionSchema)
      .meta({ description: 'List of action metadata.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Next page token if more actions available.' })
      .exactOptional(),
    unsupportedActionNames: z
      .array(z.string())
      .meta({
        description:
          'List of actions which contain unsupported Datatypes. Check datatype.proto for more information.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ActionService.ListActions' })

export type ListActionsResponse = z.infer<typeof ListActionsResponseSchema>

export const ListEntitiesResponseSchema = z
  .object({
    entities: z
      .array(EntitySchema)
      .meta({ description: 'List containing entity rows.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Next page token if more records are available.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for EntityService.ListEntities' })

export type ListEntitiesResponse = z.infer<typeof ListEntitiesResponseSchema>

export const ListEntityTypesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Next page token if more entity types available.' })
      .exactOptional(),
    types: z
      .array(EntityTypeSchema)
      .meta({ description: 'List of metadata related to all entity types.' })
      .exactOptional(),
    unsupportedTypeNames: z
      .array(z.string())
      .meta({
        description:
          'List of entity type names which contain unsupported Datatypes. Check datatype.proto for more information.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for EntityService.ListEntityTypes' })

export type ListEntityTypesResponse = z.infer<typeof ListEntityTypesResponseSchema>

export const UpdateEntitiesWithConditionsResponseSchema = z
  .object({
    response: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Response returned by the external system.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for EntityService.UpdateEntitiesWithConditions' })

export type UpdateEntitiesWithConditionsResponse = z.infer<
  typeof UpdateEntitiesWithConditionsResponseSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ connection: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExecuteSqlQueryRequestSchema,
  response: ExecuteSqlQueryResponseSchema,
})

export const postV2EntityTypeEntitiesDeleteEntitiesWithConditionsHandler = defineHandler({
  param: z.object({ entityType: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    conditions: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV2EntityTypeEntitiesUpdateEntitiesWithConditionsHandler = defineHandler({
  param: z.object({ entityType: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    conditions: z.string().exactOptional(),
  }),
  json: EntitySchema,
  response: UpdateEntitiesWithConditionsResponseSchema,
})

export const getV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EntitySchema,
})

export const deleteV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EntitySchema,
  response: EntitySchema,
})

export const postV2NameExecuteHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExecuteActionRequestSchema,
  response: ExecuteActionResponseSchema,
})

export const getV2ParentActionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListActionsResponseSchema,
})

export const getV2ParentEntitiesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    conditions: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    sortBy: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ListEntitiesResponseSchema,
})

export const postV2ParentEntitiesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EntitySchema,
  response: EntitySchema,
})

export const getV2ParentEntityTypesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListEntityTypesResponseSchema,
})
