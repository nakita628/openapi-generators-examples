import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SchemasCollectionListItemSchema = v.object({
  description: v.pipe(v.string(), v.description('A description of the collection')),
  name: v.pipe(v.string(), v.description('The name of the collection')),
  slug: v.pipe(v.string(), v.description('The slug of the collection (lowercase with dashes)')),
})

export type SchemasCollectionListItem = v.InferOutput<typeof SchemasCollectionListItemSchema>

export const SchemasModelResponseSchema = v.partial(
  v.object({
    cover_image_url: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description("A URL for the model's cover image"),
    ),
    default_example: v.pipe(
      v.nullable(v.object({})),
      v.description("The model's default example prediction"),
    ),
    description: v.pipe(v.nullable(v.string()), v.description('A description of the model')),
    github_url: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description("A URL for the model's source code on GitHub"),
    ),
    is_official: v.pipe(
      v.boolean(),
      v.description(
        'Boolean indicating whether the model is officially maintained by Replicate. Official models are always on, have stable API interfaces, and predictable pricing.',
      ),
    ),
    latest_version: v.pipe(v.nullable(v.object({})), v.description("The model's latest version")),
    license_url: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description("A URL for the model's license"),
    ),
    name: v.pipe(v.string(), v.description('The name of the model')),
    owner: v.pipe(
      v.string(),
      v.description('The name of the user or organization that owns the model'),
    ),
    paper_url: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description("A URL for the model's paper"),
    ),
    run_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of times the model has been run'),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the model on Replicate')),
    visibility: v.pipe(
      v.picklist(['public', 'private']),
      v.description('Whether the model is public or private'),
    ),
  }),
)

export type SchemasModelResponse = v.InferOutput<typeof SchemasModelResponseSchema>

export const SchemasCollectionResponseSchema = v.object({
  description: v.pipe(v.string(), v.description('A description of the collection')),
  full_description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The full description of the collection in markdown format'),
    ),
  ),
  models: v.pipe(
    v.array(SchemasModelResponseSchema),
    v.description('The models in this collection'),
  ),
  name: v.pipe(v.string(), v.description('The name of the collection')),
  slug: v.pipe(v.string(), v.description('The slug of the collection (lowercase with dashes)')),
})

export type SchemasCollectionResponse = v.InferOutput<typeof SchemasCollectionResponseSchema>

export const SchemasDeploymentResponseSchema = v.partial(
  v.object({
    current_release: v.partial(
      v.object({
        configuration: v.partial(
          v.object({
            hardware: v.pipe(
              v.string(),
              v.description('The SKU for the hardware used to run the model.'),
            ),
            max_instances: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The maximum number of instances for scaling.'),
            ),
            min_instances: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The minimum number of instances for scaling.'),
            ),
          }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the release was created.'),
        ),
        created_by: v.object({
          avatar_url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The avatar URL for the account that created the release.'),
            ),
          ),
          github_url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The GitHub URL of the account that created the release.'),
            ),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The name of the account that created the release.')),
          ),
          type: v.pipe(
            v.picklist(['organization', 'user']),
            v.description('The account type of the creator. Can be a user or an organization.'),
          ),
          username: v.pipe(
            v.string(),
            v.description('The username of the account that created the release.'),
          ),
        }),
        model: v.pipe(
          v.string(),
          v.description(
            'The model identifier string in the format of `{model_owner}/{model_name}`.',
          ),
        ),
        number: v.pipe(v.pipe(v.number(), v.integer()), v.description('The release number.')),
        version: v.pipe(
          v.string(),
          v.description('The ID of the model version used in the release.'),
        ),
      }),
    ),
    name: v.pipe(v.string(), v.description('The name of the deployment.')),
    owner: v.pipe(v.string(), v.description('The owner of the deployment.')),
  }),
)

export type SchemasDeploymentResponse = v.InferOutput<typeof SchemasDeploymentResponseSchema>

