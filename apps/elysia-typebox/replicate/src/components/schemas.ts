import { t } from 'elysia'

export const SchemasCollectionListItemSchema = t.Object({
  description: t.String({ description: 'A description of the collection' }),
  name: t.String({ description: 'The name of the collection' }),
  slug: t.String({ description: 'The slug of the collection (lowercase with dashes)' }),
})

export const SchemasModelResponseSchema = t.Object({
  cover_image_url: t.Optional(
    t.Union([
      t.String({ format: 'uri', description: "A URL for the model's cover image" }),
      t.Null(),
    ]),
  ),
  default_example: t.Optional(
    t.Union([t.Object({}, { description: "The model's default example prediction" }), t.Null()]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'A description of the model' }), t.Null()]),
  ),
  github_url: t.Optional(
    t.Union([
      t.String({ format: 'uri', description: "A URL for the model's source code on GitHub" }),
      t.Null(),
    ]),
  ),
  is_official: t.Optional(
    t.Boolean({
      description:
        'Boolean indicating whether the model is officially maintained by Replicate. Official models are always on, have stable API interfaces, and predictable pricing.',
    }),
  ),
  latest_version: t.Optional(
    t.Union([t.Object({}, { description: "The model's latest version" }), t.Null()]),
  ),
  license_url: t.Optional(
    t.Union([t.String({ format: 'uri', description: "A URL for the model's license" }), t.Null()]),
  ),
  name: t.Optional(t.String({ description: 'The name of the model' })),
  owner: t.Optional(
    t.String({ description: 'The name of the user or organization that owns the model' }),
  ),
  paper_url: t.Optional(
    t.Union([t.String({ format: 'uri', description: "A URL for the model's paper" }), t.Null()]),
  ),
  run_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of times the model has been run',
    }),
  ),
  url: t.Optional(t.String({ format: 'uri', description: 'The URL of the model on Replicate' })),
  visibility: t.Optional(
    t.UnionEnum(['public', 'private'], {
      description: 'Whether the model is public or private',
      default: undefined,
    }),
  ),
})

export const SchemasCollectionResponseSchema = t.Object({
  description: t.String({ description: 'A description of the collection' }),
  full_description: t.Optional(
    t.Union([
      t.String({ description: 'The full description of the collection in markdown format' }),
      t.Null(),
    ]),
  ),
  models: t.Array(SchemasModelResponseSchema, { description: 'The models in this collection' }),
  name: t.String({ description: 'The name of the collection' }),
  slug: t.String({ description: 'The slug of the collection (lowercase with dashes)' }),
})

export const SchemasDeploymentResponseSchema = t.Object({
  current_release: t.Optional(
    t.Object({
      configuration: t.Optional(
        t.Object({
          hardware: t.Optional(
            t.String({ description: 'The SKU for the hardware used to run the model.' }),
          ),
          max_instances: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The maximum number of instances for scaling.',
            }),
          ),
          min_instances: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The minimum number of instances for scaling.',
            }),
          ),
        }),
      ),
      created_at: t.Optional(t.Date({ description: 'The time the release was created.' })),
      created_by: t.Optional(
        t.Object({
          avatar_url: t.Optional(
            t.String({
              format: 'uri',
              description: 'The avatar URL for the account that created the release.',
            }),
          ),
          github_url: t.Optional(
            t.String({
              format: 'uri',
              description: 'The GitHub URL of the account that created the release.',
            }),
          ),
          name: t.Optional(
            t.String({ description: 'The name of the account that created the release.' }),
          ),
          type: t.UnionEnum(['organization', 'user'], {
            description: 'The account type of the creator. Can be a user or an organization.',
            default: undefined,
          }),
          username: t.String({
            description: 'The username of the account that created the release.',
          }),
        }),
      ),
      model: t.Optional(
        t.String({
          description: 'The model identifier string in the format of `{model_owner}/{model_name}`.',
        }),
      ),
      number: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'The release number.' }),
      ),
      version: t.Optional(
        t.String({ description: 'The ID of the model version used in the release.' }),
      ),
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the deployment.' })),
  owner: t.Optional(t.String({ description: 'The owner of the deployment.' })),
})

