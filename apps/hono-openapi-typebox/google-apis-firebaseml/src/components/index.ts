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

export const DownloadModelResponseSchema = Type.Object(
  {
    downloadUri: Type.Optional(
      Type.String({
        description: 'Output only. A download URI for the model/zip file.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time that the download URI link expires. If the link has expired, the REST call must be repeated.',
        readOnly: true,
      }),
    ),
    modelFormat: Type.Optional(
      Type.Union([Type.Literal('MODEL_FORMAT_UNSPECIFIED'), Type.Literal('TFLITE')], {
        description: 'Output only. The format of the model being downloaded.',
        readOnly: true,
      }),
    ),
    sizeBytes: Type.Optional(
      Type.String({
        description: 'Output only. The size of the file(s), if this information is available.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DownloadModelResponse', description: 'The response for downloading a model to device.' },
)

export type DownloadModelResponse = Static<typeof DownloadModelResponseSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ModelStateSchema = Type.Object(
  {
    published: Type.Optional(
      Type.Boolean({ description: 'Indicates if this model has been published.' }),
    ),
    validationError: Type.Optional(StatusSchema),
  },
  {
    ref: 'ModelState',
    description: 'State common to all model types. Includes publishing and validation information.',
  },
)

export type ModelState = Static<typeof ModelStateSchema>

export const TfLiteModelSchema = Type.Object(
  {
    automlModel: Type.Optional(
      Type.String({
        description:
          "The AutoML model id referencing a model you created with the AutoML API. The name should have format 'projects//locations//models/' (This is the model resource name returned from the AutoML API)",
      }),
    ),
    gcsTfliteUri: Type.Optional(
      Type.String({
        description:
          'The TfLite file containing the model. (Stored in Google Cloud). The gcs_tflite_uri should have form: gs://some-bucket/some-model.tflite Note: If you update the file in the original location, it is necessary to call UpdateModel for ML to pick up and validate the updated file.',
      }),
    ),
    sizeBytes: Type.Optional(
      Type.String({ description: 'Output only. The size of the TFLite model', readOnly: true }),
    ),
  },
  { ref: 'TfLiteModel', description: 'Information that is specific to TfLite models.' },
)

export type TfLiteModel = Static<typeof TfLiteModelSchema>

export const ModelSchema = Type.Object(
  {
    activeOperations: Type.Optional(
      Type.Array(OperationSchema, {
        description:
          'Output only. Lists operation ids associated with this model whose status is NOT done.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this model was created in Firebase ML.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The name of the model to create. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_) and ASCII digits 0-9. It must start with a letter.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description: 'Output only. See RFC7232 https://tools.ietf.org/html/rfc7232#section-2.3',
        readOnly: true,
      }),
    ),
    modelHash: Type.Optional(
      Type.String({
        description:
          'Output only. The model_hash will change if a new file is available for download.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the Model. Model names have the form `projects/{project_id}/models/{model_id}` The name is ignored when creating a model.',
      }),
    ),
    state: Type.Optional(ModelStateSchema),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'User defined tags which can be used to group/filter models during listing',
      }),
    ),
    tfliteModel: Type.Optional(TfLiteModelSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this model was updated in Firebase ML.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Model', description: 'An ML model hosted in Firebase ML' },
)

export type Model = Static<typeof ModelSchema>

export const ListModelsResponseSchema = Type.Object(
  {
    models: Type.Optional(Type.Array(ModelSchema, { description: 'The list of models' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListModelsResponse', description: 'The response for list models' },
)

export type ListModelsResponse = Static<typeof ListModelsResponseSchema>

export const ModelOperationMetadataSchema = Type.Object(
  {
    basicOperationStatus: Type.Optional(
      Type.Union([
        Type.Literal('BASIC_OPERATION_STATUS_UNSPECIFIED'),
        Type.Literal('BASIC_OPERATION_STATUS_UPLOADING'),
        Type.Literal('BASIC_OPERATION_STATUS_VERIFYING'),
      ]),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the model we are creating/updating The name must have the form `projects/{project_id}/models/{model_id}`',
      }),
    ),
  },
  {
    ref: 'ModelOperationMetadata',
    description: 'This is returned in the longrunning operations for create/update.',
  },
)

export type ModelOperationMetadata = Static<typeof ModelOperationMetadataSchema>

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