export const SchemasFileResponseSchema = v.pipe(
  v.object({
    checksums: v.pipe(
      v.partial(
        v.object({
          sha256: v.pipe(
            v.string(),
            v.description('SHA256 checksum of the file'),
            v.metadata({
              examples: ['f047f8e745f9996c6e386064e06cb2007b8e6bc0a968a334fc0d2b2d64012066'],
            }),
          ),
        }),
      ),
      v.description('A dictionary of checksums for the file keyed by the algorithm name'),
    ),
    content_type: v.pipe(
      v.string(),
      v.description('The content / MIME type of the file'),
      v.metadata({ examples: ['application/zip'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the file was created'),
      v.metadata({ examples: ['2024-02-21T12:54:18.578761Z'] }),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the file expires'),
      v.metadata({ examples: ['2024-02-21T13:54:18.578761Z'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('A unique, randomly-generated identifier for the file resource'),
      v.metadata({ examples: ['cneqzikepnug6xezperrr4z55o'] }),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description('Metadata provided by user when the file was created'),
      v.metadata({ examples: [{ customer_reference_id: 123 }] }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The length of the file in bytes'),
      v.metadata({ examples: [69420] }),
    ),
    urls: v.pipe(
      v.partial(
        v.object({
          get: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('A URL to the file resource'),
            v.metadata({
              examples: ['https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o'],
            }),
          ),
        }),
      ),
      v.description('A dictionary of URLs associated with the file resource'),
    ),
  }),
  v.description('A file resource'),
)

export type SchemasFileResponse = v.InferOutput<typeof SchemasFileResponseSchema>

export const SchemasPageResponseSchema = v.object({
  href: v.pipe(v.string(), v.description('URL path to the page')),
  name: v.pipe(v.string(), v.description('Title of the page')),
})

export type SchemasPageResponse = v.InferOutput<typeof SchemasPageResponseSchema>

export const SchemasPaginatedCollectionResponseSchema = v.partial(
  v.object({
    next: v.pipe(
      v.nullable(v.string()),
      v.description('A URL pointing to the next page of collection objects, if any'),
    ),
    previous: v.pipe(
      v.nullable(v.string()),
      v.description('A URL pointing to the previous page of collection objects, if any'),
    ),
    results: v.pipe(
      v.array(SchemasCollectionListItemSchema),
      v.description('An array of collection objects'),
    ),
  }),
)

export type SchemasPaginatedCollectionResponse = v.InferOutput<
  typeof SchemasPaginatedCollectionResponseSchema
>

export const SchemasPaginatedModelResponseSchema = v.partial(
  v.object({
    next: v.pipe(
      v.nullable(v.string()),
      v.description('A URL pointing to the next page of model objects, if any'),
    ),
    previous: v.pipe(
      v.nullable(v.string()),
      v.description('A URL pointing to the previous page of model objects, if any'),
    ),
    results: v.pipe(
      v.array(SchemasModelResponseSchema),
      v.description('An array of model objects'),
    ),
  }),
)

export type SchemasPaginatedModelResponse = v.InferOutput<
  typeof SchemasPaginatedModelResponseSchema
>

export const SchemasPredictionResponseSchema = v.object({
  completed_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time that the model completed the prediction and all outputs were uploaded',
      ),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The time that the prediction was created'),
  ),
  data_removed: v.pipe(
    v.boolean(),
    v.description('Whether the prediction output has been deleted'),
  ),
  deadline: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The absolute time at which the prediction will be automatically canceled if it has not completed',
      ),
    ),
  ),
  deployment: v.optional(
    v.pipe(v.string(), v.description('The name of the deployment that created the prediction')),
  ),
  error: v.pipe(
    v.nullable(v.string()),
    v.description('An error string if the model status is `"failed"`'),
  ),
  id: v.string(),
  input: v.pipe(v.any(), v.description('The prediction input')),
  logs: v.optional(v.pipe(v.string(), v.description('The log output from the model'))),
  metrics: v.optional(
    v.pipe(
      v.partial(
        v.looseObject({
          total_time: v.pipe(
            v.number(),
            v.description('The total time, in seconds, that the prediction took to complete'),
          ),
        }),
      ),
      v.description('Additional metrics associated with the prediction'),
    ),
  ),
  model: v.pipe(v.string(), v.description('The name of the model that created the prediction')),
  output: v.pipe(
    v.any(),
    v.description(
      'The prediction output, which can be any JSON-serializable value, depending on the model',
    ),
  ),
  source: v.optional(
    v.pipe(v.picklist(['web', 'api']), v.description('Indicates how the prediction was created')),
  ),
  started_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time that the model began the prediction'),
    ),
  ),
  status: v.pipe(
    v.picklist(['starting', 'processing', 'succeeded', 'failed', 'canceled', 'aborted']),
    v.description(
      'The prediction status. `canceled` means the prediction was canceled (either by the user or because it reached its deadline while running). `aborted` means the prediction was terminated before it started running (for example, when a deadline is reached before the prediction starts).\n',
    ),
  ),
  urls: v.pipe(
    v.object({
      cancel: v.pipe(v.pipe(v.string(), v.url()), v.description('Cancel the prediction via API')),
      get: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Retrieve the latest state of the prediction via API'),
      ),
      stream: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('An event source to stream the output of the prediction via API'),
        ),
      ),
      web: v.pipe(v.pipe(v.string(), v.url()), v.description('View the prediction in a browser')),
    }),
    v.description('URLs for working with the prediction'),
  ),
  version: v.union([
    v.pipe(v.string(), v.description('The ID of the model version that created the prediction')),
    v.pipe(
      v.literal('hidden'),
      v.description('The model does not support versions, used by official models.'),
    ),
  ]),
})