export const SchemasFileResponseSchema = t.Object(
  {
    checksums: t.Object(
      {
        sha256: t.Optional(
          t.String({
            example: 'f047f8e745f9996c6e386064e06cb2007b8e6bc0a968a334fc0d2b2d64012066',
            description: 'SHA256 checksum of the file',
          }),
        ),
      },
      { description: 'A dictionary of checksums for the file keyed by the algorithm name' },
    ),
    content_type: t.String({
      example: 'application/zip',
      description: 'The content / MIME type of the file',
    }),
    created_at: t.Date({
      example: '2024-02-21T12:54:18.578761Z',
      description: 'When the file was created',
    }),
    expires_at: t.Date({
      example: '2024-02-21T13:54:18.578761Z',
      description: 'When the file expires',
    }),
    id: t.String({
      example: 'cneqzikepnug6xezperrr4z55o',
      description: 'A unique, randomly-generated identifier for the file resource',
    }),
    metadata: t.Object(
      {},
      {
        example: { customer_reference_id: 123 },
        description: 'Metadata provided by user when the file was created',
      },
    ),
    size: t.Integer({
      maximum: 9007199254740991,
      example: 69420,
      description: 'The length of the file in bytes',
    }),
    urls: t.Object(
      {
        get: t.Optional(
          t.String({
            format: 'uri',
            example: 'https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o',
            description: 'A URL to the file resource',
          }),
        ),
      },
      { description: 'A dictionary of URLs associated with the file resource' },
    ),
  },
  { description: 'A file resource' },
)

export const SchemasPageResponseSchema = t.Object({
  href: t.String({ description: 'URL path to the page' }),
  name: t.String({ description: 'Title of the page' }),
})

export const SchemasPaginatedCollectionResponseSchema = t.Object({
  next: t.Optional(
    t.Union([
      t.String({ description: 'A URL pointing to the next page of collection objects, if any' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        description: 'A URL pointing to the previous page of collection objects, if any',
      }),
      t.Null(),
    ]),
  ),
  results: t.Optional(
    t.Array(SchemasCollectionListItemSchema, { description: 'An array of collection objects' }),
  ),
})

export const SchemasPaginatedModelResponseSchema = t.Object({
  next: t.Optional(
    t.Union([
      t.String({ description: 'A URL pointing to the next page of model objects, if any' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ description: 'A URL pointing to the previous page of model objects, if any' }),
      t.Null(),
    ]),
  ),
  results: t.Optional(
    t.Array(SchemasModelResponseSchema, { description: 'An array of model objects' }),
  ),
})

export const SchemasPredictionResponseSchema = t.Object({
  completed_at: t.Optional(
    t.Date({
      description: 'The time that the model completed the prediction and all outputs were uploaded',
    }),
  ),
  created_at: t.Date({ description: 'The time that the prediction was created' }),
  data_removed: t.Boolean({ description: 'Whether the prediction output has been deleted' }),
  deadline: t.Optional(
    t.Date({
      description:
        'The absolute time at which the prediction will be automatically canceled if it has not completed',
    }),
  ),
  deployment: t.Optional(
    t.String({ description: 'The name of the deployment that created the prediction' }),
  ),
  error: t.Union([
    t.String({ description: 'An error string if the model status is `"failed"`' }),
    t.Null(),
  ]),
  id: t.String(),
  input: t.Object({}, { description: 'The prediction input' }),
  logs: t.Optional(t.String({ description: 'The log output from the model' })),
  metrics: t.Optional(
    t.Object(
      {
        total_time: t.Optional(
          t.Number({
            description: 'The total time, in seconds, that the prediction took to complete',
          }),
        ),
      },
      { description: 'Additional metrics associated with the prediction' },
    ),
  ),
  model: t.String({ description: 'The name of the model that created the prediction' }),
  output: t.Unknown(),
  source: t.Optional(
    t.UnionEnum(['web', 'api'], {
      description: 'Indicates how the prediction was created',
      default: undefined,
    }),
  ),
  started_at: t.Optional(t.Date({ description: 'The time that the model began the prediction' })),
  status: t.UnionEnum(['starting', 'processing', 'succeeded', 'failed', 'canceled', 'aborted'], {
    description:
      'The prediction status. `canceled` means the prediction was canceled (either by the user or because it reached its deadline while running). `aborted` means the prediction was terminated before it started running (for example, when a deadline is reached before the prediction starts).\n',
    default: undefined,
  }),
  urls: t.Object(
    {
      cancel: t.String({ format: 'uri', description: 'Cancel the prediction via API' }),
      get: t.String({
        format: 'uri',
        description: 'Retrieve the latest state of the prediction via API',
      }),
      stream: t.Optional(
        t.String({
          format: 'uri',
          description: 'An event source to stream the output of the prediction via API',
        }),
      ),
      web: t.String({ format: 'uri', description: 'View the prediction in a browser' }),
    },
    { description: 'URLs for working with the prediction' },
  ),
  version: t.Union([
    t.String({ description: 'The ID of the model version that created the prediction' }),
    t.Literal('hidden', {
      description: 'The model does not support versions, used by official models.',
    }),
  ]),
})

