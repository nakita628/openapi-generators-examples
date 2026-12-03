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

export const InputParameterSchema = Type.Object(
  {
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('INT'),
          Type.Literal('SMALLINT'),
          Type.Literal('DOUBLE'),
          Type.Literal('DATE'),
          Type.Literal('DATETIME'),
          Type.Literal('TIME'),
          Type.Literal('STRING'),
          Type.Literal('LONG'),
          Type.Literal('BOOLEAN'),
          Type.Literal('DECIMAL'),
          Type.Literal('UUID'),
          Type.Literal('BLOB'),
          Type.Literal('BIT'),
          Type.Literal('TINYINT'),
          Type.Literal('INTEGER'),
          Type.Literal('BIGINT'),
          Type.Literal('FLOAT'),
          Type.Literal('REAL'),
          Type.Literal('NUMERIC'),
          Type.Literal('CHAR'),
          Type.Literal('VARCHAR'),
          Type.Literal('LONGVARCHAR'),
          Type.Literal('TIMESTAMP'),
          Type.Literal('NCHAR'),
          Type.Literal('NVARCHAR'),
          Type.Literal('LONGNVARCHAR'),
          Type.Literal('NULL'),
          Type.Literal('OTHER'),
          Type.Literal('JAVA_OBJECT'),
          Type.Literal('DISTINCT'),
          Type.Literal('STRUCT'),
          Type.Literal('ARRAY'),
          Type.Literal('CLOB'),
          Type.Literal('REF'),
          Type.Literal('DATALINK'),
          Type.Literal('ROWID'),
          Type.Literal('BINARY'),
          Type.Literal('VARBINARY'),
          Type.Literal('LONGVARBINARY'),
          Type.Literal('NCLOB'),
          Type.Literal('SQLXML'),
          Type.Literal('REF_CURSOR'),
          Type.Literal('TIME_WITH_TIMEZONE'),
          Type.Literal('TIMESTAMP_WITH_TIMEZONE'),
        ],
        { description: 'The data type of the Parameter' },
      ),
    ),
    defaultValue: Type.Optional(
      Type.Any({
        description:
          'The following field specifies the default value of the Parameter provided by the external system if a value is not provided.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A brief description of the Parameter.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the Parameter.' })),
    nullable: Type.Optional(
      Type.Boolean({ description: 'Specifies whether a null value is allowed.' }),
    ),
  },
  {
    ref: 'InputParameter',
    description:
      'Input Parameter message contains metadata about the parameters required for executing an Action.',
  },
)

export type InputParameter = Static<typeof InputParameterSchema>

export const ResultMetadataSchema = Type.Object(
  {
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('INT'),
          Type.Literal('SMALLINT'),
          Type.Literal('DOUBLE'),
          Type.Literal('DATE'),
          Type.Literal('DATETIME'),
          Type.Literal('TIME'),
          Type.Literal('STRING'),
          Type.Literal('LONG'),
          Type.Literal('BOOLEAN'),
          Type.Literal('DECIMAL'),
          Type.Literal('UUID'),
          Type.Literal('BLOB'),
          Type.Literal('BIT'),
          Type.Literal('TINYINT'),
          Type.Literal('INTEGER'),
          Type.Literal('BIGINT'),
          Type.Literal('FLOAT'),
          Type.Literal('REAL'),
          Type.Literal('NUMERIC'),
          Type.Literal('CHAR'),
          Type.Literal('VARCHAR'),
          Type.Literal('LONGVARCHAR'),
          Type.Literal('TIMESTAMP'),
          Type.Literal('NCHAR'),
          Type.Literal('NVARCHAR'),
          Type.Literal('LONGNVARCHAR'),
          Type.Literal('NULL'),
          Type.Literal('OTHER'),
          Type.Literal('JAVA_OBJECT'),
          Type.Literal('DISTINCT'),
          Type.Literal('STRUCT'),
          Type.Literal('ARRAY'),
          Type.Literal('CLOB'),
          Type.Literal('REF'),
          Type.Literal('DATALINK'),
          Type.Literal('ROWID'),
          Type.Literal('BINARY'),
          Type.Literal('VARBINARY'),
          Type.Literal('LONGVARBINARY'),
          Type.Literal('NCLOB'),
          Type.Literal('SQLXML'),
          Type.Literal('REF_CURSOR'),
          Type.Literal('TIME_WITH_TIMEZONE'),
          Type.Literal('TIMESTAMP_WITH_TIMEZONE'),
        ],
        { description: 'The data type of the metadata field' },
      ),
    ),
    description: Type.Optional(
      Type.String({ description: 'A brief description of the metadata field.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the metadata field.' })),
  },
  {
    ref: 'ResultMetadata',
    description:
      'Result Metadata message contains metadata about the result returned after executing an Action.',
  },
)

