import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const SchemasCollectionListItemSchema = Type.Object(
  {
    description: Type.String({ description: 'A description of the collection' }),
    name: Type.String({ description: 'The name of the collection' }),
    slug: Type.String({ description: 'The slug of the collection (lowercase with dashes)' }),
  },
  { ref: 'schemas_collection_list_item' },
)

export type SchemasCollectionListItem = Static<typeof SchemasCollectionListItemSchema>

export const SchemasModelResponseSchema = Type.Object(
  {
    cover_image_url: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', description: "A URL for the model's cover image" }),
        Type.Null(),
      ]),
    ),
    default_example: Type.Optional(
      Type.Union([
        Type.Object({}, { description: "The model's default example prediction" }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'A description of the model' }), Type.Null()]),
    ),
    github_url: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', description: "A URL for the model's source code on GitHub" }),
        Type.Null(),
      ]),
    ),
    is_official: Type.Optional(
      Type.Boolean({
        description:
          'Boolean indicating whether the model is officially maintained by Replicate. Official models are always on, have stable API interfaces, and predictable pricing.',
      }),
    ),
    latest_version: Type.Optional(
      Type.Union([Type.Object({}, { description: "The model's latest version" }), Type.Null()]),
    ),
    license_url: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', description: "A URL for the model's license" }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the model' })),
    owner: Type.Optional(
      Type.String({ description: 'The name of the user or organization that owns the model' }),
    ),
    paper_url: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', description: "A URL for the model's paper" }),
        Type.Null(),
      ]),
    ),
    run_count: Type.Optional(
      Type.Integer({ description: 'The number of times the model has been run' }),
    ),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the model on Replicate' }),
    ),
    visibility: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('private')], {
        description: 'Whether the model is public or private',
      }),
    ),
  },
  { ref: 'schemas_model_response' },
)

export type SchemasModelResponse = Static<typeof SchemasModelResponseSchema>

export const SchemasCollectionResponseSchema = Type.Object(
  {
    description: Type.String({ description: 'A description of the collection' }),
    full_description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The full description of the collection in markdown format' }),
        Type.Null(),
      ]),
    ),
    models: Type.Array(SchemasModelResponseSchema, {
      description: 'The models in this collection',
    }),
    name: Type.String({ description: 'The name of the collection' }),
    slug: Type.String({ description: 'The slug of the collection (lowercase with dashes)' }),
  },
  { ref: 'schemas_collection_response' },
)

export type SchemasCollectionResponse = Static<typeof SchemasCollectionResponseSchema>

export const SchemasDeploymentResponseSchema = Type.Object(
  {
    current_release: Type.Optional(
      Type.Object({
        configuration: Type.Optional(
          Type.Object({
            hardware: Type.Optional(
              Type.String({ description: 'The SKU for the hardware used to run the model.' }),
            ),
            max_instances: Type.Optional(
              Type.Integer({ description: 'The maximum number of instances for scaling.' }),
            ),
            min_instances: Type.Optional(
              Type.Integer({ description: 'The minimum number of instances for scaling.' }),
            ),
          }),
        ),
        created_at: Type.Optional(
          Type.String({ format: 'date-time', description: 'The time the release was created.' }),
        ),
        created_by: Type.Optional(
          Type.Object({
            avatar_url: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'The avatar URL for the account that created the release.',
              }),
            ),
            github_url: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'The GitHub URL of the account that created the release.',
              }),
            ),
            name: Type.Optional(
              Type.String({ description: 'The name of the account that created the release.' }),
            ),
            type: Type.Union([Type.Literal('organization'), Type.Literal('user')], {
              description: 'The account type of the creator. Can be a user or an organization.',
            }),
            username: Type.String({
              description: 'The username of the account that created the release.',
            }),
          }),
        ),
        model: Type.Optional(
          Type.String({
            description:
              'The model identifier string in the format of `{model_owner}/{model_name}`.',
          }),
        ),
        number: Type.Optional(Type.Integer({ description: 'The release number.' })),
        version: Type.Optional(
          Type.String({ description: 'The ID of the model version used in the release.' }),
        ),
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the deployment.' })),
    owner: Type.Optional(Type.String({ description: 'The owner of the deployment.' })),
  },
  { ref: 'schemas_deployment_response' },
)