export const SchemasPaginatedPredictionResponseSchema = t.Object({
  next: t.Optional(
    t.Union([
      t.String({ description: 'A URL pointing to the next page of prediction objects, if any' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        description: 'A URL pointing to the previous page of prediction objects, if any',
      }),
      t.Null(),
    ]),
  ),
  results: t.Optional(
    t.Array(SchemasPredictionResponseSchema, { description: 'An array of prediction objects' }),
  ),
})

export const SchemasVersionResponseSchema = t.Object({
  cog_version: t.Optional(
    t.Union([
      t.String({ description: 'The version of Cog used to create this version' }),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(t.Date({ description: 'The date and time the version was created' })),
  id: t.Optional(t.String({ description: 'The ID of the version' })),
  openapi_schema: t.Optional(
    t.Union([
      t.Object({}, { description: "The OpenAPI schema for the model's inputs and outputs" }),
      t.Null(),
    ]),
  ),
})

export const SchemasPaginatedVersionResponseSchema = t.Object({
  next: t.Optional(
    t.Union([
      t.String({ description: 'A URL pointing to the next page of version objects, if any' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ description: 'A URL pointing to the previous page of version objects, if any' }),
      t.Null(),
    ]),
  ),
  results: t.Optional(
    t.Array(SchemasVersionResponseSchema, { description: 'An array of version objects' }),
  ),
})

export const SchemasPredictionRequestSchema = t.Object(
  {
    input: t.Object(
      {},
      {
        example: { prompt: 'Tell me a joke', system_prompt: 'You are a helpful assistant' },
        description:
          "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
      },
    ),
    stream: t.Optional(
      t.Boolean({
        description:
          '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
      }),
    ),
    webhook: t.Optional(
      t.String({
        example: 'https://example.com/my-webhook-handler',
        description:
          'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
      }),
    ),
    webhook_events_filter: t.Optional(
      t.Array(t.UnionEnum(['start', 'output', 'logs', 'completed'], { default: undefined }), {
        example: ['start', 'completed'],
        description:
          'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SchemasSearchCollectionResponseSchema = t.Object({
  description: t.String({ description: 'A description of the collection' }),
  models: t.Optional(
    t.Union([
      t.Array(t.String({ description: 'Model name in owner/name format' }), {
        description: 'Array of model names in the collection',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ description: 'The name of the collection' }),
  slug: t.String({ description: 'The slug of the collection (lowercase with dashes)' }),
})

export const SchemasSearchModelMetadataResponseSchema = t.Object({
  generated_description: t.Optional(
    t.Union([
      t.String({ description: 'AI-generated detailed description of the model' }),
      t.Null(),
    ]),
  ),
  score: t.Optional(t.Union([t.Number({ description: 'Search relevance score' }), t.Null()])),
  tags: t.Optional(t.Array(t.String(), { description: 'Array of descriptive tags for the model' })),
})

export const SchemasSearchResponseSchema = t.Object({
  collections: t.Array(SchemasSearchCollectionResponseSchema, {
    description: 'Array of collections that match the search query',
  }),
  models: t.Array(
    t.Object({
      metadata: SchemasSearchModelMetadataResponseSchema,
      model: SchemasModelResponseSchema,
    }),
    {
      description:
        'Array of models that match the search query, each containing model data and extra metadata',
    },
  ),
  pages: t.Array(SchemasPageResponseSchema, {
    description: 'Array of Replicate documentation pages that match the search query',
  }),
  query: t.String({ description: 'The search term that was evaluated' }),
})

export const SchemasTrainingRequestSchema = t.Object({
  destination: t.String({
    description:
      'A string representing the desired model to push to in the format `{destination_model_owner}/{destination_model_name}`. This should be an existing model owned by the user or organization making the API request. If the destination is invalid, the server will return an appropriate 4XX response.\n',
  }),
  input: t.Object(
    {},
    { description: "An object containing inputs to the Cog model's `train()` function.\n" },
  ),
  webhook: t.Optional(
    t.String({
      description:
        'An HTTPS URL for receiving a webhook when the training completes. The webhook will be a POST request where the request body is the same as the response body of the [get training](#trainings.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.',
    }),
  ),
  webhook_events_filter: t.Optional(
    t.Array(t.UnionEnum(['start', 'output', 'logs', 'completed'], { default: undefined }), {
      description:
        'By default, we will send requests to your webhook URL whenever there are new outputs or the training has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the training request:\n\n- `start`: immediately on training start\n- `output`: each time a training generates an output (note that trainings can generate multiple outputs)\n- `logs`: each time log output is generated by a training\n- `completed`: when the training reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the training, you would provide:\n\n```json\n{\n  "destination": "my-organization/my-model",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
    }),
  ),
})

export const SchemasTrainingResponseSchema = t.Object({
  completed_at: t.Optional(t.Date({ description: 'The time when the training completed' })),
  created_at: t.Optional(t.Date({ description: 'The time when the training was created' })),
  error: t.Optional(
    t.Union([t.String({ description: 'Error message if the training failed' }), t.Null()]),
  ),
  id: t.Optional(t.String({ description: 'The unique ID of the training' })),
  input: t.Optional(t.Object({}, { description: 'The input parameters used for the training' })),
  logs: t.Optional(t.String({ description: 'The logs from the training process' })),
  metrics: t.Optional(
    t.Object(
      {
        predict_time: t.Optional(
          t.Number({
            description:
              'The amount of CPU or GPU time, in seconds, that the training used while running',
          }),
        ),
        total_time: t.Optional(
          t.Number({
            description: 'The total time, in seconds, that the training took to complete',
          }),
        ),
      },
      { description: 'Metrics about the training process' },
    ),
  ),
  model: t.Optional(t.String({ description: 'The name of the model in the format owner/name' })),
  output: t.Optional(
    t.Object(
      {
        version: t.Optional(
          t.String({ description: 'The version of the model created by the training' }),
        ),
        weights: t.Optional(t.String({ description: 'The weights of the trained model' })),
      },
      { description: 'The output of the training process' },
    ),
  ),
  source: t.Optional(
    t.UnionEnum(['web', 'api'], {
      description: 'How the training was created',
      default: undefined,
    }),
  ),
  started_at: t.Optional(t.Date({ description: 'The time when the training started' })),
  status: t.Optional(
    t.UnionEnum(['starting', 'processing', 'succeeded', 'failed', 'canceled', 'aborted'], {
      description:
        'The current status of the training. `canceled` means the training was canceled (either by the user or because it reached its deadline while running). `aborted` means the training was terminated before it started running (for example, when a deadline is reached before the training starts).\n',
      default: undefined,
    }),
  ),
  urls: t.Optional(
    t.Object(
      {
        cancel: t.Optional(t.String({ format: 'uri', description: 'URL to cancel the training' })),
        get: t.Optional(
          t.String({ format: 'uri', description: 'URL to get the training details' }),
        ),
      },
      { description: 'URLs for interacting with the training' },
    ),
  ),
  version: t.Optional(t.String({ description: 'The ID of the model version used for training' })),
})

export const SchemasVersionPredictionRequestSchema = t.Object(
  {
    input: t.Object(
      {},
      {
        example: { text: 'Alice' },
        description:
          "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
      },
    ),
    stream: t.Optional(
      t.Boolean({
        description:
          '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
      }),
    ),
    version: t.String({
      example:
        'replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426',
      description:
        'The identifier for the model or model version that you want to run. This can be specified in a few different formats:\n\n- `{owner_name}/{model_name}` - Use this format for [official models](https://replicate.com/docs/topics/models/official-models). For example, `black-forest-labs/flux-schnell`. For all other models, the specific version is required.\n- `{owner_name}/{model_name}:{version_id}` - The owner and model name, plus the full 64-character version ID. For example, `replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`.\n- `{version_id}` - Just the 64-character version ID. For example, `9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`\n',
    }),
    webhook: t.Optional(
      t.String({
        example: 'https://example.com/my-webhook-handler',
        description:
          'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
      }),
    ),
    webhook_events_filter: t.Optional(
      t.Array(t.UnionEnum(['start', 'output', 'logs', 'completed'], { default: undefined }), {
        example: ['start', 'completed'],
        description:
          'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
      }),
    ),
  },
  { additionalProperties: false },
)