export type SchemasPredictionResponse = v.InferOutput<typeof SchemasPredictionResponseSchema>

export const SchemasPaginatedPredictionResponseSchema = v.partial(
  v.object({
    next: v.pipe(
      v.nullable(v.string()),
      v.description('A URL pointing to the next page of prediction objects, if any'),
    ),
    previous: v.pipe(
      v.nullable(v.string()),
      v.description('A URL pointing to the previous page of prediction objects, if any'),
    ),
    results: v.pipe(
      v.array(SchemasPredictionResponseSchema),
      v.description('An array of prediction objects'),
    ),
  }),
)

export type SchemasPaginatedPredictionResponse = v.InferOutput<
  typeof SchemasPaginatedPredictionResponseSchema
>

export const SchemasVersionResponseSchema = v.partial(
  v.object({
    cog_version: v.pipe(
      v.nullable(v.string()),
      v.description('The version of Cog used to create this version'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the version was created'),
    ),
    id: v.pipe(v.string(), v.description('The ID of the version')),
    openapi_schema: v.pipe(
      v.nullable(v.object({})),
      v.description("The OpenAPI schema for the model's inputs and outputs"),
    ),
  }),
)

export type SchemasVersionResponse = v.InferOutput<typeof SchemasVersionResponseSchema>

export const SchemasPaginatedVersionResponseSchema = v.partial(
  v.object({
    next: v.pipe(
      v.nullable(v.string()),
      v.description('A URL pointing to the next page of version objects, if any'),
    ),
    previous: v.pipe(
      v.nullable(v.string()),
      v.description('A URL pointing to the previous page of version objects, if any'),
    ),
    results: v.pipe(
      v.array(SchemasVersionResponseSchema),
      v.description('An array of version objects'),
    ),
  }),
)

export type SchemasPaginatedVersionResponse = v.InferOutput<
  typeof SchemasPaginatedVersionResponseSchema
>

export const SchemasPredictionRequestSchema = v.strictObject({
  input: v.pipe(
    v.object({}),
    v.description(
      "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
    ),
    v.metadata({
      examples: [{ prompt: 'Tell me a joke', system_prompt: 'You are a helpful assistant' }],
    }),
  ),
  stream: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
      ),
    ),
  ),
  webhook: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
      ),
      v.metadata({ examples: ['https://example.com/my-webhook-handler'] }),
    ),
  ),
  webhook_events_filter: v.optional(
    v.pipe(
      v.array(v.picklist(['start', 'output', 'logs', 'completed'])),
      v.description(
        'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
      ),
      v.metadata({ examples: [['start', 'completed']] }),
    ),
  ),
})