export type SchemasDeploymentResponse = Static<typeof SchemasDeploymentResponseSchema>

export const SchemasFileResponseSchema = Type.Object(
  {
    checksums: Type.Object(
      {
        sha256: Type.Optional(
          Type.String({
            description: 'SHA256 checksum of the file',
            examples: ['f047f8e745f9996c6e386064e06cb2007b8e6bc0a968a334fc0d2b2d64012066'],
          }),
        ),
      },
      { description: 'A dictionary of checksums for the file keyed by the algorithm name' },
    ),
    content_type: Type.String({
      description: 'The content / MIME type of the file',
      examples: ['application/zip'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'When the file was created',
      examples: ['2024-02-21T12:54:18.578761Z'],
    }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'When the file expires',
      examples: ['2024-02-21T13:54:18.578761Z'],
    }),
    id: Type.String({
      description: 'A unique, randomly-generated identifier for the file resource',
      examples: ['cneqzikepnug6xezperrr4z55o'],
    }),
    metadata: Type.Object(
      {},
      {
        description: 'Metadata provided by user when the file was created',
        examples: [{ customer_reference_id: 123 }],
      },
    ),
    size: Type.Integer({ description: 'The length of the file in bytes', examples: [69420] }),
    urls: Type.Object(
      {
        get: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'A URL to the file resource',
            examples: ['https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o'],
          }),
        ),
      },
      { description: 'A dictionary of URLs associated with the file resource' },
    ),
  },
  { ref: 'schemas_file_response', description: 'A file resource' },
)

export type SchemasFileResponse = Static<typeof SchemasFileResponseSchema>

export const SchemasPageResponseSchema = Type.Object(
  {
    href: Type.String({ description: 'URL path to the page' }),
    name: Type.String({ description: 'Title of the page' }),
  },
  { ref: 'schemas_page_response' },
)

export type SchemasPageResponse = Static<typeof SchemasPageResponseSchema>

export const SchemasPaginatedCollectionResponseSchema = Type.Object(
  {
    next: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A URL pointing to the next page of collection objects, if any',
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A URL pointing to the previous page of collection objects, if any',
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Optional(
      Type.Array(SchemasCollectionListItemSchema, {
        description: 'An array of collection objects',
      }),
    ),
  },
  { ref: 'schemas_paginated_collection_response' },
)

export type SchemasPaginatedCollectionResponse = Static<
  typeof SchemasPaginatedCollectionResponseSchema
>