export type ResultMetadata = Static<typeof ResultMetadataSchema>

export const ActionSchema = Type.Object(
  {
    inputParameters: Type.Optional(
      Type.Array(InputParameterSchema, {
        description: 'List containing input parameter metadata.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the action.' })),
    resultMetadata: Type.Optional(
      Type.Array(ResultMetadataSchema, {
        description: 'List containing the metadata of result fields.',
      }),
    ),
  },
  {
    ref: 'Action',
    description:
      'Action message contains metadata information about a single action present in the external system.',
  },
)

export type Action = Static<typeof ActionSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const EntitySchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Fields of the entity. The key is name of the field and the value contains the applicable `google.protobuf.Value` entry for this field.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the Entity. Format: projects/{project}/locations/{location}/connections/{connection}/entityTypes/{type}/entities/{id}',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Entity',
    description: "'Entity row'/ 'Entity' refers to a single row of an entity type.",
  },
)

export type Entity = Static<typeof EntitySchema>

export const ReferenceSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the reference field.' })),
    type: Type.Optional(Type.String({ description: 'Name of reference entity type.' })),
  },
  { ref: 'Reference' },
)

export type Reference = Static<typeof ReferenceSchema>

export const FieldSchema = Type.Object(
  {
    additionalDetails: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The following map contains fields that are not explicitly mentioned above,this give connectors the flexibility to add new metadata fields.',
      }),
    ),
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('INT'),
          Type.Literal('SMALLINT'),
          Type.Literal('DOUBLE'),
          Type.Literal('DATE'),
          Type.Literal('DATETIME'),
          Type.Literal('TIME'),
          Type.Literal('STRING'),
          Type.Literal('LONG'),
          Type.Literal('BOOLEAN'),
          Type.Literal('DECIMAL'),
          Type.Literal('UUID'),
          Type.Literal('BLOB'),
          Type.Literal('BIT'),
          Type.Literal('TINYINT'),
          Type.Literal('INTEGER'),
          Type.Literal('BIGINT'),
          Type.Literal('FLOAT'),
          Type.Literal('REAL'),
          Type.Literal('NUMERIC'),
          Type.Literal('CHAR'),
          Type.Literal('VARCHAR'),
          Type.Literal('LONGVARCHAR'),
          Type.Literal('TIMESTAMP'),
          Type.Literal('NCHAR'),
          Type.Literal('NVARCHAR'),
          Type.Literal('LONGNVARCHAR'),
          Type.Literal('NULL'),
          Type.Literal('OTHER'),
          Type.Literal('JAVA_OBJECT'),
          Type.Literal('DISTINCT'),
          Type.Literal('STRUCT'),
          Type.Literal('ARRAY'),
          Type.Literal('CLOB'),
          Type.Literal('REF'),
          Type.Literal('DATALINK'),
          Type.Literal('ROWID'),
          Type.Literal('BINARY'),
          Type.Literal('VARBINARY'),
          Type.Literal('LONGVARBINARY'),
          Type.Literal('NCLOB'),
          Type.Literal('SQLXML'),
          Type.Literal('REF_CURSOR'),
          Type.Literal('TIME_WITH_TIMEZONE'),
          Type.Literal('TIMESTAMP_WITH_TIMEZONE'),
        ],
        { description: 'The data type of the Field.' },
      ),
    ),
    defaultValue: Type.Optional(
      Type.Any({
        description:
          'The following field specifies the default value of the Field provided by the external system if a value is not provided.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A brief description of the Field.' })),
    key: Type.Optional(
      Type.Boolean({
        description:
          'The following boolean field specifies if the current Field acts as a primary key or id if the parent is of type entity.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the Field.' })),
    nullable: Type.Optional(
      Type.Boolean({ description: 'Specifies whether a null value is allowed.' }),
    ),
    reference: Type.Optional(ReferenceSchema),
  },
  { ref: 'Field', description: "Message contains EntityType's Field metadata." },
)

export type Field = Static<typeof FieldSchema>