export type SchemasPredictionRequest = v.InferOutput<typeof SchemasPredictionRequestSchema>

export const SchemasSearchCollectionResponseSchema = v.object({
  description: v.pipe(v.string(), v.description('A description of the collection')),
  models: v.optional(
    v.pipe(
      v.nullable(v.array(v.pipe(v.string(), v.description('Model name in owner/name format')))),
      v.description('Array of model names in the collection'),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the collection')),
  slug: v.pipe(v.string(), v.description('The slug of the collection (lowercase with dashes)')),
})

export type SchemasSearchCollectionResponse = v.InferOutput<
  typeof SchemasSearchCollectionResponseSchema
>

export const SchemasSearchModelMetadataResponseSchema = v.partial(
  v.object({
    generated_description: v.pipe(
      v.nullable(v.string()),
      v.description('AI-generated detailed description of the model'),
    ),
    score: v.pipe(v.nullable(v.number()), v.description('Search relevance score')),
    tags: v.pipe(v.array(v.string()), v.description('Array of descriptive tags for the model')),
  }),
)

export type SchemasSearchModelMetadataResponse = v.InferOutput<
  typeof SchemasSearchModelMetadataResponseSchema
>

export const SchemasSearchResponseSchema = v.object({
  collections: v.pipe(
    v.array(SchemasSearchCollectionResponseSchema),
    v.description('Array of collections that match the search query'),
  ),
  models: v.pipe(
    v.array(
      v.object({
        metadata: SchemasSearchModelMetadataResponseSchema,
        model: SchemasModelResponseSchema,
      }),
    ),
    v.description(
      'Array of models that match the search query, each containing model data and extra metadata',
    ),
  ),
  pages: v.pipe(
    v.array(SchemasPageResponseSchema),
    v.description('Array of Replicate documentation pages that match the search query'),
  ),
  query: v.pipe(v.string(), v.description('The search term that was evaluated')),
})

export type SchemasSearchResponse = v.InferOutput<typeof SchemasSearchResponseSchema>

export const SchemasTrainingRequestSchema = v.object({
  destination: v.pipe(
    v.string(),
    v.description(
      'A string representing the desired model to push to in the format `{destination_model_owner}/{destination_model_name}`. This should be an existing model owned by the user or organization making the API request. If the destination is invalid, the server will return an appropriate 4XX response.\n',
    ),
  ),
  input: v.pipe(
    v.object({}),
    v.description("An object containing inputs to the Cog model's `train()` function.\n"),
  ),
  webhook: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An HTTPS URL for receiving a webhook when the training completes. The webhook will be a POST request where the request body is the same as the response body of the [get training](#trainings.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.',
      ),
    ),
  ),
  webhook_events_filter: v.optional(
    v.pipe(
      v.array(v.picklist(['start', 'output', 'logs', 'completed'])),
      v.description(
        'By default, we will send requests to your webhook URL whenever there are new outputs or the training has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the training request:\n\n- `start`: immediately on training start\n- `output`: each time a training generates an output (note that trainings can generate multiple outputs)\n- `logs`: each time log output is generated by a training\n- `completed`: when the training reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the training, you would provide:\n\n```json\n{\n  "destination": "my-organization/my-model",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
      ),
    ),
  ),
})

export type SchemasTrainingRequest = v.InferOutput<typeof SchemasTrainingRequestSchema>