export const SchemasPaginatedModelResponseSchema = Type.Object(
  {
    next: Type.Optional(
      Type.Union([
        Type.String({ description: 'A URL pointing to the next page of model objects, if any' }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A URL pointing to the previous page of model objects, if any',
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Optional(
      Type.Array(SchemasModelResponseSchema, { description: 'An array of model objects' }),
    ),
  },
  { ref: 'schemas_paginated_model_response' },
)

export type SchemasPaginatedModelResponse = Static<typeof SchemasPaginatedModelResponseSchema>

export const SchemasPredictionResponseSchema = Type.Object(
  {
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time that the model completed the prediction and all outputs were uploaded',
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The time that the prediction was created',
    }),
    data_removed: Type.Boolean({ description: 'Whether the prediction output has been deleted' }),
    deadline: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The absolute time at which the prediction will be automatically canceled if it has not completed',
      }),
    ),
    deployment: Type.Optional(
      Type.String({ description: 'The name of the deployment that created the prediction' }),
    ),
    error: Type.Union([
      Type.String({ description: 'An error string if the model status is `"failed"`' }),
      Type.Null(),
    ]),
    id: Type.String(),
    input: Type.Any({ description: 'The prediction input' }),
    logs: Type.Optional(Type.String({ description: 'The log output from the model' })),
    metrics: Type.Optional(
      Type.Object(
        {
          total_time: Type.Optional(
            Type.Number({
              description: 'The total time, in seconds, that the prediction took to complete',
            }),
          ),
        },
        { description: 'Additional metrics associated with the prediction' },
      ),
    ),
    model: Type.String({ description: 'The name of the model that created the prediction' }),
    output: Type.Any({
      description:
        'The prediction output, which can be any JSON-serializable value, depending on the model',
    }),
    source: Type.Optional(
      Type.Union([Type.Literal('web'), Type.Literal('api')], {
        description: 'Indicates how the prediction was created',
      }),
    ),
    started_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time that the model began the prediction',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('starting'),
        Type.Literal('processing'),
        Type.Literal('succeeded'),
        Type.Literal('failed'),
        Type.Literal('canceled'),
        Type.Literal('aborted'),
      ],
      {
        description:
          'The prediction status. `canceled` means the prediction was canceled (either by the user or because it reached its deadline while running). `aborted` means the prediction was terminated before it started running (for example, when a deadline is reached before the prediction starts).\n',
      },
    ),
    urls: Type.Object(
      {
        cancel: Type.String({ format: 'uri', description: 'Cancel the prediction via API' }),
        get: Type.String({
          format: 'uri',
          description: 'Retrieve the latest state of the prediction via API',
        }),
        stream: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'An event source to stream the output of the prediction via API',
          }),
        ),
        web: Type.String({ format: 'uri', description: 'View the prediction in a browser' }),
      },
      { description: 'URLs for working with the prediction' },
    ),
    version: Type.Union([
      Type.String({ description: 'The ID of the model version that created the prediction' }),
      Type.Literal('hidden', {
        description: 'The model does not support versions, used by official models.',
      }),
    ]),
  },
  { ref: 'schemas_prediction_response' },
)

export type SchemasPredictionResponse = Static<typeof SchemasPredictionResponseSchema>

export const SchemasPaginatedPredictionResponseSchema = Type.Object(
  {
    next: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A URL pointing to the next page of prediction objects, if any',
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A URL pointing to the previous page of prediction objects, if any',
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Optional(
      Type.Array(SchemasPredictionResponseSchema, {
        description: 'An array of prediction objects',
      }),
    ),
  },
  { ref: 'schemas_paginated_prediction_response' },
)

export type SchemasPaginatedPredictionResponse = Static<
  typeof SchemasPaginatedPredictionResponseSchema
>