export const EntityTypeSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(FieldSchema, {
        description: 'List containing metadata information about each field of the entity type.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the entity type.' })),
  },
  {
    ref: 'EntityType',
    description:
      'EntityType message contains metadata information about a single entity type present in the external system.',
  },
)

export type EntityType = Static<typeof EntityTypeSchema>

export const ExecuteActionRequestSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Parameters for executing the action. The parameters can be key/value pairs or nested structs.',
      }),
    ),
  },
  { ref: 'ExecuteActionRequest', description: 'Request message for ActionService.ExecuteAction' },
)

export type ExecuteActionRequest = Static<typeof ExecuteActionRequestSchema>

export const ExecuteActionResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
        {
          description:
            "In the case of successful invocation of the specified action, the results Struct contains values based on the response of the action invoked. 1. If the action execution produces any entities as a result, they are returned as an array of Structs with the 'key' being the field name and the 'value' being the value of that field in each result row. { 'results': [{'key': 'value'}, ...] }",
        },
      ),
    ),
  },
  { ref: 'ExecuteActionResponse', description: 'Response message for ActionService.ExecuteAction' },
)

export type ExecuteActionResponse = Static<typeof ExecuteActionResponseSchema>

export const QuerySchema = Type.Object(
  { query: Type.Optional(Type.String({ description: 'Required. Sql query to execute.' })) },
  {
    ref: 'Query',
    description:
      'A wrapper around the SQL query statement. This is needed so that the JSON representation of ExecuteSqlQueryRequest has the following format: `{"query":"select *"}`.',
  },
)

export type Query = Static<typeof QuerySchema>

export const ExecuteSqlQueryRequestSchema = Type.Object(
  { query: Type.Optional(QuerySchema) },
  {
    ref: 'ExecuteSqlQueryRequest',
    description:
      'An execute sql query request containing the query and the connection to execute it on.',
  },
)

export type ExecuteSqlQueryRequest = Static<typeof ExecuteSqlQueryRequestSchema>

export const ExecuteSqlQueryResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
        {
          description:
            'In the case of successful execution of the query the response contains results returned by the external system. For example, the result rows of the query are contained in the \'results\' Struct list - "results": [ { "field1": "val1", "field2": "val2",.. },.. ] Each Struct row can contain fields any type of like nested Structs or lists.',
        },
      ),
    ),
  },
  {
    ref: 'ExecuteSqlQueryResponse',
    description: 'A response returned by the connection after executing the sql query.',
  },
)

export type ExecuteSqlQueryResponse = Static<typeof ExecuteSqlQueryResponseSchema>

export const ListActionsResponseSchema = Type.Object(
  {
    actions: Type.Optional(Type.Array(ActionSchema, { description: 'List of action metadata.' })),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Next page token if more actions available.' }),
    ),
    unsupportedActionNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of actions which contain unsupported Datatypes. Check datatype.proto for more information.',
      }),
    ),
  },
  { ref: 'ListActionsResponse', description: 'Response message for ActionService.ListActions' },
)

export type ListActionsResponse = Static<typeof ListActionsResponseSchema>

export const ListEntitiesResponseSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Array(EntitySchema, { description: 'List containing entity rows.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Next page token if more records are available.' }),
    ),
  },
  { ref: 'ListEntitiesResponse', description: 'Response message for EntityService.ListEntities' },
)

export type ListEntitiesResponse = Static<typeof ListEntitiesResponseSchema>

export const ListEntityTypesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Next page token if more entity types available.' }),
    ),
    types: Type.Optional(
      Type.Array(EntityTypeSchema, {
        description: 'List of metadata related to all entity types.',
      }),
    ),
    unsupportedTypeNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of entity type names which contain unsupported Datatypes. Check datatype.proto for more information.',
      }),
    ),
  },
  {
    ref: 'ListEntityTypesResponse',
    description: 'Response message for EntityService.ListEntityTypes',
  },
)

export type ListEntityTypesResponse = Static<typeof ListEntityTypesResponseSchema>

export const UpdateEntitiesWithConditionsResponseSchema = Type.Object(
  {
    response: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Response returned by the external system.',
      }),
    ),
  },
  {
    ref: 'UpdateEntitiesWithConditionsResponse',
    description: 'Response message for EntityService.UpdateEntitiesWithConditions',
  },
)

export type UpdateEntitiesWithConditionsResponse = Static<
  typeof UpdateEntitiesWithConditionsResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