export const SchemasTrainingResponseSchema = v.partial(
  v.object({
    completed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the training completed'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the training was created'),
    ),
    error: v.pipe(v.nullable(v.string()), v.description('Error message if the training failed')),
    id: v.pipe(v.string(), v.description('The unique ID of the training')),
    input: v.pipe(v.any(), v.description('The input parameters used for the training')),
    logs: v.pipe(v.string(), v.description('The logs from the training process')),
    metrics: v.pipe(
      v.partial(
        v.object({
          predict_time: v.pipe(
            v.number(),
            v.description(
              'The amount of CPU or GPU time, in seconds, that the training used while running',
            ),
          ),
          total_time: v.pipe(
            v.number(),
            v.description('The total time, in seconds, that the training took to complete'),
          ),
        }),
      ),
      v.description('Metrics about the training process'),
    ),
    model: v.pipe(v.string(), v.description('The name of the model in the format owner/name')),
    output: v.pipe(
      v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.description('The version of the model created by the training'),
          ),
          weights: v.pipe(v.string(), v.description('The weights of the trained model')),
        }),
      ),
      v.description('The output of the training process'),
    ),
    source: v.pipe(v.picklist(['web', 'api']), v.description('How the training was created')),
    started_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the training started'),
    ),
    status: v.pipe(
      v.picklist(['starting', 'processing', 'succeeded', 'failed', 'canceled', 'aborted']),
      v.description(
        'The current status of the training. `canceled` means the training was canceled (either by the user or because it reached its deadline while running). `aborted` means the training was terminated before it started running (for example, when a deadline is reached before the training starts).\n',
      ),
    ),
    urls: v.pipe(
      v.partial(
        v.object({
          cancel: v.pipe(v.pipe(v.string(), v.url()), v.description('URL to cancel the training')),
          get: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL to get the training details'),
          ),
        }),
      ),
      v.description('URLs for interacting with the training'),
    ),
    version: v.pipe(v.string(), v.description('The ID of the model version used for training')),
  }),
)

export type SchemasTrainingResponse = v.InferOutput<typeof SchemasTrainingResponseSchema>

export const SchemasVersionPredictionRequestSchema = v.strictObject({
  input: v.pipe(
    v.object({}),
    v.description(
      "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
    ),
    v.metadata({ examples: [{ text: 'Alice' }] }),
  ),
  stream: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
      ),
    ),
  ),
  version: v.pipe(
    v.string(),
    v.description(
      'The identifier for the model or model version that you want to run. This can be specified in a few different formats:\n\n- `{owner_name}/{model_name}` - Use this format for [official models](https://replicate.com/docs/topics/models/official-models). For example, `black-forest-labs/flux-schnell`. For all other models, the specific version is required.\n- `{owner_name}/{model_name}:{version_id}` - The owner and model name, plus the full 64-character version ID. For example, `replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`.\n- `{version_id}` - Just the 64-character version ID. For example, `9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`\n',
    ),
    v.metadata({
      examples: [
        'replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426',
      ],
    }),
  ),
  webhook: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
      ),
      v.metadata({ examples: ['https://example.com/my-webhook-handler'] }),
    ),
  ),
  webhook_events_filter: v.optional(
    v.pipe(
      v.array(v.picklist(['start', 'output', 'logs', 'completed'])),
      v.description(
        'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
      ),
      v.metadata({ examples: [['start', 'completed']] }),
    ),
  ),
})

export type SchemasVersionPredictionRequest = v.InferOutput<
  typeof SchemasVersionPredictionRequestSchema
>

export const ParametersCancelAfterHeaderParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['5m'] }),
)
export const ParametersPreferHeaderParamsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)),
  v.metadata({ examples: ['wait=5'] }),
)

export const BearerAuthSecurityScheme = {
  bearerFormat:
    'All API requests must include a valid API token in the `Authorization` request header. The token must be prefixed by "Bearer", followed by a space and the token value.\nExample: `Authorization: Bearer r8_Hw***********************************`\nFind your tokens at https://replicate.com/account/api-tokens\n',
  scheme: 'bearer',
  type: 'http',
}

export const getAccountHandler = defineHandler({
  response: v.object({
    avatar_url: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.description('The avatar URL for the account.')),
    ),
    github_url: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.description('The GitHub URL of the account.')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The name of the account.'))),
    type: v.pipe(
      v.picklist(['organization', 'user']),
      v.description('The account type. Can be a user or an organization.'),
    ),
    username: v.pipe(v.string(), v.description('The username of the account.')),
  }),
})