export const SchemasVersionResponseSchema = Type.Object(
  {
    cog_version: Type.Optional(
      Type.Union([
        Type.String({ description: 'The version of Cog used to create this version' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the version was created',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the version' })),
    openapi_schema: Type.Optional(
      Type.Union([
        Type.Object({}, { description: "The OpenAPI schema for the model's inputs and outputs" }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'schemas_version_response' },
)

export type SchemasVersionResponse = Static<typeof SchemasVersionResponseSchema>

export const SchemasPaginatedVersionResponseSchema = Type.Object(
  {
    next: Type.Optional(
      Type.Union([
        Type.String({ description: 'A URL pointing to the next page of version objects, if any' }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A URL pointing to the previous page of version objects, if any',
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Optional(
      Type.Array(SchemasVersionResponseSchema, { description: 'An array of version objects' }),
    ),
  },
  { ref: 'schemas_paginated_version_response' },
)

export type SchemasPaginatedVersionResponse = Static<typeof SchemasPaginatedVersionResponseSchema>

export const SchemasPredictionRequestSchema = Type.Object(
  {
    input: Type.Object(
      {},
      {
        description:
          "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
        examples: [{ prompt: 'Tell me a joke', system_prompt: 'You are a helpful assistant' }],
      },
    ),
    stream: Type.Optional(
      Type.Boolean({
        description:
          '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
      }),
    ),
    webhook: Type.Optional(
      Type.String({
        description:
          'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
        examples: ['https://example.com/my-webhook-handler'],
      }),
    ),
    webhook_events_filter: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('start'),
          Type.Literal('output'),
          Type.Literal('logs'),
          Type.Literal('completed'),
        ]),
        {
          description:
            'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
          examples: [['start', 'completed']],
        },
      ),
    ),
  },
  { ref: 'schemas_prediction_request', additionalProperties: false },
)

export type SchemasPredictionRequest = Static<typeof SchemasPredictionRequestSchema>

export const SchemasSearchCollectionResponseSchema = Type.Object(
  {
    description: Type.String({ description: 'A description of the collection' }),
    models: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ description: 'Model name in owner/name format' }), {
          description: 'Array of model names in the collection',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'The name of the collection' }),
    slug: Type.String({ description: 'The slug of the collection (lowercase with dashes)' }),
  },
  { ref: 'schemas_search_collection_response' },
)

export type SchemasSearchCollectionResponse = Static<typeof SchemasSearchCollectionResponseSchema>

export const SchemasSearchModelMetadataResponseSchema = Type.Object(
  {
    generated_description: Type.Optional(
      Type.Union([
        Type.String({ description: 'AI-generated detailed description of the model' }),
        Type.Null(),
      ]),
    ),
    score: Type.Optional(
      Type.Union([Type.Number({ description: 'Search relevance score' }), Type.Null()]),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of descriptive tags for the model' }),
    ),
  },
  { ref: 'schemas_search_model_metadata_response' },
)

export type SchemasSearchModelMetadataResponse = Static<
  typeof SchemasSearchModelMetadataResponseSchema
>

export const SchemasSearchResponseSchema = Type.Object(
  {
    collections: Type.Array(SchemasSearchCollectionResponseSchema, {
      description: 'Array of collections that match the search query',
    }),
    models: Type.Array(
      Type.Object({
        metadata: SchemasSearchModelMetadataResponseSchema,
        model: SchemasModelResponseSchema,
      }),
      {
        description:
          'Array of models that match the search query, each containing model data and extra metadata',
      },
    ),
    pages: Type.Array(SchemasPageResponseSchema, {
      description: 'Array of Replicate documentation pages that match the search query',
    }),
    query: Type.String({ description: 'The search term that was evaluated' }),
  },
  { ref: 'schemas_search_response' },
)

export type SchemasSearchResponse = Static<typeof SchemasSearchResponseSchema>

export const SchemasTrainingRequestSchema = Type.Object(
  {
    destination: Type.String({
      description:
        'A string representing the desired model to push to in the format `{destination_model_owner}/{destination_model_name}`. This should be an existing model owned by the user or organization making the API request. If the destination is invalid, the server will return an appropriate 4XX response.\n',
    }),
    input: Type.Object(
      {},
      { description: "An object containing inputs to the Cog model's `train()` function.\n" },
    ),
    webhook: Type.Optional(
      Type.String({
        description:
          'An HTTPS URL for receiving a webhook when the training completes. The webhook will be a POST request where the request body is the same as the response body of the [get training](#trainings.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.',
      }),
    ),
    webhook_events_filter: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('start'),
          Type.Literal('output'),
          Type.Literal('logs'),
          Type.Literal('completed'),
        ]),
        {
          description:
            'By default, we will send requests to your webhook URL whenever there are new outputs or the training has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the training request:\n\n- `start`: immediately on training start\n- `output`: each time a training generates an output (note that trainings can generate multiple outputs)\n- `logs`: each time log output is generated by a training\n- `completed`: when the training reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the training, you would provide:\n\n```json\n{\n  "destination": "my-organization/my-model",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
        },
      ),
    ),
  },
  { ref: 'schemas_training_request' },
)

export type SchemasTrainingRequest = Static<typeof SchemasTrainingRequestSchema>

