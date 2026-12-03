import { t } from 'elysia'

export const DownloadModelResponseSchema = t.Object(
  {
    downloadUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A download URI for the model/zip file.',
        readOnly: true,
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time that the download URI link expires. If the link has expired, the REST call must be repeated.',
        readOnly: true,
      }),
    ),
    modelFormat: t.ReadonlyOptional(
      t.UnionEnum(['MODEL_FORMAT_UNSPECIFIED', 'TFLITE'], {
        description: 'Output only. The format of the model being downloaded.',
        readOnly: true,
        default: undefined,
      }),
    ),
    sizeBytes: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The size of the file(s), if this information is available.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The response for downloading a model to device.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ModelStateSchema = t.Object(
  {
    published: t.Optional(
      t.Boolean({ description: 'Indicates if this model has been published.' }),
    ),
    validationError: t.ReadonlyOptional(StatusSchema),
  },
  {
    description: 'State common to all model types. Includes publishing and validation information.',
  },
)

export const TfLiteModelSchema = t.Object(
  {
    automlModel: t.Optional(
      t.String({
        description:
          "The AutoML model id referencing a model you created with the AutoML API. The name should have format 'projects//locations//models/' (This is the model resource name returned from the AutoML API)",
      }),
    ),
    gcsTfliteUri: t.Optional(
      t.String({
        description:
          'The TfLite file containing the model. (Stored in Google Cloud). The gcs_tflite_uri should have form: gs://some-bucket/some-model.tflite Note: If you update the file in the original location, it is necessary to call UpdateModel for ML to pick up and validate the updated file.',
      }),
    ),
    sizeBytes: t.ReadonlyOptional(
      t.String({ description: 'Output only. The size of the TFLite model', readOnly: true }),
    ),
  },
  { description: 'Information that is specific to TfLite models.' },
)

export const ModelSchema = t.Object(
  {
    activeOperations: t.ReadonlyOptional(
      t.Array(OperationSchema, {
        description:
          'Output only. Lists operation ids associated with this model whose status is NOT done.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this model was created in Firebase ML.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The name of the model to create. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_) and ASCII digits 0-9. It must start with a letter.',
      }),
    ),
    etag: t.ReadonlyOptional(
      t.String({
        description: 'Output only. See RFC7232 https://tools.ietf.org/html/rfc7232#section-2.3',
        readOnly: true,
      }),
    ),
    modelHash: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The model_hash will change if a new file is available for download.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the Model. Model names have the form `projects/{project_id}/models/{model_id}` The name is ignored when creating a model.',
      }),
    ),
    state: t.Optional(ModelStateSchema),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'User defined tags which can be used to group/filter models during listing',
      }),
    ),
    tfliteModel: t.Optional(TfLiteModelSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this model was updated in Firebase ML.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An ML model hosted in Firebase ML' },
)

export const ListModelsResponseSchema = t.Object(
  {
    models: t.Optional(t.Array(ModelSchema, { description: 'The list of models' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response for list models' },
)

export const ModelOperationMetadataSchema = t.Object(
  {
    basicOperationStatus: t.Optional(
      t.UnionEnum(
        [
          'BASIC_OPERATION_STATUS_UNSPECIFIED',
          'BASIC_OPERATION_STATUS_UPLOADING',
          'BASIC_OPERATION_STATUS_VERIFYING',
        ],
        { default: undefined },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the model we are creating/updating The name must have the form `projects/{project_id}/models/{model_id}`',
      }),
    ),
  },
  { description: 'This is returned in the longrunning operations for create/update.' },
)