export const getCollectionsHandler = defineHandler({
  response: SchemasPaginatedCollectionResponseSchema,
})

export const getCollectionsCollectionSlugHandler = defineHandler({
  param: v.object({ collection_slug: v.string() }),
  response: SchemasCollectionResponseSchema,
})

export const getDeploymentsHandler = defineHandler({
  response: v.partial(
    v.object({
      next: v.pipe(
        v.nullable(v.string()),
        v.description('A URL pointing to the next page of deployment objects if any'),
      ),
      previous: v.pipe(
        v.nullable(v.string()),
        v.description('A URL pointing to the previous page of deployment objects if any'),
      ),
      results: v.pipe(
        v.array(SchemasDeploymentResponseSchema),
        v.description('An array containing a page of deployment objects'),
      ),
    }),
  ),
})

export const postDeploymentsHandler = defineHandler({
  json: v.object({
    hardware: v.pipe(
      v.string(),
      v.description(
        'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
      ),
    ),
    max_instances: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
      v.description('The maximum number of instances for scaling.'),
    ),
    min_instances: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
      v.description('The minimum number of instances for scaling.'),
    ),
    model: v.pipe(
      v.string(),
      v.description('The full name of the model that you want to deploy e.g. stability-ai/sdxl.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the deployment.')),
    version: v.pipe(
      v.string(),
      v.description('The 64-character string ID of the model version that you want to deploy.'),
    ),
  }),
  response: SchemasDeploymentResponseSchema,
})

export const getDeploymentsDeploymentOwnerDeploymentNameHandler = defineHandler({
  param: v.object({ deployment_owner: v.string(), deployment_name: v.string() }),
  response: SchemasDeploymentResponseSchema,
})

export const deleteDeploymentsDeploymentOwnerDeploymentNameHandler = defineHandler({
  param: v.object({ deployment_owner: v.string(), deployment_name: v.string() }),
})

export const patchDeploymentsDeploymentOwnerDeploymentNameHandler = defineHandler({
  param: v.object({ deployment_owner: v.string(), deployment_name: v.string() }),
  json: v.partial(
    v.object({
      hardware: v.pipe(
        v.string(),
        v.description(
          'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
        ),
      ),
      max_instances: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
        v.description('The maximum number of instances for scaling.'),
      ),
      min_instances: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
        v.description('The minimum number of instances for scaling.'),
      ),
      version: v.pipe(
        v.string(),
        v.description('The ID of the model version that you want to deploy'),
      ),
    }),
  ),
  response: SchemasDeploymentResponseSchema,
})

export const postDeploymentsDeploymentOwnerDeploymentNamePredictionsHandler = defineHandler({
  param: v.object({ deployment_owner: v.string(), deployment_name: v.string() }),
  header: v.partial(
    v.object({
      prefer: v.pipe(
        v.pipe(v.string(), v.regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)),
        v.metadata({ examples: ['wait=5'] }),
      ),
      'cancel-after': v.pipe(v.string(), v.metadata({ examples: ['5m'] })),
    }),
  ),
  json: SchemasPredictionRequestSchema,
  response: SchemasPredictionResponseSchema,
})

export const getFilesHandler = defineHandler({
  response: v.partial(
    v.object({
      next: v.nullable(v.pipe(v.string(), v.url())),
      previous: v.nullable(v.pipe(v.string(), v.url())),
      results: v.array(SchemasFileResponseSchema),
    }),
  ),
})

export const postFilesHandler = defineHandler({
  form: v.object({
    content: v.pipe(v.file(), v.description('The file content')),
    filename: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('The filename')),
    ),
    metadata: v.pipe(
      v.optional(v.object({}), {}),
      v.description('User-provided metadata associated with the file'),
    ),
    type: v.pipe(
      v.optional(v.string(), 'application/octet-stream'),
      v.description('The content / MIME type for the file'),
    ),
  }),
  response: SchemasFileResponseSchema,
})