export const SchemasTrainingResponseSchema = Type.Object(
  {
    completed_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time when the training completed' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time when the training was created' }),
    ),
    error: Type.Optional(
      Type.Union([
        Type.String({ description: 'Error message if the training failed' }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ description: 'The unique ID of the training' })),
    input: Type.Optional(Type.Any({ description: 'The input parameters used for the training' })),
    logs: Type.Optional(Type.String({ description: 'The logs from the training process' })),
    metrics: Type.Optional(
      Type.Object(
        {
          predict_time: Type.Optional(
            Type.Number({
              description:
                'The amount of CPU or GPU time, in seconds, that the training used while running',
            }),
          ),
          total_time: Type.Optional(
            Type.Number({
              description: 'The total time, in seconds, that the training took to complete',
            }),
          ),
        },
        { description: 'Metrics about the training process' },
      ),
    ),
    model: Type.Optional(
      Type.String({ description: 'The name of the model in the format owner/name' }),
    ),
    output: Type.Optional(
      Type.Object(
        {
          version: Type.Optional(
            Type.String({ description: 'The version of the model created by the training' }),
          ),
          weights: Type.Optional(Type.String({ description: 'The weights of the trained model' })),
        },
        { description: 'The output of the training process' },
      ),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('web'), Type.Literal('api')], {
        description: 'How the training was created',
      }),
    ),
    started_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time when the training started' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('starting'),
          Type.Literal('processing'),
          Type.Literal('succeeded'),
          Type.Literal('failed'),
          Type.Literal('canceled'),
          Type.Literal('aborted'),
        ],
        {
          description:
            'The current status of the training. `canceled` means the training was canceled (either by the user or because it reached its deadline while running). `aborted` means the training was terminated before it started running (for example, when a deadline is reached before the training starts).\n',
        },
      ),
    ),
    urls: Type.Optional(
      Type.Object(
        {
          cancel: Type.Optional(
            Type.String({ format: 'uri', description: 'URL to cancel the training' }),
          ),
          get: Type.Optional(
            Type.String({ format: 'uri', description: 'URL to get the training details' }),
          ),
        },
        { description: 'URLs for interacting with the training' },
      ),
    ),
    version: Type.Optional(
      Type.String({ description: 'The ID of the model version used for training' }),
    ),
  },
  { ref: 'schemas_training_response' },
)

export type SchemasTrainingResponse = Static<typeof SchemasTrainingResponseSchema>

export const SchemasVersionPredictionRequestSchema = Type.Object(
  {
    input: Type.Object(
      {},
      {
        description:
          "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
        examples: [{ text: 'Alice' }],
      },
    ),
    stream: Type.Optional(
      Type.Boolean({
        description:
          '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
      }),
    ),
    version: Type.String({
      description:
        'The identifier for the model or model version that you want to run. This can be specified in a few different formats:\n\n- `{owner_name}/{model_name}` - Use this format for [official models](https://replicate.com/docs/topics/models/official-models). For example, `black-forest-labs/flux-schnell`. For all other models, the specific version is required.\n- `{owner_name}/{model_name}:{version_id}` - The owner and model name, plus the full 64-character version ID. For example, `replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`.\n- `{version_id}` - Just the 64-character version ID. For example, `9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`\n',
      examples: [
        'replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426',
      ],
    }),
    webhook: Type.Optional(
      Type.String({
        description:
          'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
        examples: ['https://example.com/my-webhook-handler'],
      }),
    ),
    webhook_events_filter: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('start'),
          Type.Literal('output'),
          Type.Literal('logs'),
          Type.Literal('completed'),
        ]),
        {
          description:
            'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
          examples: [['start', 'completed']],
        },
      ),
    ),
  },
  { ref: 'schemas_version_prediction_request', additionalProperties: false },
)

export type SchemasVersionPredictionRequest = Static<typeof SchemasVersionPredictionRequestSchema>

export const ParametersCancelAfterHeaderParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['5m'] })),
)
export const ParametersPreferHeaderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ pattern: '^wait(=([1-9]|[1-9][0-9]|60))?$', examples: ['wait=5'] }),
  ),
)

export const BearerAuthSecurityScheme = {
  bearerFormat:
    'All API requests must include a valid API token in the `Authorization` request header. The token must be prefixed by "Bearer", followed by a space and the token value.\nExample: `Authorization: Bearer r8_Hw***********************************`\nFind your tokens at https://replicate.com/account/api-tokens\n',
  scheme: 'bearer',
  type: 'http',
}