export const getFilesFileIdHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  response: SchemasFileResponseSchema,
})

export const deleteFilesFileIdHandler = defineHandler({ param: v.object({ file_id: v.string() }) })

export const getFilesFileIdDownloadHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.object({
    owner: v.string(),
    expiry: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
})

export const getHardwareHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the hardware.')),
        sku: v.pipe(v.string(), v.description('The SKU of the hardware.')),
      }),
    ),
  ),
})

export const getModelsHandler = defineHandler({
  query: v.object({
    sort_by: v.optional(
      v.picklist(['model_created_at', 'latest_version_created_at']),
      'latest_version_created_at',
    ),
    sort_direction: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: SchemasPaginatedModelResponseSchema,
})

export const postModelsHandler = defineHandler({
  json: v.object({
    cover_image_url: v.optional(
      v.pipe(
        v.string(),
        v.description("A URL for the model's cover image. This should be an image file."),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the model.'),
        v.metadata({ examples: ['Detect hot dogs in images'] }),
      ),
    ),
    github_url: v.optional(
      v.pipe(
        v.string(),
        v.description("A URL for the model's source code on GitHub."),
        v.metadata({ examples: ['https://github.com/alice/hot-dog-detector'] }),
      ),
    ),
    hardware: v.pipe(
      v.string(),
      v.description(
        'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
      ),
      v.metadata({ examples: ['cpu'] }),
    ),
    license_url: v.optional(v.pipe(v.string(), v.description("A URL for the model's license."))),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the model. This must be unique among all models owned by the user or organization.',
      ),
      v.metadata({ examples: ['hot-dog-detector'] }),
    ),
    owner: v.pipe(
      v.string(),
      v.description(
        'The name of the user or organization that will own the model. This must be the same as the user or organization that is making the API request. In other words, the API token used in the request must belong to this user or organization.',
      ),
      v.metadata({ examples: ['alice'] }),
    ),
    paper_url: v.optional(
      v.pipe(
        v.string(),
        v.description("A URL for the model's paper."),
        v.metadata({ examples: ['https://arxiv.org/abs/2504.17639'] }),
      ),
    ),
    visibility: v.pipe(
      v.picklist(['public', 'private']),
      v.description(
        'Whether the model should be public or private. A public model can be viewed and run by anyone, whereas a private model can be viewed and run only by the user or organization members that own the model.',
      ),
      v.metadata({ examples: ['public'] }),
    ),
  }),
  response: SchemasModelResponseSchema,
})

export const getModelsModelOwnerModelNameHandler = defineHandler({
  param: v.object({ model_owner: v.string(), model_name: v.string() }),
  response: SchemasModelResponseSchema,
})

export const deleteModelsModelOwnerModelNameHandler = defineHandler({
  param: v.object({ model_owner: v.string(), model_name: v.string() }),
})

export const patchModelsModelOwnerModelNameHandler = defineHandler({
  param: v.object({ model_owner: v.string(), model_name: v.string() }),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('A description of the model.'),
        v.metadata({ examples: ['Detect hot dogs in images'] }),
      ),
      github_url: v.pipe(
        v.string(),
        v.description("A URL for the model's source code on GitHub."),
        v.metadata({ examples: ['https://github.com/alice/hot-dog-detector'] }),
      ),
      license_url: v.pipe(v.string(), v.description("A URL for the model's license.")),
      paper_url: v.pipe(
        v.string(),
        v.description("A URL for the model's paper."),
        v.metadata({ examples: ['https://arxiv.org/abs/2504.17639'] }),
      ),
      readme: v.pipe(
        v.string(),
        v.description('The README content of the model.'),
        v.metadata({ examples: ['# Updated README\n\nNew content here'] }),
      ),
      weights_url: v.pipe(
        v.string(),
        v.description("A URL for the model's weights."),
        v.metadata({ examples: ['https://huggingface.co/alice/hot-dog-detector'] }),
      ),
    }),
  ),
  response: SchemasModelResponseSchema,
})

export const getModelsModelOwnerModelNameExamplesHandler = defineHandler({
  param: v.object({ model_owner: v.string(), model_name: v.string() }),
  response: SchemasPaginatedPredictionResponseSchema,
})

export const postModelsModelOwnerModelNamePredictionsHandler = defineHandler({
  param: v.object({ model_owner: v.string(), model_name: v.string() }),
  header: v.partial(
    v.object({
      prefer: v.pipe(
        v.pipe(v.string(), v.regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)),
        v.metadata({ examples: ['wait=5'] }),
      ),
      'cancel-after': v.pipe(v.string(), v.metadata({ examples: ['5m'] })),
    }),
  ),
  json: SchemasPredictionRequestSchema,
  response: SchemasPredictionResponseSchema,
})

export const getModelsModelOwnerModelNameReadmeHandler = defineHandler({
  param: v.object({ model_owner: v.string(), model_name: v.string() }),
})

export const getModelsModelOwnerModelNameVersionsHandler = defineHandler({
  param: v.object({ model_owner: v.string(), model_name: v.string() }),
  response: SchemasPaginatedVersionResponseSchema,
})

export const getModelsModelOwnerModelNameVersionsVersionIdHandler = defineHandler({
  param: v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }),
  response: SchemasVersionResponseSchema,
})

export const deleteModelsModelOwnerModelNameVersionsVersionIdHandler = defineHandler({
  param: v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }),
})

export const postModelsModelOwnerModelNameVersionsVersionIdTrainingsHandler = defineHandler({
  param: v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }),
  json: SchemasTrainingRequestSchema,
  response: SchemasTrainingResponseSchema,
})

export const getPredictionsHandler = defineHandler({
  query: v.partial(
    v.object({
      created_after: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
      ),
      created_before: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-02-01T00:00:00Z'] }),
      ),
      source: v.literal('web'),
    }),
  ),
  response: v.partial(
    v.object({
      next: v.nullable(v.pipe(v.string(), v.url())),
      previous: v.nullable(v.pipe(v.string(), v.url())),
      results: v.array(SchemasPredictionResponseSchema),
    }),
  ),
})

export const postPredictionsHandler = defineHandler({
  header: v.partial(
    v.object({
      prefer: v.pipe(
        v.pipe(v.string(), v.regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)),
        v.metadata({ examples: ['wait=5'] }),
      ),
      'cancel-after': v.pipe(v.string(), v.metadata({ examples: ['5m'] })),
    }),
  ),
  json: SchemasVersionPredictionRequestSchema,
  response: SchemasPredictionResponseSchema,
})

export const getPredictionsPredictionIdHandler = defineHandler({
  param: v.object({ prediction_id: v.string() }),
  response: SchemasPredictionResponseSchema,
})

export const postPredictionsPredictionIdCancelHandler = defineHandler({
  param: v.object({ prediction_id: v.string() }),
  response: SchemasPredictionResponseSchema,
})

export const getSearchHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.metadata({ examples: ['nano banana'] })),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ examples: [10], default: 20 }),
    ),
  }),
  response: SchemasSearchResponseSchema,
})

export const getTrainingsHandler = defineHandler({
  response: v.partial(
    v.object({
      next: v.pipe(v.nullable(v.string()), v.description('URL to the next page of results')),
      previous: v.pipe(
        v.nullable(v.string()),
        v.description('URL to the previous page of results'),
      ),
      results: v.array(SchemasTrainingResponseSchema),
    }),
  ),
})

export const getTrainingsTrainingIdHandler = defineHandler({
  param: v.object({ training_id: v.string() }),
  response: SchemasTrainingResponseSchema,
})

export const postTrainingsTrainingIdCancelHandler = defineHandler({
  param: v.object({ training_id: v.string() }),
  response: SchemasTrainingResponseSchema,
})

export const getWebhooksDefaultSecretHandler = defineHandler({
  response: v.partial(v.object({ key: v.pipe(v.string(), v.description('The signing secret.')) })),
})
